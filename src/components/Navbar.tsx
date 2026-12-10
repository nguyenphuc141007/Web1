import { useState } from "react";
import { Heart, Leaf, List, ShoppingCart, X } from "./Icons";

interface NavbarProps {
  favoriteCount: number;
  shoppingItemCount: number;
  onOpenShoppingList: () => void;
  onJumpToFavorites: () => void;
}

const navItems = [
  { href: "#hom-nay", label: "THỰC ĐƠN" },
  { href: "#thuc-don-30-ngay", label: "30 NGÀY" },
  { href: "#cong-thuc", label: "CÔNG THỨC" },
  { href: "#kien-thuc", label: "KIẾN THỨC" },
  { href: "#workshop", label: "WORKSHOP" },
];

export function Navbar({
  favoriteCount,
  shoppingItemCount,
  onOpenShoppingList,
  onJumpToFavorites,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fbf9f6]/95 backdrop-blur-sm border-b border-[#000000]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[#234386] hover:opacity-85 transition-opacity shrink-0"
        >
          <span className="w-9 h-9 rounded-full border-[1.5px] border-[#234386] flex items-center justify-center">
            <Leaf size={18} weight="regular" className="text-[#234386]" />
          </span>
          <span className="font-display text-2xl font-bold tracking-[0.04em] leading-none">
            NGÀY 3 BỮA
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#234386] hover:text-[#ed7328] transition-colors py-1 border-b border-transparent hover:border-[#ed7328]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToFavorites}
            aria-label={`Xem ${favoriteCount} món yêu thích`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[32px] border border-[#234386]/25 text-[#234386] text-[12px] font-semibold uppercase tracking-[0.1em] hover:border-[#ed7328] hover:text-[#ed7328] transition-colors cursor-pointer"
          >
            <Heart
              size={15}
              weight={favoriteCount > 0 ? "fill" : "regular"}
              className={favoriteCount > 0 ? "text-[#ed7328]" : "text-[#234386]"}
            />
            <span className="hidden sm:inline">YÊU THÍCH</span>
            <span className="tabular-nums">({favoriteCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenShoppingList}
            aria-label={`Mở danh sách đi chợ (${shoppingItemCount} nguyên liệu)`}
            className="btn-indigo !py-2.5 !px-4 sm:!px-6 !text-[12px]"
          >
            <ShoppingCart size={15} weight="bold" />
            <span className="hidden sm:inline">ĐI CHỢ</span>
            <span className="tabular-nums">({shoppingItemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-[8px] border border-[#234386]/25 text-[#234386] hover:bg-[#234386]/5"
          >
            {mobileOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#000000]/10 bg-[#fbf9f6] px-4 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-[8px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#234386] hover:bg-[#ffffff]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
