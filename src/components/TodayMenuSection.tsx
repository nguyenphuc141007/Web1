import { useMemo, useState } from "react";
import { ArrowRight, Heart } from "./Icons";
import {
  featuredTodayPresets,
  formatVnd,
  getRecipeById,
  MealType,
  mealTypeLabels,
  Recipe,
  recipeCatalog,
} from "../data/menuData";
import { valuePillars } from "../data/projectData";

interface TodayMenuSectionProps {
  favorites: string[];
  onToggleFavorite: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

type TodayTab = "featured" | MealType;

const todayTabs: { id: TodayTab; label: string }[] = [
  { id: "featured", label: "Gợi ý hôm nay" },
  { id: "sang", label: "Bữa sáng" },
  { id: "trua", label: "Bữa trưa" },
  { id: "toi", label: "Bữa tối" },
];

export function TodayMenuSection({
  favorites,
  onToggleFavorite,
  onOpenRecipe,
}: TodayMenuSectionProps) {
  const [activeTab, setActiveTab] = useState<TodayTab>("featured");
  const [presetIndex, setPresetIndex] = useState(0);

  const displayedMeals: Recipe[] = useMemo(() => {
    if (activeTab === "featured") {
      const preset = featuredTodayPresets[presetIndex];
      return [
        getRecipeById(preset.recipeIds.sang),
        getRecipeById(preset.recipeIds.trua),
        getRecipeById(preset.recipeIds.toi),
      ];
    }
    return recipeCatalog.filter((item) => item.mealType === activeTab).slice(0, 3);
  }, [activeTab, presetIndex]);

  const cyclePreset = () => {
    setActiveTab("featured");
    setPresetIndex((prev) => (prev + 1) % featuredTodayPresets.length);
  };

  return (
    <section id="hom-nay" className="bg-[#f4f3e7] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Oversized Text-Only Category Tabs with Dot Indicator (matching 00:02-00:04) */}
        <div
          role="tablist"
          aria-label="Chọn danh mục món ăn"
          className="flex flex-wrap items-start justify-center gap-7 sm:gap-12"
        >
          {todayTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className="flex cursor-pointer flex-col items-center transition-opacity hover:opacity-80"
              >
                <span
                  className={`font-display text-3xl leading-[1.0] sm:text-[40px] ${
                    isActive ? "text-[#0e150e]" : "text-[#8c8c82]"
                  }`}
                >
                  {tab.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2.5 h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-[#0e150e]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* 3 Frameless Product Cards matching 00:03-00:04 */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {displayedMeals.map((meal) => {
            const isFav = favorites.includes(meal.id);

            return (
              <article key={meal.id} className="flex flex-col">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onOpenRecipe(meal)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <img
                      src={meal.image}
                      alt={meal.imageAlt}
                      className="aspect-square w-full rounded-[20px] object-cover transition-transform duration-300 hover:scale-[1.015]"
                      loading="lazy"
                    />
                  </button>

                  {meal.prepMinutes <= 15 && (
                    <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-[20px] bg-[#e6ff55] px-3 py-1 text-[11px] font-bold tracking-[0.05em] text-[#0e150e] uppercase">
                      DƯỚI 15 PHÚT
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(meal.id)}
                    aria-label={isFav ? `Bỏ lưu ${meal.name}` : `Lưu ${meal.name}`}
                    className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f4f3e7]/90 text-[#0e150e] transition-transform hover:scale-105"
                  >
                    <Heart
                      size={16}
                      weight={isFav ? "fill" : "regular"}
                      className={isFav ? "text-[#00473c]" : "text-[#0e150e]"}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="pt-5">
                  <h3 className="text-[18px] font-bold leading-[1.25] tracking-[0.04em] text-[#0e150e] uppercase">
                    {meal.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.35] text-[#555555]">
                    {meal.ingredients.slice(0, 3).join(", ")} ({mealTypeLabels[meal.mealType]}, ~
                    {formatVnd(meal.costVnd)})
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(meal)}
                      className="ghost-link cursor-pointer !text-[15px]"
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

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={cyclePreset}
            className="ghost-link cursor-pointer !text-[14px] text-[#00473c]"
          >
            <span>Xem thêm gợi ý khác cho hôm nay</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#8c8c82]/30 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {valuePillars.map((pillar) => (
            <div key={pillar.id}>
              <p className="text-[18px] font-bold text-[#0e150e]">{pillar.title}</p>
              <p className="mt-1 text-[15px] text-[#555555]">{pillar.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
