"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, issueSession, lifetime } from "@/lib/session";

export async function login(
  _previous: string,
  data: FormData,
): Promise<string> {
  const name = data.get("username");
  const password = data.get("password");
  if (typeof name !== "string" || !name.trim()) return "Enter your username.";
  if (typeof password !== "string" || !password) return "Enter your password.";
  // username ashi, password ashi
  // using credentials as per defined in POC guide
  if (name.trim() !== "John" || password !== "1234")
    return "The username or password is incorrect.";
  (await cookies()).set(cookieName, issueSession(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: lifetime,
    secure: process.env.NODE_ENV === "production",
  });
  redirect("/random-pokemon");
}

export async function logout() {
  (await cookies()).delete(cookieName);
  redirect("/");
}
