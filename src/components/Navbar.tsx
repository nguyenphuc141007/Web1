import { useEffect, useState } from "react";
import { List, X } from "./Icons";
import { trackEvent } from "../utils/analytics";

interface NavbarProps {
  favoriteCount: number;
  shoppingItemCount: number;
  onOpenShoppingList: () => void;
  onJumpToFavorites: () => void;
}

const leftNavItems = [
  { id: "top", href: "#top", label: "TRANG CHỦ" },
  { id: "thuc-don", href: "#thuc-don", label: "THỰC ĐƠN" },
  { id: "cong-thuc", href: "#cong-thuc", label: "CÔNG THỨC" },
];

const rightNavItems = [
  { id: "kien-thuc", href: "#kien-thuc", label: "KIẾN THỨC" },
  { id: "workshop", href: "#workshop", label: "WORKSHOP" },
];

export function Navbar({
  favoriteCount,
  shoppingItemCount,
  onOpenShoppingList,
  onJumpToFavorites,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const allItems = [...leftNavItems, ...rightNavItems];
    const sections = allItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#8c8c82]/25 bg-[#f4f3e7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Điều hướng trái" className="hidden items-center gap-6 lg:flex">
          {leftNavItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => {
                if (item.id === "thuc-don") {
                  trackEvent("open_30_day_menu", { source: "navbar" });
                }
              }}
              className={`whitespace-nowrap text-[12px] font-bold tracking-[0.06em] uppercase transition-opacity hover:opacity-70 ${
                activeId === item.id
                  ? "text-[#00473c] underline decoration-2 underline-offset-8"
                  : "text-[#0e150e]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="shrink-0 text-[24px] font-bold lowercase tracking-[-0.02em] text-[#00473c] sm:text-[26px]"
        >
          ngày 3 bữa
        </a>

        <div className="flex shrink-0 items-center gap-5">
          <nav aria-label="Điều hướng phải" className="hidden items-center gap-6 lg:flex">
            {rightNavItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`whitespace-nowrap text-[12px] font-bold tracking-[0.06em] uppercase transition-opacity hover:opacity-70 ${
                  activeId === item.id
                    ? "text-[#00473c] underline decoration-2 underline-offset-8"
                    : "text-[#0e150e]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onJumpToFavorites}
            aria-label={`Xem món đã lưu (${favoriteCount})`}
            className="hidden cursor-pointer whitespace-nowrap text-[12px] font-bold tracking-[0.06em] text-[#0e150e] uppercase hover:opacity-70 sm:inline-block"
          >
            ĐÃ LƯU <span className="tabular-nums">({favoriteCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              trackEvent("open_shopping_list", { source: "navbar" });
              onOpenShoppingList();
            }}
            className="cursor-pointer whitespace-nowrap rounded-full bg-[#00473c] px-5 py-2 text-[12px] font-bold tracking-[0.06em] text-[#f4f3e7] uppercase transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <span>MUA SẮM</span>
            <span className="ml-1 tabular-nums">({shoppingItemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#00473c] text-[#00473c] lg:hidden"
          >
            {mobileOpen ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#8c8c82]/25 bg-[#f4f3e7] px-4 py-4 lg:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-3">
            {[...leftNavItems, ...rightNavItems].map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-[13px] font-bold tracking-[0.05em] text-[#0e150e] uppercase"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToFavorites();
              }}
              className="mt-1 flex cursor-pointer items-center justify-between rounded-[8px] border border-[#00473c]/30 bg-[#d8e5d6]/50 px-4 py-2.5 text-[12px] font-bold tracking-[0.05em] text-[#00473c] uppercase"
            >
              <span>MÓN YÊU THÍCH ĐÃ LƯU</span>
              <span className="tabular-nums">({favoriteCount})</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
