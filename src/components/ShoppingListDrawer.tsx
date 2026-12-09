import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, CheckSquare, Copy, Plus, ShoppingCart, Square, Trash, X } from "./Icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { getRecipeById, MealType, thirtyDayDefaultPlan } from "../data/menuData";
import { getSlotKey } from "../hooks/useMealPlannerStorage";

interface ShoppingListDrawerProps {
  open: boolean;
  onClose: () => void;
  activeDay: number;
  selectedWeek: 1 | 2 | 3 | 4;
  customPlan: Record<string, string>;
  checkedIngredients: Record<string, boolean>;
  customShoppingItems: string[];
  onToggleIngredient: (item: string) => void;
  onAddCustomItem: (item: string) => void;
  onRemoveCustomItem: (item: string) => void;
  onClearChecked: () => void;
}

export function ShoppingListDrawer({
  open,
  onClose,
  activeDay,
  selectedWeek,
  customPlan,
  checkedIngredients,
  customShoppingItems,
  onToggleIngredient,
  onAddCustomItem,
  onRemoveCustomItem,
  onClearChecked,
}: ShoppingListDrawerProps) {
  const reduce = useReducedMotion();
  const [scope, setScope] = useState<"day" | "week">("day");
  const [newItemInput, setNewItemInput] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const autoIngredients = useMemo(() => {
    const targetDays =
      scope === "day"
        ? thirtyDayDefaultPlan.filter((d) => d.day === activeDay)
        : thirtyDayDefaultPlan.filter((d) => d.week === selectedWeek);

    const uniqueMap = new Map<string, number>();
    const mealTypes: MealType[] = ["sang", "trua", "toi"];

    targetDays.forEach((slot) => {
      mealTypes.forEach((type) => {
        const recipeId = customPlan[getSlotKey(slot.day, type)] ?? slot.defaultRecipeIds[type];
        const recipe = getRecipeById(recipeId);
        recipe.ingredients.forEach((ing) => {
          uniqueMap.set(ing, (uniqueMap.get(ing) ?? 0) + 1);
        });
      });
    });

    return Array.from(uniqueMap.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [scope, activeDay, selectedWeek, customPlan]);

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    if (!newItemInput.trim()) return;
    onAddCustomItem(newItemInput);
    setNewItemInput("");
  };

  const handleCopyList = async () => {
    const lines = [
      `DANH SÁCH MUA SẮM - NGÀY 3 BỮA (${scope === "day" ? `Ngày ${activeDay}` : `Tuần ${selectedWeek}`})`,
      ...autoIngredients.map(
        (item) =>
          `- [${checkedIngredients[item.name] ? "x" : " "}] ${item.name}${item.count > 1 ? ` (x${item.count} bữa)` : ""}`
      ),
      ...customShoppingItems.map(
        (item) => `- [${checkedIngredients[item] ? "x" : " "}] ${item}`
      ),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked or unavailable
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shopping-drawer-title"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0e150e]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="sweet-shadow relative z-10 flex h-full w-full max-w-md flex-col bg-[#f4f3e7]"
          >
            <div className="flex items-center justify-between border-b border-[#8c8c82]/30 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingCart size={20} weight="bold" className="text-[#00473c]" aria-hidden="true" />
                <h2 id="shopping-drawer-title" className="font-display text-2xl text-[#0e150e]">
                  Danh sách mua sắm
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng danh sách mua sắm"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#8c8c82]/40 text-[#0e150e]"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[#8c8c82]/30 bg-[#d8e5d6]/60 px-6 py-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setScope("day")}
                  className={`cursor-pointer rounded-full px-3 py-2 text-[13px] font-bold transition-colors ${
                    scope === "day"
                      ? "bg-[#e6ff55] text-[#0e150e]"
                      : "border border-[#00473c]/30 bg-[#f4f3e7] text-[#0e150e]"
                  }`}
                >
                  Theo Ngày {activeDay}
                </button>
                <button
                  type="button"
                  onClick={() => setScope("week")}
                  className={`cursor-pointer rounded-full px-3 py-2 text-[13px] font-bold transition-colors ${
                    scope === "week"
                      ? "bg-[#e6ff55] text-[#0e150e]"
                      : "border border-[#00473c]/30 bg-[#f4f3e7] text-[#0e150e]"
                  }`}
                >
                  Cả Tuần {selectedWeek}
                </button>
              </div>
              <p className="mt-2.5 text-[13px] text-[#555555]">
                Tổng hợp nguyên liệu từ thực đơn bạn đang chọn và lưu tự động trên trình duyệt.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <form onSubmit={handleAddItem} className="mb-6">
                <label
                  htmlFor="custom-shopping-item"
                  className="block text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase"
                >
                  Thêm món cần mua thêm
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="custom-shopping-item"
                    type="text"
                    value={newItemInput}
                    onChange={(e) => setNewItemInput(e.target.value)}
                    placeholder="Ví dụ: Nước mắm, dầu ăn, trái cây..."
                    className="min-w-0 flex-1 rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3 py-2 text-[14px] text-[#0e150e] placeholder:text-[#555555]"
                  />
                  <button
                    type="submit"
                    aria-label="Thêm vào danh sách"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#e6ff55] px-4 py-2 text-[13px] font-bold text-[#0e150e]"
                  >
                    <Plus size={14} weight="bold" aria-hidden="true" />
                    <span>Thêm</span>
                  </button>
                </div>
              </form>

              {customShoppingItems.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                    Món bạn tự thêm
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {customShoppingItems.map((item) => {
                      const isChecked = Boolean(checkedIngredients[item]);
                      return (
                        <li
                          key={item}
                          className="flex items-center justify-between gap-2 rounded-[8px] bg-[#e8dcc6]/70 px-3.5 py-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => onToggleIngredient(item)}
                            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
                          >
                            {isChecked ? (
                              <CheckSquare size={18} weight="fill" className="shrink-0 text-[#00473c]" aria-hidden="true" />
                            ) : (
                              <Square size={18} weight="regular" className="shrink-0 text-[#555555]" aria-hidden="true" />
                            )}
                            <span
                              className={`truncate text-[14px] ${
                                isChecked
                                  ? "text-[#555555] line-through"
                                  : "text-[#0e150e]"
                              }`}
                            >
                              {item}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveCustomItem(item)}
                            aria-label={`Xóa ${item}`}
                            className="cursor-pointer text-[#555555] hover:text-[#00473c]"
                          >
                            <Trash size={14} weight="bold" aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                  Nguyên liệu từ thực đơn ({autoIngredients.length})
                </h3>
                <ul className="mt-2 space-y-2">
                  {autoIngredients.map((item) => {
                    const isChecked = Boolean(checkedIngredients[item.name]);
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          onClick={() => onToggleIngredient(item.name)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] bg-[#d8e5d6]/45 px-3.5 py-2.5 text-left hover:bg-[#d8e5d6]"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {isChecked ? (
                              <CheckSquare size={18} weight="fill" className="shrink-0 text-[#00473c]" aria-hidden="true" />
                            ) : (
                              <Square size={18} weight="regular" className="shrink-0 text-[#555555]" aria-hidden="true" />
                            )}
                            <span
                              className={`text-[14px] ${
                                isChecked ? "text-[#555555] line-through" : "text-[#0e150e]"
                              }`}
                            >
                              {item.name}
                            </span>
                          </span>

                          {item.count > 1 && (
                            <span className="tabular-nums shrink-0 rounded-[20px] bg-[#e6ff55] px-2.5 py-0.5 text-[11px] font-bold text-[#0e150e]">
                              x{item.count} bữa
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#8c8c82]/30 bg-[#e8dcc6]/50 px-6 py-4">
              <button
                type="button"
                onClick={onClearChecked}
                className="btn-forest-outline cursor-pointer !px-4 !py-2 !text-[13px]"
              >
                Bỏ tick tất cả
              </button>

              <button
                type="button"
                onClick={handleCopyList}
                className="btn-lime cursor-pointer !px-5 !py-2.5 !text-[14px]"
              >
                {copied ? (
                  <>
                    <Check size={15} weight="bold" aria-hidden="true" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} weight="bold" aria-hidden="true" />
                    <span>Sao chép danh sách</span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
