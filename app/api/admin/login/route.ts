import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyAdminSecret,
} from "@/lib/server/admin-auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_DASHBOARD_SECRET) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_DASHBOARD_SECRET is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { secret?: string };
    const candidate = body.secret?.trim() || "";

    if (!verifyAdminSecret(candidate)) {
      return NextResponse.json(
        { ok: false, error: "Invalid admin passphrase." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    if (!token) {
      return NextResponse.json(
        { ok: false, error: "Could not create session." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
