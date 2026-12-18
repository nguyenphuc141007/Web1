import logoN3bImg from "../assets/images/logo-n3b.png";
import { siteConfig } from "../config/siteConfig";
import { companionUnits, teamMembers } from "../data/projectData";
import { WaveDivider } from "./BotanicalAccents";
import { EnvelopeSimple, MapPin, Phone } from "./Icons";

export function TeamAndFooter() {
  return (
    <footer className="bg-[#234386] text-[#ffffff]">
      <WaveDivider topColor="#a2d3a6" bottomColor="#234386" flip variant="gentle" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {/* Team Members & Companion Units */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#ffffff]/20">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl text-[#ffffff]">
              THÀNH VIÊN THỰC HIỆN DỰ ÁN
            </h2>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ffc400] mt-1.5 mb-6">
              {siteConfig.projectMeta.group} - {siteConfig.projectMeta.classCode}
            </p>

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

          <div className="lg:col-span-4 flex flex-col justify-center bg-[#ffffff]/5 border border-[#ffffff]/15 rounded-[8px] p-6">
            <div>
              <h3 className="font-display text-2xl text-[#ffffff] mb-1">
                ĐƠN VỊ ĐỒNG HÀNH
              </h3>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ffc400] mb-4">
                Cộng đồng ULIS - ĐHQGHN
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#ffffff]/85">
                {companionUnits.map((unit) => (
                  <li key={unit} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#ffc400] shrink-0" />
                    <span>{unit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Details Block */}
        <div
          id="lien-he"
          className="py-10 border-b border-[#ffffff]/20 text-center"
        >
          <h3 className="font-display text-3xl sm:text-4xl text-[#ffffff] tracking-[0.04em] mb-6">
            LIÊN HỆ
          </h3>

          <ul className="flex flex-col items-center gap-3.5 text-sm sm:text-[15px] text-[#ffffff]/92">
            <li className="flex items-start sm:items-center justify-center gap-2.5 max-w-xl">
              <MapPin size={20} weight="regular" className="text-[#ffc400] shrink-0 mt-0.5 sm:mt-0" />
              <span>Địa chỉ: {siteConfig.contactAddress}</span>
            </li>

            <li className="flex items-center justify-center gap-2.5">
              <Phone size={20} weight="regular" className="text-[#ffc400] shrink-0" />
              <span>
                Số điện thoại:{" "}
                <a
                  href={`tel:${siteConfig.contactPhone}`}
                  className="font-semibold tabular-nums hover:text-[#ffc400] transition-colors"
                >
                  {siteConfig.contactPhone}
                </a>
              </span>
            </li>

            <li className="flex items-center justify-center gap-2.5">
              <EnvelopeSimple size={20} weight="regular" className="text-[#ffc400] shrink-0" />
              <span>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-semibold underline underline-offset-4 hover:text-[#ffc400] transition-colors break-all"
                >
                  {siteConfig.contactEmail}
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* Bottom Deep Indigo Editorial Signature matching video 00:13 */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="inline-flex items-center rounded-[12px] bg-[#fbf9f6] px-3.5 py-1.5">
                <img
                  src={logoN3bImg}
                  alt="Logo NGÀY 3 BỮA (N3B)"
                  className="h-8 w-auto object-contain"
                />
              </span>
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

        <div className="mt-8 pt-6 border-t border-[#ffffff]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#ffffff]/80">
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
