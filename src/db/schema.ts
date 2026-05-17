import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  real,
  jsonb,
  pgEnum,
  boolean,
  date,
} from "drizzle-orm/pg-core";

export const pathEnum = pgEnum("onboarding_path", [
  "healthmaxx",
  "looksmaxx",
]);

export const sexEnum = pgEnum("biological_sex", ["male", "female"]);

export const activityEnum = pgEnum("activity_level", [
  "sedentary",
  "lightly_active",
  "moderately_active",
  "very_active",
]);

export const aestheticGoalEnum = pgEnum("aesthetic_goal", [
  "build_muscle",
  "lose_fat",
  "recomp",
  "proportion_optimization",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  sex: sexEnum("sex").notNull(),
  heightInches: real("height_inches").notNull(),
  weightLbs: real("weight_lbs").notNull(),
  activityLevel: activityEnum("activity_level").notNull(),
  path: pathEnum("path").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const healthProfiles = pgTable("health_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull()
    .unique(),
  goals: jsonb("goals").$type<string[]>().notNull(),
  familyHistory: jsonb("family_history").$type<string[]>().default([]),
  notes: text("notes").default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const dexaScans = pgTable("dexa_scans", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  leanMass: jsonb("lean_mass")
    .$type<Record<string, number>>()
    .notNull(),
  fatMass: jsonb("fat_mass")
    .$type<Record<string, number>>()
    .notNull(),
  totalLeanMass: real("total_lean_mass").notNull(),
  totalFatMass: real("total_fat_mass").notNull(),
  bodyFatPercentage: real("body_fat_percentage").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const looksmaxxProfiles = pgTable("looksmaxx_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull()
    .unique(),
  aestheticGoal: aestheticGoalEnum("aesthetic_goal").notNull(),
  hasDexaScan: boolean("has_dexa_scan").notNull().default(false),
  projection: jsonb("projection"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const memberships = pgTable("memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull()
    .unique(),
  plan: text("plan").notNull().default("annual"),
  priceInCents: integer("price_in_cents").notNull().default(19900),
  status: text("status").notNull().default("active"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
