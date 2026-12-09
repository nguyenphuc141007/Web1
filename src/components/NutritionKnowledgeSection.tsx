import { useState } from "react";
import { CheckSquare, Square } from "@phosphor-icons/react";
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
    <section
      id="kien-thuc"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Kiến thức dinh dưỡng và an toàn thực phẩm
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Tổng hợp nội dung cốt lõi từ tài liệu hướng dẫn tối giản hóa thực đơn và bộ infographic của Nhóm 108.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2.5"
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
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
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
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {activeTab.headline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {activeTab.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeTab.principles.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                  >
                    <h4 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)]/55 p-5 sm:p-6 lg:col-span-5">
              <h4 className="text-base font-bold text-[var(--text-primary)]">
                {activeTab.checklistTitle}
              </h4>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Đánh dấu các mục bạn đã áp dụng trong tuần (được lưu tự động trên máy).
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeTab.checklist.map((item) => {
                  const checked = Boolean(checkedItems[item]);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => onToggleCheck(item)}
                        className="flex w-full items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-page)]"
                      >
                        {checked ? (
                          <CheckSquare
                            size={20}
                            weight="fill"
                            className="mt-0.5 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            size={20}
                            weight="regular"
                            className="mt-0.5 shrink-0 text-[var(--text-secondary)]"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            checked
                              ? "text-[var(--text-secondary)] line-through"
                              : "text-[var(--text-primary)]"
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
