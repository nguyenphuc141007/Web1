import { ArrowRight } from "./Icons";
import { siteConfig } from "../config/siteConfig";
import { companionUnits, teamMembers } from "../data/projectData";

export function TeamAndFooter() {
  return (
    <footer id="lien-he" className="bg-[#00473c] py-20 text-[#f4f3e7]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl leading-[0.95] text-[#f4f3e7]">
              Nhóm 108 - Lớp FLF1007 (ULIS)
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.35] text-[#f4f3e7]/85">
              Đơn vị đề xuất và thực hiện dự án NGÀY 3 BỮA trong khuôn khổ học phần Công nghệ Thông tin và Truyền thông, Trường Đại học Ngoại ngữ - ĐHQGHN.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {teamMembers.map((member) => (
                <div
                  key={member.studentId}
                  className="rounded-[16px] border border-[#f4f3e7]/20 px-4 py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[16px] font-bold text-[#f4f3e7]">{member.name}</p>
                    <span className="tabular-nums text-[12px] font-bold text-[#e6ff55]">
                      {member.studentId}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#f4f3e7]/80">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-[#f4f3e7]/20 p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#f4f3e7]">
                Đơn vị đồng hành và liên hệ
              </h3>
              <ul className="mt-4 space-y-2 text-[15px] leading-[1.35] text-[#f4f3e7]/85">
                {companionUnits.map((unit) => (
                  <li key={unit}>- {unit}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#f4f3e7]/20 pt-5">
              <p className="text-[12px] font-bold tracking-[0.05em] text-[#e6ff55] uppercase">
                Kết nối hoặc góp ý thực đơn
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-[15px] font-bold">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#f4f3e7] hover:underline"
                >
                  <span>{siteConfig.contactEmail}</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.fanpageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#e6ff55] hover:underline"
                >
                  <span>Fanpage NGÀY 3 BỮA</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#f4f3e7]/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-[20px] font-bold lowercase tracking-[-0.02em] text-[#f4f3e7]">
            ngày 3 bữa - bận đến đâu, ăn đủ bữa
          </p>

          <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-6">
            <a
              href="#top"
              className="text-[13px] font-bold tracking-[0.05em] text-[#f4f3e7]/85 uppercase hover:text-[#e6ff55]"
            >
              TRANG CHỦ
            </a>
            <a
              href="#thuc-don"
              className="text-[13px] font-bold tracking-[0.05em] text-[#f4f3e7]/85 uppercase hover:text-[#e6ff55]"
            >
              THỰC ĐƠN
            </a>
            <a
              href="#cong-thuc"
              className="text-[13px] font-bold tracking-[0.05em] text-[#f4f3e7]/85 uppercase hover:text-[#e6ff55]"
            >
              CÔNG THỨC
            </a>
            <a
              href="#kien-thuc"
              className="text-[13px] font-bold tracking-[0.05em] text-[#f4f3e7]/85 uppercase hover:text-[#e6ff55]"
            >
              KIẾN THỨC
            </a>
            <a
              href="#workshop"
              className="text-[13px] font-bold tracking-[0.05em] text-[#f4f3e7]/85 uppercase hover:text-[#e6ff55]"
            >
              WORKSHOP
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
