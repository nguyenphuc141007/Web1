import {
  ArrowCounterClockwise,
  CalendarBlank,
  CaretLeft,
  CaretRight,
  Clock,
  Heart,
  Moon,
  ShoppingCart,
  Sun,
  SunHorizon,
} from "@phosphor-icons/react";
import {
  formatVnd,
  getRecipeById,
  MealType,
  mealTypeLabels,
  Recipe,
  recipeCatalog,
  thirtyDayDefaultPlan,
  weekOptions,
} from "../data/menuData";
import { getSlotKey } from "../hooks/useMealPlannerStorage";
import { trackEvent } from "../utils/analytics";

interface MenuExplorerSectionProps {
  selectedWeek: 1 | 2 | 3 | 4;
  activeDay: number;
  onSelectWeek: (week: 1 | 2 | 3 | 4) => void;
  onSelectDay: (day: number) => void;
  customPlan: Record<string, string>;
  favorites: string[];
  onCustomizeMeal: (day: number, mealType: MealType, recipeId: string) => void;
  onResetDayPlan: (day: number) => void;
  onToggleFavorite: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenShoppingList: () => void;
}

const mealBadgeStyle: Record<
  MealType,
  { bg: string; text: string; icon: typeof SunHorizon }
> = {
  sang: {
    bg: "bg-[#FFF0D6] dark:bg-[#3B2E1A]",
    text: "text-[#8A5200] dark:text-[#F5AD52]",
    icon: SunHorizon,
  },
  trua: {
    bg: "bg-[#E2EFE2] dark:bg-[#1E3626]",
    text: "text-[#285C40] dark:text-[#88B68B]",
    icon: Sun,
  },
  toi: {
    bg: "bg-[#E6EAF4] dark:bg-[#222B3B]",
    text: "text-[#2D4068] dark:text-[#B4C4E8]",
    icon: Moon,
  },
};

export function MenuExplorerSection({
  selectedWeek,
  activeDay,
  onSelectWeek,
  onSelectDay,
  customPlan,
  favorites,
  onCustomizeMeal,
  onResetDayPlan,
  onToggleFavorite,
  onOpenRecipe,
  onOpenShoppingList,
}: MenuExplorerSectionProps) {
  const weekDays = thirtyDayDefaultPlan.filter((d) => d.week === selectedWeek);
  const currentDaySlot =
    thirtyDayDefaultPlan.find((d) => d.day === activeDay) ?? weekDays[0] ?? thirtyDayDefaultPlan[0];

  const handleWeekChange = (week: 1 | 2 | 3 | 4) => {
    onSelectWeek(week);
    const firstOfWeek = thirtyDayDefaultPlan.find((d) => d.week === week);
    if (firstOfWeek) {
      onSelectDay(firstOfWeek.day);
    }
    trackEvent("open_30_day_menu", { source: `week_${week}` });
  };

  const handlePrevDay = () => {
    const prev = currentDaySlot.day <= 1 ? 30 : currentDaySlot.day - 1;
    const prevSlot = thirtyDayDefaultPlan.find((d) => d.day === prev);
    if (prevSlot) {
      onSelectWeek(prevSlot.week);
      onSelectDay(prevSlot.day);
    }
  };

  const handleNextDay = () => {
    const next = currentDaySlot.day >= 30 ? 1 : currentDaySlot.day + 1;
    const nextSlot = thirtyDayDefaultPlan.find((d) => d.day === next);
    if (nextSlot) {
      onSelectWeek(nextSlot.week);
      onSelectDay(nextSlot.day);
    }
  };

  const mealTypes: MealType[] = ["sang", "trua", "toi"];
  const resolvedMeals = mealTypes.map((type) => {
    const customId = customPlan[getSlotKey(currentDaySlot.day, type)];
    const recipeId = customId ?? currentDaySlot.defaultRecipeIds[type];
    return {
      mealType: type,
      recipe: getRecipeById(recipeId),
      isCustomized: Boolean(customId && customId !== currentDaySlot.defaultRecipeIds[type]),
    };
  });

  const hasCustomDay = resolvedMeals.some((item) => item.isCustomized);
  const totalDayCost = resolvedMeals.reduce((sum, item) => sum + item.recipe.costVnd, 0);

  return (
    <section
      id="thuc-don"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <CalendarBlank
              size={26}
              weight="duotone"
              className="text-[var(--accent)]"
              aria-hidden="true"
            />
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Thực đơn 30 ngày
            </h2>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
            Gợi ý thực đơn đủ 3 bữa, đơn giản, tiết kiệm và dễ thực hiện. Bạn có thể tùy chỉnh đổi món cho từng ngày và tự động lưu vào trình duyệt.
          </p>
        </div>

        <div className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 sm:p-6">
          {/* Week 1 - Week 4 Segmented Row matching mockup */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {weekOptions.map((option) => {
              const isActive = selectedWeek === option.week;
              return (
                <button
                  key={option.week}
                  type="button"
                  onClick={() => handleWeekChange(option.week)}
                  className={`rounded-xl border px-4 py-2.5 text-center text-sm font-bold transition-colors ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-sage-soft)]"
                  }`}
                >
                  {option.label}
                  <span className="ml-1.5 text-xs font-normal opacity-80">
                    ({option.rangeLabel})
                  </span>
                </button>
              );
            })}
          </div>

          {/* T2-CN Day Strip with Prev/Next arrows matching mockup */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevDay}
              aria-label="Ngày trước"
              className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-tint)]"
            >
              <CaretLeft size={18} weight="bold" aria-hidden="true" />
            </button>

            <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
              {weekDays.map((slot) => {
                const isSelected = slot.day === currentDaySlot.day;
                return (
                  <button
                    key={slot.day}
                    type="button"
                    onClick={() => onSelectDay(slot.day)}
                    className={`min-w-[74px] flex-1 rounded-xl border px-3 py-2 text-center transition-colors ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-sage-soft)]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{slot.weekdayCode}</span>
                    <span className="mt-0.5 block tabular-nums text-[11px] opacity-85">
                      {slot.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNextDay}
              aria-label="Ngày tiếp theo"
              className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-tint)]"
            >
              <CaretRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>

          {/* Action header: Thực đơn - Ngày X + Danh sách mua sắm */}
          <div className="mt-6 flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                Thực đơn - {currentDaySlot.label}
              </h3>
              <span className="tabular-nums rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                Ước tính {formatVnd(totalDayCost)}/ngày
              </span>
              {hasCustomDay && (
                <button
                  type="button"
                  onClick={() => onResetDayPlan(currentDaySlot.day)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <ArrowCounterClockwise size={13} weight="bold" aria-hidden="true" />
                  <span>Khôi phục mặc định</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                trackEvent("open_shopping_list", { source: "day_planner", day: currentDaySlot.day });
                onOpenShoppingList();
              }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--accent)] transition-colors hover:bg-[var(--bg-sage-soft)]"
            >
              <ShoppingCart size={16} weight="bold" aria-hidden="true" />
              <span>Danh sách mua sắm</span>
            </button>
          </div>

          {/* 3 Meal Cards for Selected Day */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {resolvedMeals.map(({ mealType, recipe, isCustomized }) => {
              const badge = mealBadgeStyle[mealType];
              const MealIcon = badge.icon;
              const isFav = favorites.includes(recipe.id);
              const alternatives = recipeCatalog.filter((item) => item.mealType === mealType);

              return (
                <article
                  key={`${currentDaySlot.day}-${mealType}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${badge.bg} ${badge.text}`}
                      >
                        <MealIcon size={14} weight="fill" aria-hidden="true" />
                        <span>{mealTypeLabels[mealType]}</span>
                      </span>
                      {isCustomized && (
                        <span className="text-[11px] font-semibold text-[var(--accent)]">
                          Đã tùy chỉnh
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(recipe.id)}
                      aria-label={isFav ? `Bỏ lưu ${recipe.name}` : `Lưu ${recipe.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)]"
                    >
                      <Heart
                        size={15}
                        weight={isFav ? "fill" : "regular"}
                        className={isFav ? "text-[#D9534F]" : "text-[var(--text-secondary)]"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="px-4">
                    <img
                      src={recipe.image}
                      alt={recipe.imageAlt}
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h4 className="text-base font-bold text-[var(--text-primary)]">
                        {recipe.name}
                      </h4>
                      <div className="mt-1.5 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock size={13} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                          <span>{recipe.prepMinutes} phút</span>
                        </span>
                        <span className="tabular-nums font-bold text-[var(--accent)]">
                          {formatVnd(recipe.costVnd)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      <div>
                        <label
                          htmlFor={`swap-${currentDaySlot.day}-${mealType}`}
                          className="block text-[11px] font-semibold text-[var(--text-secondary)]"
                        >
                          Đổi món cho {mealTypeLabels[mealType].toLowerCase()}
                        </label>
                        <select
                          id={`swap-${currentDaySlot.day}-${mealType}`}
                          value={recipe.id}
                          onChange={(e) => {
                            onCustomizeMeal(currentDaySlot.day, mealType, e.target.value);
                            trackEvent("customize_meal", {
                              day: currentDaySlot.day,
                              meal_type: mealType,
                              recipe_id: e.target.value,
                            });
                          }}
                          className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                        >
                          {alternatives.map((alt) => (
                            <option key={alt.id} value={alt.id}>
                              {alt.name} ({alt.prepMinutes}p - {formatVnd(alt.costVnd)})
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe)}
                        className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-sage-soft)]"
                      >
                        Xem công thức
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
