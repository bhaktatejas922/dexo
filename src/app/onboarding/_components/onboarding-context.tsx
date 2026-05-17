"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
  type Dispatch,
} from "react";
import type { OnboardingData } from "@/lib/types";
import type { StepId } from "@/lib/step-config";

const STORAGE_KEY = "dexo_onboarding";

const initialData: OnboardingData = {
  path: null,
  firstName: "",
  email: "",
  dateOfBirth: "",
  sex: null,
  heightInches: null,
  weightLbs: null,
  activityLevel: null,
  healthGoals: [],
  familyHistory: [],
  healthNotes: "",
  aestheticGoal: null,
  dexaData: null,
  hasDexaScan: null,
  projection: null,
};

interface OnboardingState {
  step: StepId;
  direction: 1 | -1;
  data: OnboardingData;
}

export type Action =
  | { type: "SET_STEP"; step: StepId; direction: 1 | -1 }
  | { type: "UPDATE"; fields: Partial<OnboardingData> }
  | { type: "RESET" };

function reducer(state: OnboardingState, action: Action): OnboardingState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, step: action.step, direction: action.direction };
    case "UPDATE":
      return { ...state, data: { ...state.data, ...action.fields } };
    case "RESET":
      return { step: "fork", direction: 1, data: initialData };
    default:
      return state;
  }
}

const Ctx = createContext<{
  state: OnboardingState;
  dispatch: Dispatch<Action>;
} | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    step: "fork",
    direction: 1,
    data: initialData,
  });

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: "UPDATE", fields: parsed.data });
        if (parsed.step)
          dispatch({ type: "SET_STEP", step: parsed.step, direction: 1 });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ step: state.step, data: state.data })
      );
    } catch {}

    const url = new URL(window.location.href);
    url.searchParams.set("step", state.step);
    window.history.replaceState(null, "", url.toString());
  }, [state.step, state.data]);

  return <Ctx value={{ state, dispatch }}>{children}</Ctx>;
}

export function useOnboarding() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOnboarding must be inside OnboardingProvider");
  return ctx;
}
