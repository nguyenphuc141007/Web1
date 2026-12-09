import { FormEvent, useMemo, useState } from "react";
import { getRecipeById, MealType, thirtyDayDefaultPlan } from "../data/menuData";
import { getSlotKey } from "../hooks/useMealPlannerStorage";
import { Check, CheckSquare, Copy, Plus, ShoppingCart, Square, Trash, X } from "./Icons";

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

const mealTypesOrder: MealType[] = ["sang", "trua", "toi"];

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
  const [scope, setScope] = useState<"day" | "week">("day");
  const [newItemText, setNewItemText] = useState("");
  const [copied, setCopied] = useState(false);

  const planIngredients = useMemo(() => {
    const targetDays =
      scope === "day"
        ? thirtyDayDefaultPlan.filter((d) => d.day === activeDay)
        : thirtyDayDefaultPlan.filter((d) => d.week === selectedWeek);

    const unique = new Set<string>();
    targetDays.forEach((slot) => {
      mealTypesOrder.forEach((mealType) => {
        const recipeId =
          customPlan[getSlotKey(slot.day, mealType)] ?? slot.defaultRecipeIds[mealType];
        const recipe = getRecipeById(recipeId);
        recipe.ingredients.forEach((ing) => unique.add(ing));
      });
    });

    return Array.from(unique);
  }, [scope, activeDay, selectedWeek, customPlan]);

  if (!open) return null;

  const allItems = [...planIngredients, ...customShoppingItems];
  const checkedCount = allItems.filter((item) => checkedIngredients[item]).length;

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    onAddCustomItem(newItemText);
    setNewItemText("");
  };

  const handleCopyList = async () => {
    const heading =
      scope === "day"
        ? `DANH SÁCH MUA SẮM - NGÀY ${activeDay}`
        : `DANH SÁCH MUA SẮM - TUẦN ${selectedWeek}`;
    const lines = allItems.map((item) => `- [${checkedIngredients[item] ? "x" : " "}] ${item}`);
    const content = [heading, ...lines].join("\n");

    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#000000]/50"
      role="dialog"
      aria-modal="true"
      aria-label="Danh sách mua sắm tự động"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#fbf9f6] border-l border-[#000000]/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Deep Indigo */}
        <div className="bg-[#234386] text-[#ffffff] px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={20} weight="bold" />
            <div>
              <h2 className="font-display text-xl tracking-[0.04em]">DANH SÁCH MUA SẮM</h2>
              <p className="text-xs text-[#ffffff]/80 tabular-nums">
                Đã chọn {checkedCount}/{allItems.length} nguyên liệu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách mua sắm"
            className="w-9 h-9 rounded-full bg-[#ffffff]/15 text-[#ffffff] flex items-center justify-center hover:bg-[#ffffff]/25 cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Scope switcher */}
        <div className="px-6 py-4 border-b border-[#000000]/10 bg-[#ffffff] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScope("day")}
              className={`px-4 py-1.5 rounded-[32px] text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer ${
                scope === "day"
                  ? "bg-[#234386] text-[#ffffff]"
                  : "border border-[#234386]/25 text-[#234386]"
              }`}
            >
              Ngày {activeDay}
            </button>
            <button
              type="button"
              onClick={() => setScope("week")}
              className={`px-4 py-1.5 rounded-[32px] text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer ${
                scope === "week"
                  ? "bg-[#234386] text-[#ffffff]"
                  : "border border-[#234386]/25 text-[#234386]"
              }`}
            >
              Tuần {selectedWeek}
            </button>
          </div>

          {checkedCount > 0 && (
            <button
              type="button"
              onClick={onClearChecked}
              className="text-xs font-semibold text-[#ed7328] hover:underline cursor-pointer"
            >
              Bỏ tích tất cả
            </button>
          )}
        </div>

        {/* Checklist */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-2.5">
          {planIngredients.map((item) => {
            const checked = Boolean(checkedIngredients[item]);
            return (
              <button
                key={item}
                type="button"
                onClick={() => onToggleIngredient(item)}
                className="w-full text-left flex items-start gap-3 rounded-[8px] bg-[#ffffff] border border-[#000000]/10 px-3.5 py-2.5 cursor-pointer hover:border-[#234386]"
              >
                {checked ? (
                  <CheckSquare size={18} weight="fill" className="text-[#234386] shrink-0 mt-0.5" />
                ) : (
                  <Square size={18} className="text-[#000000]/45 shrink-0 mt-0.5" />
                )}
                <span
                  className={`text-sm leading-snug ${
                    checked ? "line-through text-[#000000]/45" : "text-[#000000]"
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}

          {customShoppingItems.length > 0 && (
            <div className="pt-3 border-t border-[#000000]/10 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ed7328]">
                Mục tự thêm
              </p>
              {customShoppingItems.map((item) => {
                const checked = Boolean(checkedIngredients[item]);
                return (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-2 rounded-[8px] bg-[#ffffff] border border-[#ed7328]/30 px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleIngredient(item)}
                      className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare size={18} weight="fill" className="text-[#234386] shrink-0" />
                      ) : (
                        <Square size={18} className="text-[#000000]/45 shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          checked ? "line-through text-[#000000]/45" : "text-[#000000]"
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveCustomItem(item)}
                      aria-label={`Xóa ${item}`}
                      className="text-[#000000]/50 hover:text-[#ed7328] p-1 cursor-pointer"
                    >
                      <Trash size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Add item + Copy */}
        <div className="p-6 border-t border-[#000000]/10 bg-[#ffffff] space-y-3">
          <form onSubmit={handleAddSubmit} className="flex gap-2">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              placeholder="Thêm nhanh (ví dụ: Nước mắm, hành lá)..."
              className="flex-1 rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2 text-sm text-[#000000]"
            />
            <button
              type="submit"
              aria-label="Thêm vào danh sách"
              className="px-3.5 py-2 rounded-[8px] bg-[#ed7328] text-[#ffffff] flex items-center justify-center hover:opacity-90 cursor-pointer"
            >
              <Plus size={18} weight="bold" />
            </button>
          </form>

          <button type="button" onClick={handleCopyList} className="btn-indigo w-full">
            {copied ? (
              <>
                <Check size={16} weight="bold" />
                <span>ĐÃ SAO CHÉP DANH SÁCH</span>
              </>
            ) : (
              <>
                <Copy size={16} weight="bold" />
                <span>SAO CHÉP DANH SÁCH ĐI CHỢ</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
