import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  formatVnd,
  getRecipeById,
  MealType,
  mealTypeLabels,
  recipeCatalog,
  thirtyDayDefaultPlan,
} from "../data/menuData";
import { getSlotKey } from "../hooks/useMealPlannerStorage";
import {
  ArrowCounterClockwise,
  Check,
  CheckSquare,
  Copy,
  Plus,
  ShoppingCart,
  Square,
  Trash,
  X,
} from "./Icons";

interface ShoppingListDrawerProps {
  open: boolean;
  onClose: () => void;
  activeDay: number;
  selectedWeek: 1 | 2 | 3 | 4;
  customPlan: Record<string, string>;
  shoppingRecipeIds: string[];
  excludedIngredients: string[];
  checkedIngredients: Record<string, boolean>;
  customShoppingItems: string[];
  onAddShoppingRecipes: (recipeIds: string[]) => void;
  onRemoveShoppingRecipe: (recipeId: string) => void;
  onExcludeIngredient: (item: string) => void;
  onRestoreExcludedIngredients: () => void;
  onClearShoppingList: () => void;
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
  shoppingRecipeIds,
  excludedIngredients,
  checkedIngredients,
  customShoppingItems,
  onAddShoppingRecipes,
  onRemoveShoppingRecipe,
  onExcludeIngredient,
  onRestoreExcludedIngredients,
  onClearShoppingList,
  onToggleIngredient,
  onAddCustomItem,
  onRemoveCustomItem,
  onClearChecked,
}: ShoppingListDrawerProps) {
  const [selectedQuickRecipeId, setSelectedQuickRecipeId] = useState<string>(recipeCatalog[0].id);
  const [newItemText, setNewItemText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const selectedRecipes = useMemo(
    () => shoppingRecipeIds.map((id) => getRecipeById(id)),
    [shoppingRecipeIds]
  );

  const availableRecipes = useMemo(
    () => recipeCatalog.filter((r) => !shoppingRecipeIds.includes(r.id)),
    [shoppingRecipeIds]
  );

  const activeIngredients = useMemo(() => {
    const excludedSet = new Set(excludedIngredients);
    const unique = new Set<string>();
    selectedRecipes.forEach((recipe) => {
      recipe.ingredients.forEach((ing) => {
        if (!excludedSet.has(ing)) {
          unique.add(ing);
        }
      });
    });
    return Array.from(unique);
  }, [selectedRecipes, excludedIngredients]);

  const uniqueCustomItems = useMemo(() => {
    const activeSet = new Set(activeIngredients);
    return customShoppingItems.filter((item) => !activeSet.has(item));
  }, [activeIngredients, customShoppingItems]);

  if (!open) return null;

  const allItems = [...activeIngredients, ...uniqueCustomItems];
  const checkedCount = allItems.filter((item) => checkedIngredients[item]).length;

  const handleQuickAddRecipe = (e: FormEvent) => {
    e.preventDefault();
    const targetId = availableRecipes.some((r) => r.id === selectedQuickRecipeId)
      ? selectedQuickRecipeId
      : availableRecipes[0]?.id;
    if (!targetId) return;
    onAddShoppingRecipes([targetId]);
    const nextRemaining = availableRecipes.find((r) => r.id !== targetId);
    if (nextRemaining) {
      setSelectedQuickRecipeId(nextRemaining.id);
    }
  };

  const handleImportDay = () => {
    const daySlot =
      thirtyDayDefaultPlan.find((d) => d.day === activeDay) ?? thirtyDayDefaultPlan[0];
    const ids = mealTypesOrder.map(
      (mealType) =>
        customPlan[getSlotKey(daySlot.day, mealType)] ?? daySlot.defaultRecipeIds[mealType]
    );
    onAddShoppingRecipes(ids);
  };

  const handleImportWeek = () => {
    const weekSlots = thirtyDayDefaultPlan.filter((d) => d.week === selectedWeek);
    const ids: string[] = [];
    weekSlots.forEach((slot) => {
      mealTypesOrder.forEach((mealType) => {
        ids.push(customPlan[getSlotKey(slot.day, mealType)] ?? slot.defaultRecipeIds[mealType]);
      });
    });
    onAddShoppingRecipes(ids);
  };

  const handleAddCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    onAddCustomItem(newItemText);
    setNewItemText("");
  };

  const handleCopyList = async () => {
    const lines: string[] = ["DANH SÁCH ĐI CHỢ - NGÀY 3 BỮA"];
    if (selectedRecipes.length > 0) {
      lines.push(
        `Món chuẩn bị nấu (${selectedRecipes.length}): ${selectedRecipes.map((r) => r.name).join(", ")}`
      );
      lines.push("");
    }
    lines.push("Nguyên liệu cần mua:");
    allItems.forEach((item) => {
      lines.push(`- [${checkedIngredients[item] ? "x" : " "}] ${item}`);
    });

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const dropdownValue = availableRecipes.some((r) => r.id === selectedQuickRecipeId)
    ? selectedQuickRecipeId
    : (availableRecipes[0]?.id ?? "");

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#000000]/50"
      role="dialog"
      aria-modal="true"
      aria-label="Danh sách đi chợ"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#fbf9f6] border-l border-[#000000]/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Deep Indigo */}
        <div className="bg-[#234386] text-[#ffffff] px-6 py-5 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={20} weight="bold" />
            <div>
              <h2 className="font-display text-xl tracking-[0.04em]">DANH SÁCH ĐI CHỢ</h2>
              <p className="text-xs text-[#ffffff]/85 tabular-nums">
                {selectedRecipes.length} món chuẩn bị nấu - Đã mua {checkedCount}/{allItems.length}{" "}
                nguyên liệu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách đi chợ"
            className="w-10 h-10 rounded-full bg-[#ffffff]/15 text-[#ffffff] flex items-center justify-center hover:bg-[#ffffff]/25 cursor-pointer shrink-0"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Section 1: Món chuẩn bị nấu */}
          <div className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#234386]">
                1. Món chuẩn bị nấu ({selectedRecipes.length})
              </h3>
              {(selectedRecipes.length > 0 || allItems.length > 0) && (
                <button
                  type="button"
                  onClick={onClearShoppingList}
                  className="text-[11px] font-semibold text-[#c44f0e] hover:underline cursor-pointer"
                >
                  Làm mới tất cả
                </button>
              )}
            </div>

            {availableRecipes.length > 0 && (
              <form onSubmit={handleQuickAddRecipe} className="flex gap-2">
                <select
                  aria-label="Chọn món muốn nấu"
                  value={dropdownValue}
                  onChange={(e) => setSelectedQuickRecipeId(e.target.value)}
                  className="flex-1 min-w-0 rounded-[8px] border border-[#000000]/20 bg-[#fbf9f6] px-3 py-2 text-xs font-medium text-[#000000]"
                >
                  {availableRecipes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {mealTypeLabels[r.mealType]}: {r.name}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-[8px] bg-[#234386] text-[#ffffff] text-xs font-semibold inline-flex items-center gap-1 hover:opacity-90 cursor-pointer shrink-0"
                >
                  <Plus size={14} weight="bold" />
                  <span>Thêm món</span>
                </button>
              </form>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleImportDay}
                className="px-3 py-1.5 rounded-[32px] border border-[#234386]/25 bg-[#fbf9f6] text-[11px] font-semibold text-[#234386] hover:border-[#234386] cursor-pointer"
              >
                + 3 bữa Ngày {activeDay}
              </button>
              <button
                type="button"
                onClick={handleImportWeek}
                className="px-3 py-1.5 rounded-[32px] border border-[#c44f0e]/45 bg-[#fbf9f6] text-[11px] font-semibold text-[#c44f0e] hover:bg-[#c44f0e] hover:text-[#ffffff] transition-colors cursor-pointer"
              >
                + Cả Tuần {selectedWeek}
              </button>
            </div>

            {selectedRecipes.length === 0 ? (
              <p className="text-xs leading-relaxed text-[#000000]/70 bg-[#fbf9f6] rounded-[8px] p-3">
                Chưa có món nào trong danh sách. Hãy chọn món ở ô trên hoặc bấm &ldquo;+ Đi
                chợ&rdquo; ngay trên các thẻ món ăn để tự động cập nhật nguyên liệu cần mua.
              </p>
            ) : (
              <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedRecipes.map((recipe) => (
                  <li
                    key={recipe.id}
                    className="flex items-center justify-between gap-2.5 rounded-[8px] bg-[#fbf9f6] border border-[#000000]/10 p-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="w-10 h-10 rounded-[6px] object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#234386] truncate">{recipe.name}</p>
                        <p className="text-[11px] text-[#000000]/65 tabular-nums">
                          {mealTypeLabels[recipe.mealType]} - {recipe.ingredients.length} nguyên liệu
                          - ~{formatVnd(recipe.costVnd)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveShoppingRecipe(recipe.id)}
                      aria-label={`Bỏ món ${recipe.name} khỏi danh sách đi chợ`}
                      title="Bỏ món này"
                      className="w-9 h-9 flex items-center justify-center rounded-[6px] text-[#000000]/60 hover:text-[#c44f0e] hover:bg-[#ffffff] cursor-pointer shrink-0"
                    >
                      <X size={15} weight="bold" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Section 2: Danh sách nguyên liệu cần mua */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#234386]">
                2. Nguyên liệu cần đi chợ ({allItems.length})
              </h3>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={onClearChecked}
                  className="text-[11px] font-semibold text-[#c44f0e] hover:underline cursor-pointer"
                >
                  Bỏ tích đã mua
                </button>
              )}
            </div>

            {excludedIngredients.length > 0 && (
              <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#a2d3a6]/35 border border-[#234386]/20 px-3 py-2 text-xs text-[#234386]">
                <span className="tabular-nums">
                  Đã bỏ {excludedIngredients.length} nguyên liệu sẵn có ở phòng trọ
                </span>
                <button
                  type="button"
                  onClick={onRestoreExcludedIngredients}
                  className="inline-flex items-center gap-1 font-bold hover:underline cursor-pointer shrink-0"
                >
                  <ArrowCounterClockwise size={13} weight="bold" />
                  <span>Khôi phục</span>
                </button>
              </div>
            )}

            {allItems.length === 0 ? (
              <div className="rounded-[8px] border border-dashed border-[#000000]/20 bg-[#ffffff] px-4 py-6 text-center text-xs text-[#000000]/65">
                Danh sách nguyên liệu đang trống. Thêm món muốn nấu hoặc nhập đồ cần mua ở bên dưới.
              </div>
            ) : (
              <div className="space-y-2">
                {activeIngredients.map((item) => {
                  const checked = Boolean(checkedIngredients[item]);
                  return (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-2 rounded-[8px] bg-[#ffffff] border border-[#000000]/10 px-3.5 py-2.5 hover:border-[#234386]/40"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleIngredient(item)}
                        aria-pressed={checked}
                        className="flex items-start gap-3 text-left flex-1 cursor-pointer min-w-0"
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

                      <button
                        type="button"
                        onClick={() => onExcludeIngredient(item)}
                        aria-label={`Bỏ ${item} khỏi danh sách`}
                        title="Bỏ nguyên liệu này"
                        className="w-9 h-9 flex items-center justify-center rounded-[6px] text-[#000000]/55 hover:text-[#c44f0e] hover:bg-[#fbf9f6] cursor-pointer shrink-0"
                      >
                        <Trash size={15} />
                      </button>
                    </div>
                  );
                })}

                {uniqueCustomItems.map((item) => {
                  const checked = Boolean(checkedIngredients[item]);
                  return (
                    <div
                      key={`custom-${item}`}
                      className="flex items-center justify-between gap-2 rounded-[8px] bg-[#ffffff] border border-[#c44f0e]/35 px-3.5 py-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleIngredient(item)}
                        aria-pressed={checked}
                        className="flex items-start gap-3 text-left flex-1 cursor-pointer min-w-0"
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
                        <div className="min-w-0">
                          <span
                            className={`text-sm leading-snug block ${
                              checked ? "line-through text-[#000000]/55" : "text-[#000000]"
                            }`}
                          >
                            {item}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#c44f0e]">
                            Tự thêm
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveCustomItem(item)}
                        aria-label={`Xóa ${item}`}
                        title="Xóa mục tự thêm"
                        className="w-9 h-9 flex items-center justify-center rounded-[6px] text-[#000000]/55 hover:text-[#c44f0e] hover:bg-[#fbf9f6] cursor-pointer shrink-0"
                      >
                        <Trash size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer: Add custom item + Copy */}
        <div className="p-5 border-t border-[#000000]/10 bg-[#ffffff] space-y-3 shrink-0">
          <form onSubmit={handleAddCustomSubmit} className="flex gap-2">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              placeholder="Thêm đồ cần mua lẻ (nước mắm, hành lá...)"
              className="flex-1 rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2 text-sm text-[#000000] placeholder:text-[#000000]/60"
            />
            <button
              type="submit"
              aria-label="Thêm nguyên liệu tự nhập"
              className="px-3.5 py-2 rounded-[8px] bg-[#c44f0e] text-[#ffffff] flex items-center justify-center hover:opacity-90 cursor-pointer"
            >
              <Plus size={18} weight="bold" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleCopyList}
            disabled={allItems.length === 0}
            className="btn-indigo w-full disabled:opacity-45 disabled:cursor-not-allowed"
          >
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
