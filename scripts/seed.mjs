// One-off seeding script — run locally with:
//   node --env-file=.env.seed scripts/seed.mjs
// Uses the service_role key (admin API), so it must never run in the browser
// or in CI. .env.seed is gitignored.

import { createClient } from "@supabase/supabase-js";
import { buildWeeks, rotateGroceryLists } from "../src/data/mealData.js";

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY. Run with: node --env-file=.env.seed scripts/seed.mjs");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function randomMembre(n) {
  const goal = Math.random() < 0.5 ? "gain" : "lose";
  const heightCm = Math.round(160 + Math.random() * 30);
  const weightKg = Math.round(55 + Math.random() * 35);
  const targetMin = goal === "gain" ? weightKg + 2 : weightKg - 4;
  const targetMax = goal === "gain" ? weightKg + 4 : weightKg - 2;
  const offset = Math.floor(Math.random() * 28);

  return {
    username: `membre${n}`,
    email: `oukablisafa18+membre${n}@gmail.com`,
    code: randomCode(),
    name: `Membre ${n}`,
    program: {
      planTitle: goal === "gain" ? "Lean Gain — Test Program" : "Lean Cut — Test Program",
      stats: {
        age: Math.round(18 + Math.random() * 25),
        heightCm,
        weightKg,
        targetMin,
        targetMax,
      },
      weeks: buildWeeks(offset),
      groceryLists: rotateGroceryLists(offset),
    },
  };
}

const users = [
  {
    username: "Medamine_tifernine",
    email: "oukablisafa18+medamine@gmail.com",
    code: "MA@tifernine",
    name: "Mohamed Amine Tifernine",
    program: {
      planTitle: "Lean Gain — Pre-Gym Reset",
      stats: { age: 23, heightCm: 178, weightKg: 67, targetMin: 69, targetMax: 70 },
      weeks: buildWeeks(0),
      groceryLists: rotateGroceryLists(0),
    },
  },
  randomMembre(1),
  randomMembre(2),
  randomMembre(3),
];

async function findExistingUserByEmail(email) {
  // admin.listUsers doesn't filter by email server-side pre-v2.40, so page through.
  let page = 1;
  for (;;) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((u) => u.email === email);
    if (found) return found;
    if (data.users.length < 200) return null;
    page++;
  }
}

async function seedUser(u) {
  let userId;
  const { data, error } = await admin.auth.admin.createUser({
    email: u.email,
    password: u.code,
    email_confirm: true,
    user_metadata: { username: u.username },
  });

  if (error) {
    if (!/already been registered|already exists/i.test(error.message)) throw error;
    const existing = await findExistingUserByEmail(u.email);
    if (!existing) throw error;
    userId = existing.id;
    const { error: pwError } = await admin.auth.admin.updateUserById(userId, { password: u.code });
    if (pwError) throw pwError;
  } else {
    userId = data.user.id;
  }

  const { error: profileError } = await admin
    .from("profiles")
    .upsert({ user_id: userId, username: u.username, name: u.name, program: u.program }, { onConflict: "user_id" });
  if (profileError) throw profileError;

  return u;
}

const results = [];
for (const u of users) {
  results.push(await seedUser(u));
}

console.log("\nSeeded accounts:\n");
console.table(results.map((u) => ({ username: u.username, code: u.code, email: u.email, name: u.name })));
