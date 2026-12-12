import { useMemo, useState } from "react";
import {
  formatVnd,
  ingredientFilterChips,
  MealType,
  mealTypeLabels,
  Recipe,
  recipeCatalog,
} from "../data/menuData";
import { trackEvent } from "../utils/analytics";
import { BotanicalSprig, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import { ArrowRight, Calculator, Check, Clock, Heart, MagnifyingGlass, ShoppingCart } from "./Icons";

interface SmartRecipeFinderSectionProps {
  activeDay: number;
  favorites: string[];
  shoppingRecipeIds: string[];
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  onToggleFavorite: (recipeId: string) => void;
  onToggleShoppingRecipe: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onAssignToActiveDay: (day: number, mealType: MealType, recipeId: string) => void;
}

export function SmartRecipeFinderSection({
  activeDay,
  favorites,
  shoppingRecipeIds,
  onlyFavorites,
  onToggleOnlyFavorites,
  onToggleFavorite,
  onToggleShoppingRecipe,
  onOpenRecipe,
  onAssignToActiveDay,
}: SmartRecipeFinderSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [maxTime, setMaxTime] = useState<number | null>(null);
  const [maxCost, setMaxCost] = useState<number | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<string | null>(null);
  const [assignedFeedbackId, setAssignedFeedbackId] = useState<string | null>(null);

  const [weeklyBudgetInput, setWeeklyBudgetInput] = useState("420000");
  const [cookDaysInput, setCookDaysInput] = useState("6");

  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return recipeCatalog.filter((recipe) => {
      if (onlyFavorites && !favorites.includes(recipe.id)) return false;
      if (maxTime !== null && recipe.prepMinutes > maxTime) return false;
      if (maxCost !== null && recipe.costVnd > maxCost) return false;
      if (selectedIngredient && !recipe.ingredientTags.includes(selectedIngredient)) return false;
      if (query) {
        const haystack =
          `${recipe.name} ${recipe.ingredients.join(" ")} ${recipe.nutritionGroup}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [searchQuery, maxTime, maxCost, selectedIngredient, onlyFavorites, favorites]);

  const resetAllFilters = () => {
    setSearchQuery("");
    setMaxTime(null);
    setMaxCost(null);
    setSelectedIngredient(null);
    if (onlyFavorites) onToggleOnlyFavorites();
  };

  const handleAssignRecipe = (recipe: Recipe) => {
    onAssignToActiveDay(activeDay, recipe.mealType, recipe.id);
    setAssignedFeedbackId(recipe.id);
    trackEvent("customize_meal", {
      day: activeDay,
      meal_type: recipe.mealType,
      recipe_id: recipe.id,
      source: "smart_finder",
    });
    window.setTimeout(() => {
      setAssignedFeedbackId((prev) => (prev === recipe.id ? null : prev));
    }, 2000);
  };

  const budgetCalculation = useMemo(() => {
    const budget = Number(weeklyBudgetInput);
    const days = Number(cookDaysInput);

    if (!Number.isFinite(budget) || budget < 100000 || budget > 3000000) {
      return {
        error: "Vui lòng nhập ngân sách tuần từ 100.000đ đến 3.000.000đ.",
        data: null,
      };
    }

    if (!Number.isInteger(days) || days < 1 || days > 7) {
      return {
        error: "Số ngày tự nấu trong tuần phải là số nguyên từ 1 đến 7.",
        data: null,
      };
    }

    const perDay = Math.round(budget / days / 1000) * 1000;
    const breakfast = Math.round((perDay * 0.22) / 1000) * 1000;
    const lunch = Math.round((perDay * 0.4) / 1000) * 1000;
    const dinner = Math.max(0, perDay - breakfast - lunch);

    return {
      error: "",
      data: {
        perDay,
        breakfast,
        lunch,
        dinner,
        groups: [
          { label: "Nhóm đạm (trứng, đậu, thịt, cá)", share: "42%", amount: Math.round(budget * 0.42) },
          { label: "Rau củ và trái cây theo mùa", share: "28%", amount: Math.round(budget * 0.28) },
          { label: "Tinh bột nền (gạo, bún, bánh mì)", share: "18%", amount: Math.round(budget * 0.18) },
          { label: "Gia vị và quỹ dự phòng bận rộn", share: "12%", amount: Math.round(budget * 0.12) },
        ],
      },
    };
  }, [weeklyBudgetInput, cookDaysInput]);

  return (
    <section id="cong-thuc" className="relative bg-[#fbf9f6] py-16 sm:py-20 overflow-x-clip">
      <OrganicBlob
        variant="honey"
        className="hidden lg:block absolute -right-24 top-16 w-[240px] h-[240px] opacity-35"
      />
      <BotanicalSprig
        variant="branch"
        color="#6aa8dc"
        className="hidden lg:block absolute -left-4 top-24 w-36 h-44 opacity-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]">
              KHO CÔNG THỨC SINH VIÊN
            </h2>
            <IndigoDottedRule className="my-3.5" count={10} />
            <p className="font-script text-3xl text-[#234386]">
              Lọc theo thời gian, ngân sách và nguyên liệu sẵn có
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            aria-pressed={onlyFavorites}
            className={`px-5 py-2.5 rounded-[32px] text-[12px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer shrink-0 ${
              onlyFavorites
                ? "bg-[#234386] text-[#ffffff]"
                : "border-2 border-[#c44f0e] bg-transparent text-[#c44f0e] hover:bg-[#c44f0e] hover:text-[#ffffff]"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Heart size={15} weight={onlyFavorites ? "fill" : "regular"} />
              <span className="tabular-nums">Món yêu thích ({favorites.length})</span>
            </span>
          </button>
        </div>

        {/* Filter Strip */}
        <div className="bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-8 mb-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label
                htmlFor="smart-search-input"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#234386] mb-2"
              >
                Tìm tên món hoặc nguyên liệu
              </label>
              <div className="relative">
                <MagnifyingGlass
                  size={16}
                  weight="bold"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#234386]"
                />
                <input
                  id="smart-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ví dụ: trứng, gà kho, canh chua..."
                  className="w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] py-2.5 pr-4 pl-10 text-sm text-[#000000] placeholder:text-[#000000]/60"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#234386] mb-2">
                Thời gian chuẩn bị
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Tất cả", value: null },
                  { label: "<= 10p", value: 10 },
                  { label: "<= 15p", value: 15 },
                  { label: "<= 25p", value: 25 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setMaxTime(opt.value)}
                    aria-pressed={maxTime === opt.value}
                    className={`cursor-pointer rounded-[32px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      maxTime === opt.value
                        ? "bg-[#234386] text-[#ffffff]"
                        : "border border-[#234386]/25 bg-[#fbf9f6] text-[#234386] hover:border-[#234386]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#234386] mb-2">
                Chi phí mỗi bữa
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Tất cả", value: null },
                  { label: "<= 15k", value: 15000 },
                  { label: "<= 22k", value: 22000 },
                  { label: "<= 28k", value: 28000 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setMaxCost(opt.value)}
                    aria-pressed={maxCost === opt.value}
                    className={`cursor-pointer rounded-[32px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      maxCost === opt.value
                        ? "bg-[#234386] text-[#ffffff]"
                        : "border border-[#234386]/25 bg-[#fbf9f6] text-[#234386] hover:border-[#234386]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-[#000000]/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#234386]">
                Nguyên liệu đang có
              </p>
              <span className="text-xs text-[#000000]/70 tabular-nums">
                Đang hiển thị {filteredRecipes.length} / {recipeCatalog.length} món
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ingredientFilterChips.map((chip) => {
                const active = selectedIngredient === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedIngredient(active ? null : chip)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-[16px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#c44f0e] text-[#ffffff]"
                        : "border border-[#000000]/20 bg-[#fbf9f6] text-[#000000] hover:border-[#c44f0e] hover:text-[#c44f0e]"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recipe Cards Grid */}
        {filteredRecipes.length === 0 ? (
          <div className="bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow px-6 py-12 text-center">
            <p className="font-display text-3xl text-[#234386]">
              {onlyFavorites && favorites.length === 0
                ? "BẠN CHƯA LƯU MÓN YÊU THÍCH NÀO."
                : "CHƯA TÌM THẤY MÓN PHÙ HỢP."}
            </p>
            <p className="mt-2 text-[15px] text-[#000000]/70">
              {onlyFavorites && favorites.length === 0
                ? "Bấm biểu tượng trái tim trên bất kỳ món ăn nào để lưu lại cho riêng bạn."
                : "Thử mở rộng thời gian hoặc chi phí để xem thêm gợi ý."}
            </p>
            <button type="button" onClick={resetAllFilters} className="btn-indigo mt-6">
              <span>XEM TOÀN BỘ MÓN ĂN</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => {
              const isFav = favorites.includes(recipe.id);
              const inShopping = shoppingRecipeIds.includes(recipe.id);
              const isJustAssigned = assignedFeedbackId === recipe.id;

              return (
                <article
                  key={recipe.id}
                  className="bg-[#ffffff] rounded-[8px] card-recipe-shadow border border-[#000000]/10 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe)}
                      className="block w-full h-full cursor-pointer text-left"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1933]/88 via-[#0d1933]/25 to-transparent" />
                    </button>

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="inline-flex items-center gap-1 rounded-[16px] bg-[#ffffff] px-2.5 py-1 text-[11px] font-semibold text-[#234386]">
                        <Clock size={12} weight="bold" />
                        {recipe.prepMinutes} phút
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(recipe.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? `Bỏ lưu ${recipe.name}` : `Lưu ${recipe.name}`}
                        className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#ffffff]/95 text-[#234386] hover:scale-105 transition-transform"
                      >
                        <Heart
                          size={16}
                          weight={isFav ? "fill" : "regular"}
                          className={isFav ? "text-[#ed7328]" : "text-[#234386]"}
                        />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ffc400]">
                        {mealTypeLabels[recipe.mealType]}
                      </p>
                      <h3 className="font-display text-xl leading-[1.08] text-[#ffffff]">
                        {recipe.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 flex flex-1 flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2 text-xs border-b border-[#000000]/10 pb-3">
                      <span className="text-[#000000]/75">{recipe.nutritionGroup}</span>
                      <span className="font-bold text-[#234386] tabular-nums shrink-0">
                        ~{formatVnd(recipe.costVnd)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#234386] hover:text-[#c44f0e] cursor-pointer"
                      >
                        <span>Công thức</span>
                        <ArrowRight size={13} weight="bold" />
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleShoppingRecipe(recipe.id)}
                          aria-pressed={inShopping}
                          className={`cursor-pointer rounded-[32px] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-1 ${
                            inShopping
                              ? "bg-[#a2d3a6] text-[#234386]"
                              : "border border-[#234386]/30 bg-[#fbf9f6] text-[#234386] hover:border-[#234386]"
                          }`}
                        >
                          {inShopping ? <Check size={11} weight="bold" /> : <ShoppingCart size={11} weight="bold" />}
                          <span>{inShopping ? "Trong DS" : "+ Đi chợ"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAssignRecipe(recipe)}
                          className={`cursor-pointer rounded-[32px] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                            isJustAssigned
                              ? "bg-[#ffc400] text-[#234386]"
                              : "bg-[#234386] text-[#ffffff] hover:opacity-90"
                          }`}
                        >
                          {isJustAssigned ? (
                            <span className="inline-flex items-center gap-1">
                              <Check size={11} weight="bold" />
                              <span>Đã gán</span>
                            </span>
                          ) : (
                            <span>+ Ngày {activeDay}</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Weekly Budget Calculator */}
        <div className="mt-16 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl leading-[1.02] text-[#234386] flex items-center gap-2.5">
                <Calculator size={24} weight="bold" className="text-[#c44f0e] shrink-0" />
                <span>DỰ TRÙ CHI PHÍ ĂN UỐNG TUẦN</span>
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#000000]/75">
                Nhập ngân sách ăn uống mỗi tuần và số ngày bạn tự nấu để nhận định mức gợi ý cho ba
                bữa sáng, trưa, tối.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="weekly-budget"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                  >
                    Ngân sách ăn uống / tuần (VNĐ)
                  </label>
                  <input
                    id="weekly-budget"
                    type="number"
                    min={100000}
                    max={3000000}
                    step={10000}
                    value={weeklyBudgetInput}
                    onChange={(e) => {
                      setWeeklyBudgetInput(e.target.value);
                      trackEvent("calculate_budget", { field: "weekly_budget" });
                    }}
                    className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-[15px] text-[#000000] tabular-nums"
                  />
                  <p className="mt-1 text-xs text-[#000000]/70">
                    Gợi ý sinh viên: 350.000đ - 500.000đ/tuần.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cook-days"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                  >
                    Số ngày tự nấu trong tuần (1-7)
                  </label>
                  <input
                    id="cook-days"
                    type="number"
                    min={1}
                    max={7}
                    value={cookDaysInput}
                    onChange={(e) => {
                      setCookDaysInput(e.target.value);
                      trackEvent("calculate_budget", { field: "cook_days" });
                    }}
                    className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-[15px] text-[#000000] tabular-nums"
                  />
                </div>
              </div>

              {budgetCalculation.error && (
                <p role="alert" className="mt-3 text-sm font-semibold text-[#c44f0e]">
                  {budgetCalculation.error}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#000000]/12 lg:pl-8">
              {budgetCalculation.data && (
                <div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[#000000]/15 pb-5 sm:grid-cols-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#234386]">
                        Mỗi ngày
                      </p>
                      <p className="font-display mt-1 tabular-nums text-3xl text-[#234386]">
                        {formatVnd(budgetCalculation.data.perDay)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000]/70">
                        Sáng (22%)
                      </p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#000000]">
                        {formatVnd(budgetCalculation.data.breakfast)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000]/70">
                        Trưa (40%)
                      </p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#000000]">
                        {formatVnd(budgetCalculation.data.lunch)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000]/70">
                        Tối (38%)
                      </p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#000000]">
                        {formatVnd(budgetCalculation.data.dinner)}
                      </p>
                    </div>
                  </div>

                  <h4 className="mt-5 mb-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#234386]">
                    Phân bổ giỏ đi chợ theo tuần
                  </h4>
                  <div className="divide-y divide-[#000000]/10">
                    {budgetCalculation.data.groups.map((group) => (
                      <div key={group.label} className="py-3">
                        <div className="flex items-baseline justify-between gap-3 mb-1.5">
                          <div>
                            <p className="text-sm font-semibold text-[#000000]">{group.label}</p>
                            <p className="tabular-nums text-xs text-[#000000]/70">
                              Tỷ trọng {group.share}
                            </p>
                          </div>
                          <span className="tabular-nums text-[15px] font-bold text-[#234386] shrink-0">
                            {formatVnd(group.amount)}
                          </span>
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#234386]/10 overflow-hidden">
                          <div
                            className="h-full bg-[#234386] rounded-full transition-all duration-300"
                            style={{ width: group.share }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs sm:text-sm leading-[1.6] text-[#000000]/70">
          Lưu ý từ dự án: Bộ thực đơn và mức dự trù chi phí mang tính tham khảo cho sinh viên khỏe
          mạnh, không thay thế tư vấn dinh dưỡng cá nhân hoặc chế độ ăn điều trị.
        </p>
      </div>
    </section>
  );
}
