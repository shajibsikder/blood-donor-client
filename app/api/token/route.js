import { NextResponse } from "next/server";
import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

// The Express server verifies this JWT for private API calls.
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (!process.env.JWT_SECRET) {
    return NextResponse.json({ message: "JWT_SECRET is not configured" }, { status: 500 });
  }
  const token = jwt.sign({ email: session.user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return NextResponse.json({ token });
}
