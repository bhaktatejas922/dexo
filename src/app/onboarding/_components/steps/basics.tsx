"use client";

import { useState } from "react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { BiologicalSex } from "@/lib/types";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const inputClass =
  "w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[15px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all";

const selectClass =
  "w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[14px] focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all appearance-none cursor-pointer";

export function BasicsStep() {
  const { state, dispatch } = useOnboarding();
  const d = state.data;

  const [month, setMonth] = useState(d.dateOfBirth ? parseInt(d.dateOfBirth.split("-")[1]) : 0);
  const [day, setDay] = useState(d.dateOfBirth ? parseInt(d.dateOfBirth.split("-")[2]) : 0);
  const [year, setYear] = useState(d.dateOfBirth ? parseInt(d.dateOfBirth.split("-")[0]) : 0);

  function updateDob(m: number, dy: number, y: number) {
    setMonth(m); setDay(dy); setYear(y);
    if (m >= 1 && dy >= 1 && y >= 1920 && y <= 2010) {
      dispatch({
        type: "UPDATE",
        fields: { dateOfBirth: `${y}-${String(m).padStart(2, "0")}-${String(dy).padStart(2, "0")}` },
      });
    }
  }

  function selectSex(sex: BiologicalSex) {
    dispatch({ type: "UPDATE", fields: { sex } });
  }

  const valid =
    d.firstName.trim().length >= 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) &&
    month >= 1 && day >= 1 && year >= 1920 && year <= 2010 &&
    !!d.sex;

  return (
    <StepWrapper title="About you" canContinue={valid}>
      <div className="space-y-6 text-left">
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            First name
          </label>
          <input
            type="text"
            autoFocus
            value={d.firstName}
            onChange={(e) => dispatch({ type: "UPDATE", fields: { firstName: e.target.value } })}
            placeholder="Your name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Email
          </label>
          <input
            type="email"
            value={d.email}
            onChange={(e) => dispatch({ type: "UPDATE", fields: { email: e.target.value } })}
            placeholder="you@email.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Date of birth
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            <select value={month} onChange={(e) => updateDob(+e.target.value, day, year)} className={selectClass}>
              <option value={0} disabled>Month</option>
              {months.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
            <select value={day} onChange={(e) => updateDob(month, +e.target.value, year)} className={selectClass}>
              <option value={0} disabled>Day</option>
              {Array.from({ length: 31 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
            <input
              type="number" min={1920} max={2010}
              value={year || ""} placeholder="Year"
              onChange={(e) => updateDob(month, day, +e.target.value || 0)}
              className={inputClass}
            />
          </div>
          <p className="text-[11px] text-zinc-700 mt-1.5">Used for age-based biomarker reference ranges.</p>
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Biological sex
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["male", "female"] as BiologicalSex[]).map((s) => (
              <button
                key={s}
                onClick={() => selectSex(s)}
                className={`py-3.5 rounded-xl border text-[14px] font-medium transition-all duration-200 ${
                  d.sex === s
                    ? "border-orange-500/40 bg-orange-500/[0.06] text-white"
                    : "border-white/[0.06] bg-white/[0.015] text-zinc-400 hover:border-white/[0.12]"
                }`}
              >
                {s === "male" ? "Male" : "Female"}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-zinc-700 mt-1.5">Hormones affect reference ranges and body composition targets.</p>
        </div>
      </div>
    </StepWrapper>
  );
}
