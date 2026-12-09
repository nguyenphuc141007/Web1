import { useState } from "react";
import {
  ArrowsClockwise,
  BookOpen,
  BowlFood,
  CalendarBlank,
  Clock,
  CookingPot,
  GraduationCap,
  Heart,
  Moon,
  Sun,
  SunHorizon,
  UsersThree,
} from "@phosphor-icons/react";
import {
  featuredTodayPresets,
  formatVnd,
  getRecipeById,
  MealType,
  mealTypeLabels,
  Recipe,
} from "../data/menuData";
import { valuePillars } from "../data/projectData";

interface TodayMenuSectionProps {
  favorites: string[];
  onToggleFavorite: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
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

const pillarIcons = [BowlFood, BookOpen, GraduationCap, UsersThree];

export function TodayMenuSection({
  favorites,
  onToggleFavorite,
  onOpenRecipe,
}: TodayMenuSectionProps) {
  const [presetIndex, setPresetIndex] = useState(0);
  const currentPreset = featuredTodayPresets[presetIndex];

  const todayMeals: Recipe[] = [
    getRecipeById(currentPreset.recipeIds.sang),
    getRecipeById(currentPreset.recipeIds.trua),
    getRecipeById(currentPreset.recipeIds.toi),
  ];

  const cyclePreset = () => {
    setPresetIndex((prev) => (prev + 1) % featuredTodayPresets.length);
  };

  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <CalendarBlank
                size={24}
                weight="duotone"
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Hôm nay ăn gì?
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)] sm:text-base">
              {currentPreset.title}: gợi ý thực đơn đơn giản, dễ làm, phù hợp với sinh viên.
            </p>
          </div>

          <button
            type="button"
            onClick={cyclePreset}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tint)]"
          >
            <ArrowsClockwise size={15} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
            <span>Đổi gợi ý khác</span>
          </button>
        </div>

        {/* Mobile compact horizontal rows matching mobile preview */}
        <div className="mt-6 space-y-3 sm:hidden">
          {todayMeals.map((meal) => {
            const badge = mealBadgeStyle[meal.mealType];
            const MealIcon = badge.icon;
            return (
              <div
                key={meal.id}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
              >
                <img
                  src={meal.image}
                  alt={meal.imageAlt}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => onOpenRecipe(meal)}
                  className="min-w-0 flex-1 text-left"
                >
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge.bg} ${badge.text}`}
                  >
                    <MealIcon size={12} weight="fill" aria-hidden="true" />
                    <span>{mealTypeLabels[meal.mealType]}</span>
                  </span>
                  <p className="mt-1 truncate text-sm font-bold text-[var(--text-primary)]">
                    {meal.name}
                  </p>
                  <p className="mt-0.5 tabular-nums text-xs text-[var(--text-secondary)]">
                    {meal.prepMinutes} phút - {formatVnd(meal.costVnd)}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(meal.id)}
                  aria-label={`Lưu món ${meal.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)]"
                >
                  <Heart
                    size={16}
                    weight={favorites.includes(meal.id) ? "fill" : "regular"}
                    className={
                      favorites.includes(meal.id)
                        ? "text-[#D9534F]"
                        : "text-[var(--text-secondary)]"
                    }
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop 3-card layout matching mockup */}
        <div className="mt-7 hidden grid-cols-1 gap-6 sm:grid sm:grid-cols-3">
          {todayMeals.map((meal) => {
            const badge = mealBadgeStyle[meal.mealType];
            const MealIcon = badge.icon;
            const isFav = favorites.includes(meal.id);

            return (
              <article
                key={meal.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${badge.bg} ${badge.text}`}
                  >
                    <MealIcon size={14} weight="fill" aria-hidden="true" />
                    <span>{mealTypeLabels[meal.mealType]}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(meal.id)}
                    aria-label={isFav ? `Bỏ lưu ${meal.name}` : `Lưu ${meal.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] transition-transform active:scale-95"
                  >
                    <Heart
                      size={16}
                      weight={isFav ? "fill" : "regular"}
                      className={isFav ? "text-[#D9534F]" : "text-[var(--text-secondary)]"}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="px-4">
                  <img
                    src={meal.image}
                    alt={meal.imageAlt}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 pt-4">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{meal.name}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock size={14} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                        <span>{meal.prepMinutes} phút</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CookingPot size={14} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                        <span>{meal.difficulty}</span>
                      </span>
                      <span className="tabular-nums font-semibold text-[var(--accent)]">
                        ~{formatVnd(meal.costVnd)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenRecipe(meal)}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-sage-soft)]"
                  >
                    Xem công thức
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-value highlight strip matching mockup */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)]/70 p-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--border-subtle)]">
          {valuePillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <div
                key={pillar.id}
                className="flex items-center gap-3 lg:px-4 first:lg:pl-2 last:lg:pr-2"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent)]">
                  <Icon size={20} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">{pillar.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{pillar.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
