"use client";

/**
 * Countdown timer — reference structure: .countdown-timer > .timer > spans.
 * Captured reference state: 20s / 58m / 01h / 814d (thaniye:daghighe:saat / rooz).
 * SSR renders the captured values (visual parity), then ticks down live.
 */

import { useEffect, useState } from "react";

export interface CountdownTimerProps {
  /** initial offset in seconds at hydration (default: captured reference values) */
  initialSeconds?: number;
}

const CAPTURED_SECONDS =
  814 * 86400 + // days
  1 * 3600 + // hours
  58 * 60 + // minutes
  20; // seconds

function pad(n: number, len = 2): string {
  return String(n).padStart(len, "0");
}

export default function CountdownTimer({ initialSeconds = CAPTURED_SECONDS }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const t = setInterval(() => setRemaining((r) => (r > 0 ? r - 1 : 0)), 1000);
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
