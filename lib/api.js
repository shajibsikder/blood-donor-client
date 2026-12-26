const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
let cachedToken = null;

async function getToken() {
  if (cachedToken) return cachedToken;
  const res = await fetch("/api/token");
  if (!res.ok) throw new Error("Please log in again.");
  const data = await res.json();
  cachedToken = data.token;
  return cachedToken;
}
export function clearToken() { cachedToken = null; }

export async function apiFetch(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) headers.Authorization = `Bearer ${await getToken()}`;
  const res = await fetch(`${BASE}${path}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch { /* empty response */ }
  if (!res.ok) {
    if (res.status === 401) cachedToken = null;
    throw new Error(data.message || data.error || "Something went wrong. Please try again.");
  }
  return data;
}
