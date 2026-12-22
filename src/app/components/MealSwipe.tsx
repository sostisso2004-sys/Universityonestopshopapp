import { ChevronLeft, Info, Minus, Plus, RefreshCw, Utensils } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { canAdd, categories, fitPlate, menu, swaps, type CategoryId, type Plate } from "../utils/mealSwipe";

export function MealSwipe() {
  const [plate, setPlate] = useState<Plate>({});
  const [filter, setFilter] = useState<CategoryId | "all">("all");

  const result = fitPlate(plate)!; // items that don't fit can't be added, so a plate always fits
  const itemCount = Object.values(plate).reduce((a, b) => a + b, 0);
  const isFull = categories.every((c) => result.used[c.id] >= result.capacity[c.id]);
  const appliedSwaps = swaps.map((swap, i) => ({ ...swap, count: result.swapCounts[i] })).filter((s) => s.count > 0);

  const change = (id: string, by: number) =>
    setPlate((current) => {
      const next = { ...current, [id]: (current[id] ?? 0) + by };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#9B1B30] to-[#7A1625] text-white px-6 pt-8 pb-6">
        <Link to="/campus" className="inline-flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">Back to Campus</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-full">
            <Utensils className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Meal Swipe Builder</h1>
            <p className="text-red-100 text-sm mt-1">See what one swipe gets you</p>
          </div>
        </div>
      </div>

      {/* Your swipe: stays visible while the menu scrolls */}
      <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">Your swipe</h2>
          {itemCount > 0 && (
            <button onClick={() => setPlate({})} className="text-sm font-medium text-[#9B1B30] py-1">
              Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((c) => {
            const used = result.used[c.id];
            const capacity = result.capacity[c.id];
            const done = used > 0 && used >= capacity;
            return (
              <div
                key={c.id}
                className={`rounded-lg border py-2 text-center ${
                  done ? "border-green-600 bg-green-50" : "border-gray-200 bg-gray-50"
                }`}
              >
                <p className="text-xs text-gray-600">{capacity === 1 ? c.label : c.plural}</p>
                <p className={`text-lg font-bold ${done ? "text-green-700" : "text-gray-900"}`}>
                  {used}/{capacity}
                </p>
              </div>
            );
          })}
        </div>
        <div aria-live="polite" className="mt-3 text-sm text-gray-600">
          {itemCount === 0 ? "Pick an entree to start." : isFull ? "Your swipe is full." : "You still have room."}
          {appliedSwaps.map((s) => (
            <span key={s.text} className="mt-1 flex items-center gap-1.5 font-medium text-[#9B1B30]">
              <RefreshCw className="w-4 h-4" />
              Swapped {s.text}
              {s.count > 1 ? ` (${s.count} times)` : ""}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 pt-4">
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-900">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>Sample menu and rules. The real Molloy menu still needs to be added.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-4">
          {[{ id: "all" as const, plural: "All" }, ...categories].map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              aria-pressed={filter === c.id}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === c.id ? "bg-[#9B1B30] text-white" : "bg-white border border-gray-200 text-gray-700"
              }`}
            >
              {c.plural}
            </button>
          ))}
        </div>
      </div>

      {/* Menu */}
      {categories
        .filter((c) => filter === "all" || filter === c.id)
        .map((c) => (
          <div key={c.id} className="px-6 pt-6">
            <h2 className="font-semibold text-gray-900 mb-3">{c.plural}</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
              {menu
                .filter((item) => item.category === c.id)
                .map((item) => {
                  const quantity = plate[item.id] ?? 0;
                  const fits = canAdd(plate, item.id);
                  return (
                    <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                      <div className="flex-1 min-w-0">
                        <p className={fits || quantity ? "text-gray-900" : "text-gray-500"}>{item.name}</p>
                        {item.premium && <p className="text-xs text-[#7A6430] mt-0.5">Premium, uses {item.cost} sides</p>}
                      </div>
                      {quantity > 0 && (
                        <>
                          <button
                            onClick={() => change(item.id, -1)}
                            aria-label={`Remove ${item.name}`}
                            className="w-10 h-10 rounded-full border border-gray-300 text-gray-700 flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-4 text-center font-semibold text-gray-900">{quantity}</span>
                        </>
                      )}
                      <button
                        onClick={() => change(item.id, 1)}
                        disabled={!fits}
                        aria-label={fits ? `Add ${item.name}` : `${item.name} doesn't fit on this swipe`}
                        className="w-10 h-10 rounded-full bg-[#9B1B30] text-white flex items-center justify-center disabled:bg-gray-200 disabled:text-gray-400"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}

      {/* Rules */}
      <div className="px-6 pt-6">
        <h2 className="font-semibold text-gray-900 mb-3">How a swipe works</h2>
        <ul className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-2 text-sm text-gray-700">
          <li>
            One swipe covers{" "}
            {categories.map((c) => `${c.slots} ${(c.slots === 1 ? c.label : c.plural).toLowerCase()}`).join(", ")}.
          </li>
          <li>A premium side counts as 2 sides.</li>
          {swaps.map((s) => (
            <li key={s.text}>You can swap {s.text}.</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
