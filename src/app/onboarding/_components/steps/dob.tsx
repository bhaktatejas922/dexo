"use client";

import { useState, useEffect } from "react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export function DobStep() {
  const { state, dispatch } = useOnboarding();

  const existing = state.data.dateOfBirth;
  const [month, setMonth] = useState(
    existing ? parseInt(existing.split("-")[1]) : 0
  );
  const [day, setDay] = useState(
    existing ? parseInt(existing.split("-")[2]) : 0
  );
  const [year, setYear] = useState(
    existing ? parseInt(existing.split("-")[0]) : 0
  );

  const valid = month >= 1 && day >= 1 && year >= 1920 && year <= 2010;

  useEffect(() => {
    if (valid) {
      const dob = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      dispatch({ type: "UPDATE", fields: { dateOfBirth: dob } });
    }
  }, [month, day, year, valid, dispatch]);

  const selectClass =
    "px-4 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[15px] focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all appearance-none cursor-pointer";

  return (
    <StepWrapper
      title="When were you born?"
      subtitle="Used for age-based biomarker reference ranges."
      canContinue={valid}
    >
      <div className="grid grid-cols-3 gap-3">
        <select
          value={month}
          onChange={(e) => setMonth(parseInt(e.target.value))}
          className={selectClass}
        >
          <option value={0} disabled>
            Month
          </option>
          {months.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={day}
          onChange={(e) => setDay(parseInt(e.target.value))}
          className={selectClass}
        >
          <option value={0} disabled>
            Day
          </option>
          {Array.from({ length: 31 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Year"
          min={1920}
          max={2010}
          value={year || ""}
          onChange={(e) => setYear(parseInt(e.target.value) || 0)}
          className="w-full px-4 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[15px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all"
        />
      </div>
    </StepWrapper>
  );
}
