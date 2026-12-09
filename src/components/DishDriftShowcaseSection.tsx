import { useMemo } from "react";
import {
  formatVnd,
  getRecipeById,
  mealTypeLabels,
  Recipe,
  recipeCatalog,
} from "../data/menuData";
import { BotanicalSprig, IndigoDottedRule, WaveDivider } from "./BotanicalAccents";
import DriftWall, { DriftWallItem } from "./DriftWall";
import { ArrowRight } from "./Icons";

interface DishDriftShowcaseSectionProps {
  onOpenRecipe: (recipe: Recipe) => void;
}

export function DishDriftShowcaseSection({ onOpenRecipe }: DishDriftShowcaseSectionProps) {
  const wallItems: DriftWallItem[] = useMemo(
    () =>
      recipeCatalog.map((recipe) => ({
        id: recipe.id,
        image: recipe.image,
        title: recipe.name,
        subtitle: `${mealTypeLabels[recipe.mealType]} - ${recipe.prepMinutes} phút - ${formatVnd(recipe.costVnd)}`,
      })),
    []
  );

  const handleTileClick = (item: DriftWallItem) => {
    if (!item.id) return;
    onOpenRecipe(getRecipeById(item.id));
  };

  return (
    <section
      aria-label="Không gian trình bày 24 món ăn Việt sinh viên"
      className="relative bg-[#234386] text-[#ffffff] overflow-x-clip"
    >
      <WaveDivider topColor="#fbf9f6" bottomColor="#234386" variant="gentle" />

      <div className="relative pt-6 pb-8">
        <BotanicalSprig
          variant="herb"
          color="#6aa8dc"
          className="hidden md:block absolute left-4 top-2 w-32 h-36 opacity-35"
        />
        <BotanicalSprig
          variant="branch"
          color="#6aa8dc"
          className="hidden md:block absolute right-4 top-4 w-32 h-36 opacity-35"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
          <p className="eyebrow-tracked text-[#ffc400] mb-2">
            BỘ SƯU TẬP 24 MÓN VIỆT SINH VIÊN
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#ffffff]">
            KHÔNG GIAN THỰC ĐƠN ĐA DẠNG
          </h2>
          <IndigoDottedRule color="#ffc400" count={10} className="justify-center my-4" />
          <p className="font-script text-3xl text-[#ffc400]">
            Di chuột để dừng nhịp, chạm món bất kỳ để xem ngay công thức
          </p>
        </div>

        {/* Interactive React Bits DriftWall Showcase */}
        <div className="relative h-[440px] sm:h-[520px] lg:h-[600px] w-full">
          <DriftWall
            items={wallItems}
            columns={5}
            tileWidth={210}
            tileHeight={144}
            gap={18}
            radius={8}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={38}
            direction="up"
            variance={0.45}
            parallax={0.55}
            lift={60}
            fade={0.58}
            dim={0.68}
            overlayColor="#234386"
            pauseOnHover
            onItemClick={handleTileClick}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a href="#cong-thuc" className="btn-white-pill">
            <span>LỌC CÔNG THỨC THEO NGUYÊN LIỆU</span>
            <ArrowRight size={15} weight="bold" />
          </a>
        </div>
      </div>

      <WaveDivider topColor="#234386" bottomColor="#fbf9f6" flip variant="gentle" />
    </section>
  );
}
