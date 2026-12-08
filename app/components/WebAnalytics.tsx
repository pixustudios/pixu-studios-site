"use client";

import { Analytics } from "@vercel/analytics/next";
import { useSyncExternalStore } from "react";

const key = "pixu-analytics-consent";
const changeEvent = "pixu:analytics-consent";
function readChoice() {
  try { return localStorage.getItem(key); } catch { return null; }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(changeEvent, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(changeEvent, update);
  };
}
function choose(value: string) {
  try { localStorage.setItem(key, value); } catch { return; }
  window.dispatchEvent(new Event(changeEvent));
}
const serverChoice = () => "pending";
const publicPaths = new Set(["/", "/experiences", "/about", "/online-booth", "/privacy"]);

export function AnalyticsPreferences() {
  const choice = useSyncExternalStore(subscribe, readChoice, serverChoice);
  return <div>
    <p>Optional visitor statistics: {choice === "granted" ? "accepted" : "not enabled"}.</p>
    <div className="flex flex-wrap gap-4">
      <button type="button" className="underline underline-offset-4" onClick={() => choose("granted")}>Accept analytics</button>
      <button type="button" className="underline underline-offset-4" onClick={() => choose("denied")}>Decline or withdraw analytics</button>
    </div>
  </div>;
}

export default function WebAnalytics() {
  const choice = useSyncExternalStore(subscribe, readChoice, serverChoice);
  return <>
    {choice === "granted" && <Analytics beforeSend={(event) => {
      // The SDK script may remain loaded after withdrawal: guard every event.
      if (readChoice() !== "granted" || event.type !== "pageview") return null;
      const url = new URL(event.url);
      if (!publicPaths.has(url.pathname)) return null;
      url.search = "";
      url.hash = "";
      return { ...event, url: url.toString() };
    }} />}
    {choice === null && <aside aria-label="Analytics preference" className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-lg rounded-xl border border-[color:var(--line)] bg-[color:var(--background)] p-5 text-sm text-[color:var(--foreground)] shadow-lg">
      <p>May we use optional visitor statistics to improve this website? We use Vercel Web Analytics. <a href="/privacy" className="underline">Privacy details</a></p>
      <div className="mt-4 flex gap-6">
        <button type="button" className="underline underline-offset-4" onClick={() => choose("granted")}>Accept</button>
        <button type="button" className="underline underline-offset-4" onClick={() => choose("denied")}>Decline</button>
      </div>
    </aside>}
  </>;
}
