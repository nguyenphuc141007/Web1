import { useEffect, useState } from "react";
import { Check, Clock, CoinVertical, Heart, Leaf, Lightbulb, PlusCircle, X } from "./Icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatVnd, MealType, mealTypeLabels, Recipe } from "../data/menuData";

interface RecipeModalProps {
  recipe: Recipe | null;
  activeDay: number;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: string) => void;
  onAssignToDay: (day: number, mealType: MealType, recipeId: string) => void;
  onClose: () => void;
}

export function RecipeModal({
  recipe,
  activeDay,
  isFavorite,
  onToggleFavorite,
  onAssignToDay,
  onClose,
}: RecipeModalProps) {
  const reduce = useReducedMotion();
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    setAddedNotice(false);
  }, [recipe?.id]);

  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [recipe, onClose]);

  return (
    <AnimatePresence>
      {recipe && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-modal-title"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0e150e]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="sweet-shadow relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-[#f4f3e7] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
                  {mealTypeLabels[recipe.mealType]} - {recipe.difficulty}
                </p>
                <h3
                  id="recipe-modal-title"
                  className="font-display mt-1 text-3xl leading-[0.95] text-[#0e150e]"
                >
                  {recipe.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(recipe.id)}
                  aria-label={isFavorite ? "Bỏ khỏi món yêu thích" : "Lưu vào món yêu thích"}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8c8c82]/40 bg-[#f4f3e7] text-[#0e150e]"
                >
                  <Heart
                    size={17}
                    weight={isFavorite ? "fill" : "regular"}
                    className={isFavorite ? "text-[#00473c]" : "text-[#0e150e]"}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng công thức"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#8c8c82]/40 bg-[#f4f3e7] text-[#0e150e]"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-5">
              <img
                src={recipe.image}
                alt={recipe.imageAlt}
                className="aspect-[16/9] w-full rounded-[20px] object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2 text-[12px] font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-[20px] bg-[#d8e5d6] px-3 py-1.5 text-[#0e150e]">
                <Clock size={14} weight="bold" aria-hidden="true" />
                <span className="tabular-nums">{recipe.prepMinutes} phút</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[20px] bg-[#d8e5d6] px-3 py-1.5 text-[#0e150e]">
                <CoinVertical size={14} weight="bold" aria-hidden="true" />
                <span className="tabular-nums">~{formatVnd(recipe.costVnd)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[20px] bg-[#e6ff55] px-3 py-1.5 text-[#0e150e]">
                <Leaf size={14} weight="bold" aria-hidden="true" />
                <span>{recipe.nutritionGroup}</span>
              </span>
            </div>

            <div className="mt-6">
              <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                Nguyên liệu quen thuộc
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {recipe.ingredients.map((item) => (
                  <li
                    key={item}
                    className="rounded-[8px] bg-[#e8dcc6]/70 px-3.5 py-2 text-[14px] text-[#0e150e]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                3 bước chế biến nhanh
              </h4>
              <ol className="mt-2.5 space-y-2.5">
                {recipe.quickSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[15px] text-[#0e150e]">
                    <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00473c] text-[12px] font-bold text-[#f4f3e7]">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 leading-[1.35]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-[20px] bg-[#d8e5d6] p-4">
              <div className="flex items-start gap-2.5">
                <Lightbulb
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-[#00473c]"
                  aria-hidden="true"
                />
                <p className="text-[14px] leading-[1.35] text-[#0e150e]">
                  <span className="font-bold">Mẹo tận dụng nguyên liệu: </span>
                  {recipe.reuseTip}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#8c8c82]/30 pt-5">
              <button
                type="button"
                onClick={() => {
                  onAssignToDay(activeDay, recipe.mealType, recipe.id);
                  setAddedNotice(true);
                }}
                className="btn-lime cursor-pointer"
              >
                {addedNotice ? (
                  <>
                    <Check size={16} weight="bold" aria-hidden="true" />
                    <span>Đã thêm vào Ngày {activeDay}</span>
                  </>
                ) : (
                  <>
                    <PlusCircle size={16} weight="bold" aria-hidden="true" />
                    <span>Thêm vào Thực đơn Ngày {activeDay}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
