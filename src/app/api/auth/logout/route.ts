import { NextResponse } from "next/server";
import { adminCookieClearHeader } from "@/lib/server/admin-cookie";

export async function POST() {
  return NextResponse.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": adminCookieClearHeader(),
      },
    },
  );
}