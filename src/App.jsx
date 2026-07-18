import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Droplet, Flame, Beef, Wheat, Nut, ShoppingCart, ChevronRight } from "lucide-react";

/* ---------------------------------------------------------------
   DATA — meal plan content
--------------------------------------------------------------- */

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// 28 unique breakfasts (~550 kcal / 25p / 65c / 20f)
const breakfasts = [
  { food: "2-egg omelet, 1 whole-wheat khobz slice, 1 orange", kcal: 550, p: 25, c: 65, f: 20 },
  { food: "Oats (60g) with milk, 1 banana, 1 tbsp peanut butter", kcal: 555, p: 22, c: 70, f: 19 },
  { food: "1 msemen with honey, 1 boiled egg, glass of milk", kcal: 560, p: 20, c: 72, f: 21 },
  { food: "Greek yogurt (200g), granola (40g), mixed berries", kcal: 545, p: 26, c: 62, f: 19 },
  { food: "2 scrambled eggs, 1/2 avocado on whole-wheat toast", kcal: 560, p: 24, c: 55, f: 25 },
  { food: "2 whole-wheat pancakes, banana, 1 tbsp almond butter", kcal: 555, p: 20, c: 75, f: 18 },
  { food: "Cheese omelet (2 eggs + laughing cow), toast, apple", kcal: 550, p: 27, c: 60, f: 20 },
  { food: "Shakshuka (2 eggs), khobz, fresh orange juice", kcal: 565, p: 24, c: 68, f: 21 },
  { food: "Oatmeal with chopped dates and walnuts, milk", kcal: 560, p: 20, c: 78, f: 18 },
  { food: "1 harcha, laughing cow cheese, 1 boiled egg", kcal: 545, p: 21, c: 65, f: 21 },
  { food: "Greek yogurt, banana, honey, 8 almonds", kcal: 540, p: 23, c: 68, f: 17 },
  { food: "1 egg + tuna (50g) on toast, tomato slices", kcal: 555, p: 30, c: 55, f: 18 },
  { food: "Whole-wheat toast, peanut butter, banana, milk", kcal: 565, p: 21, c: 72, f: 20 },
  { food: "Vegetable omelet (2 eggs, pepper, onion), bread, fruit", kcal: 550, p: 24, c: 62, f: 20 },
  { food: "2 boiled eggs, avocado toast, 1 orange", kcal: 555, p: 24, c: 58, f: 22 },
  { food: "Small bissara bowl, khobz, 1 boiled egg", kcal: 550, p: 22, c: 70, f: 17 },
  { food: "Greek yogurt parfait: oats, honey, mixed fruit", kcal: 545, p: 21, c: 74, f: 15 },
  { food: "Whole-wheat toast + 2 eggs + fruit (café swap)", kcal: 550, p: 26, c: 58, f: 20 },
  { food: "Cottage cheese, toast, tomato, olive oil drizzle", kcal: 555, p: 27, c: 55, f: 21 },
  { food: "Smoothie: milk, banana, oats, 1 tbsp peanut butter", kcal: 560, p: 20, c: 76, f: 17 },
  { food: "2 eggs, 1 msemen, fresh orange juice", kcal: 565, p: 23, c: 70, f: 20 },
  { food: "Oat pancakes, honey, chopped walnuts", kcal: 555, p: 18, c: 78, f: 18 },
  { food: "3-egg-white + 1 whole-egg omelet, cheese, bread", kcal: 550, p: 30, c: 55, f: 18 },
  { food: "Greek yogurt, granola, apple, cinnamon", kcal: 545, p: 24, c: 68, f: 15 },
  { food: "Toast, hummus, 1 boiled egg, cucumber", kcal: 550, p: 22, c: 62, f: 19 },
  { food: "1 baghrir, honey, light butter, glass of milk", kcal: 560, p: 18, c: 78, f: 19 },
  { food: "Overnight oats: milk, chia, banana", kcal: 555, p: 20, c: 75, f: 17 },
  { food: "Vegetable omelet, whole-wheat bread, orange", kcal: 550, p: 24, c: 62, f: 19 },
];

// 28 unique lunches (~650 kcal / 35p / 80c / 18f)
const lunches = [
  { food: "Grilled chicken breast (150g), brown rice (1 cup), steamed veg", kcal: 650, p: 40, c: 75, f: 15 },
  { food: "Beef & vegetable tagine, khobz, side salad", kcal: 660, p: 34, c: 78, f: 20 },
  { food: "Whole-wheat pasta with tomato sauce, grilled chicken (120g), salad", kcal: 655, p: 36, c: 82, f: 16 },
  { food: "Lentil harira, bread, boiled egg", kcal: 640, p: 30, c: 88, f: 14 },
  { food: "Grilled fish (150g), couscous, mixed vegetables", kcal: 645, p: 38, c: 76, f: 15 },
  { food: "Moroccan chicken & rice, side salad", kcal: 655, p: 37, c: 80, f: 17 },
  { food: "Chickpea & vegetable stew, whole-wheat bread, yogurt", kcal: 650, p: 28, c: 92, f: 15 },
  { food: "Grilled chicken skewers, quinoa, grilled peppers", kcal: 650, p: 39, c: 72, f: 18 },
  { food: "Beef kefta (120g), whole-wheat khobz, tomato salad", kcal: 660, p: 35, c: 74, f: 22 },
  { food: "Whole-wheat pasta salad with tuna, olive oil, vegetables", kcal: 650, p: 34, c: 80, f: 19 },
  { food: "White bean stew (loubia), bread, side salad", kcal: 645, p: 29, c: 90, f: 14 },
  { food: "Grilled hake (150g), brown rice, broccoli", kcal: 640, p: 37, c: 74, f: 15 },
  { food: "Chicken tagine with olives (moderate), bread, salad", kcal: 660, p: 34, c: 76, f: 21 },
  { food: "Turkey breast (150g), roasted sweet potato, green beans", kcal: 645, p: 40, c: 70, f: 14 },
  { food: "Grilled chicken sandwich (whole-wheat, no fries), side salad — eating out", kcal: 640, p: 36, c: 72, f: 17 },
  { food: "Homemade chicken & rice bowl, mixed vegetables", kcal: 650, p: 37, c: 78, f: 16 },
  { food: "Fish tagine, couscous, vegetables", kcal: 650, p: 35, c: 82, f: 15 },
  { food: "Grilled shawarma plate (not fried), salad instead of fries — eating out", kcal: 660, p: 38, c: 70, f: 20 },
  { food: "Bean & vegetable couscous, side of yogurt", kcal: 650, p: 27, c: 94, f: 14 },
  { food: "Grilled chicken, whole-wheat pasta, light pesto, vegetables", kcal: 655, p: 38, c: 76, f: 18 },
  { food: "Beef & lentil stew, bread, salad", kcal: 655, p: 33, c: 82, f: 17 },
  { food: "Grilled chicken breast, roasted potatoes, green salad", kcal: 650, p: 39, c: 74, f: 16 },
  { food: "Tuna & chickpea salad, whole-wheat bread", kcal: 645, p: 36, c: 78, f: 15 },
  { food: "Chicken tagine with vegetables, bread", kcal: 655, p: 35, c: 78, f: 18 },
  { food: "Grilled fish, quinoa, ratatouille", kcal: 645, p: 36, c: 74, f: 16 },
  { food: "Kefta with tomato sauce, rice, salad", kcal: 660, p: 34, c: 78, f: 20 },
  { food: "Turkey & vegetable stir-fry, brown rice", kcal: 650, p: 39, c: 72, f: 16 },
  { food: "Friday couscous: chicken and seven vegetables, salad", kcal: 660, p: 36, c: 84, f: 16 },
];

// 28 unique dinners (~550 kcal / 30p / 60c / 15f) — lighter than lunch
const dinners = [
  { food: "Turkey sandwich (whole-wheat, lean turkey, veg), 1 fruit", kcal: 550, p: 30, c: 62, f: 15 },
  { food: "Vegetable omelet (2 eggs), toast, side salad", kcal: 545, p: 26, c: 55, f: 18 },
  { food: "Greek yogurt bowl, granola, fruit, nuts", kcal: 550, p: 24, c: 65, f: 15 },
  { food: "Grilled chicken wrap (whole-wheat tortilla), salad", kcal: 555, p: 32, c: 58, f: 16 },
  { food: "Tuna sandwich (whole-wheat), cucumber salad", kcal: 545, p: 30, c: 58, f: 14 },
  { food: "Vegetable & lentil soup, bread, cheese", kcal: 550, p: 24, c: 68, f: 13 },
  { food: "Cottage cheese, whole-wheat toast, tomato, olive oil", kcal: 545, p: 30, c: 52, f: 17 },
  { food: "Egg & cheese sandwich, side salad", kcal: 555, p: 28, c: 58, f: 18 },
  { food: "Grilled chicken salad bowl, whole-wheat bread", kcal: 550, p: 33, c: 56, f: 15 },
  { food: "Chickpea salad, feta, olive oil, bread", kcal: 550, p: 24, c: 66, f: 17 },
  { food: "Tuna & avocado toast", kcal: 555, p: 29, c: 52, f: 20 },
  { food: "Vegetable soup, boiled egg, bread", kcal: 545, p: 23, c: 68, f: 12 },
  { food: "Turkey & cheese sandwich, 1 fruit", kcal: 550, p: 30, c: 60, f: 16 },
  { food: "Greek yogurt, oats, banana (light dinner)", kcal: 545, p: 24, c: 72, f: 11 },
  { food: "Grilled fish sandwich, side salad", kcal: 555, p: 31, c: 58, f: 16 },
  { food: "Spinach & cheese omelet, bread", kcal: 550, p: 27, c: 54, f: 19 },
  { food: "Lunch leftovers, smaller portion — smart eating-out night", kcal: 550, p: 30, c: 60, f: 16 },
  { food: "Hummus, whole-wheat pita, veggie sticks, boiled egg", kcal: 550, p: 24, c: 64, f: 17 },
  { food: "Light chicken Caesar-style salad, bread", kcal: 555, p: 32, c: 54, f: 17 },
  { food: "Lentil soup, bread", kcal: 545, p: 25, c: 72, f: 10 },
  { food: "Egg & vegetable sandwich, 1 fruit", kcal: 550, p: 26, c: 62, f: 15 },
  { food: "Turkey wrap, side salad", kcal: 555, p: 31, c: 58, f: 16 },
  { food: "Greek yogurt, nuts, honey, fruit", kcal: 545, p: 22, c: 66, f: 16 },
  { food: "Grilled chicken, steamed vegetables (light)", kcal: 550, p: 34, c: 48, f: 16 },
  { food: "Tuna salad, whole-wheat crackers", kcal: 550, p: 30, c: 56, f: 16 },
  { food: "Vegetable & cheese omelet, bread", kcal: 550, p: 27, c: 54, f: 18 },
  { food: "Cottage cheese, tomato, olive oil, toast", kcal: 545, p: 29, c: 52, f: 17 },
  { food: "Chicken soup, bread, fruit", kcal: 550, p: 28, c: 64, f: 12 },
];

// 10 cycling morning snacks (~200 kcal / 8p / 25c / 8f)
const morningSnacks = [
  { food: "1 banana, 10 almonds", kcal: 200, p: 6, c: 27, f: 9 },
  { food: "1 apple, 1 string cheese", kcal: 195, p: 8, c: 24, f: 7 },
  { food: "Greek yogurt (100g), 1 tsp honey", kcal: 200, p: 10, c: 22, f: 7 },
  { food: "Mixed nuts (25g), 2 dates", kcal: 210, p: 6, c: 24, f: 11 },
  { food: "1 orange, 8 walnuts", kcal: 200, p: 5, c: 26, f: 10 },
  { food: "1 boiled egg, 1 piece of fruit", kcal: 195, p: 9, c: 22, f: 7 },
  { food: "2 rice cakes, 1 tbsp peanut butter", kcal: 205, p: 7, c: 26, f: 9 },
  { food: "Small smoothie: milk, banana", kcal: 200, p: 8, c: 28, f: 5 },
  { food: "Carrot sticks, 2 tbsp hummus", kcal: 190, p: 6, c: 22, f: 8 },
  { food: "Small handful dried fruit & nut mix", kcal: 205, p: 5, c: 25, f: 10 },
];

// 10 cycling afternoon snacks (~250 kcal / 12p / 30c / 8f)
const afternoonSnacks = [
  { food: "Greek yogurt (150g), granola", kcal: 250, p: 14, c: 30, f: 8 },
  { food: "Whole-wheat toast, peanut butter", kcal: 255, p: 10, c: 32, f: 10 },
  { food: "Cottage cheese, fruit", kcal: 240, p: 16, c: 26, f: 6 },
  { food: "Hummus, whole-wheat pita", kcal: 245, p: 10, c: 32, f: 8 },
  { food: "Trail mix: nuts and dried fruit", kcal: 255, p: 8, c: 28, f: 12 },
  { food: "2 boiled eggs, 1 piece of fruit", kcal: 245, p: 15, c: 24, f: 9 },
  { food: "Cheese, whole-wheat crackers", kcal: 250, p: 12, c: 28, f: 10 },
  { food: "Banana, 1 tbsp peanut butter", kcal: 250, p: 8, c: 34, f: 9 },
  { food: "Yogurt, mixed berries, nuts", kcal: 245, p: 13, c: 28, f: 8 },
  { food: "Roasted chickpeas, fruit", kcal: 250, p: 11, c: 32, f: 6 },
];

// 10 cycling optional evening snacks (~180 kcal / 10p / 18c / 7f)
const eveningSnacks = [
  { food: "Small bowl Greek yogurt", kcal: 175, p: 12, c: 15, f: 6 },
  { food: "Handful almonds (15g)", kcal: 180, p: 6, c: 6, f: 15 },
  { food: "Glass of milk, 2 dates", kcal: 185, p: 8, c: 26, f: 4 },
  { food: "Cottage cheese (100g)", kcal: 175, p: 14, c: 6, f: 8 },
  { food: "1 boiled egg", kcal: 155, p: 13, c: 1, f: 11 },
  { food: "Small apple, 1 tsp peanut butter", kcal: 175, p: 3, c: 27, f: 6 },
  { food: "Herbal tea, 2 walnuts", kcal: 165, p: 3, c: 5, f: 15 },
  { food: "Warm milk with cinnamon", kcal: 170, p: 8, c: 20, f: 6 },
  { food: "Small handful mixed nuts", kcal: 185, p: 5, c: 8, f: 15 },
  { food: "Yogurt with honey (small)", kcal: 180, p: 9, c: 24, f: 5 },
];

const weekThemes = [
  "Foundation — simple home-cooked staples",
  "Moroccan variety — more local dishes",
  "Eating-out smart — better choices outside",
  "Consolidation — steady habits before September",
];

const weeks = Array.from({ length: 4 }, (_, w) => ({
  id: w + 1,
  theme: weekThemes[w],
  days: Array.from({ length: 7 }, (_, d) => {
    const g = w * 7 + d;
    return {
      day: DAY_NAMES[d],
      meals: {
        Breakfast: breakfasts[g],
        "Morning Snack": morningSnacks[g % 10],
        Lunch: lunches[g],
        "Afternoon Snack": afternoonSnacks[g % 10],
        Dinner: dinners[g],
        "Evening Snack (optional)": eveningSnacks[g % 10],
      },
    };
  }),
}));

const groceryLists = [
  {
    Proteins: ["Eggs (18)", "Chicken breast (600g)", "Canned tuna (2 cans)", "Lean ground beef (300g)", "White fish fillet (300g)", "Canned chickpeas (1)", "Lentils (250g)"],
    "Grains & Carbs": ["Khobz / whole-wheat bread (2)", "Oats (500g)", "Brown rice (500g)", "Whole-wheat pasta (500g)", "Couscous (500g)"],
    "Fruits & Vegetables": ["Bananas (7)", "Oranges (7)", "Apples (5)", "Mixed salad greens", "Tomatoes", "Cucumbers", "Onions", "Peppers", "Carrots"],
    Dairy: ["Milk (2L)", "Greek yogurt (1kg)", "Laughing cow cheese (1 box)", "Cottage cheese (500g)"],
    "Fats & Nuts": ["Olive oil (500ml)", "Almonds (200g)", "Walnuts (150g)", "Peanut butter (1 jar)", "Avocados (3)"],
    Pantry: ["Honey", "Granola", "Dates", "Spices"],
  },
  {
    Proteins: ["Eggs (18)", "Chicken breast (500g)", "Beef kefta mince (300g)", "Turkey breast (300g)", "Hake or salmon (300g)", "White beans (1 can)"],
    "Grains & Carbs": ["Khobz (2)", "Quinoa (300g)", "Whole-wheat pasta (300g)", "Semolina for harcha", "Sweet potatoes (500g)"],
    "Fruits & Vegetables": ["Bananas (7)", "Oranges (7)", "Dates (250g)", "Peppers", "Tomatoes", "Green beans", "Olives (small jar)"],
    Dairy: ["Milk (2L)", "Greek yogurt (1kg)", "Cheese (feta or laughing cow)"],
    "Fats & Nuts": ["Argan or olive oil (300ml)", "Walnuts (150g)", "Almonds (150g)"],
    Pantry: ["Honey", "Fresh orange juice ingredients", "Tea/spices"],
  },
  {
    Proteins: ["Eggs (14)", "Chicken breast (500g)", "Shawarma or grilled chicken (eating out, 2x)", "Tuna (2 cans)", "Fava beans for bissara (200g)"],
    "Grains & Carbs": ["Whole-wheat bread (2)", "Oats (400g)", "Couscous (400g)", "Whole-wheat pita (1 pack)"],
    "Fruits & Vegetables": ["Bananas (7)", "Oranges (7)", "Apples (5)", "Avocados (2)", "Cucumbers", "Tomatoes", "Mixed berries"],
    Dairy: ["Milk (1.5L)", "Greek yogurt (1kg)", "Cottage cheese (500g)"],
    "Fats & Nuts": ["Olive oil (400ml)", "Hummus (1 tub)", "Almonds (150g)"],
    Pantry: ["Honey", "Chia seeds (small pack)", "Granola"],
  },
  {
    Proteins: ["Eggs (18)", "Chicken breast (600g)", "Turkey breast (300g)", "Kefta mince (300g)", "White fish (300g)", "Chickpeas (1 can)"],
    "Grains & Carbs": ["Khobz (2)", "Semolina for baghrir", "Quinoa (300g)", "Brown rice (400g)", "Whole-wheat crackers"],
    "Fruits & Vegetables": ["Bananas (7)", "Apples (7)", "Oranges (5)", "Zucchini", "Tomatoes", "Peppers", "Cucumbers"],
    Dairy: ["Milk (2L)", "Greek yogurt (1kg)", "Cottage cheese (500g)"],
    "Fats & Nuts": ["Olive oil (400ml)", "Walnuts (150g)", "Mixed nuts (150g)"],
    Pantry: ["Honey", "Cinnamon", "Granola"],
  },
];

/* ---------------------------------------------------------------
   USERS — add more people here later, each with their own program
--------------------------------------------------------------- */

const USERS = {
  Medamine_tifernine: {
    code: "MA@tifernine",
    name: "Mohamed Amine Tifernine",
    weeks,
    groceryLists,
  },
  // Add future clients like this:
  // someusername: { code: "TheirCode123", name: "Full Name", weeks: theirWeeks, groceryLists: theirGroceryLists },
};

/* ---------------------------------------------------------------
   HELPERS
--------------------------------------------------------------- */

// Portion scale — bumps every meal ~15% to target a 2–3 kg gain instead of 1–2 kg
const PORTION_SCALE = 1.15;

const scaleMeal = (m) => ({
  food: m.food,
  kcal: Math.round(m.kcal * PORTION_SCALE),
  p: Math.round(m.p * PORTION_SCALE),
  c: Math.round(m.c * PORTION_SCALE),
  f: Math.round(m.f * PORTION_SCALE),
});

const sumDay = (meals) =>
  Object.values(meals).reduce((acc, raw) => {
    const m = scaleMeal(raw);
    return { kcal: acc.kcal + m.kcal, p: acc.p + m.p, c: acc.c + m.c, f: acc.f + m.f };
  }, { kcal: 0, p: 0, c: 0, f: 0 });

const slotId = (slot) => slot.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const PIE_COLORS = ["#FF4F00", "#111111", "#B3B3B3"];

/* ---------------------------------------------------------------
   COMPONENT
--------------------------------------------------------------- */

function Dashboard({ user, onLogout }) {
  const { weeks, groceryLists, name } = user;
  const [tab, setTab] = useState("overview"); // overview | 1 | 2 | 3 | 4
  const [dayIdx, setDayIdx] = useState(0);

  const activeWeek = tab !== "overview" ? weeks[tab - 1] : null;
  const activeDay = activeWeek ? activeWeek.days[dayIdx] : null;
  const dayTotals = activeDay ? sumDay(activeDay.meals) : null;

  const avgMacros = useMemo(() => {
    let p = 0, c = 0, f = 0, kcal = 0, n = 0;
    weeks.forEach((w) =>
      w.days.forEach((d) => {
        const t = sumDay(d.meals);
        p += t.p; c += t.c; f += t.f; kcal += t.kcal; n += 1;
      })
    );
    return { p: p / n, c: c / n, f: f / n, kcal: kcal / n };
  }, [weeks]);

  const pieData = [
    { name: "Protein", value: Math.round(avgMacros.p * 4) },
    { name: "Carbs", value: Math.round(avgMacros.c * 4) },
    { name: "Fat", value: Math.round(avgMacros.f * 9) },
  ];

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F7F7F8", minHeight: "100vh", width: "100%", color: "#111111", colorScheme: "light" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #D8D8DA", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontSize: 12, letterSpacing: 1, color: "#FF4F00", fontWeight: 700, marginBottom: 6 }}>
              1-MONTH NUTRITION PLAN
            </div>
            <button
              onClick={onLogout}
              style={{ border: "1px solid #D8D8DA", background: "#FFF", color: "#888", fontSize: 12, padding: "6px 12px", cursor: "pointer" }}
            >
              Log out
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 34, margin: 0, fontWeight: 700, letterSpacing: -0.5 }}>
                Lean Gain — Pre-Gym Reset
              </h1>
              <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                Prepared for <b style={{ color: "#111" }}>{name}</b>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, fontVariantNumeric: "tabular-nums", fontSize: 13, color: "#555" }}>
              <div><b style={{ color: "#111" }}>23</b> yrs</div>
              <div><b style={{ color: "#111" }}>178</b> cm</div>
              <div><b style={{ color: "#111" }}>67</b> kg → <b style={{ color: "#FF4F00" }}>69–70</b> kg</div>
            </div>
          </div>
        </div>
        {/* Nav */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px", display: "flex", gap: 4, overflowX: "auto" }}>
          {[
            { id: "overview", label: "Overview" },
            { id: 1, label: "Week 1" },
            { id: 2, label: "Week 2" },
            { id: 3, label: "Week 3" },
            { id: 4, label: "Week 4" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setDayIdx(0); }}
              style={{
                padding: "10px 16px",
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                borderBottom: tab === t.id ? "2px solid #FF4F00" : "2px solid transparent",
                background: "transparent",
                color: tab === t.id ? "#111" : "#888",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px" }}>
        {tab === "overview" ? (
          <Overview pieData={pieData} avgMacros={avgMacros} setTab={setTab} />
        ) : (
          <WeekView week={activeWeek} dayIdx={dayIdx} setDayIdx={setDayIdx} day={activeDay} totals={dayTotals} grocery={groceryLists[tab - 1]} />
        )}
      </div>


      <div style={{ borderTop: "1px solid #D8D8DA", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "#888" }}>Prepared by</span>
          <span style={{ fontFamily: "'Brush Script MT', cursive", fontSize: 26, color: "#111" }}>Oukabli Safa</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   LOGIN
--------------------------------------------------------------- */

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const user = USERS[username.trim()];
    if (user && user.code === code) {
      setError("");
      onLogin(username.trim());
    } else {
      setError("Incorrect username or code.");
    }
  };

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F7F7F8", minHeight: "100vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", colorScheme: "light" }}>
      <form onSubmit={submit} style={{ background: "#FFFFFF", border: "1px solid #D8D8DA", padding: 32, width: 320 }}>
        <div style={{ fontSize: 11, letterSpacing: 1, color: "#FF4F00", fontWeight: 700, marginBottom: 6 }}>
          1-MONTH NUTRITION PLAN
        </div>
        <h1 style={{ fontSize: 22, margin: "0 0 24px", fontWeight: 700, color: "#111" }}>Sign in to your plan</h1>

        <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoCapitalize="off"
          autoCorrect="off"
          style={{ width: "100%", padding: "10px 12px", border: "1px solid #D8D8DA", fontSize: 14, marginBottom: 16, boxSizing: "border-box" }}
        />

        <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>Code</label>
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ width: "100%", padding: "10px 12px", border: "1px solid #D8D8DA", fontSize: 14, marginBottom: 16, boxSizing: "border-box" }}
        />

        {error && <div style={{ color: "#D0021B", fontSize: 12, marginBottom: 12 }}>{error}</div>}

        <button
          type="submit"
          style={{ width: "100%", padding: "12px", background: "#FF4F00", color: "#FFF", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
        >
          Enter
        </button>
      </form>
    </div>
  );
}

/* ---------------------------------------------------------------
   APP — login gate, then hands off to the signed-in user's dashboard
--------------------------------------------------------------- */

export default function App() {
  const [username, setUsername] = useState(() => localStorage.getItem("nutrition_user") || "");

  const handleLogin = (u) => {
    localStorage.setItem("nutrition_user", u);
    setUsername(u);
  };

  const handleLogout = () => {
    localStorage.removeItem("nutrition_user");
    setUsername("");
  };

  const user = USERS[username];

  if (!user) return <Login onLogin={handleLogin} />;
  return <Dashboard user={user} onLogout={handleLogout} />;
}

/* ---------------------------------------------------------------
   OVERVIEW TAB

--------------------------------------------------------------- */

function Overview({ pieData, avgMacros, setTab }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
      <div style={{ display: "grid", gap: 20 }}>
        <Card>
          <SectionLabel>Daily Target</SectionLabel>
          <div style={{ display: "flex", gap: 28, marginTop: 12, flexWrap: "wrap" }}>
            <Stat icon={<Flame size={16} />} label="Calories" value={Math.round(avgMacros.kcal)} unit="kcal" />
            <Stat icon={<Beef size={16} />} label="Protein" value={Math.round(avgMacros.p)} unit="g" />
            <Stat icon={<Wheat size={16} />} label="Carbs" value={Math.round(avgMacros.c)} unit="g" />
            <Stat icon={<Nut size={16} />} label="Fat" value={Math.round(avgMacros.f)} unit="g" />
          </div>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginTop: 16 }}>
            This is roughly 600–700 kcal above your maintenance level — larger than a typical lean-gain surplus,
            built specifically to land 2–3 kg gain over the month. Protein sits at about 2 g per kg body weight,
            high enough to keep the gain mostly lean tissue rather than pure fat, even without training yet.
          </p>
        </Card>

        <Card>
          <SectionLabel>Why This Plan Works</SectionLabel>
          <ul style={{ fontSize: 13, color: "#333", lineHeight: 1.8, paddingLeft: 18, margin: "12px 0 0" }}>
            <li>Deliberate surplus, still mostly-lean — sized for 2–3 kg over the month, not a fast bulk.</li>
            <li>Protein at every meal supports muscle retention/building even without gym work.</li>
            <li>Home-cooked lunches and dinners replace most fast food, cutting hidden sugar and oil.</li>
            <li>Eating-out days include smarter swaps (grilled instead of fried, salad instead of fries).</li>
            <li>Consistent meal timing (6 slots/day) prevents the extreme hunger that leads to junk snacking.</li>
          </ul>
        </Card>

        <Card accent>
          <SectionLabel light>Starting the Gym in September</SectionLabel>
          <ul style={{ fontSize: 13, color: "#fff", lineHeight: 1.8, paddingLeft: 18, margin: "12px 0 0", opacity: 0.9 }}>
            <li>Raise calories another 200–300 kcal/day once training starts (~2900–3000 kcal).</li>
            <li>Push protein to 1.8–2.2 g/kg bodyweight (~120–150g), split across meals.</li>
            <li>Add a post-workout meal or shake within ~2 hours of training (protein + carbs).</li>
            <li>Increase carbs specifically around training days for energy and recovery.</li>
            <li>Raise water intake to 3–3.5 L/day to match increased activity.</li>
          </ul>
        </Card>
      </div>

      <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
        <Card>
          <SectionLabel>Macro Split (avg. day)</SectionLabel>
          <div style={{ height: 200 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 12, marginTop: -8 }}>
            {pieData.map((d, i) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, background: PIE_COLORS[i], display: "inline-block" }} />
                {d.name}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionLabel>Hydration</SectionLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
            <Droplet size={20} color="#FF4F00" />
            <div style={{ fontSize: 28, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>2.5 L</div>
            <div style={{ fontSize: 12, color: "#888" }}>target / day</div>
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{ flex: 1, height: 20, background: i < 6 ? "#FF4F00" : "#E5E5E5" }} />
            ))}
          </div>
          <p style={{ fontSize: 12, color: "#666", marginTop: 10, lineHeight: 1.6 }}>
            Currently ~1.5 L/day. Add one glass with each meal and one between meals to reach 2.5 L — rising to
            3–3.5 L once gym sessions start in September.
          </p>
        </Card>

        <Card>
          <SectionLabel>Meal Rhythm</SectionLabel>
          <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13 }}>
            {["Breakfast", "Morning Snack", "Lunch", "Afternoon Snack", "Dinner", "Evening Snack (optional)"].map((m) => (
              <div
                key={m}
                onClick={() => {
                  setTab(1);
                  setTimeout(() => {
                    document.getElementById(slotId(m))?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 80);
                }}
                style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #EEE", paddingBottom: 6, cursor: "pointer" }}
              >
                <span style={{ color: "#333" }}>{m}</span>
                <ChevronRight size={14} color="#BBB" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   WEEK TAB
--------------------------------------------------------------- */

function WeekView({ week, dayIdx, setDayIdx, day, totals, grocery }) {
  return (
    <div>
      <Card style={{ marginBottom: 20 }}>
        <SectionLabel>Week {week.id} Focus</SectionLabel>
        <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>{week.theme}</div>
      </Card>

      {/* Day pills */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 20 }}>
        {week.days.map((d, i) => (
          <button
            key={d.day}
            onClick={() => setDayIdx(i)}
            style={{
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 600,
              border: i === dayIdx ? "1px solid #FF4F00" : "1px solid #D8D8DA",
              background: i === dayIdx ? "#FF4F00" : "#FFF",
              color: i === dayIdx ? "#FFF" : "#333",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {d.day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Daily totals bar */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <SectionLabel>{day.day} — Daily Total</SectionLabel>
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
              {totals.kcal} <span style={{ fontSize: 14, fontWeight: 400, color: "#888" }}>kcal</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, fontVariantNumeric: "tabular-nums" }}>
            <MiniStat label="Protein" value={totals.p} color="#FF4F00" />
            <MiniStat label="Carbs" value={totals.c} color="#111" />
            <MiniStat label="Fat" value={totals.f} color="#B3B3B3" />
          </div>
        </div>
        <div style={{ display: "flex", height: 8, marginTop: 14, borderRadius: 0, overflow: "hidden" }}>
          <div style={{ width: `${(totals.p * 4 / totals.kcal) * 100}%`, background: "#FF4F00" }} />
          <div style={{ width: `${(totals.c * 4 / totals.kcal) * 100}%`, background: "#111" }} />
          <div style={{ width: `${(totals.f * 9 / totals.kcal) * 100}%`, background: "#B3B3B3" }} />
        </div>
      </Card>

      {/* Meal cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 24 }}>
        {Object.entries(day.meals).map(([slot, raw]) => {
          const m = scaleMeal(raw);
          return (
            <Card key={slot} id={slotId(slot)}>
              <SectionLabel>{slot}</SectionLabel>
              <div style={{ fontSize: 14, color: "#222", lineHeight: 1.5, margin: "8px 0 4px" }}>{m.food}</div>
              <div style={{ fontSize: 11, color: "#FF4F00", marginBottom: 8 }}>Portion increased ~15% for the 2–3 kg goal</div>
              <div style={{ display: "flex", gap: 14, fontSize: 12, color: "#666", fontVariantNumeric: "tabular-nums", borderTop: "1px solid #EEE", paddingTop: 10 }}>
                <span><b style={{ color: "#111" }}>{m.kcal}</b> kcal</span>
                <span><b style={{ color: "#111" }}>{m.p}</b>g P</span>
                <span><b style={{ color: "#111" }}>{m.c}</b>g C</span>
                <span><b style={{ color: "#111" }}>{m.f}</b>g F</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Grocery list */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ShoppingCart size={16} color="#FF4F00" />
          <SectionLabel>Week {week.id} Grocery List</SectionLabel>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 14 }}>
          {Object.entries(grocery).map(([cat, items]) => (
            <div key={cat}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#FF4F00", marginBottom: 6 }}>{cat}</div>
              <ul style={{ fontSize: 13, color: "#333", lineHeight: 1.7, paddingLeft: 16, margin: 0 }}>
                {items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------
   PRIMITIVES
--------------------------------------------------------------- */

function Card({ children, accent, style, id }) {
  return (
    <div
      id={id}
      style={{
        background: accent ? "#111111" : "#FFFFFF",
        border: accent ? "none" : "1px solid #D8D8DA",
        padding: 20,
        scrollMarginTop: 100,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children, light }) {
  return (
    <div style={{ fontSize: 11, letterSpacing: 1, fontWeight: 700, color: light ? "#FF4F00" : "#888", textTransform: "uppercase" }}>
      {children}
    </div>
  );
}

function Stat({ icon, label, value, unit }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#FF4F00" }}>
        {icon}
        <span style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
        {value} <span style={{ fontSize: 12, fontWeight: 400, color: "#888" }}>{unit}</span>
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div style={{ textAlign: "right" }}>
      <div style={{ fontSize: 10, color: "#888", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color }}>{value}g</div>
    </div>
  );
}