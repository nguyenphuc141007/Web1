import bentoChallengeImg from "../assets/images/bento-challenge.jpg";
import { ArrowRight } from "./Icons";
import ScrollExpand from "./ScrollExpand";

export function ChallengeScrollExpandSection() {
  return (
    <section
      aria-label="Thử thách 30 ngày ăn đủ 3 bữa"
      className="bg-[#fbf9f6] border-t border-[#000000]/10"
    >
      <ScrollExpand
        src={bentoChallengeImg}
        alt="Mâm cơm thử thách 30 ngày ăn đủ 3 bữa của sinh viên ULIS"
        title="THỬ THÁCH 30 NGÀY"
        scrollHint="CUỘN XUỐNG ĐỂ MỞ RỘNG KHUNG HÌNH"
        startWidth={48}
        startHeight={60}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.32}
        scrollDistance={1.0}
        holdDistance={0.25}
        overlayScrim={0.85}
        useWindowScroll
      >
        <div className="max-w-2xl mx-auto">
          <p className="eyebrow-tracked text-[#ffc400] mb-3">
            CHIẾN DỊCH CỘNG ĐỒNG ULIS - THÁNG 04/2027
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-[#ffffff]">
            ĂN ĐỦ 3 BỮA, KHỎE MẠNH DÀI LÂU
          </h2>
          <p className="font-script text-3xl sm:text-4xl text-[#ffc400] mt-2 mb-5">
            Bắt đầu từ một thực đơn nhỏ mỗi sáng
          </p>
          <p className="text-[15px] sm:text-base leading-[1.65] text-[#ffffff]/90 mb-8 max-w-xl mx-auto">
            Tham gia hành trình duy trì thói quen ăn đủ sáng, trưa, tối trong 30 ngày liên tiếp
            cùng cộng đồng sinh viên ULIS, tiết kiệm thời gian và chủ động chi phí ngay tại bếp trọ.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#workshop" className="btn-white-pill">
              <span>ĐĂNG KÝ WORKSHOP ULIS</span>
              <ArrowRight size={15} weight="bold" />
            </a>
            <a href="#thuc-don-30-ngay" className="btn-indigo">
              <span>MỞ LỊCH 30 NGÀY</span>
            </a>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}
