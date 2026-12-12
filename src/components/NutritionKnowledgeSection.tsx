import { useState } from "react";
import { nutritionTabs, NutritionTab } from "../data/projectData";
import { BotanicalSprig, IndigoDottedRule } from "./BotanicalAccents";
import { CheckSquare, Square } from "./Icons";

interface NutritionKnowledgeSectionProps {
  checkedItems: Record<string, boolean>;
  onToggleCheck: (item: string) => void;
}

export function NutritionKnowledgeSection({
  checkedItems,
  onToggleCheck,
}: NutritionKnowledgeSectionProps) {
  const [activeTabId, setActiveTabId] = useState<NutritionTab["id"]>("balance");
  const currentTab = nutritionTabs.find((t) => t.id === activeTabId) ?? nutritionTabs[0];

  const completedCount = currentTab.checklist.filter((item) => checkedItems[item]).length;
  const progressPercent = Math.round((completedCount / currentTab.checklist.length) * 100);

  return (
    <section
      id="kien-thuc"
      className="relative bg-[#fbf9f6] py-16 sm:py-20 border-t border-[#000000]/10 overflow-x-clip"
    >
      <BotanicalSprig
        variant="branch"
        color="#6aa8dc"
        className="hidden lg:block absolute right-0 top-12 w-36 h-44 opacity-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]">
              KIẾN THỨC DINH DƯỠNG & ATTP
            </h2>
            <IndigoDottedRule className="my-3.5" count={10} />
            <p className="font-script text-3xl text-[#234386]">
              Ngắn gọn, thực tế, áp dụng ngay tại bếp trọ
            </p>
          </div>

          <div role="tablist" aria-label="Chủ đề dinh dưỡng" className="flex flex-wrap gap-2">
            {nutritionTabs.map((tab) => {
              const active = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-4 py-2.5 rounded-[32px] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#234386] text-[#ffffff]"
                      : "border border-[#234386]/30 bg-[#ffffff] text-[#234386] hover:border-[#c44f0e] hover:text-[#c44f0e]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div role="tabpanel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Principles */}
          <div className="lg:col-span-7 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl text-[#234386] mb-2">
              {currentTab.headline}
            </h3>
            <p className="text-[15px] leading-[1.6] text-[#000000]/75 mb-6">
              {currentTab.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentTab.principles.map((item) => (
                <div key={item.title} className="border-t border-[#234386]/20 pt-4">
                  <h4 className="text-sm font-bold text-[#234386] mb-1.5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#ffc400] shrink-0" />
                    <span>{item.title}</span>
                  </h4>
                  <p className="text-xs leading-relaxed text-[#000000]/75">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Interactive Market & Fridge Checklist */}
          <div className="lg:col-span-5 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#234386]">
                {currentTab.checklistTitle}
              </h3>
              <span className="text-xs font-bold text-[#c44f0e] tabular-nums">
                {completedCount}/{currentTab.checklist.length}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-2 rounded-[16px] bg-[#fbf9f6] border border-[#000000]/10 overflow-hidden mb-5">
              <div
                className="h-full bg-[#234386] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-2.5">
              {currentTab.checklist.map((item) => {
                const checked = Boolean(checkedItems[item]);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => onToggleCheck(item)}
                    className={`w-full text-left flex items-start gap-3 rounded-[8px] border px-3.5 py-3 transition-colors cursor-pointer ${
                      checked
                        ? "bg-[#a2d3a6]/30 border-[#234386]/35"
                        : "bg-[#fbf9f6] border-[#000000]/12 hover:border-[#234386]"
                    }`}
                  >
                    {checked ? (
                      <CheckSquare
                        size={18}
                        weight="fill"
                        className="text-[#234386] shrink-0 mt-0.5"
                      />
                    ) : (
                      <Square size={18} className="text-[#000000]/45 shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-sm leading-snug ${
                        checked ? "line-through text-[#000000]/55" : "text-[#000000]"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
