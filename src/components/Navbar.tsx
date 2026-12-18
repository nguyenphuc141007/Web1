import { useEffect, useState } from "react";
import logoN3bImg from "../assets/images/logo-n3b.png";
import { siteConfig } from "../config/siteConfig";
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  Heart,
  List,
  MapPin,
  Phone,
  ShareNetwork,
  ShoppingCart,
  X,
} from "./Icons";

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
  const [contactOpen, setContactOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!contactOpen && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setContactOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, mobileOpen]);

  useEffect(() => {
    if (!contactOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [contactOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#fbf9f6]/95 backdrop-blur-sm border-b border-[#000000]/10">
        <a href="#main-content" className="skip-link">
          Bỏ qua tới nội dung chính
        </a>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#"
            aria-label="NGÀY 3 BỮA - Về đầu trang"
            className="inline-flex items-center hover:opacity-85 transition-opacity shrink-0"
          >
            <img
              src={logoN3bImg}
              alt="Logo NGÀY 3 BỮA (N3B)"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors py-1 border-b whitespace-nowrap ${
                    isActive
                      ? "text-[#c44f0e] border-[#ed7328]"
                      : "text-[#234386] border-transparent hover:text-[#c44f0e] hover:border-[#ed7328]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              aria-expanded={contactOpen}
              className="text-[12px] font-semibold uppercase tracking-[0.15em] text-[#234386] hover:text-[#c44f0e] transition-colors py-1 border-b border-transparent hover:border-[#ed7328] cursor-pointer whitespace-nowrap"
            >
              LIÊN HỆ
            </button>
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
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-[8px] border border-[#234386]/25 text-[#234386] hover:bg-[#234386]/5 cursor-pointer"
            >
              {mobileOpen ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#000000]/10 bg-[#fbf9f6] px-4 py-4">
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`px-3 py-2.5 rounded-[8px] text-[13px] font-semibold uppercase tracking-[0.16em] ${
                      isActive
                        ? "bg-[#ffffff] text-[#c44f0e]"
                        : "text-[#234386] hover:bg-[#ffffff]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setContactOpen(true);
                }}
                className="text-left px-3 py-2.5 rounded-[8px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#234386] hover:bg-[#ffffff] cursor-pointer"
              >
                LIÊN HỆ
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Contact Modal triggered from Navbar */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[8px] bg-[#fbf9f6] border border-[#000000]/15 card-recipe-shadow overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#234386] text-[#ffffff] px-6 py-5 flex items-center justify-between gap-3">
              <div>
                <h2 id="contact-modal-title" className="font-display text-2xl tracking-[0.04em]">
                  LIÊN HỆ NGÀY 3 BỮA
                </h2>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#ffc400] mt-1">
                  {siteConfig.projectMeta.group} - {siteConfig.projectMeta.classCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Đóng hộp thoại liên hệ"
                className="w-10 h-10 rounded-full bg-[#ffffff]/15 text-[#ffffff] flex items-center justify-center hover:bg-[#ffffff]/25 cursor-pointer shrink-0"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="divide-y divide-[#000000]/10 border-y border-[#000000]/10">
                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <EnvelopeSimple size={18} weight="bold" className="text-[#234386] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]">
                        Email nhóm dự án
                      </p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="text-sm font-semibold text-[#000000] hover:text-[#c44f0e] break-all"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-[8px] border border-[#234386]/25 bg-[#ffffff] text-[11px] font-semibold text-[#234386] hover:border-[#234386] inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {emailCopied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
                    <span>{emailCopied ? "Đã chép" : "Chép"}</span>
                  </button>
                </div>

                <div className="py-3.5 flex items-start gap-2.5">
                  <Phone size={18} weight="bold" className="text-[#234386] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]">
                      Số điện thoại
                    </p>
                    <a
                      href={`tel:${siteConfig.contactPhone}`}
                      className="text-sm font-semibold tabular-nums text-[#000000] hover:text-[#c44f0e] mt-0.5 inline-block"
                    >
                      {siteConfig.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-2.5">
                  <MapPin size={18} weight="bold" className="text-[#c44f0e] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]">
                      Địa chỉ
                    </p>
                    <p className="text-sm text-[#000000]/85 mt-0.5">
                      {siteConfig.contactAddress}
                    </p>
                    <p className="text-xs text-[#000000]/65 mt-0.5">
                      {siteConfig.projectMeta.university}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.fanpageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 px-4 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-[#234386] hover:border-[#c44f0e] hover:text-[#c44f0e]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShareNetwork size={15} weight="bold" />
                    Fanpage
                  </span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
                <a
                  href={siteConfig.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 px-4 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-[#234386] hover:border-[#c44f0e] hover:text-[#c44f0e]"
                >
                  <span>TikTok</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </div>

              <a
                href="#phan-hoi"
                onClick={() => setContactOpen(false)}
                className="btn-indigo w-full"
              >
                GỬI PHẢN HỒI TRỰC TIẾP
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
