import {
  BookOpenText,
  BowlFood,
  CalendarCheck,
  GearSix,
  UsersThree,
} from "@phosphor-icons/react";
import {
  howItWorksHighlights,
  plannerWorkflowSteps,
  projectOverviewItems,
  surveyOverview,
} from "../data/projectData";

const highlightIcons = [CalendarCheck, BowlFood, BookOpenText, UsersThree];

export function HowItWorksAndOverviewSection() {
  return (
    <section
      id="du-an"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Mockup's "Trang web hoạt động như thế nào?" */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--accent-ink)]">
              <GearSix size={17} weight="bold" aria-hidden="true" />
              <span>Trang web hoạt động như thế nào?</span>
            </div>

            <div className="mt-6 space-y-5">
              {howItWorksHighlights.map((item, idx) => {
                const Icon = highlightIcons[idx];
                return (
                  <div key={item.id} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-soft)] text-[var(--accent)]">
                      <Icon size={20} weight="duotone" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 5-step Student Meal Planner flow from Brief Section 3 */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Quy trình sử dụng hằng ngày, không cần đăng nhập
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Toàn bộ lựa chọn thực đơn, món yêu thích và danh sách mua sắm được lưu trực tiếp trên trình duyệt của bạn qua LocalStorage.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {plannerWorkflowSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <span className="tabular-nums text-xs font-extrabold text-[var(--accent)]">
                    Bước {step.stepNumber}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Overview bar matching mockup bottom */}
        <div className="mt-10 grid grid-cols-1 items-center gap-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]">
              Tổng quan dự án
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-9">
            {projectOverviewItems.map((item) => (
              <div key={item.id}>
                <p className="text-xs font-bold text-[var(--accent)]">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Survey evidence from 176 ULIS students */}
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)]/55 p-6 sm:p-7">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Căn cứ từ khảo sát 176 sinh viên ULIS
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Dự án tập trung giải quyết 2 rào cản chính: hạn chế về thời gian (41,5%) và thiếu kỹ năng lập thực đơn tiết kiệm (9,7%).
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {surveyOverview.stats.map((stat) => (
              <div key={stat.id}>
                <p className="tabular-nums text-3xl font-extrabold text-[var(--accent)]">
                  {stat.value}
                </p>
                <p className="mt-0.5 tabular-nums text-xs font-medium text-[var(--text-secondary)]">
                  {stat.countLabel}
                </p>
                <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">{stat.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
