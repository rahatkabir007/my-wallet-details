import { NextResponse } from "next/server";
import {
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/server/admin-auth";
import { adminCookieSetHeader } from "@/lib/server/admin-cookie";

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "Admin auth is not configured on the server" },
      { status: 503 },
    );
  }

  let username = "";
  let password = "";

  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };
    username = body.username ?? "";
    password = body.password ?? "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (verifyAdminCredentials(username, password)) {
    return NextResponse.json(
      { ok: true },
      { headers: { "Set-Cookie": adminCookieSetHeader() } },
    );
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}