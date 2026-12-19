"use server";

import { headers } from "next/headers";
import { addSubscriber } from "@/lib/newsletter";

export type SignupState =
  | { status: "idle" }
  | { status: "done"; email: string }
  | { status: "error"; message: string };

const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TURNSTILE_FAILED = {
  status: "error" as const,
  message: "Quick security check failed. Please refresh and try again.",
};

async function verifyTurnstile(token: FormDataEntryValue | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true;

  if (typeof token !== "string" || token.length < 1 || token.length > 2048) {
    return false;
  }

  const expectedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((host) => host.trim())
      .filter(Boolean),
  );
  if (expectedHostnames.size === 0) return false;

  const remoteip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;

  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
        ...(remoteip ? { remoteip } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) return false;
    const result = (await r.json()) as {
      success?: unknown;
      action?: unknown;
      hostname?: unknown;
    };
    return (
      result.success === true &&
      result.action === "signup" &&
      typeof result.hostname === "string" &&
      expectedHostnames.has(result.hostname)
    );
  } catch {
    return false;
  }
}

export async function signUp(
  _previous: SignupState,
  formData: FormData,
): Promise<SignupState> {
  // Bots fill every field; people never see this one.
  if (formData.get("website")) return { status: "idle" };

  const email = String(formData.get("email") ?? "").trim();
  if (email.length > 254 || !looksLikeEmail.test(email)) {
    return {
      status: "error",
      message: "That email address doesn’t look right. Check it and try again.",
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return TURNSTILE_FAILED;
  }

  const result = await addSubscriber(email);
  if (result === "failed") {
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again in a minute.",
    };
  }
  return { status: "done", email };
}
