// Meal swipe rules and menu.
// SAMPLE DATA: replace with the real Molloy menu and swipe rules before launch.
// Everything the cafeteria might change lives in this file.

export type CategoryId = "entree" | "side" | "extra" | "beverage";

export interface Category {
  id: CategoryId;
  label: string;
  plural: string;
  slots: number; // how many one swipe includes
}

export interface Swap {
  from: CategoryId; // gives up one slot here...
  to: CategoryId; // ...to gain one slot here
  text: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  cost: number; // slots used (a premium side uses 2)
  premium?: boolean;
}

export const categories: Category[] = [
  { id: "entree", label: "Entree", plural: "Entrees", slots: 1 },
  { id: "side", label: "Side", plural: "Sides", slots: 2 },
  { id: "extra", label: "Extra", plural: "Extras", slots: 1 },
  { id: "beverage", label: "Drink", plural: "Drinks", slots: 1 },
];

export const swaps: Swap[] = [
  { from: "side", to: "extra", text: "1 side for 1 extra" },
  { from: "extra", to: "beverage", text: "1 extra for 1 drink" },
];

export const menu: MenuItem[] = [
  { id: "chicken-sandwich", name: "Grilled chicken sandwich", category: "entree", cost: 1 },
  { id: "burger", name: "Cheeseburger", category: "entree", cost: 1 },
  { id: "wrap", name: "Veggie wrap", category: "entree", cost: 1 },
  { id: "pasta", name: "Pasta marinara", category: "entree", cost: 1 },
  { id: "tenders", name: "Chicken tenders", category: "entree", cost: 1 },
  { id: "pizza", name: "Cheese pizza (2 slices)", category: "entree", cost: 1 },
  { id: "fries", name: "French fries", category: "side", cost: 1 },
  { id: "salad", name: "Side salad", category: "side", cost: 1 },
  { id: "fruit", name: "Fresh fruit cup", category: "side", cost: 1 },
  { id: "vegetables", name: "Steamed vegetables", category: "side", cost: 1 },
  { id: "rice", name: "Rice", category: "side", cost: 1 },
  { id: "mac", name: "Mac & cheese", category: "side", cost: 2, premium: true },
  { id: "sweet-fries", name: "Sweet potato fries", category: "side", cost: 2, premium: true },
  { id: "cookie", name: "Cookie", category: "extra", cost: 1 },
  { id: "chips", name: "Bag of chips", category: "extra", cost: 1 },
  { id: "yogurt", name: "Yogurt cup", category: "extra", cost: 1 },
  { id: "brownie", name: "Brownie", category: "extra", cost: 1 },
  { id: "soda", name: "Fountain soda", category: "beverage", cost: 1 },
  { id: "water", name: "Bottled water", category: "beverage", cost: 1 },
  { id: "tea", name: "Iced tea", category: "beverage", cost: 1 },
  { id: "coffee", name: "Coffee", category: "beverage", cost: 1 },
];

export type Plate = Record<string, number>; // item id -> quantity
export type Slots = Record<CategoryId, number>;

export interface PlateResult {
  used: Slots;
  capacity: Slots; // slots per category after swaps
  swapCounts: number[]; // times each swap was used, same order as `swaps`
}

export function slotsUsed(plate: Plate): Slots {
  const used: Slots = { entree: 0, side: 0, extra: 0, beverage: 0 };
  for (const item of menu) used[item.category] += item.cost * (plate[item.id] ?? 0);
  return used;
}

// Finds the fewest swaps that fit the plate on one swipe, or null if nothing fits.
export function fitPlate(plate: Plate): PlateResult | null {
  const used = slotsUsed(plate);
  const maxSwaps = categories.reduce((sum, c) => sum + c.slots, 0);
  let best: PlateResult | null = null;
  let bestTotal = Infinity;

  const tryCounts = (counts: number[]) => {
    if (counts.length < swaps.length) {
      for (let n = 0; n <= maxSwaps; n++) tryCounts([...counts, n]);
      return;
    }
    const capacity = Object.fromEntries(categories.map((c) => [c.id, c.slots])) as Slots;
    counts.forEach((n, i) => {
      capacity[swaps[i].from] -= n;
      capacity[swaps[i].to] += n;
    });
    if (categories.some((c) => capacity[c.id] < used[c.id])) return;
    const total = counts.reduce((a, b) => a + b, 0);
    if (total < bestTotal) {
      bestTotal = total;
      best = { used, capacity, swapCounts: counts };
    }
  };

  tryCounts([]);
  return best;
}

export function canAdd(plate: Plate, itemId: string): boolean {
  return fitPlate({ ...plate, [itemId]: (plate[itemId] ?? 0) + 1 }) !== null;
}
