import { useEffect, useState } from "react";
import {
  Check,
  Clock,
  CoinVertical,
  Heart,
  Leaf,
  Lightbulb,
  PlusCircle,
  X,
} from "@phosphor-icons/react";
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
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[var(--accent)]">
                  {mealTypeLabels[recipe.mealType]} - {recipe.difficulty}
                </p>
                <h3
                  id="recipe-modal-title"
                  className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                >
                  {recipe.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(recipe.id)}
                  aria-label={isFavorite ? "Bỏ khỏi món yêu thích" : "Lưu vào món yêu thích"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)]"
                >
                  <Heart
                    size={17}
                    weight={isFavorite ? "fill" : "regular"}
                    className={isFavorite ? "text-[#D9534F]" : "text-[var(--text-secondary)]"}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng công thức"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:opacity-80"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
              <img
                src={recipe.image}
                alt={recipe.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-page)] px-3 py-1.5 text-[var(--text-primary)]">
                <Clock size={14} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                <span className="tabular-nums">{recipe.prepMinutes} phút chuẩn bị</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-page)] px-3 py-1.5 text-[var(--text-primary)]">
                <CoinVertical
                  size={14}
                  weight="bold"
                  className="text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">Ước tính {formatVnd(recipe.costVnd)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sage-soft)] px-3 py-1.5 text-[var(--accent)]">
                <Leaf size={14} weight="bold" aria-hidden="true" />
                <span>{recipe.nutritionGroup}</span>
              </span>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                Nguyên liệu quen thuộc
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {recipe.ingredients.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                3 bước chế biến nhanh
              </h4>
              <ol className="mt-2.5 space-y-2.5">
                {recipe.quickSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-ink)]">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)]/60 p-4">
              <div className="flex items-start gap-2.5">
                <Lightbulb
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  <span className="font-bold">Mẹo tận dụng nguyên liệu: </span>
                  {recipe.reuseTip}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => {
                  onAssignToDay(activeDay, recipe.mealType, recipe.id);
                  setAddedNotice(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta-warm)] px-5 py-2.5 text-xs font-bold text-[var(--cta-warm-ink)] hover:bg-[var(--cta-warm-hover)]"
              >
                {addedNotice ? (
                  <>
                    <Check size={15} weight="bold" aria-hidden="true" />
                    <span>Đã thêm vào Ngày {activeDay}</span>
                  </>
                ) : (
                  <>
                    <PlusCircle size={15} weight="bold" aria-hidden="true" />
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
