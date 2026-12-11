import { siteConfig } from "../config/siteConfig";
import { companionUnits, teamMembers } from "../data/projectData";
import { WaveDivider } from "./BotanicalAccents";
import { ArrowUpRight, EnvelopeSimple, Leaf, ShareNetwork } from "./Icons";

export function TeamAndFooter() {
  return (
    <footer className="bg-[#234386] text-[#ffffff]">
      <WaveDivider topColor="#a2d3a6" bottomColor="#234386" flip variant="gentle" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {/* Team Members & Companion Units */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#ffffff]/20">
          <div className="lg:col-span-8">
            <p className="eyebrow-tracked text-[#ffc400] mb-2">
              {siteConfig.projectMeta.group} - {siteConfig.projectMeta.classCode}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#ffffff] mb-6">
              THÀNH VIÊN THỰC HIỆN DỰ ÁN
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {teamMembers.map((member) => (
                <div
                  key={member.studentId}
                  className="rounded-[8px] bg-[#ffffff]/10 border border-[#ffffff]/20 p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-[#ffc400] tabular-nums">
                      MSV: {member.studentId}
                    </span>
                    {member.isLeader && (
                      <span className="px-2 py-0.5 rounded-[16px] bg-[#ffc400] text-[#234386] text-[10px] font-bold uppercase">
                        Nhóm trưởng
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#ffffff]">{member.name}</h3>
                  <p className="text-xs text-[#ffffff]/80 mt-1 leading-relaxed">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between bg-[#ffffff]/5 border border-[#ffffff]/15 rounded-[8px] p-6">
            <div>
              <p className="eyebrow-tracked text-[#ffc400] mb-2">ĐƠN VỊ ĐỒNG HÀNH</p>
              <h3 className="font-display text-2xl text-[#ffffff] mb-4">
                CỘNG ĐỒNG ULIS - ĐHQGHN
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#ffffff]/85">
                {companionUnits.map((unit) => (
                  <li key={unit} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#ffc400] shrink-0" />
                    <span>{unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#ffffff]/15 space-y-2 text-xs text-[#ffffff]/80">
              <div className="flex items-center gap-2">
                <EnvelopeSimple size={15} className="text-[#ffc400]" />
                <span>{siteConfig.contactEmail}</span>
              </div>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={siteConfig.fanpageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#ffc400] hover:underline"
                >
                  <ShareNetwork size={14} />
                  <span>Fanpage</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={siteConfig.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#ffc400] hover:underline"
                >
                  <span>TikTok</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Deep Indigo Editorial Signature matching video 00:13 */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-2">
              <Leaf size={20} className="text-[#ffc400]" />
              <span className="font-display text-3xl text-[#ffffff] tracking-[0.04em]">
                NGÀY 3 BỮA
              </span>
            </div>
            <p className="font-script text-2xl text-[#ffc400]">
              {siteConfig.projectMeta.slogan}
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffffff]/85">
            <a href="#hom-nay" className="hover:text-[#ffc400]">
              Hôm nay ăn gì
            </a>
            <a href="#thuc-don-30-ngay" className="hover:text-[#ffc400]">
              Thực đơn 30 ngày
            </a>
            <a href="#cong-thuc" className="hover:text-[#ffc400]">
              Công thức
            </a>
            <a href="#kien-thuc" className="hover:text-[#ffc400]">
              Kiến thức
            </a>
            <a href="#workshop" className="hover:text-[#ffc400]">
              Workshop
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#ffffff]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#ffffff]/65">
          <p>
            Sản phẩm Bài tập nhóm Môn Công nghệ Thông tin và Truyền thông (Học kỳ I năm học 2026 -
            2027) - {siteConfig.projectMeta.university}
          </p>
          <p>
            {siteConfig.projectMeta.group} - {siteConfig.projectMeta.classCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
