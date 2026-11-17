"use client";
import { useEffect, useState } from "react";

// Names (and dedications) of this week's sponsors, shown in the home page banner.
// They come from the ParnasYom display page (see lib/dedications.ts). The page
// checks again every 15 seconds while it is open, so a name added or removed in
// ParnasYom shows up without anyone reloading. If nobody is listed, or ParnasYom
// can't be reached, nothing is shown.
const REFRESH_MS = 15_000;

type Dedication = { name: string; message: string };

export default function HomeDedications() {
  const [list, setList] = useState<Dedication[]>([]);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/dedications", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (alive && Array.isArray(data.dedications)) setList(data.dedications);
      } catch {
        // Keep whatever is already showing; try again on the next tick.
      }
    };
    load();
    const id = setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  if (list.length === 0) return null;

  return (
    <div className="mt-6 max-w-3xl">
      <p className="font-jost text-[#F5A020] text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-2 drop-shadow">
        Sponsored This Week By
      </p>
      <ul className="space-y-1">
        {list.map((d) => (
          <li key={d.name + d.message} className="font-jost text-white text-lg sm:text-2xl font-semibold drop-shadow-lg">
            {d.name}
            {d.message && (
              <span className="block text-left text-white/85 text-sm sm:text-lg font-normal" dir="auto">
                {d.message}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
