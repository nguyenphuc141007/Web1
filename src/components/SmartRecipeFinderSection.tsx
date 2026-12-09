import { useMemo, useState } from "react";
import { ArrowRight, Check, Heart, MagnifyingGlass } from "./Icons";
import {
  formatVnd,
  ingredientFilterChips,
  MealType,
  mealTypeLabels,
  Recipe,
  recipeCatalog,
} from "../data/menuData";
import { trackEvent } from "../utils/analytics";

interface SmartRecipeFinderSectionProps {
  activeDay: number;
  favorites: string[];
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  onToggleFavorite: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onAssignToActiveDay: (day: number, mealType: MealType, recipeId: string) => void;
}

export function SmartRecipeFinderSection({
  activeDay,
  favorites,
  onlyFavorites,
  onToggleOnlyFavorites,
  onToggleFavorite,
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
    <section id="cong-thuc" className="bg-[#f4f3e7] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[14px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
              CHỌN THEO NHU CẦU
            </p>
            <h2 className="font-display mt-2 text-4xl leading-[0.9] text-[#0e150e] sm:text-[48px]">
              Tìm kiếm công thức
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-bold tracking-[0.03em] transition-colors ${
              onlyFavorites
                ? "bg-[#e6ff55] text-[#0e150e]"
                : "border-2 border-[#00473c] bg-transparent text-[#00473c] hover:bg-[#00473c] hover:text-[#f4f3e7]"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Heart size={15} weight={onlyFavorites ? "fill" : "regular"} aria-hidden="true" />
              <span className="tabular-nums">Món yêu thích ({favorites.length})</span>
            </span>
          </button>
        </div>

        {/* Clean Filter Strip */}
        <div className="mt-10 rounded-[24px] bg-[#e8dcc6]/70 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label
                htmlFor="smart-search-input"
                className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
              >
                Tìm tên món hoặc nguyên liệu
              </label>
              <div className="relative mt-2">
                <MagnifyingGlass
                  size={16}
                  weight="bold"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#00473c]"
                  aria-hidden="true"
                />
                <input
                  id="smart-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ví dụ: trứng, gà kho, canh chua..."
                  className="w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] py-2.5 pr-4 pl-10 text-[15px] text-[#0e150e] placeholder:text-[#555555]"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase">
                Thời gian chuẩn bị
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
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
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                      maxTime === opt.value
                        ? "bg-[#e6ff55] text-[#0e150e]"
                        : "border border-[#8c8c82]/50 bg-[#f4f3e7] text-[#0e150e] hover:border-[#00473c]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase">
                Chi phí mỗi bữa
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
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
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                      maxCost === opt.value
                        ? "bg-[#e6ff55] text-[#0e150e]"
                        : "border border-[#8c8c82]/50 bg-[#f4f3e7] text-[#0e150e] hover:border-[#00473c]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-[#0e150e]/10 pt-5">
            <p className="text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase">
              Nguyên liệu đang có:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {ingredientFilterChips.map((chip) => {
                const active = selectedIngredient === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedIngredient(active ? null : chip)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                      active
                        ? "bg-[#00473c] text-[#f4f3e7]"
                        : "border border-[#8c8c82]/50 bg-[#f4f3e7] text-[#0e150e] hover:border-[#00473c]"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Frameless Recipe Grid */}
        {filteredRecipes.length === 0 ? (
          <div className="mt-10 rounded-[24px] border border-[#8c8c82]/40 bg-[#d8e5d6]/40 px-6 py-12 text-center">
            <p className="font-display text-3xl leading-[1.0] text-[#0e150e]">
              {onlyFavorites && favorites.length === 0
                ? "Bạn chưa lưu món yêu thích nào."
                : "Chưa tìm thấy món phù hợp."}
            </p>
            <p className="mt-2 text-[16px] text-[#555555]">
              {onlyFavorites && favorites.length === 0
                ? "Bấm biểu tượng trái tim trên bất kỳ món ăn nào để lưu lại cho riêng bạn."
                : "Thử mở rộng thời gian hoặc chi phí để xem thêm gợi ý."}
            </p>
            <button type="button" onClick={resetAllFilters} className="btn-lime mt-6 cursor-pointer">
              <span>Xem toàn bộ món ăn</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => {
              const isFav = favorites.includes(recipe.id);
              const isJustAssigned = assignedFeedbackId === recipe.id;

              return (
                <article key={recipe.id} className="flex flex-col">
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
                    {recipe.prepMinutes <= 15 && (
                      <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-[20px] bg-[#e6ff55] px-3 py-1 text-[11px] font-bold tracking-[0.05em] text-[#0e150e] uppercase">
                        {recipe.prepMinutes} PHÚT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between pt-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
                          {mealTypeLabels[recipe.mealType]}
                        </p>
                        <h3 className="mt-1 text-[20px] font-bold leading-[1.2] text-[#0e150e]">
                          {recipe.name}
                        </h3>
                        <p className="mt-1.5 tabular-nums text-[15px] text-[#555555]">
                          {recipe.nutritionGroup} - ~{formatVnd(recipe.costVnd)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(recipe.id)}
                        aria-label={isFav ? `Bỏ lưu ${recipe.name}` : `Lưu ${recipe.name}`}
                        className="mt-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#8c8c82]/40 text-[#0e150e]"
                      >
                        <Heart
                          size={15}
                          weight={isFav ? "fill" : "regular"}
                          className={isFav ? "text-[#00473c]" : "text-[#0e150e]"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe)}
                        className="ghost-link cursor-pointer"
                      >
                        <span>Xem công thức</span>
                        <ArrowRight size={16} weight="bold" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAssignRecipe(recipe)}
                        className="cursor-pointer rounded-full bg-[#e6ff55] px-4 py-1.5 text-[13px] font-bold text-[#0e150e] hover:opacity-85"
                      >
                        {isJustAssigned ? (
                          <span className="inline-flex items-center gap-1">
                            <Check size={13} weight="bold" aria-hidden="true" />
                            <span>Đã thêm Ngày {activeDay}</span>
                          </span>
                        ) : (
                          <span>+ Ngày {activeDay}</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Weekly Budget Calculator on Warm Sand Rounded Panel */}
        <div className="mt-16 rounded-[24px] bg-[#e8dcc6] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl leading-[1.0] text-[#0e150e]">
                Dự trù chi phí ăn uống tuần
              </h3>
              <p className="mt-3 text-[16px] leading-[1.35] text-[#0e150e]/85">
                Nhập ngân sách ăn uống mỗi tuần và số ngày bạn tự nấu để nhận định mức gợi ý cho ba bữa.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="weekly-budget"
                    className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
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
                    className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/60 bg-[#f4f3e7] px-3.5 py-2.5 text-[16px] text-[#0e150e] tabular-nums"
                  />
                  <p className="mt-1 text-[13px] text-[#555555]">
                    Gợi ý sinh viên: 350.000đ - 500.000đ/tuần.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cook-days"
                    className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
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
                    className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/60 bg-[#f4f3e7] px-3.5 py-2.5 text-[16px] text-[#0e150e] tabular-nums"
                  />
                </div>
              </div>

              {budgetCalculation.error && (
                <p role="alert" className="mt-3 text-[14px] font-bold text-[#00473c]">
                  {budgetCalculation.error}
                </p>
              )}
            </div>

            <div className="lg:col-span-7">
              {budgetCalculation.data && (
                <div className="rounded-[24px] bg-[#f4f3e7] p-6">
                  <div className="grid grid-cols-2 gap-4 border-b border-[#8c8c82]/30 pb-5 sm:grid-cols-4">
                    <div>
                      <p className="text-[12px] font-bold text-[#00473c] uppercase">Mỗi ngày</p>
                      <p className="font-display mt-1 tabular-nums text-3xl text-[#0e150e]">
                        {formatVnd(budgetCalculation.data.perDay)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#555555] uppercase">Sáng (22%)</p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#0e150e]">
                        {formatVnd(budgetCalculation.data.breakfast)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#555555] uppercase">Trưa (40%)</p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#0e150e]">
                        {formatVnd(budgetCalculation.data.lunch)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#555555] uppercase">Tối (38%)</p>
                      <p className="font-display mt-1 tabular-nums text-2xl text-[#0e150e]">
                        {formatVnd(budgetCalculation.data.dinner)}
                      </p>
                    </div>
                  </div>

                  <h4 className="mt-5 text-[14px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                    Phân bổ giỏ đi chợ theo tuần
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {budgetCalculation.data.groups.map((group) => (
                      <div
                        key={group.label}
                        className="flex items-center justify-between gap-3 rounded-[16px] bg-[#d8e5d6]/55 px-4 py-3"
                      >
                        <div>
                          <p className="text-[14px] font-bold text-[#0e150e]">{group.label}</p>
                          <p className="mt-0.5 tabular-nums text-[12px] text-[#555555]">
                            Tỷ trọng {group.share}
                          </p>
                        </div>
                        <span className="tabular-nums text-[16px] font-bold text-[#00473c]">
                          {formatVnd(group.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 text-[14px] leading-[1.4] text-[#555555]">
          Lưu ý từ dự án: Bộ thực đơn và mức dự trù chi phí mang tính tham khảo cho sinh viên khỏe mạnh, không thay thế tư vấn dinh dưỡng cá nhân hoặc chế độ ăn điều trị.
        </p>
      </div>
    </section>
  );
}
