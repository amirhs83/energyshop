"use client";

/**
 * Countdown timer — reference structure: .countdown-timer > .timer > spans.
 * Captured reference state: 20s / 58m / 01h / 814d (thaniye:daghighe:saat / rooz).
 * SSR renders the captured values (visual parity), then ticks down live.
 *
 * Rebrand rule (master prompt §3/S08): the sale timer must only run with a
 * valid end time and must NOT restart from scratch on every page reload.
 * The campaign end is anchored once (first visit) and persisted in
 * localStorage, so reloads continue from the same deadline. There is no
 * real campaign behind this preview — the deadline is a stable sample
 * anchor; a real end time must come from the owner's campaign data.
 */

import { useEffect, useState } from "react";

export interface CountdownTimerProps {
  /** initial offset in seconds at first visit (default: captured reference values) */
  initialSeconds?: number;
}

const CAPTURED_SECONDS =
  814 * 86400 + // days
  1 * 3600 + // hours
  58 * 60 + // minutes
  20; // seconds

const STORAGE_KEY = "energyshop-campaign-ends-at";

function readAnchoredEnd(): number {
  if (typeof window === "undefined") return Date.now() + CAPTURED_SECONDS * 1000;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const val = raw ? Number(raw) : NaN;
    if (Number.isFinite(val) && val > Date.now()) return val;
    const end = Date.now() + CAPTURED_SECONDS * 1000;
    window.localStorage.setItem(STORAGE_KEY, String(end));
    return end;
  } catch {
    return Date.now() + CAPTURED_SECONDS * 1000;
  }
}

function pad(n: number, len = 2): string {
  return String(n).padStart(len, "0");
}

export default function CountdownTimer({ initialSeconds = CAPTURED_SECONDS }: CountdownTimerProps) {
  /* SSR + first client render: captured values (visual parity with reference) */
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const end = readAnchoredEnd();
    const tick = () => setRemaining(Math.max(0, Math.round((end - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return (
    <div className="countdown-timer">
      <div className="timer" title="ثانیه:دقیقه:ساعت / روز">
        <span className="shadow-1">{pad(seconds)}</span>
        <span className="shadow-1">{pad(minutes)}</span>
        <span className="shadow-1">{pad(hours)}</span>
        <span className="shadow-1">{days}</span>
      </div>
    </div>
  );
}
