import { ArrowRight } from "./Icons";
import bentoMenuImg from "../assets/images/bento-menu.jpg";
import bentoWorkshopImg from "../assets/images/bento-workshop.jpg";
import {
  plannerWorkflowSteps,
  projectOverviewItems,
  surveyOverview,
} from "../data/projectData";

export function HowItWorksAndOverviewSection() {
  return (
    <section id="du-an">
      {/* Split Band 1: Sage Mist (#d8e5d6) Left 50% + Edge-to-Edge Food Photo Right 50% (matching 00:04-00:06) */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#d8e5d6] px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="mx-auto w-full max-w-[480px] lg:mx-0">
            <p className="text-[13px] font-bold tracking-[0.06em] text-[#0e150e] uppercase">
              KHẢO SÁT 176 SINH VIÊN ULIS
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] text-[#0e150e] sm:text-[48px]">
              Vì sao sinh viên khó ăn đủ 3 bữa?
            </h2>

            <div className="mt-8 space-y-5">
              {surveyOverview.stats.slice(0, 3).map((stat) => (
                <div key={stat.id}>
                  <h3 className="text-[18px] font-bold text-[#0e150e] underline underline-offset-4">
                    {stat.value} - {stat.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.35] text-[#0e150e]/85">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="min-h-[360px] lg:min-h-[560px]">
          <img
            src={bentoMenuImg}
            alt="Các hộp thực phẩm chia sẵn cho tuần gồm cơm, đậu phụ, gà xé, trứng luộc và rau xanh"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Split Band 2: Warm Sand (#e8dcc6) Left 50% + Edge-to-Edge Workshop Photo Right 50% (matching 00:06-00:07) */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#e8dcc6] px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="mx-auto w-full max-w-[480px] lg:mx-0">
            <p className="text-[13px] font-bold tracking-[0.06em] text-[#0e150e] uppercase">
              TRONG CĂN BẾP SINH VIÊN
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] text-[#0e150e] sm:text-[48px]">
              Đơn giản mỗi ngày, khỏe mạnh dài lâu.
            </h2>

            <p className="mt-5 text-[17px] leading-[1.4] text-[#0e150e]/90">
              {plannerWorkflowSteps[0].title}: {plannerWorkflowSteps[1].description} {plannerWorkflowSteps[4].description}
            </p>

            <div className="mt-6 space-y-2 border-t border-[#0e150e]/15 pt-5">
              {projectOverviewItems.map((item) => (
                <p key={item.id} className="text-[14px] leading-[1.35] text-[#0e150e]/85">
                  <span className="font-bold text-[#00473c]">{item.label}: </span>
                  {item.value}
                </p>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#workshop"
                className="ghost-link !text-[14px] uppercase tracking-[0.05em] underline underline-offset-4"
              >
                <span>ĐĂNG KÝ WORKSHOP</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="min-h-[360px] lg:min-h-[560px]">
          <img
            src={bentoWorkshopImg}
            alt="Sinh viên ULIS cùng thực hành lập thực đơn tuần từ nguyên liệu tươi"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
