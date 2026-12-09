import { useState } from "react";
import { CheckSquare, Square } from "./Icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nutritionTabs, NutritionTab } from "../data/projectData";
import { trackEvent } from "../utils/analytics";

interface NutritionKnowledgeSectionProps {
  checkedItems: Record<string, boolean>;
  onToggleCheck: (item: string) => void;
}

export function NutritionKnowledgeSection({
  checkedItems,
  onToggleCheck,
}: NutritionKnowledgeSectionProps) {
  const reduce = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState<NutritionTab["id"]>("balance");

  const activeTab = nutritionTabs.find((tab) => tab.id === activeTabId) ?? nutritionTabs[0];

  return (
    <section id="kien-thuc" className="bg-[#f4f3e7] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
            CẨM NANG SINH VIÊN
          </p>
          <h2 className="font-display mt-2 text-4xl leading-[0.95] text-[#0e150e] sm:text-[48px]">
            Kiến thức dinh dưỡng và an toàn thực phẩm
          </h2>
        </div>

        {/* Oversized Text-Only Category Tabs with Dot Indicator */}
        <div
          className="mt-10 flex flex-wrap items-start gap-8 sm:gap-10"
          role="tablist"
          aria-label="Chủ đề kiến thức dinh dưỡng"
        >
          {nutritionTabs.map((tab) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackEvent("switch_nutrition_tab", { tab: tab.id });
                }}
                className="flex cursor-pointer flex-col items-center text-left transition-opacity hover:opacity-75"
              >
                <span className="font-display text-2xl leading-[1.05] text-[#0e150e] sm:text-[34px]">
                  {tab.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2 h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-[#00473c]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <h3 className="font-editorial text-[34px] leading-[1.0] text-[#00473c] sm:text-[42px]">
                {activeTab.headline}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.35] text-[#555555]">
                {activeTab.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {activeTab.principles.map((item) => (
                  <div key={item.title} className="border-t border-[#8c8c82]/35 pt-4">
                    <h4 className="text-[18px] font-bold text-[#0e150e]">{item.title}</h4>
                    <p className="mt-1.5 text-[15px] leading-[1.35] text-[#555555]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[#d8e5d6] p-6 sm:p-8 lg:col-span-5">
              <h4 className="text-[20px] font-bold text-[#0e150e]">{activeTab.checklistTitle}</h4>
              <p className="mt-1 text-[14px] text-[#555555]">
                Đánh dấu các mục đã áp dụng trong tuần (lưu tự động trên trình duyệt).
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeTab.checklist.map((item) => {
                  const checked = Boolean(checkedItems[item]);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onToggleCheck(item)}
                        className="flex w-full cursor-pointer items-start gap-3 rounded-[16px] bg-[#f4f3e7] px-4 py-3 text-left transition-opacity hover:opacity-90"
                      >
                        {checked ? (
                          <CheckSquare
                            size={20}
                            weight="fill"
                            className="mt-0.5 shrink-0 text-[#00473c]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            size={20}
                            weight="regular"
                            className="mt-0.5 shrink-0 text-[#555555]"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`text-[15px] leading-[1.3] ${
                            checked ? "text-[#555555] line-through" : "text-[#0e150e]"
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
