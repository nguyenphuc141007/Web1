import { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  Clock,
  Heart,
  Info,
  MagnifyingGlass,
  PlusCircle,
} from "@phosphor-icons/react";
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
    <section
      id="cong-thuc"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Tìm kiếm món ăn thông minh & Công thức
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              Lọc nhanh theo nguyên liệu bạn đang có, thời gian rảnh hoặc mức ngân sách mỗi bữa, rồi thêm thẳng vào thực đơn Ngày {activeDay}.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
              onlyFavorites
                ? "border-[#D9534F] bg-[#D9534F] text-white"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-tint)]"
            }`}
          >
            <Heart size={15} weight={onlyFavorites ? "fill" : "regular"} aria-hidden="true" />
            <span className="tabular-nums">Món yêu thích ({favorites.length})</span>
          </button>
        </div>

        {/* Smart Filter Bar */}
        <div className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label
                htmlFor="smart-search-input"
                className="block text-xs font-bold text-[var(--text-primary)]"
              >
                Tìm theo tên món hoặc nguyên liệu
              </label>
              <div className="relative mt-2">
                <MagnifyingGlass
                  size={16}
                  weight="bold"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
                <input
                  id="smart-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ví dụ: trứng, gà kho, canh chua..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-bold text-[var(--text-primary)]">Thời gian chế biến</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: "Tất cả", value: null },
                  { label: "<= 10 phút", value: 10 },
                  { label: "<= 15 phút", value: 15 },
                  { label: "<= 25 phút", value: 25 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setMaxTime(opt.value)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      maxTime === opt.value
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-bold text-[var(--text-primary)]">Ngân sách mỗi bữa</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: "Tất cả", value: null },
                  { label: "<= 15.000đ", value: 15000 },
                  { label: "<= 22.000đ", value: 22000 },
                  { label: "<= 28.000đ", value: 28000 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setMaxCost(opt.value)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      maxCost === opt.value
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
            <p className="text-xs font-bold text-[var(--text-primary)]">
              Chọn nhanh nguyên liệu có sẵn trong tủ lạnh:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {ingredientFilterChips.map((chip) => {
                const active = selectedIngredient === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedIngredient(active ? null : chip)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--bg-sage-soft)] text-[var(--accent)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Matching Recipe Cards */}
        {filteredRecipes.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-12 text-center">
            <p className="text-base font-bold text-[var(--text-primary)]">
              {onlyFavorites && favorites.length === 0
                ? "Bạn chưa lưu món yêu thích nào."
                : "Chưa tìm thấy món phù hợp với điều kiện lọc hiện tại."}
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {onlyFavorites && favorites.length === 0
                ? "Hãy bấm biểu tượng trái tim trên bất kỳ món ăn nào để lưu vào danh sách cá nhân."
                : "Hãy mở rộng thời gian hoặc ngân sách để xem thêm gợi ý nấu ăn."}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex items-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
            >
              Xem toàn bộ món ăn
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => {
              const isFav = favorites.includes(recipe.id);
              const isJustAssigned = assignedFeedbackId === recipe.id;

              return (
                <article
                  key={recipe.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                    <span className="rounded-full bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                      {mealTypeLabels[recipe.mealType]}
                    </span>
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
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {recipe.name}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {recipe.nutritionGroup}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-secondary)]">
                          <Clock size={13} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                          <span>{recipe.prepMinutes} phút - {recipe.difficulty}</span>
                        </span>
                        <span className="tabular-nums font-bold text-[var(--accent)]">
                          {formatVnd(recipe.costVnd)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe)}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        Xem công thức
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAssignRecipe(recipe)}
                        className="inline-flex items-center justify-center gap-1 rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                      >
                        {isJustAssigned ? (
                          <>
                            <Check size={13} weight="bold" aria-hidden="true" />
                            <span>Đã thêm Ngày {activeDay}</span>
                          </>
                        ) : (
                          <>
                            <PlusCircle size={13} weight="bold" aria-hidden="true" />
                            <span>Vào Ngày {activeDay}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Weekly Budget Calculator */}
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Calculator size={20} weight="bold" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Công cụ dự trù chi phí ăn uống tuần
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Nhập ngân sách ăn uống mỗi tuần và số ngày bạn tự nấu để nhận định mức gợi ý cho 3 bữa trong ngày.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <label
                    htmlFor="weekly-budget"
                    className="block text-xs font-bold text-[var(--text-primary)]"
                  >
                    Ngân sách ăn uống/tuần (VNĐ)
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
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] tabular-nums"
                  />
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                    Gợi ý phổ biến của sinh viên: 350.000đ - 500.000đ/tuần.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cook-days"
                    className="block text-xs font-bold text-[var(--text-primary)]"
                  >
                    Số ngày tự nấu trong tuần (1-7 ngày)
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
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] tabular-nums"
                  />
                </div>
              </div>

              {budgetCalculation.error && (
                <p role="alert" className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
                  {budgetCalculation.error}
                </p>
              )}
            </div>

            <div className="lg:col-span-7">
              {budgetCalculation.data && (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6">
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--border-subtle)] pb-5 sm:grid-cols-4">
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Mỗi ngày</p>
                      <p className="mt-1 tabular-nums text-lg font-extrabold text-[var(--accent)]">
                        {formatVnd(budgetCalculation.data.perDay)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Bữa sáng (22%)</p>
                      <p className="mt-1 tabular-nums text-lg font-bold text-[var(--text-primary)]">
                        {formatVnd(budgetCalculation.data.breakfast)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Bữa trưa (40%)</p>
                      <p className="mt-1 tabular-nums text-lg font-bold text-[var(--text-primary)]">
                        {formatVnd(budgetCalculation.data.lunch)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Bữa tối (38%)</p>
                      <p className="mt-1 tabular-nums text-lg font-bold text-[var(--text-primary)]">
                        {formatVnd(budgetCalculation.data.dinner)}
                      </p>
                    </div>
                  </div>

                  <h4 className="mt-5 text-sm font-bold text-[var(--text-primary)]">
                    Gợi ý phân bổ giỏ đi chợ theo tuần
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {budgetCalculation.data.groups.map((group) => (
                      <div
                        key={group.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {group.label}
                          </p>
                          <p className="mt-0.5 tabular-nums text-xs text-[var(--text-secondary)]">
                            Tỷ trọng {group.share}
                          </p>
                        </div>
                        <span className="tabular-nums text-sm font-bold text-[var(--accent)]">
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

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <Info size={16} weight="bold" className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <p>
            Lưu ý từ dự án: Bộ thực đơn và mức dự trù chi phí mang tính tham khảo cho sinh viên khỏe mạnh, không thay thế tư vấn dinh dưỡng cá nhân hoặc chế độ ăn điều trị.
          </p>
        </div>
      </div>
    </section>
  );
}
