"use client";

import Script from "next/script";
import { useActionState, useCallback, useEffect, useId, useRef, useState } from "react";
import { signUp, type SignupState } from "@/app/actions/newsletter";

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove?: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const initialState: SignupState = { status: "idle" };
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function NewsletterForm() {
  const emailId = useId();
  const messageId = useId();
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<TurnstileWidgetId | null>(null);
  const [token, setToken] = useState("");
  const [state, formAction, pending] = useActionState(
    async (previousState: SignupState, formData: FormData) => {
      try {
        return await signUp(previousState, formData);
      } finally {
        if (widgetId.current !== null) {
          window.turnstile?.reset(widgetId.current);
          setToken("");
        }
      }
    },
    initialState,
  );

  const renderTurnstile = useCallback(() => {
    if (!siteKey || !window.turnstile || !turnstileContainer.current || widgetId.current !== null) {
      return;
    }
    widgetId.current = window.turnstile.render(turnstileContainer.current, {
      sitekey: siteKey,
      action: "signup",
      theme: "light",
      callback: setToken,
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }, []);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (widgetId.current !== null) {
        window.turnstile?.remove?.(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [renderTurnstile]);

  if (state.status === "done") {
    return (
      <p
        role="status"
        className="rounded-xl bg-card px-6 py-5 text-lg leading-relaxed text-ink"
      >
        <strong>Nearly there.</strong> Check {state.email} for an email asking
        you to confirm, and click the link in it. If it hasn’t arrived in a few
        minutes, look in your spam folder.
      </p>
    );
  }

  const submitDisabled = pending || (Boolean(siteKey) && !token);

  return (
    <>
      {siteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      ) : null}
      <form action={formAction} className="flex flex-col gap-2.5">
        <label htmlFor={emailId} className="text-lg font-bold">
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={state.status === "error" || undefined}
            aria-describedby={state.status === "error" ? messageId : undefined}
            placeholder="you@example.com"
            className="min-h-16 min-w-0 flex-1 rounded-xl border-2 border-ink bg-white px-5 text-xl text-ink placeholder:text-ink-soft/70"
          />
          <button
            type="submit"
            disabled={submitDisabled}
            className="min-h-16 shrink-0 cursor-pointer rounded-xl bg-ink px-7 text-lg font-bold text-paper transition-colors hover:bg-card hover:text-ink disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? "Signing you up…" : "Sign me up"}
          </button>
        </div>
        {siteKey ? (
          <div className="mt-1">
            <div ref={turnstileContainer} />
            <input type="hidden" name="cf-turnstile-response" value={token} />
          </div>
        ) : null}
        {/* Hidden from people; bots that fill it in are ignored. */}
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {state.status === "error" ? (
          <p
            id={messageId}
            role="alert"
            className="mt-1 rounded-xl bg-card px-5 py-3 text-[1.0625rem] font-semibold text-tomato-deep"
          >
            {state.message}
          </p>
        ) : null}
        <p className="mt-1 text-base leading-relaxed">
          One email when there’s something new. Unsubscribe with one click.
        </p>
      </form>
    </>
  );
}
