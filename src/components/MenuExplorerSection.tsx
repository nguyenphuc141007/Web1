import { motion } from "motion/react";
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
import { IndigoDottedRule } from "./BotanicalAccents";
import { ArrowCounterClockwise, ArrowRight, Check, Clock, Heart, ShoppingCart } from "./Icons";

interface MenuExplorerSectionProps {
  selectedWeek: 1 | 2 | 3 | 4;
  activeDay: number;
  onSelectWeek: (week: 1 | 2 | 3 | 4) => void;
  onSelectDay: (day: number) => void;
  customPlan: Record<string, string>;
  favorites: string[];
  shoppingRecipeIds: string[];
  onCustomizeMeal: (day: number, mealType: MealType, recipeId: string) => void;
  onResetDayPlan: (day: number) => void;
  onToggleFavorite: (recipeId: string) => void;
  onToggleShoppingRecipe: (recipeId: string) => void;
  onAddShoppingRecipes: (recipeIds: string[]) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenShoppingList: () => void;
}

const mealTypesOrder: MealType[] = ["sang", "trua", "toi"];

export function MenuExplorerSection({
  selectedWeek,
  activeDay,
  onSelectWeek,
  onSelectDay,
  customPlan,
  favorites,
  shoppingRecipeIds,
  onCustomizeMeal,
  onResetDayPlan,
  onToggleFavorite,
  onToggleShoppingRecipe,
  onAddShoppingRecipes,
  onOpenRecipe,
  onOpenShoppingList,
}: MenuExplorerSectionProps) {
  const daysInWeek = thirtyDayDefaultPlan.filter((slot) => slot.week === selectedWeek);
  const activeDaySlot =
    thirtyDayDefaultPlan.find((slot) => slot.day === activeDay) ??
    daysInWeek[0] ??
    thirtyDayDefaultPlan[0];

  const handleSelectWeek = (week: 1 | 2 | 3 | 4) => {
    onSelectWeek(week);
    const firstDayOfWeek = thirtyDayDefaultPlan.find((d) => d.week === week);
    if (firstDayOfWeek && !daysInWeek.some((d) => d.day === activeDay)) {
      onSelectDay(firstDayOfWeek.day);
    } else if (firstDayOfWeek && firstDayOfWeek.week !== activeDaySlot.week) {
      onSelectDay(firstDayOfWeek.day);
    }
  };

  const dayMeals = mealTypesOrder.map((mealType) => {
    const customId = customPlan[getSlotKey(activeDaySlot.day, mealType)];
    const defaultId = activeDaySlot.defaultRecipeIds[mealType];
    const recipe = getRecipeById(customId ?? defaultId);
    const alternatives = recipeCatalog.filter((r) => r.mealType === mealType);
    return {
      mealType,
      recipe,
      isCustomized: Boolean(customId && customId !== defaultId),
      alternatives,
    };
  });

  const dayTotalCost = dayMeals.reduce((sum, item) => sum + item.recipe.costVnd, 0);
  const hasAnyCustomization = dayMeals.some((item) => item.isCustomized);

  return (
    <section id="thuc-don-30-ngay" className="bg-[#fbf9f6] pt-12 pb-20">
      {/* Centered section headline matching video 00:07 */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.0] text-[#234386]">
          THỰC ĐƠN 30 NGÀY
        </h2>
        <IndigoDottedRule className="justify-center my-4" count={12} />
        <p className="font-script text-3xl sm:text-[34px] text-[#234386]">
          Lên lịch sẵn theo tuần, đổi món linh hoạt
        </p>
      </div>

      {/* 50/50 Mint Sage & Honey Gold Split Band matching video 00:07-00:09 */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left half: Mint Sage */}
        <div className="bg-[#a2d3a6] text-[#234386] px-6 sm:px-10 lg:px-14 pt-10 pb-14 lg:pt-12 lg:pb-16 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-3xl sm:text-4xl leading-[1.02] text-[#234386] mb-3">
              TUẦN {selectedWeek} TRONG LỘ TRÌNH 30 NGÀY
            </h3>
            <p className="text-[15px] leading-[1.6] text-[#000000]/80 max-w-md mb-6">
              Chuyển nhanh giữa 4 tuần để xem thực đơn mẫu và xuất ngay danh sách đi chợ dùng chung
              cho cả ngày hoặc cả tuần.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-7">
              {weekOptions.map((opt) => {
                const active = opt.week === selectedWeek;
                return (
                  <button
                    key={opt.week}
                    type="button"
                    onClick={() => handleSelectWeek(opt.week)}
                    aria-pressed={active}
                    className={`px-4 py-2.5 rounded-[32px] text-[12px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#234386] text-[#ffffff]"
                        : "bg-[#ffffff] text-[#234386] hover:bg-[#234386]/10"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="ml-1.5 opacity-80 font-medium">({opt.rangeLabel})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={onOpenShoppingList} className="btn-white-pill">
              <ShoppingCart size={15} weight="bold" />
              <span>DANH SÁCH ĐI CHỢ</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onAddShoppingRecipes(dayMeals.map((m) => m.recipe.id));
                onOpenShoppingList();
              }}
              className="btn-indigo !py-3.5 !px-5 !text-[12px]"
            >
              <span>+ THÊM 3 BỮA NGÀY {activeDaySlot.day} VÀO DS</span>
            </button>
          </div>
        </div>

        {/* Right half: Honey Gold */}
        <div className="bg-[#ffc400] text-[#234386] px-6 sm:px-10 lg:px-14 pt-10 pb-14 lg:pt-12 lg:pb-16 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
              <h3 className="font-display text-3xl sm:text-4xl leading-[1.02] text-[#234386]">
                {activeDaySlot.label} ({activeDaySlot.weekdayCode})
              </h3>
              <span className="px-3.5 py-1.5 rounded-[16px] bg-[#ffffff] text-[#234386] text-xs font-bold tabular-nums">
                Dự kiến: {formatVnd(dayTotalCost)} / ngày
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-5 xl:grid-cols-7 gap-2 mb-7">
              {daysInWeek.map((slot) => {
                const isSelected = slot.day === activeDaySlot.day;
                return (
                  <button
                    key={slot.day}
                    type="button"
                    onClick={() => onSelectDay(slot.day)}
                    aria-pressed={isSelected}
                    className={`py-2.5 px-2 rounded-[8px] text-center transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#234386] text-[#ffffff]"
                        : "bg-[#ffffff]/90 text-[#234386] hover:bg-[#ffffff]"
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] opacity-80">
                      {slot.weekdayCode}
                    </span>
                    <span className="block font-display text-lg leading-tight tabular-nums mt-0.5">
                      Ngày {slot.day}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#234386]">
              Bạn có thể đổi từng món ngay ở thẻ bên dưới, thay đổi tự lưu trên trình duyệt.
            </p>
            {hasAnyCustomization && (
              <button
                type="button"
                onClick={() => onResetDayPlan(activeDaySlot.day)}
                className="btn-white-pill !py-2.5 !px-4 !text-[11px]"
              >
                <ArrowCounterClockwise size={14} weight="bold" />
                <span>KHÔI PHỤC NGÀY {activeDaySlot.day}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="relative -mt-8 sm:-mt-10 z-10 pointer-events-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-12"
        >
          <path
            d="M0,34 C320,6 640,62 980,28 C1200,8 1350,24 1440,18 L1440,70 L0,70 Z"
            fill="#fbf9f6"
          />
        </svg>
      </div>

      {/* Day 3-Meal Cards on Cream Paper */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dayMeals.map(({ mealType, recipe, isCustomized, alternatives }, idx) => {
            const isFav = favorites.includes(recipe.id);
            const inShopping = shoppingRecipeIds.includes(recipe.id);
            return (
              <motion.article
                key={`${activeDaySlot.day}-${mealType}-${recipe.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="group bg-[#ffffff] rounded-[8px] card-soft-shadow border border-[#000000]/10 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden mb-4">
                    <img
                      src={recipe.image}
                      alt={recipe.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-[16px] bg-[#234386] text-[#ffffff] text-[10px] font-semibold uppercase tracking-[0.14em]">
                        {mealTypeLabels[mealType]}
                      </span>
                      {isCustomized && (
                        <span className="px-2.5 py-1 rounded-[16px] bg-[#ffc400] text-[#234386] text-[10px] font-bold uppercase tracking-[0.1em]">
                          Đã đổi
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(recipe.id)}
                      aria-pressed={isFav}
                      aria-label={isFav ? `Bỏ lưu ${recipe.name}` : `Lưu ${recipe.name}`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#ffffff]/95 text-[#234386] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        size={16}
                        weight={isFav ? "fill" : "regular"}
                        className={isFav ? "text-[#ed7328]" : "text-[#234386]"}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-[#000000]/70 mb-1.5">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock size={13} weight="bold" className="text-[#234386]" />
                      {recipe.prepMinutes} phút - {recipe.difficulty}
                    </span>
                    <span className="font-bold text-[#234386] tabular-nums">
                      {formatVnd(recipe.costVnd)}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#234386] leading-snug mb-1">
                    {recipe.name}
                  </h3>
                  <p className="text-xs text-[#000000]/70 mb-4">{recipe.nutritionGroup}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#000000]/10">
                  <div>
                    <label
                      htmlFor={`swap-${activeDaySlot.day}-${mealType}`}
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#234386] mb-1.5"
                    >
                      Đổi nhanh món khác
                    </label>
                    <select
                      id={`swap-${activeDaySlot.day}-${mealType}`}
                      value={recipe.id}
                      onChange={(e) => {
                        onCustomizeMeal(activeDaySlot.day, mealType, e.target.value);
                        trackEvent("customize_meal", {
                          day: activeDaySlot.day,
                          meal_type: mealType,
                          recipe_id: e.target.value,
                          source: "day_explorer",
                        });
                      }}
                      className="w-full rounded-[8px] border border-[#000000]/20 bg-[#fbf9f6] px-3 py-2 text-xs font-medium text-[#000000] cursor-pointer"
                    >
                      {alternatives.map((alt) => (
                        <option key={alt.id} value={alt.id}>
                          {alt.name} ({formatVnd(alt.costVnd)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#234386] hover:text-[#c44f0e] transition-colors cursor-pointer"
                    >
                      <span>Xem công thức</span>
                      <ArrowRight size={15} weight="bold" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleShoppingRecipe(recipe.id)}
                      aria-pressed={inShopping}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[32px] text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                        inShopping
                          ? "bg-[#a2d3a6] text-[#234386]"
                          : "bg-[#234386] text-[#ffffff] hover:opacity-90"
                      }`}
                    >
                      {inShopping ? <Check size={12} weight="bold" /> : <ShoppingCart size={12} weight="bold" />}
                      <span>{inShopping ? "Trong DS đi chợ" : "+ Đi chợ"}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
