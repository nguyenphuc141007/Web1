import {
  ArrowCounterClockwise,
  ArrowRight,
  CaretLeft,
  CaretRight,
  Heart,
  ShoppingCart,
} from "./Icons";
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
    <section id="thuc-don" className="bg-[#d8e5d6] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[14px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
            LẬP KẾ HOẠCH 30 NGÀY
          </p>
          <h2 className="font-display mt-2 text-4xl leading-[0.9] text-[#0e150e] sm:text-[56px]">
            Thực đơn 30 ngày
          </h2>
        </div>

        {/* Signature Sweetgreen Oversized Text-Only Category Tabs with Dot Indicator */}
        <div
          role="tablist"
          aria-label="Chọn tuần thực đơn"
          className="mt-10 flex flex-wrap items-start gap-8 sm:gap-10"
        >
          {weekOptions.map((option) => {
            const isActive = selectedWeek === option.week;
            return (
              <button
                key={option.week}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleWeekChange(option.week)}
                className="flex cursor-pointer flex-col items-center text-left transition-opacity hover:opacity-75"
              >
                <span className="font-display text-3xl leading-[1.0] text-[#0e150e] sm:text-[40px]">
                  {option.label}
                </span>
                <span className="mt-1 text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                  {option.rangeLabel}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2 h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-[#0e150e]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* T2-CN Day Pill Strip */}
        <div className="mt-8 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrevDay}
            aria-label="Ngày trước"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0e150e]/25 bg-[#f4f3e7]/80 text-[#0e150e] hover:border-[#00473c]"
          >
            <CaretLeft size={17} weight="bold" aria-hidden="true" />
          </button>

          <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
            {weekDays.map((slot) => {
              const isSelected = slot.day === currentDaySlot.day;
              return (
                <button
                  key={slot.day}
                  type="button"
                  onClick={() => onSelectDay(slot.day)}
                  className={`min-w-[78px] flex-1 cursor-pointer rounded-full px-3.5 py-2 text-center transition-colors ${
                    isSelected
                      ? "bg-[#00473c] text-[#f4f3e7]"
                      : "border border-[#0e150e]/20 bg-[#f4f3e7]/80 text-[#0e150e] hover:border-[#00473c]"
                  }`}
                >
                  <span className="block text-[12px] font-bold tracking-[0.04em] uppercase">
                    {slot.weekdayCode}
                  </span>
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
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0e150e]/25 bg-[#f4f3e7]/80 text-[#0e150e] hover:border-[#00473c]"
          >
            <CaretRight size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Day Action Header */}
        <div className="mt-8 flex flex-col gap-4 border-b border-[#0e150e]/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-4">
            <h3 className="font-display text-3xl leading-[1.0] text-[#0e150e]">
              Thực đơn - {currentDaySlot.label}
            </h3>
            <span className="tabular-nums rounded-[20px] bg-[#e6ff55] px-3 py-1 text-[12px] font-bold tracking-[0.04em] text-[#0e150e] uppercase">
              ~{formatVnd(totalDayCost)}/NGÀY
            </span>
            {hasCustomDay && (
              <button
                type="button"
                onClick={() => onResetDayPlan(currentDaySlot.day)}
                className="ghost-link cursor-pointer !text-[14px]"
              >
                <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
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
            className="btn-forest-outline w-fit cursor-pointer"
          >
            <ShoppingCart size={15} weight="bold" aria-hidden="true" />
            <span>Danh sách mua sắm</span>
          </button>
        </div>

        {/* 3 Frameless Meal Cards */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {resolvedMeals.map(({ mealType, recipe, isCustomized }) => {
            const isFav = favorites.includes(recipe.id);
            const alternatives = recipeCatalog.filter((item) => item.mealType === mealType);

            return (
              <article key={`${currentDaySlot.day}-${mealType}`} className="flex flex-col">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onOpenRecipe(recipe)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.imageAlt}
                      className="aspect-square w-full rounded-[20px] object-cover transition-transform duration-300 hover:scale-[1.015]"
                      loading="lazy"
                    />
                  </button>

                  {isCustomized && (
                    <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-[20px] bg-[#e6ff55] px-3 py-1 text-[11px] font-bold tracking-[0.05em] text-[#0e150e] uppercase">
                      ĐÃ ĐỔI MÓN
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between pt-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
                          {mealTypeLabels[mealType]}
                        </p>
                        <h4 className="mt-1 text-[20px] font-bold leading-[1.2] text-[#0e150e]">
                          {recipe.name}
                        </h4>
                        <p className="mt-1.5 tabular-nums text-[15px] text-[#555555]">
                          {recipe.prepMinutes} phút - {formatVnd(recipe.costVnd)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(recipe.id)}
                        aria-label={isFav ? `Bỏ lưu ${recipe.name}` : `Lưu ${recipe.name}`}
                        className="mt-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0e150e]/20 bg-[#f4f3e7]/70 text-[#0e150e]"
                      >
                        <Heart
                          size={15}
                          weight={isFav ? "fill" : "regular"}
                          className={isFav ? "text-[#00473c]" : "text-[#0e150e]"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor={`swap-${currentDaySlot.day}-${mealType}`}
                        className="block text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase"
                      >
                        Đổi món {mealTypeLabels[mealType].toLowerCase()}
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
                        className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/45 bg-[#f4f3e7] px-3 py-2 text-[14px] text-[#0e150e]"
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
                      className="ghost-link cursor-pointer"
                    >
                      <span>Xem công thức</span>
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
