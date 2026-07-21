"use client";

import { useEffect, useMemo, useState } from "react";
import { invitation } from "@/data/invitation";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getRemaining(target: Date): Remaining {
  const total = Math.max(0, target.getTime() - Date.now());

  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

export function Countdown() {
  const target = useMemo(() => new Date(invitation.dateTime), []);
  const [remaining, setRemaining] = useState<Remaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setRemaining(getRemaining(target));
    const interval = window.setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => window.clearInterval(interval);
  }, [target]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        ["Days", remaining.days],
        ["Hours", remaining.hours],
        ["Minutes", remaining.minutes],
        ["Seconds", remaining.seconds],
      ].map(([label, value]) => (
        <div key={label} className="countdown-tile scene-item">
          <span className="font-display text-4xl text-ivory-50 sm:text-5xl">{String(value).padStart(2, "0")}</span>
          <span className="mt-2 block text-[0.68rem] uppercase text-gold-100/70">{label}</span>
        </div>
      ))}
    </div>
  );
}
