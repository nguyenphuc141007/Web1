import { useEffect, useState } from "react";
import { formatVnd, MealType, mealTypeLabels, Recipe } from "../data/menuData";
import { Check, Clock, CoinVertical, Heart, Lightbulb, ShoppingCart, X } from "./Icons";

interface RecipeModalProps {
  recipe: Recipe | null;
  activeDay: number;
  isFavorite: boolean;
  inShoppingList: boolean;
  onToggleFavorite: (recipeId: string) => void;
  onToggleShoppingRecipe: (recipeId: string) => void;
  onAssignToDay: (day: number, mealType: MealType, recipeId: string) => void;
  onClose: () => void;
}

export function RecipeModal({
  recipe,
  activeDay,
  isFavorite,
  inShoppingList,
  onToggleFavorite,
  onToggleShoppingRecipe,
  onAssignToDay,
  onClose,
}: RecipeModalProps) {
  const [assignedSlot, setAssignedSlot] = useState<MealType | null>(null);

  useEffect(() => {
    if (!recipe) return;
    setAssignedSlot(null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [recipe, onClose]);

  if (!recipe) return null;

  const handleAssign = (slot: MealType) => {
    onAssignToDay(activeDay, slot, recipe.id);
    setAssignedSlot(slot);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[8px] bg-[#fbf9f6] border border-[#000000]/15 card-recipe-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.imageAlt}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1933]/85 via-[#0d1933]/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng công thức"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#ffffff] text-[#234386] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
            <div>
              <span className="inline-block px-3 py-1 rounded-[16px] bg-[#ffc400] text-[#234386] text-[10px] font-bold uppercase tracking-[0.14em] mb-1.5">
                {mealTypeLabels[recipe.mealType]} - {recipe.difficulty}
              </span>
              <h2
                id="recipe-modal-title"
                className="font-display text-3xl sm:text-4xl text-[#ffffff] leading-[1.0]"
              >
                {recipe.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? "Bỏ yêu thích" : "Lưu yêu thích"}
              className="w-10 h-10 rounded-full bg-[#ffffff] text-[#234386] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
            >
              <Heart
                size={18}
                weight={isFavorite ? "fill" : "regular"}
                className={isFavorite ? "text-[#ed7328]" : "text-[#234386]"}
              />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-[#000000]/12 py-3.5">
            <div className="flex items-center gap-2 text-xs text-[#000000]/80">
              <Clock size={16} weight="bold" className="text-[#234386]" />
              <span>Thời gian: {recipe.prepMinutes} phút</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#000000]/80 tabular-nums">
              <CoinVertical size={16} weight="bold" className="text-[#c44f0e]" />
              <span>Chi phí: ~{formatVnd(recipe.costVnd)}</span>
            </div>
            <div className="text-xs font-semibold text-[#234386]">{recipe.nutritionGroup}</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#234386] mb-3">
                Nguyên liệu (1 người)
              </h3>
              <ul className="space-y-2 text-sm text-[#000000]/85">
                {recipe.ingredients.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#c44f0e] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-7 sm:border-l sm:border-[#000000]/12 sm:pl-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#234386] mb-3">
                3 bước nấu nhanh
              </h3>
              <ol className="space-y-3 text-sm text-[#000000]/85">
                {recipe.quickSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#234386] text-[#ffffff] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-[8px] bg-[#a2d3a6]/35 border border-[#234386]/20 p-4 flex items-start gap-3">
            <Lightbulb size={18} weight="bold" className="text-[#234386] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#234386]">
                Mẹo tận dụng nguyên liệu
              </p>
              <p className="text-sm text-[#000000]/85 mt-1">{recipe.reuseTip}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#000000]/15 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#234386]">
                Chuẩn bị nấu món này:
              </p>
              <button
                type="button"
                onClick={() => onToggleShoppingRecipe(recipe.id)}
                aria-pressed={inShoppingList}
                className={`rounded-[32px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors inline-flex items-center gap-2 ${
                  inShoppingList
                    ? "bg-[#a2d3a6] text-[#234386]"
                    : "border-2 border-[#c44f0e] text-[#c44f0e] hover:bg-[#c44f0e] hover:text-[#ffffff]"
                }`}
              >
                {inShoppingList ? <Check size={14} weight="bold" /> : <ShoppingCart size={14} weight="bold" />}
                <span>
                  {inShoppingList ? "Đã có trong danh sách đi chợ" : "+ Thêm vào danh sách đi chợ"}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#234386]">
                Thêm vào Ngày {activeDay} (Thực đơn 30 ngày):
              </p>
              <div className="flex flex-wrap gap-2">
                {(["sang", "trua", "toi"] as MealType[]).map((slot) => {
                  const isDone = assignedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => handleAssign(slot)}
                      className={`rounded-[32px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                        isDone
                          ? "bg-[#a2d3a6] text-[#234386]"
                          : "bg-[#234386] text-[#ffffff] hover:opacity-90"
                      }`}
                    >
                      {isDone ? (
                        <span className="inline-flex items-center gap-1">
                          <Check size={13} weight="bold" />
                          <span>Đã gán {mealTypeLabels[slot]}</span>
                        </span>
                      ) : (
                        <span>+ {mealTypeLabels[slot]}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
