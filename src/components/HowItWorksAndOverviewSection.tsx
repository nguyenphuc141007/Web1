import bentoChallengeImg from "../assets/images/bento-challenge.jpg";
import bentoMenuImg from "../assets/images/bento-menu.jpg";
import bentoWorkshopImg from "../assets/images/bento-workshop.jpg";
import {
  plannerWorkflowSteps,
  projectOverviewItems,
  surveyOverview,
} from "../data/projectData";
import { BotanicalSprig, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import { ArrowRight } from "./Icons";

export function HowItWorksAndOverviewSection() {
  return (
    <section id="tong-quan" className="relative bg-[#fbf9f6] py-16 sm:py-20 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Community & 176 ULIS Student Survey Spread with Polaroid Collage on Warm Sand Blob (video 00:10-00:11) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left side: Editorial Copy + 176 Student Survey Metrics */}
          <div className="lg:col-span-6">
            <p className="eyebrow-tracked text-[#234386] mb-2">
              CƠ SỞ THỰC TIỄN ({surveyOverview.sampleSize} SINH VIÊN ULIS)
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]">
              CỘNG ĐỒNG SINH VIÊN
            </h2>
            <IndigoDottedRule className="my-3.5" count={10} />
            <p className="font-script text-3xl text-[#234386] mb-6">
              Từ khảo sát thực tế tới giải pháp mỗi ngày
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {surveyOverview.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 card-soft-shadow p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-3xl text-[#ed7328] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-semibold text-[#234386] tabular-nums">
                      {stat.countLabel}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#234386] mt-1.5">{stat.title}</h3>
                  <p className="text-xs leading-relaxed text-[#000000]/70 mt-1">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Focus Causes */}
            <div className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 p-4 mb-7 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#234386]">
                Nguyên nhân trọng tâm dự án giải quyết trực tiếp:
              </p>
              {surveyOverview.causes
                .filter((cause) => cause.selectedByProject)
                .map((cause) => (
                  <div key={cause.id} className="flex items-start gap-3">
                    <span className="px-2.5 py-0.5 rounded-[16px] bg-[#ffc400] text-[#234386] text-xs font-bold tabular-nums shrink-0">
                      {cause.percentage}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#000000]">{cause.label}</p>
                      <p className="text-xs text-[#000000]/70">{cause.summary}</p>
                    </div>
                  </div>
                ))}
            </div>

            <a href="#workshop" className="btn-orange-outline">
              <span>THAM GIA WORKSHOP ULIS</span>
              <ArrowRight size={16} weight="bold" />
            </a>
          </div>

          {/* Right side: Polaroid-style collage over Warm Sand organic blob */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6">
            <OrganicBlob
              variant="sand"
              className="w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] opacity-85"
            />
            <BotanicalSprig
              variant="herb"
              color="#234386"
              className="absolute right-2 top-2 w-32 h-36 opacity-80 z-10"
            />
            <BotanicalSprig
              variant="chopsticks"
              color="#234386"
              className="hidden sm:block absolute left-2 bottom-2 w-28 h-28 opacity-75 z-10"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full max-w-[440px] h-[360px] sm:h-[420px]">
                {/* Top-left Polaroid */}
                <figure className="absolute left-2 sm:left-4 top-2 w-[56%] bg-[#ffffff] p-2.5 pb-6 rounded-[4px] card-recipe-shadow border border-[#000000]/10 -rotate-3 z-10">
                  <img
                    src={bentoWorkshopImg}
                    alt="Sinh viên ULIS trao đổi và thực hành lên thực đơn nhóm"
                    className="w-full aspect-[4/3] object-cover rounded-[2px]"
                    loading="lazy"
                  />
                  <figcaption className="font-script text-lg text-[#234386] text-center mt-2">
                    Workshop sinh viên ULIS
                  </figcaption>
                </figure>

                {/* Bottom-right Polaroid */}
                <figure className="absolute right-2 sm:right-4 bottom-4 w-[58%] bg-[#ffffff] p-2.5 pb-6 rounded-[4px] card-recipe-shadow border border-[#000000]/10 rotate-2 z-20">
                  <img
                    src={bentoMenuImg}
                    alt="Thực đơn 3 bữa cân đối chuẩn bị sẵn từ bếp trọ"
                    className="w-full aspect-[4/3] object-cover rounded-[2px]"
                    loading="lazy"
                  />
                  <figcaption className="font-script text-lg text-[#234386] text-center mt-2">
                    Bữa ăn gọn nhẹ mỗi ngày
                  </figcaption>
                </figure>

                {/* Accent Polaroid stamp */}
                <figure className="hidden sm:block absolute left-10 bottom-2 w-[36%] bg-[#ffffff] p-2 pb-4 rounded-[4px] card-recipe-shadow border border-[#000000]/10 -rotate-6 z-30">
                  <img
                    src={bentoChallengeImg}
                    alt="Thử thách 30 ngày ăn đủ 3 bữa"
                    className="w-full aspect-square object-cover rounded-[2px]"
                    loading="lazy"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* 2. 5-Step Student Meal Planner Flow & Project Overview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-8">
            <p className="eyebrow-tracked text-[#234386] mb-1">CÁCH THỨC HOẠT ĐỘNG</p>
            <h3 className="font-display text-3xl text-[#234386] mb-6">
              5 BƯỚC LẬP KẾ HOẠCH BỮA ĂN
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {plannerWorkflowSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-[8px] bg-[#fbf9f6] border border-[#000000]/10 p-4 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-display text-3xl text-[#ed7328] leading-none block mb-2">
                      {step.stepNumber}
                    </span>
                    <h4 className="text-sm font-bold text-[#234386] leading-snug mb-1.5">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-[#000000]/75">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#234386] text-[#ffffff] rounded-[8px] card-soft-shadow p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="eyebrow-tracked text-[#ffc400] mb-1">TỔNG QUAN DỰ ÁN</p>
              <h3 className="font-display text-3xl text-[#ffffff] mb-5">MÔ HÌNH TRIỂN KHAI</h3>
              <dl className="space-y-4">
                {projectOverviewItems.map((item) => (
                  <div key={item.id} className="border-b border-[#ffffff]/15 pb-3 last:border-b-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffc400]">
                      {item.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#ffffff]/90 mt-1">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
