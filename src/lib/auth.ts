import { cookies } from "next/headers";
import crypto from "node:crypto";

const COOKIE_NAME = "tcm_admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "tcmdeco2026";

function sessionToken(): string {
  return crypto.createHash("sha256").update(`${ADMIN_PASSWORD}::tcm-deco-salt`).digest("hex");
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return jar.get(COOKIE_NAME)?.value === sessionToken();
}

export async function checkPassword(password: string): Promise<boolean> {
  return password === ADMIN_PASSWORD;
}

export async function createAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE_NAME, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}
