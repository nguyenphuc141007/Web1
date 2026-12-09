import { ArrowRight, Info } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { trackEvent } from "../utils/analytics";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--bg-page)] pt-8 pb-12 sm:pt-10 lg:pt-14 lg:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Student Meal Planner - Dự án ULIS Nhóm 108
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--accent)] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Bận đến đâu,{" "}
              <span className="relative inline-block pb-1">
                ăn đủ bữa.
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-1.5 rounded-full bg-[var(--cta-warm)]"
                />
              </span>
            </h1>

            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
              Đơn giản mỗi ngày, khỏe mạnh dài lâu.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#thuc-don"
                onClick={() => trackEvent("open_30_day_menu", { source: "hero" })}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--cta-warm)] px-6 py-3 text-sm font-bold text-[var(--cta-warm-ink)] transition-all hover:bg-[var(--cta-warm-hover)] active:scale-[0.98]"
              >
                <span>Khám phá thực đơn</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>

              <a
                href="#du-an"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--accent)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--accent)] transition-all hover:bg-[var(--bg-sage-soft)] active:scale-[0.98]"
              >
                <Info size={16} weight="bold" aria-hidden="true" />
                <span>Tìm hiểu dự án</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
              <img
                src={heroMealImg}
                alt="Bữa cơm sinh viên Việt Nam cân đối với cơm trắng, thịt gà kho, đậu phụ, trứng chiên, rau cải xào và canh rau"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
