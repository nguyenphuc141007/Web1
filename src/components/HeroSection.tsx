import { motion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { BotanicalSprig, HeroRightCurvedMedia, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import { ArrowDown } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative bg-[#fbf9f6] min-h-[calc(100dvh-80px)] flex items-stretch overflow-x-clip">
      {/* Left edge botanical Mint Sage blob + indigo line art matching video 00:00-00:02 */}
      <OrganicBlob
        variant="mint"
        className="hidden sm:block absolute -left-24 -top-10 w-[290px] h-[290px] opacity-95 pointer-events-none"
      />
      <BotanicalSprig
        variant="herb"
        color="#234386"
        className="hidden sm:block absolute left-2 top-8 w-40 h-44 opacity-90 pointer-events-none"
      />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left column editorial headline & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-8 py-14 lg:py-16"
        >
          <p className="eyebrow-tracked text-[#234386] mb-6">
            STUDENT MEAL PLANNER · ULIS NHÓM 108
          </p>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-[74px] xl:text-[86px] font-bold leading-[1.08] text-[#234386]">
            BẬN ĐẾN ĐÂU,
            <br />
            ĂN ĐỦ BỮA.
          </h1>

          <IndigoDottedRule className="my-6" count={14} />

          <p className="font-script text-3xl sm:text-4xl xl:text-[44px] leading-[1.2] text-[#234386] mb-10">
            Đơn giản mỗi ngày, khỏe mạnh dài lâu.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#hom-nay" className="btn-indigo !py-4 !px-9 !text-[13px]">
              KHÁM PHÁ THỰC ĐƠN
            </a>

            <a
              href="#hom-nay"
              aria-label="Cuộn xuống phần gợi ý thực đơn hôm nay"
              className="w-14 h-14 rounded-full border-[1.5px] border-[#234386] text-[#234386] flex items-center justify-center hover:bg-[#234386] hover:text-[#ffffff] transition-colors"
            >
              <ArrowDown size={22} weight="regular" />
            </a>
          </div>
        </motion.div>

        {/* Right column full-bleed curved photo + Honey Gold ribbon */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="lg:col-span-7 w-full h-full"
        >
          <HeroRightCurvedMedia
            imageSrc={heroMealImg}
            imageAlt="Mâm cơm sinh viên Việt Nam đủ chất với cơm trắng, gà kho sả và rau xanh"
          />
        </motion.div>
      </div>
    </section>
  );
}
