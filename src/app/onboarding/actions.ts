"use server";

import { db } from "@/db";
import {
  users,
  healthProfiles,
  looksmaxxProfiles,
  dexaScans,
  memberships,
} from "@/db/schema";
import type { OnboardingData } from "@/lib/types";

export async function saveOnboarding(data: OnboardingData) {
  if (
    !data.path ||
    !data.email ||
    !data.firstName ||
    !data.dateOfBirth ||
    !data.sex ||
    !data.heightInches ||
    !data.weightLbs ||
    !data.activityLevel
  ) {
    return { error: "Missing required fields" };
  }

  const [user] = await db
    .insert(users)
    .values({
      email: data.email,
      firstName: data.firstName,
      dateOfBirth: data.dateOfBirth,
      sex: data.sex,
      heightInches: data.heightInches,
      weightLbs: data.weightLbs,
      activityLevel: data.activityLevel,
      path: data.path,
    })
    .returning();

  const userId = user.id;

  if (data.path === "healthmaxx") {
    await db.insert(healthProfiles).values({
      userId,
      goals: data.healthGoals,
      familyHistory: data.familyHistory,
      notes: data.healthNotes,
    });
  }

  if (data.path === "looksmaxx") {
    await db.insert(looksmaxxProfiles).values({
      userId,
      aestheticGoal: data.aestheticGoal!,
      hasDexaScan: !!data.dexaData,
      projection: data.projection,
    });

    if (data.dexaData) {
      const scanValues = {
        userId,
        leanMass: { ...data.dexaData.leanMass },
        fatMass: { ...data.dexaData.fatMass },
        totalLeanMass: data.dexaData.totalLeanMass,
        totalFatMass: data.dexaData.totalFatMass,
        bodyFatPercentage: data.dexaData.bodyFatPercentage,
      };
      await db.insert(dexaScans).values(scanValues);
    }
  }

  await db.insert(memberships).values({ userId });

  return { userId };
}
