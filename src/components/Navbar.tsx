import { useEffect, useState } from "react";
import {
  BowlFood,
  Heart,
  List,
  Moon,
  ShoppingCart,
  Sun,
  X,
} from "@phosphor-icons/react";
import { ThemeMode } from "../hooks/useTheme";
import { trackEvent } from "../utils/analytics";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  favoriteCount: number;
  shoppingItemCount: number;
  onOpenShoppingList: () => void;
  onJumpToFavorites: () => void;
}

const navItems = [
  { id: "top", href: "#top", label: "Trang chủ" },
  { id: "thuc-don", href: "#thuc-don", label: "Thực đơn" },
  { id: "cong-thuc", href: "#cong-thuc", label: "Công thức" },
  { id: "kien-thuc", href: "#kien-thuc", label: "Kiến thức" },
  { id: "workshop", href: "#workshop", label: "Workshop" },
];

export function Navbar({
  theme,
  onToggleTheme,
  favoriteCount,
  shoppingItemCount,
  onOpenShoppingList,
  onJumpToFavorites,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const sections = navItems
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
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-[var(--accent)] transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
            <BowlFood size={20} weight="bold" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[var(--accent)]">
            NGÀY 3 BỮA
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1.5 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  if (item.id === "thuc-don") {
                    trackEvent("open_30_day_menu", { source: "navbar" });
                  }
                }}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-tint)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onJumpToFavorites}
            aria-label={`Xem món đã lưu (${favoriteCount})`}
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tint)] sm:inline-flex"
          >
            <Heart
              size={15}
              weight={favoriteCount > 0 ? "fill" : "regular"}
              className={favoriteCount > 0 ? "text-[#D9534F]" : "text-[var(--text-secondary)]"}
              aria-hidden="true"
            />
            <span className="tabular-nums">Đã lưu ({favoriteCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              trackEvent("open_shopping_list", { source: "navbar" });
              onOpenShoppingList();
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <ShoppingCart size={15} weight="bold" aria-hidden="true" />
            <span>Mua sắm</span>
            <span className="tabular-nums rounded-full bg-black/15 px-1.5 py-0.5 text-[11px]">
              {shoppingItemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tint)]"
          >
            {theme === "dark" ? (
              <Sun size={16} weight="bold" aria-hidden="true" />
            ) : (
              <Moon size={16} weight="bold" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] lg:hidden"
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
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold ${
                  activeId === item.id
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-tint)]"
                }`}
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
              className="mt-1 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)]"
            >
              <span>Món yêu thích đã lưu</span>
              <span className="tabular-nums text-[var(--accent)]">{favoriteCount}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
