import { motion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { IndigoDottedRule } from "./BotanicalAccents";
import { ArrowDown } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100dvh-80px)] flex items-end lg:items-center overflow-hidden bg-[#234386]">
      {/* Full-screen hero food photograph */}
      <img
        src={heroMealImg}
        alt="Mâm cơm sinh viên Việt Nam đủ chất với cơm trắng, gà kho sả và rau xanh"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Directional Indigo scrim so the photo shines on the center/right while text pops on the left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#234386]/82 via-[#234386]/45 to-[#234386]/15 lg:via-[#234386]/42 lg:to-transparent"
      />

      {/* Overlaid editorial headline & CTA */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-24 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow-tracked text-[#ffc400] mb-5">
            STUDENT MEAL PLANNER · ULIS NHÓM 108
          </p>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-[84px] xl:text-[96px] font-bold leading-[1.06] text-[#ffffff] drop-shadow-sm">
            ĂN ĐỦ BỮA,
            <br />
            SỐNG ĐỦ &ldquo;CHẤT&rdquo;
          </h1>

          <IndigoDottedRule color="#ffc400" className="my-6" count={14} />

          <p className="font-script text-3xl sm:text-4xl xl:text-[46px] leading-[1.2] text-[#ffc400] mb-10">
            Đơn giản mỗi ngày, khỏe mạnh dài lâu.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#hom-nay" className="btn-white-pill !py-4 !px-9 !text-[13px]">
              KHÁM PHÁ THỰC ĐƠN
            </a>

            <a
              href="#hom-nay"
              aria-label="Cuộn xuống phần gợi ý thực đơn hôm nay"
              className="w-14 h-14 rounded-full border-[1.5px] border-[#ffffff] text-[#ffffff] flex items-center justify-center hover:bg-[#ffc400] hover:border-[#ffc400] hover:text-[#234386] transition-colors"
            >
              <ArrowDown size={22} weight="regular" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Organic Pa'lais bottom wave flowing into Cream Paper */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 z-10 w-full h-12 sm:h-16 pointer-events-none"
      >
        <path
          d="M0,46 C260,8 560,84 920,38 C1180,4 1340,26 1440,18 L1440,90 L0,90 Z"
          fill="#fbf9f6"
        />
      </svg>
    </section>
  );
}
