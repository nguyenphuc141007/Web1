import { useMemo } from "react";
import { formatVnd, getRecipeById, mealTypeLabels, Recipe } from "../data/menuData";
import AccordionGallery, { AccordionGalleryItem } from "./AccordionGallery";
import { BotanicalSprig, IndigoDottedRule } from "./BotanicalAccents";

interface FeaturedStoriesAccordionSectionProps {
  onOpenRecipe: (recipe: Recipe) => void;
}

const featuredRecipeIds = [
  "banh-mi-trung",
  "com-ga-kho-sa",
  "com-thit-kho-trung",
  "canh-rau-ngot-dau-phu",
  "mi-trung-cai-xanh",
];

export function FeaturedStoriesAccordionSection({
  onOpenRecipe,
}: FeaturedStoriesAccordionSectionProps) {
  const accordionItems: AccordionGalleryItem[] = useMemo(
    () =>
      featuredRecipeIds.map((id) => {
        const recipe = getRecipeById(id);
        return {
          id: recipe.id,
          image: recipe.image,
          label: recipe.name,
          subtitle: `${mealTypeLabels[recipe.mealType]} - ${recipe.prepMinutes} phút - ${formatVnd(recipe.costVnd)}`,
          alt: recipe.imageAlt,
        };
      }),
    []
  );

  const handleSelect = (item: AccordionGalleryItem) => {
    if (!item.id) return;
    onOpenRecipe(getRecipeById(item.id));
  };

  return (
    <section
      aria-label="5 điểm nhấn mâm cơm trong bếp trọ"
      className="relative bg-[#fbf9f6] py-16 sm:py-20 border-t border-[#000000]/10 overflow-x-clip"
    >
      <BotanicalSprig
        variant="chopsticks"
        color="#6aa8dc"
        className="hidden lg:block absolute left-2 top-8 w-32 h-32 opacity-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="eyebrow-tracked text-[#234386] mb-2">TRẢI NGHIỆM BỮA ĂN MẪU</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]">
            5 ĐIỂM NHẤN TRONG BẾP TRỌ
          </h2>
          <IndigoDottedRule className="justify-center my-3.5" count={10} />
          <p className="font-script text-3xl text-[#234386]">
            Di chuột để mở rộng từng mâm cơm, bấm vào món đang mở để xem công thức
          </p>
        </div>

        <AccordionGallery
          items={accordionItems}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          grayscale={false}
          accentColor="#ffc400"
          overlayColor="#234386"
          textColor="#ffffff"
          height={460}
          gap={12}
          radius={8}
          onItemSelect={handleSelect}
        />
      </div>
    </section>
  );
}
