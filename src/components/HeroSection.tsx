import { motion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { IndigoDottedRule } from "./BotanicalAccents";
import { PlayCircle } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100dvh-80px)] flex items-end lg:items-center overflow-hidden bg-[#234386]">
      {/* Full-screen hero food photograph */}
      <img
        src={heroMealImg}
        alt="Mâm cơm sinh viên Việt Nam đủ chất với cơm trắng, gà kho sả và rau xanh"
        draggable={false}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Directional Indigo scrim so the photo shines on the center/right while text pops on the left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#162a57]/88 via-[#234386]/50 to-[#234386]/15 lg:bg-gradient-to-r lg:from-[#162a57]/85 lg:via-[#234386]/45 lg:to-transparent"
      />

      {/* Overlaid editorial headline & CTA */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-24 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="font-display text-[clamp(2.25rem,8.2vw,5.5rem)] font-bold leading-[1.06] text-[#ffffff] drop-shadow-sm">
            <span className="block whitespace-nowrap">ĂN ĐỦ BỮA,</span>
            <span className="block whitespace-nowrap">SỐNG ĐỦ &ldquo;CHẤT&rdquo;</span>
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
              href="#thuc-don-30-ngay"
              className="rounded-full px-7 py-4 border-[1.5px] border-[#ffffff]/85 text-[#ffffff] text-[13px] font-semibold uppercase tracking-[0.14em] leading-[1.2] hover:bg-[#ffc400] hover:border-[#ffc400] hover:text-[#234386] transition-colors"
            >
              LỊCH 30 NGÀY
            </a>

            <a
              href="#huong-dan"
              className="inline-flex items-center gap-2 rounded-full bg-[#162a57]/80 border-[1.5px] border-[#ffc400]/75 backdrop-blur-[2px] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] leading-[1.2] text-[#ffc400] hover:bg-[#ffc400] hover:border-[#ffc400] hover:text-[#234386] transition-colors"
            >
              <PlayCircle size={20} weight="fill" />
              <span>XEM HƯỚNG DẪN</span>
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
