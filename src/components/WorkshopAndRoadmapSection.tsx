import { FormEvent, useState } from "react";
import bentoWorkshopImg from "../assets/images/bento-workshop.jpg";
import dishThitKhoTrungImg from "../assets/images/dish-thit-kho-trung.jpg";
import { siteConfig } from "../config/siteConfig";
import { roadmapMilestones } from "../data/projectData";
import { FeedbackEntry } from "../hooks/useMealPlannerStorage";
import { isSupabaseConfigured, submitWorkshopRegistration } from "../lib/supabaseApi";
import { trackEvent } from "../utils/analytics";
import { BotanicalSprig, IndigoDottedRule, WaveDivider } from "./BotanicalAccents";
import { ArrowRight, CalendarBlank, CheckCircle, MapPin, Star, Users } from "./Icons";

interface WorkshopAndRoadmapSectionProps {
  feedbackList: FeedbackEntry[];
  feedbackLoading?: boolean;
  isCloudConnected?: boolean;
  onAddFeedback: (rating: number, comment: string) => Promise<void> | void;
}

interface WorkshopFormState {
  fullName: string;
  studentCode: string;
  email: string;
  goal: string;
}

export function WorkshopAndRoadmapSection({
  feedbackList,
  feedbackLoading = false,
  isCloudConnected = false,
  onAddFeedback,
}: WorkshopAndRoadmapSectionProps) {
  const [formState, setFormState] = useState<WorkshopFormState>({
    fullName: "",
    studentCode: "",
    email: "",
    goal: "Thực hành lên thực đơn tuần tiết kiệm",
  });
  const [errors, setErrors] = useState<Partial<WorkshopFormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [workshopSubmitting, setWorkshopSubmitting] = useState(false);
  const [workshopError, setWorkshopError] = useState("");

  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackSaved, setFeedbackSaved] = useState(false);
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);
  const [feedbackError, setFeedbackError] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<WorkshopFormState> = {};

    if (formState.fullName.trim().length < 2) {
      nextErrors.fullName = "Vui lòng nhập họ và tên đầy đủ.";
    }
    if (formState.studentCode.trim().length < 4) {
      nextErrors.studentCode = "Vui lòng nhập mã sinh viên hoặc tên Khoa tại ULIS.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = "Email chưa đúng định dạng.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setWorkshopError("");

    if (isSupabaseConfigured) {
      try {
        setWorkshopSubmitting(true);
        await submitWorkshopRegistration({
          fullName: formState.fullName,
          studentCode: formState.studentCode,
          email: formState.email,
          goal: formState.goal,
        });
      } catch {
        setWorkshopError(
          "Không thể gửi đăng ký lúc này. Vui lòng kiểm tra kết nối mạng và thử lại."
        );
        setWorkshopSubmitting(false);
        return;
      } finally {
        setWorkshopSubmitting(false);
      }
    }

    setSubmitted(true);
    trackEvent("submit_workshop_registration", {
      goal: formState.goal,
    });
  };

  const handleFeedbackSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFeedbackError("");
    setFeedbackSubmitting(true);
    try {
      await onAddFeedback(rating, feedbackComment);
      setFeedbackComment("");
      setFeedbackSaved(true);
      trackEvent("submit_feedback", { rating });
      window.setTimeout(() => setFeedbackSaved(false), 3500);
    } catch {
      setFeedbackError(
        "Chưa gửi được phản hồi lên máy chủ. Vui lòng kiểm tra cấu hình Supabase hoặc thử lại."
      );
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  return (
    <section id="workshop" className="bg-[#fbf9f6] pt-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Dual Sky Blue Organic Cards matching video 00:12 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="relative bg-[#6aa8dc] text-[#ffffff] rounded-[28px] p-8 sm:p-10 overflow-hidden">
            <BotanicalSprig
              variant="herb"
              color="#ffffff"
              className="absolute -right-4 -bottom-4 w-36 h-40 opacity-25"
            />
            <div className="relative z-10">
              <p className="eyebrow-tracked text-[#ffffff]/90 mb-2">SỰ KIỆN THÁNG 03/2027</p>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.02] text-[#ffffff] mb-3">
                WORKSHOP TỐI GIẢN HÓA THỰC ĐƠN ĐỦ CHẤT
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.6] text-[#ffffff]/90 mb-6">
                Buổi chia sẻ trực tiếp cho 30-50 sinh viên ULIS (10-15/03/2027): thực hành lên thực
                đơn tuần theo lịch học và mẹo bảo quản thực phẩm bếp trọ.
              </p>
              <a href="#dang-ky-workshop" className="btn-white-pill">
                <span>ĐĂNG KÝ GIỮ CHỖ</span>
                <ArrowRight size={15} weight="bold" />
              </a>
            </div>
          </div>

          <div className="relative bg-[#6aa8dc] text-[#ffffff] rounded-[28px] p-8 sm:p-10 overflow-hidden">
            <BotanicalSprig
              variant="branch"
              color="#ffffff"
              className="absolute -right-4 -bottom-4 w-36 h-40 opacity-25"
            />
            <div className="relative z-10">
              <p className="eyebrow-tracked text-[#ffffff]/90 mb-2">KẾ HOẠCH 01/2027 - 05/2027</p>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.02] text-[#ffffff] mb-3">
                LỘ TRÌNH 5 THÁNG & NGÂN SÁCH 2.000.000Đ
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.6] text-[#ffffff]/90 mb-6">
                Triển khai gọn nhẹ qua React, Vercel và Google Forms với mục tiêu đạt 1.000 lượt
                truy cập cùng mức độ hài lòng trên 90% trong cộng đồng ULIS.
              </p>
              <a href="#lo-trinh-5-thang" className="btn-white-pill">
                <span>XEM 5 MỐC TRIỂN KHAI</span>
                <ArrowRight size={15} weight="bold" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Workshop Registration Form + Event Visual */}
        <div
          id="dang-ky-workshop"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16"
        >
          <div className="lg:col-span-5 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-5">
            <img
              src={bentoWorkshopImg}
              alt="Sinh viên ULIS thực hành lập thực đơn tuần tại workshop"
              className="aspect-[4/3] w-full rounded-[6px] object-cover mb-5"
              loading="lazy"
            />

            <div className="space-y-3 text-sm text-[#000000]/85">
              <div className="flex items-center gap-3">
                <CalendarBlank size={18} weight="bold" className="shrink-0 text-[#234386]" />
                <span>Thời gian dự kiến: 10-15/03/2027</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} weight="bold" className="shrink-0 text-[#234386]" />
                <span>Địa điểm: Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)</span>
              </div>
              <div className="flex items-center gap-3">
                <Users size={18} weight="bold" className="shrink-0 text-[#234386]" />
                <span>Quy mô thí điểm: 30-50 sinh viên tham dự trực tiếp</span>
              </div>
              {siteConfig.googleFormWorkshopUrl && (
                <div className="pt-2">
                  <a
                    href={siteConfig.googleFormWorkshopUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#234386] hover:text-[#ed7328]"
                  >
                    <span>Mở biểu mẫu Google Forms chính thức</span>
                    <ArrowRight size={14} weight="bold" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle size={44} weight="fill" className="mx-auto text-[#234386]" />
                <h3 className="font-display mt-3 text-3xl text-[#234386]">
                  ĐÃ GHI NHẬN ĐĂNG KÝ
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#000000]/75 max-w-md mx-auto">
                  Cảm ơn {formState.fullName}. Nhóm 108 sẽ gửi thông tin phòng học qua email{" "}
                  {formState.email} trước ngày sự kiện.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-orange-outline mt-6"
                >
                  ĐĂNG KÝ THÊM NGƯỜI THAM DỰ
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <p className="eyebrow-tracked text-[#234386] mb-1">PHIẾU ĐĂNG KÝ SỰ KIỆN</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#234386]">
                    ĐĂNG KÝ GIỮ CHỖ THAM GIA WORKSHOP
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="ws-fullname"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="ws-fullname"
                    type="text"
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    placeholder="Nguyễn Văn An"
                    className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-sm text-[#000000]"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs font-semibold text-[#ed7328]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ws-student-code"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                    >
                      Mã sinh viên / Khoa (ULIS)
                    </label>
                    <input
                      id="ws-student-code"
                      type="text"
                      value={formState.studentCode}
                      onChange={(e) =>
                        setFormState({ ...formState, studentCode: e.target.value })
                      }
                      placeholder="2504XXXX - Tiếng Anh"
                      className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-sm text-[#000000]"
                    />
                    {errors.studentCode && (
                      <p role="alert" className="mt-1 text-xs font-semibold text-[#ed7328]">
                        {errors.studentCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                    >
                      Email liên hệ
                    </label>
                    <input
                      id="ws-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="tenban@ulis.edu.vn"
                      className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-sm text-[#000000]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-semibold text-[#ed7328]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-goal"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386]"
                  >
                    Nội dung quan tâm nhất
                  </label>
                  <select
                    id="ws-goal"
                    value={formState.goal}
                    onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                    className="mt-1.5 w-full rounded-[8px] border border-[#000000]/25 bg-[#fbf9f6] px-3.5 py-2.5 text-sm text-[#000000]"
                  >
                    <option value="Thực hành lên thực đơn tuần tiết kiệm">
                      Thực hành lên thực đơn tuần tiết kiệm
                    </option>
                    <option value="Gợi ý bữa sáng 10 phút không bỏ bữa">
                      Gợi ý bữa sáng 10 phút không bỏ bữa
                    </option>
                    <option value="Sơ chế & bảo quản đồ ăn an toàn trong bếp trọ">
                      Sơ chế & bảo quản đồ ăn an toàn trong bếp trọ
                    </option>
                  </select>
                </div>

                {workshopError && (
                  <p role="alert" className="text-xs font-semibold text-[#ed7328]">
                    {workshopError}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={workshopSubmitting}
                    className="btn-indigo disabled:opacity-55"
                  >
                    <span>{workshopSubmitting ? "ĐANG GỬI ĐĂNG KÝ..." : "XÁC NHẬN ĐĂNG KÝ"}</span>
                    <ArrowRight size={15} weight="bold" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 3. 5-Month Project Roadmap */}
        <div id="lo-trinh-5-thang" className="mb-16">
          <div className="mb-8">
            <p className="eyebrow-tracked text-[#234386] mb-1">TIẾN ĐỘ DỰ ÁN NHÓM 108</p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#234386]">
              LỘ TRÌNH TRIỂN KHAI 5 THÁNG (01/2027 - 05/2027)
            </h3>
            <IndigoDottedRule className="mt-3" count={10} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roadmapMilestones.map((milestone, idx) => (
              <div
                key={milestone.month}
                className="bg-[#ffffff] rounded-[8px] border border-[#000000]/15 card-soft-shadow p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-[16px] bg-[#ffc400] text-[#234386] text-[11px] font-bold">
                      {milestone.month}
                    </span>
                    <span className="font-display text-lg text-[#234386]/40">0{idx + 1}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#234386] mb-2">{milestone.title}</h4>
                  <ul className="space-y-1.5 text-xs text-[#000000]/75">
                    {milestone.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#ed7328] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Mint Sage Feedback Wavy Band matching video 00:13 */}
      <WaveDivider topColor="#fbf9f6" bottomColor="#a2d3a6" variant="deep" />

      <div className="bg-[#a2d3a6] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left side: Circular dish plate + Honey Gold badge */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72">
              <img
                src={dishThitKhoTrungImg}
                alt="Đĩa cơm sinh viên NGÀY 3 BỮA"
                className="w-full h-full rounded-full object-cover border-[6px] border-[#ffffff] card-recipe-shadow"
                loading="lazy"
              />
              <div className="absolute -top-3 -right-3 bg-[#ffc400] text-[#234386] px-4 py-2 rounded-[32px] font-display text-sm tracking-[0.06em] shadow-sm">
                ĐÁNH GIÁ 1-5 SAO
              </div>
            </div>
          </div>

          {/* Right side: Interactive Feedback Form persisted to LocalStorage */}
          <div className="lg:col-span-7">
            <p className="eyebrow-tracked text-[#234386] mb-2">PHẢN HỒI NGƯỜI DÙNG</p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#234386] leading-[1.0]">
              ĐÁNH GIÁ TRẢI NGHIỆM CỦA BẠN
            </h3>
            <p className="font-script text-3xl text-[#234386] mt-1 mb-5">
              Ý kiến của bạn giúp thực đơn ngày càng sát nhu cầu sinh viên
            </p>

            <form
              onSubmit={handleFeedbackSubmit}
              className="bg-[#ffffff] rounded-[8px] border border-[#000000]/12 card-soft-shadow p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#234386]">
                  Mức độ hài lòng ({rating}/5 sao):
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() => setRating(score)}
                      aria-label={`Chọn ${score} sao`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        size={22}
                        weight={score <= rating ? "fill" : "regular"}
                        className={score <= rating ? "text-[#ffc400]" : "text-[#000000]/25"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Gợi ý thêm món mới hoặc nhận xét trải nghiệm..."
                  aria-label="Nội dung phản hồi"
                  className="flex-1 rounded-[8px] border border-[#000000]/20 bg-[#fbf9f6] px-4 py-3 text-sm text-[#000000]"
                />
                <button
                  type="submit"
                  disabled={feedbackSubmitting}
                  className="btn-indigo shrink-0 disabled:opacity-55"
                >
                  {feedbackSubmitting ? "ĐANG GỬI..." : "GỬI PHẢN HỒI"}
                </button>
              </div>

              {feedbackError && (
                <p role="alert" className="text-xs font-semibold text-[#ed7328]">
                  {feedbackError}
                </p>
              )}

              {feedbackSaved && (
                <p role="status" className="text-xs font-semibold text-[#234386]">
                  {isCloudConnected
                    ? "Đã gửi phản hồi thành công! Mọi người truy cập web đều sẽ thấy nhận xét này."
                    : "Đã lưu đánh giá vào trình duyệt của bạn. Cảm ơn bạn đã góp ý!"}
                </p>
              )}

              {feedbackLoading && (
                <p className="text-xs text-[#000000]/60 pt-2">
                  Đang tải các nhận xét mới nhất...
                </p>
              )}

              {!feedbackLoading && feedbackList.length > 0 && (
                <div className="pt-3 border-t border-[#000000]/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#234386] mb-2">
                    Phản hồi gần đây:
                  </p>
                  <ul className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {feedbackList.slice(0, 6).map((entry) => (
                      <li
                        key={entry.id}
                        className="flex items-center justify-between gap-3 rounded-[8px] bg-[#fbf9f6] px-3 py-2 text-xs"
                      >
                        <span className="text-[#000000]/85 break-words">{entry.comment}</span>
                        <span className="font-bold text-[#234386] shrink-0 tabular-nums">
                          {entry.rating}/5 ★ · {entry.createdAt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
