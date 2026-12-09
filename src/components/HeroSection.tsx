import { motion, useReducedMotion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { trackEvent } from "../utils/analytics";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-[#f4f3e7]">
      <div className="relative min-h-[calc(100dvh-4.5rem)] w-full">
        <img
          src={heroMealImg}
          alt="Bữa cơm sinh viên Việt Nam cân đối gồm cơm trắng, thịt gà kho đậu phụ, trứng chiên hành, cải xanh xào tỏi và canh rau"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />

        {/* Subtle flat dark-forest scrim at the bottom band for crisp white headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-72 bg-[#0e150e]/45 sm:h-80"
        />

        <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4.5rem)] max-w-[1200px] items-end px-4 pt-24 pb-10 sm:px-6 sm:pb-14 lg:px-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[680px]"
          >
            <p className="text-[13px] font-bold tracking-[0.06em] text-[#f4f3e7] uppercase">
              TRỢ LÝ ĂN UỐNG SINH VIÊN ULIS - NHÓM 108
            </p>

            <h1 className="font-display mt-2.5 text-5xl leading-[0.95] text-[#f4f3e7] sm:text-6xl lg:text-[74px]">
              Bận đến đâu, ăn đủ bữa.
            </h1>

            <div className="mt-6">
              <a
                href="#thuc-don"
                onClick={() => trackEvent("open_30_day_menu", { source: "hero" })}
                className="btn-lime !px-7 !py-3.5 !text-[14px] uppercase tracking-[0.05em]"
              >
                <span>KHÁM PHÁ THỰC ĐƠN</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
