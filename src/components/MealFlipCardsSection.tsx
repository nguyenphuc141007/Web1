import { formatVnd, getRecipeById, mealTypeLabels, Recipe } from "../data/menuData";
import { BotanicalSprig, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import FlipCard from "./FlipCard";
import { ArrowRight, ArrowsClockwise, Clock } from "./Icons";

interface MealFlipCardsSectionProps {
  onOpenRecipe: (recipe: Recipe) => void;
}

const flipRecipeIds = ["banh-mi-trung", "com-thit-kho-trung", "canh-chua-ca-com"];

export function MealFlipCardsSection({ onOpenRecipe }: MealFlipCardsSectionProps) {
  const recipes = flipRecipeIds.map((id) => getRecipeById(id));

  return (
    <section
      aria-label="Thẻ lật công thức nhanh 3 bữa"
      className="relative bg-[#fbf9f6] py-16 sm:py-20 border-t border-[#000000]/10 overflow-x-clip"
    >
      <OrganicBlob
        variant="mint"
        className="hidden lg:block absolute -left-24 bottom-8 w-[240px] h-[240px] opacity-40"
      />
      <BotanicalSprig
        variant="herb"
        color="#6aa8dc"
        className="hidden lg:block absolute right-4 top-10 w-36 h-40 opacity-65"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="eyebrow-tracked text-[#234386] mb-2">THAO TÁC KÉO THẢ 3D</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]">
            THẺ LẬT CÔNG THỨC NHANH
          </h2>
          <IndigoDottedRule className="justify-center my-3.5" count={10} />
          <p className="font-script text-3xl text-[#234386]">
            Chạm hoặc kéo ngang thẻ để lật xem nguyên liệu & 3 bước nấu
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-10">
          {recipes.map((recipe) => {
            const frontFace = (
              <div className="relative w-full h-full border border-[#234386]/15 rounded-[16px] overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#234386]/90 via-[#234386]/20 to-transparent"
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-[16px] bg-[#ffc400] text-[#234386] text-[11px] font-bold uppercase tracking-[0.12em]">
                    {mealTypeLabels[recipe.mealType]}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[16px] bg-[#ffffff] text-[#234386] text-[11px] font-semibold">
                    <Clock size={12} weight="bold" />
                    {recipe.prepMinutes} phút
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-left">
                  <p className="text-xs font-semibold text-[#ffc400] tabular-nums mb-1">
                    Ước tính ~{formatVnd(recipe.costVnd)}
                  </p>
                  <h3 className="font-display text-2xl leading-[1.05] text-[#ffffff] mb-3">
                    {recipe.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff]/90">
                    <ArrowsClockwise size={14} weight="bold" className="text-[#ffc400]" />
                    <span>Kéo hoặc chạm để lật</span>
                  </span>
                </div>
              </div>
            );

            const backFace = (
              <div className="w-full h-full flex flex-col justify-between bg-[#ffffff] border border-[#234386]/20 rounded-[16px] overflow-hidden text-left">
                <div className="bg-[#234386] text-[#ffffff] px-5 py-3.5 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ffc400]">
                      {mealTypeLabels[recipe.mealType]}
                    </span>
                    <h3 className="font-display text-lg leading-tight text-[#ffffff] truncate max-w-[200px]">
                      {recipe.name}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-[16px] bg-[#ffc400] text-[#234386] text-[11px] font-bold tabular-nums shrink-0">
                    {formatVnd(recipe.costVnd)}
                  </span>
                </div>

                <div className="px-5 py-3 flex-1 overflow-y-auto space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ed7328] mb-1">
                      Nguyên liệu chính
                    </p>
                    <p className="text-xs leading-relaxed text-[#000000]/80">
                      {recipe.ingredients.join(", ")}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#234386] mb-1.5">
                      3 bước nấu nhanh
                    </p>
                    <ol className="space-y-1.5 text-xs text-[#000000]/85">
                      {recipe.quickSteps.map((step, stepIdx) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="font-bold text-[#234386] shrink-0">
                            {stepIdx + 1}.
                          </span>
                          <span className="leading-snug">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#000000]/10 bg-[#fbf9f6] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#000000]/65">
                    Chạm để lật lại
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenRecipe(recipe)}
                    className="btn-indigo !py-2 !px-4 !text-[11px]"
                  >
                    <span>XEM ĐẦY ĐỦ</span>
                    <ArrowRight size={13} weight="bold" />
                  </button>
                </div>
              </div>
            );

            return (
              <FlipCard
                key={recipe.id}
                front={frontFace}
                back={backFace}
                axis="y"
                flipOnClick
                draggable
                dragDistance={0}
                tilt
                tiltMax={12}
                glare
                glareOpacity={0.22}
                hoverScale={1.03}
                perspective={1100}
                stiffness={170}
                damping={20}
                width={340}
                height={430}
                radius={16}
                background="#ffffff"
                color="#000000"
                shadow
                shadowColor="#234386"
                shadowOpacity={0.25}
                ariaLabel={`Thẻ lật công thức ${recipe.name}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
