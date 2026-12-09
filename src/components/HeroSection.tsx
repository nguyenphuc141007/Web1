import { motion } from "motion/react";
import heroMealImg from "../assets/images/hero-meal.jpg";
import { BotanicalSprig, HeroRightCurvedMedia, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import { ArrowDown } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative bg-[#fbf9f6] overflow-x-clip">
      {/* Left edge botanical Mint Sage blob + indigo line art matching video 00:00-00:02 */}
      <OrganicBlob
        variant="mint"
        className="hidden sm:block absolute -left-24 -top-12 w-[260px] h-[260px] opacity-95"
      />
      <BotanicalSprig
        variant="herb"
        color="#234386"
        className="hidden sm:block absolute left-2 top-8 w-36 h-40 opacity-90"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left column editorial typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 px-5 sm:px-8 lg:pl-20 lg:pr-6 pt-14 pb-10 lg:py-20"
        >
          <p className="eyebrow-tracked text-[#234386] mb-5">
            STUDENT MEAL PLANNER · ULIS NHÓM 108
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold leading-[0.95] text-[#234386] max-w-lg">
            BẬN ĐẾN ĐÂU,
            <br />
            ĂN ĐỦ BỮA.
          </h1>

          <IndigoDottedRule className="my-5" count={14} />

          <p className="font-script text-3xl sm:text-[38px] leading-[1.15] text-[#234386] mb-5">
            Đơn giản mỗi ngày, khỏe mạnh dài lâu.
          </p>

          <p className="text-[15px] sm:text-base leading-[1.65] text-[#000000]/80 max-w-md mb-8">
            Trợ lý lập kế hoạch ăn uống 3 bữa dành riêng cho sinh viên: gợi ý món Việt quen thuộc,
            thực đơn 30 ngày linh hoạt, lọc công thức theo chi phí và tạo nhanh giỏ đi chợ mà không
            cần đăng nhập.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#hom-nay" className="btn-indigo">
              KHÁM PHÁ THỰC ĐƠN
            </a>

            <a
              href="#hom-nay"
              aria-label="Cuộn xuống phần gợi ý thực đơn hôm nay"
              className="w-12 h-12 rounded-full border-[1.5px] border-[#234386] text-[#234386] flex items-center justify-center hover:bg-[#234386] hover:text-[#ffffff] transition-colors"
            >
              <ArrowDown size={20} weight="regular" />
            </a>
          </div>
        </motion.div>

        {/* Right column curved photo + Honey Gold flowing ribbon matching 00:00-00:02 */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="lg:col-span-6 w-full"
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
