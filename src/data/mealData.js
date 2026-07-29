/* ---------------------------------------------------------------
   DATA — meal plan content
--------------------------------------------------------------- */

export const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// 28 unique breakfasts (~550 kcal / 25p / 65c / 20f)
export const breakfasts = [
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
export const lunches = [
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
export const dinners = [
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
export const morningSnacks = [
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
export const afternoonSnacks = [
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
export const eveningSnacks = [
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

export const weekThemes = [
  "Foundation — simple home-cooked staples",
  "Moroccan variety — more local dishes",
  "Eating-out smart — better choices outside",
  "Consolidation — steady habits before September",
];

export const groceryLists = [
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
   BUILDERS — `offset` lets different users get different-looking
   4-week plans while drawing from the same underlying meal pool.
--------------------------------------------------------------- */

export function buildWeeks(offset = 0) {
  return Array.from({ length: 4 }, (_, w) => ({
    id: w + 1,
    theme: weekThemes[w],
    days: Array.from({ length: 7 }, (_, d) => {
      const g = (w * 7 + d + offset) % 28;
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
}

export function rotateGroceryLists(offset = 0) {
  const r = offset % groceryLists.length;
  return [...groceryLists.slice(r), ...groceryLists.slice(0, r)];
}
