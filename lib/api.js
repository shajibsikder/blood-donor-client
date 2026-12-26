const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
let cachedToken = null;

async function getToken(forceNew = false) {
  if (cachedToken && !forceNew) return cachedToken;
  const res = await fetch("/api/token");
  if (!res.ok) throw new Error("Please log in again.");
  const data = await res.json();
  cachedToken = data.token;
  return cachedToken;
}

export function clearToken() { cachedToken = null; }

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function apiFetch(path, { method = "GET", body, auth = false } = {}) {
  // Retry once: the server may be waking up, or the saved token is stale.
  for (let attempt = 0; attempt < 2; attempt++) {
    const headers = { "Content-Type": "application/json" };
    if (auth) headers.Authorization = `Bearer ${await getToken(attempt > 0)}`;
    let res;
    try {
      res = await fetch(`${BASE}${path}`, {
        method, headers, body: body ? JSON.stringify(body) : undefined,
      });
    } catch (err) {
      if (attempt === 0 && method === "GET") { await wait(900); continue; }
      throw new Error("Could not reach the server. Please try again.");
    }
    let data = {};
    try { data = await res.json(); } catch { }
    if (res.ok) return data;
    if (res.status === 401) cachedToken = null;
    if (attempt === 0 && (res.status === 401 || (method === "GET" && res.status >= 500))) {
      await wait(900);
      continue;
    }
    throw new Error(data.message || data.error || "Something went wrong. Please try again.");
  }
}
