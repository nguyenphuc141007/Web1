import { useState } from "react";
import { motion } from "motion/react";
import {
  featuredTodayPresets,
  formatVnd,
  getRecipeById,
  MealType,
  mealTypeLabels,
  Recipe,
} from "../data/menuData";
import { valuePillars } from "../data/projectData";
import { BotanicalSprig } from "./BotanicalAccents";
import { ArrowRight, BowlFood, CaretLeft, CaretRight, Check, Clock, CookingPot, Heart, Leaf, ShoppingCart, Users } from "./Icons";

interface TodayMenuSectionProps {
  favorites: string[];
  shoppingRecipeIds: string[];
  onToggleFavorite: (recipeId: string) => void;
  onToggleShoppingRecipe: (recipeId: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

const mealTypesOrder: MealType[] = ["sang", "trua", "toi"];
const pillarIcons = [BowlFood, CookingPot, Leaf, Users];

export function TodayMenuSection({
  favorites,
  shoppingRecipeIds,
  onToggleFavorite,
  onToggleShoppingRecipe,
  onOpenRecipe,
}: TodayMenuSectionProps) {
  const [presetIndex, setPresetIndex] = useState(0);
  const currentPreset = featuredTodayPresets[presetIndex];

  const todayMeals = mealTypesOrder.map((mealType) => ({
    mealType,
    recipe: getRecipeById(currentPreset.recipeIds[mealType]),
  }));

  const totalCost = todayMeals.reduce((sum, item) => sum + item.recipe.costVnd, 0);
  const totalMinutes = todayMeals.reduce((sum, item) => sum + item.recipe.prepMinutes, 0);

  const handleCyclePreset = (delta: number) => {
    setPresetIndex((prev) => (prev + delta + featuredTodayPresets.length) % featuredTodayPresets.length);
  };

  return (
    <>
      {/* 1. Airy centered Mission Strip (video 00:03-00:04) */}
      <section className="relative bg-[#fbf9f6] py-16 sm:py-20 overflow-hidden">
        <BotanicalSprig
          variant="branch"
          color="#6aa8dc"
          className="hidden md:block absolute -left-4 top-6 w-36 h-44 opacity-80"
        />
        <BotanicalSprig
          variant="chopsticks"
          color="#6aa8dc"
          className="hidden md:block absolute right-2 bottom-2 w-36 h-36 opacity-80"
        />

        <div className="relative z-10 max-w-[720px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-[#234386] mb-4">
            TÔN CHỈ CỦA NGÀY 3 BỮA
          </h2>
          <p className="text-lg sm:text-[20px] leading-[1.65] text-[#000000]/85 max-w-[62ch] mx-auto mb-8">
            Giữa lịch học kín tuần và nhịp sống ở trọ bận rộn, bạn không cần công thức cầu kỳ hay
            tài khoản phức tạp. Chỉ cần chọn quỹ thời gian và mức chi phí sinh viên, NGÀY 3 BỮA sẽ
            sắp xếp gọn gàng đủ sáng, trưa, tối cho cả tuần.
          </p>
          <a href="#tong-quan" className="btn-orange-outline">
            <span>TÌM HIỂU DỰ ÁN</span>
            <ArrowRight size={16} weight="bold" />
          </a>
        </div>
      </section>

      {/* 2. Asymmetric Burnt Orange Recipes Spread (video 00:04-00:06) */}
      <section id="hom-nay" className="relative bg-[#fbf9f6] py-12 sm:py-16 overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left column: overlapping-feel Recipe Cards on light canvas */}
          <div className="lg:col-span-7 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                {featuredTodayPresets.map((preset, idx) => {
                  const active = idx === presetIndex;
                  return (
                    <button
                      key={preset.title}
                      type="button"
                      onClick={() => setPresetIndex(idx)}
                      aria-pressed={active}
                      className={`px-3.5 py-1.5 rounded-[32px] text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        active
                          ? "bg-[#234386] text-[#ffffff]"
                          : "bg-[#ffffff] text-[#234386] border border-[#234386]/25 hover:border-[#c44f0e] hover:text-[#c44f0e]"
                      }`}
                    >
                      {preset.title}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCyclePreset(-1)}
                  aria-label="Bộ thực đơn trước"
                  className="w-9 h-9 rounded-full border border-[#234386]/30 bg-[#ffffff] text-[#234386] flex items-center justify-center hover:border-[#234386] cursor-pointer"
                >
                  <CaretLeft size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCyclePreset(1)}
                  aria-label="Bộ thực đơn tiếp theo"
                  className="w-9 h-9 rounded-full border border-[#234386]/30 bg-[#ffffff] text-[#234386] flex items-center justify-center hover:border-[#234386] cursor-pointer"
                >
                  <CaretRight size={16} weight="bold" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {todayMeals.map(({ mealType, recipe }, index) => {
                const isFav = favorites.includes(recipe.id);
                const inShopping = shoppingRecipeIds.includes(recipe.id);
                return (
                  <motion.article
                    key={`${currentPreset.title}-${recipe.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: index * 0.05 }}
                    className="group bg-[#ffffff] rounded-[8px] card-recipe-shadow overflow-hidden flex flex-col border border-[#000000]/10"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={recipe.image}
                        alt={recipe.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1933]/88 via-[#0d1933]/25 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[16px] bg-[#ffffff] text-[#234386] text-[11px] font-semibold uppercase tracking-[0.08em]">
                          <Clock size={12} weight="bold" />
                          {recipe.prepMinutes} phút
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(recipe.id)}
                          aria-pressed={isFav}
                          aria-label={isFav ? `Bỏ thích ${recipe.name}` : `Thích ${recipe.name}`}
                          className="w-9 h-9 rounded-full bg-[#ffffff]/95 text-[#234386] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Heart
                            size={16}
                            weight={isFav ? "fill" : "regular"}
                            className={isFav ? "text-[#ed7328]" : "text-[#234386]"}
                          />
                        </button>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ffc400] mb-0.5">
                          {mealTypeLabels[mealType]}
                        </span>
                        <h3 className="font-display text-lg leading-[1.08] text-[#ffffff]">
                          {recipe.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                      <div className="flex items-center justify-between text-xs text-[#000000]/75 border-b border-[#000000]/10 pb-2.5">
                        <span>{recipe.difficulty}</span>
                        <span className="font-semibold text-[#234386] tabular-nums">
                          {formatVnd(recipe.costVnd)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenRecipe(recipe)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#234386] hover:text-[#c44f0e] transition-colors cursor-pointer"
                        >
                          <span>Công thức</span>
                          <ArrowRight size={13} weight="bold" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleShoppingRecipe(recipe.id)}
                          aria-pressed={inShopping}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[32px] text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                            inShopping
                              ? "bg-[#a2d3a6] text-[#234386]"
                              : "bg-[#234386] text-[#ffffff] hover:opacity-90"
                          }`}
                        >
                          {inShopping ? <Check size={11} weight="bold" /> : <ShoppingCart size={11} weight="bold" />}
                          <span>{inShopping ? "Trong DS" : "+ Đi chợ"}</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Right column: Sweeping Burnt Orange block matching 00:04-00:06 */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-[#c44f0e] text-[#ffffff] rounded-[32px] lg:rounded-l-[64px] lg:rounded-r-[32px] p-8 sm:p-10 lg:p-12 overflow-hidden">
              <BotanicalSprig
                variant="herb"
                color="#ffffff"
                className="hidden sm:block absolute -right-6 -bottom-6 w-40 h-44 opacity-20"
              />

              <div className="relative z-10">
                <h2 className="font-display text-4xl sm:text-5xl leading-[0.98] text-[#ffffff] mb-2">
                  HÔM NAY ĂN GÌ?
                </h2>
                <p className="font-script text-3xl text-[#ffffff]/95 mb-5">
                  Đủ 3 bữa gọn nhẹ, chẳng ngại giờ học
                </p>

                <p className="text-[15px] leading-[1.6] text-[#ffffff]/95 mb-6">
                  Trọn bộ 3 bữa ({currentPreset.title.toLowerCase()}) ước tính chỉ{" "}
                  <strong className="font-bold tabular-nums">{formatVnd(totalCost)}</strong> và mất
                  khoảng <strong className="font-bold tabular-nums">{totalMinutes} phút</strong> sơ
                  chế gọn nhẹ trong phòng trọ.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a href="#thuc-don-30-ngay" className="btn-indigo">
                    XEM THỰC ĐƠN 30 NGÀY
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4 Value Pillars strip */}
      <section className="bg-[#fbf9f6] pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-[#000000]/15 py-8">
            {valuePillars.map((pillar, idx) => {
              const PillarIcon = pillarIcons[idx % pillarIcons.length];
              return (
                <div key={pillar.id} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#234386]/8 text-[#234386] flex items-center justify-center shrink-0">
                    <PillarIcon size={18} weight="bold" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#234386]">{pillar.title}</h3>
                    <p className="text-xs text-[#000000]/70 mt-0.5">{pillar.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
