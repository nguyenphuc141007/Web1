import { BowlFood, EnvelopeSimple, ShareNetwork } from "@phosphor-icons/react";
import { siteConfig } from "../config/siteConfig";
import { companionUnits, teamMembers } from "../data/projectData";

export function TeamAndFooter() {
  return (
    <footer
      id="lien-he"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 pt-14 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Nhóm 108 - Lớp FLF1007 (ULIS)
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Đơn vị đề xuất và thực hiện dự án NGÀY 3 BỮA trong khuôn khổ học phần Công nghệ Thông tin và Truyền thông, Trường Đại học Ngoại ngữ - ĐHQGHN.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {teamMembers.map((member) => (
                <div
                  key={member.studentId}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-[var(--text-primary)]">{member.name}</p>
                    <span className="tabular-nums text-xs font-medium text-[var(--text-secondary)]">
                      {member.studentId}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--accent)]">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Đơn vị đồng hành và liên hệ
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {companionUnits.map((unit) => (
                  <li key={unit}>- {unit}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                Kết nối, góp ý thực đơn hoặc tài trợ hoạt động sinh viên:
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
                <a
                  href={siteConfig.fanpageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <ShareNetwork size={15} weight="bold" aria-hidden="true" />
                  <span>Fanpage NGÀY 3 BỮA</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <BowlFood size={16} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
            <span>
              NGÀY 3 BỮA - Bận đến đâu, ăn đủ bữa, đơn giản mỗi ngày, khỏe mạnh dài lâu.
            </span>
          </div>

          <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-5">
            <a href="#top" className="hover:text-[var(--text-primary)]">
              Trang chủ
            </a>
            <a href="#thuc-don" className="hover:text-[var(--text-primary)]">
              Thực đơn
            </a>
            <a href="#cong-thuc" className="hover:text-[var(--text-primary)]">
              Công thức
            </a>
            <a href="#kien-thuc" className="hover:text-[var(--text-primary)]">
              Kiến thức
            </a>
            <a href="#workshop" className="hover:text-[var(--text-primary)]">
              Workshop
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
