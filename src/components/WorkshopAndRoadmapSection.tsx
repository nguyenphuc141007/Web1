import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  CalendarBlank,
  ChatCircleText,
  CheckCircle,
  MapPin,
  Star,
  Users,
} from "@phosphor-icons/react";
import { siteConfig } from "../config/siteConfig";
import { roadmapMilestones } from "../data/projectData";
import { FeedbackEntry } from "../hooks/useMealPlannerStorage";
import { trackEvent } from "../utils/analytics";

interface WorkshopAndRoadmapSectionProps {
  feedbackList: FeedbackEntry[];
  onAddFeedback: (rating: number, comment: string) => void;
}

interface WorkshopFormState {
  fullName: string;
  studentCode: string;
  email: string;
  goal: string;
}

export function WorkshopAndRoadmapSection({
  feedbackList,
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

  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const handleSubmit = (event: FormEvent) => {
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
    setSubmitted(true);
    trackEvent("submit_workshop_registration", {
      goal: formState.goal,
    });
  };

  const handleFeedbackSubmit = (event: FormEvent) => {
    event.preventDefault();
    onAddFeedback(rating, feedbackComment);
    setFeedbackComment("");
    setFeedbackSaved(true);
    trackEvent("submit_feedback", { rating });
    window.setTimeout(() => setFeedbackSaved(false), 3000);
  };

  return (
    <section
      id="workshop"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Hoạt động trực tiếp tại ULIS
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Workshop Tối giản hóa thực đơn đủ chất
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Buổi hướng dẫn thực hành giúp sinh viên tự xây dựng thực đơn mẫu dựa trên lịch học và ngân sách cá nhân, kèm mẹo bảo quản thực phẩm an toàn.
            </p>

            <div className="mt-7 space-y-3.5 text-sm text-[var(--text-primary)]">
              <div className="flex items-center gap-3">
                <CalendarBlank
                  size={18}
                  weight="bold"
                  className="shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Thời gian dự kiến: 10-15/03/2027</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  weight="bold"
                  className="shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Địa điểm: Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)</span>
              </div>
              <div className="flex items-center gap-3">
                <Users
                  size={18}
                  weight="bold"
                  className="shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Quy mô thí điểm: 30-50 sinh viên tham dự trực tiếp</span>
              </div>
            </div>

            {siteConfig.googleFormWorkshopUrl && (
              <div className="mt-6">
                <a
                  href={siteConfig.googleFormWorkshopUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Mở biểu mẫu Google Forms chính thức</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-6">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle
                  size={40}
                  weight="fill"
                  className="mx-auto text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                  Đã ghi nhận thông tin đăng ký
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Cảm ơn {formState.fullName}. Nhóm 108 sẽ gửi lịch phòng học và tài liệu chuẩn bị workshop qua email {formState.email} trước ngày diễn ra sự kiện.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:opacity-85"
                >
                  Đăng ký thêm người tham dự
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Đăng ký giữ chỗ tham gia Workshop
                </h3>

                <div>
                  <label
                    htmlFor="ws-fullname"
                    className="block text-xs font-bold text-[var(--text-primary)]"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="ws-fullname"
                    type="text"
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    placeholder="Nguyễn Văn An"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-code"
                      className="block text-xs font-bold text-[var(--text-primary)]"
                    >
                      Mã sinh viên / Khoa
                    </label>
                    <input
                      id="ws-code"
                      type="text"
                      value={formState.studentCode}
                      onChange={(e) => setFormState({ ...formState, studentCode: e.target.value })}
                      placeholder="2504xxxx - Khoa NN Anh"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                    />
                    {errors.studentCode && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.studentCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-email"
                      className="block text-xs font-bold text-[var(--text-primary)]"
                    >
                      Email liên hệ
                    </label>
                    <input
                      id="ws-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="tenban@ulis.edu.vn"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-goal"
                    className="block text-xs font-bold text-[var(--text-primary)]"
                  >
                    Nội dung bạn quan tâm nhất
                  </label>
                  <select
                    id="ws-goal"
                    value={formState.goal}
                    onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <option value="Thực hành lên thực đơn tuần tiết kiệm">
                      Thực hành lên thực đơn tuần tiết kiệm
                    </option>
                    <option value="Nấu nhanh trong 15 phút theo lịch học">
                      Nấu nhanh trong 15 phút theo lịch học
                    </option>
                    <option value="Lựa chọn và bảo quản thực phẩm an toàn">
                      Lựa chọn và bảo quản thực phẩm an toàn
                    </option>
                    <option value="Tham gia thử thách 30 ngày ăn uống chủ động">
                      Tham gia thử thách 30 ngày ăn uống chủ động
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[var(--cta-warm)] px-6 py-3 text-sm font-bold text-[var(--cta-warm-ink)] transition-all hover:bg-[var(--cta-warm-hover)] active:scale-[0.98]"
                >
                  Đăng ký Workshop
                </button>
              </form>
            )}
          </div>
        </div>

        {/* User Feedback & Experience Rating Card (from Brief Section 2) */}
        <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <ChatCircleText size={20} weight="bold" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Phản hồi và đánh giá trải nghiệm website
                </h3>
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Ý kiến của bạn giúp Nhóm 108 cải thiện thực đơn 30 ngày và đánh giá hiệu quả dự án (mục tiêu 90% phản hồi tích cực).
              </p>

              <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    Mức độ hữu ích của trợ lý ăn uống
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Đánh giá ${starValue} sao`}
                        className="rounded-lg p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          size={24}
                          weight={starValue <= rating ? "fill" : "regular"}
                          className={
                            starValue <= rating
                              ? "text-[var(--cta-warm)]"
                              : "text-[var(--text-secondary)]"
                          }
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 tabular-nums text-xs font-bold text-[var(--accent)]">
                      {rating}/5 sao
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="user-feedback-text"
                    className="block text-xs font-bold text-[var(--text-primary)]"
                  >
                    Góp ý thêm món ăn hoặc tính năng mong muốn
                  </label>
                  <textarea
                    id="user-feedback-text"
                    rows={3}
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder="Ví dụ: Thực đơn dễ nấu, mong nhóm bổ sung thêm món chay hoặc món mang đi học..."
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                  >
                    Gửi phản hồi
                  </button>
                  {feedbackSaved && (
                    <span className="text-xs font-semibold text-[var(--accent)]">
                      Cảm ơn bạn, đánh giá đã được lưu lại.
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 lg:col-span-6">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                Ghi nhận phản hồi gần đây trên thiết bị này
              </h4>
              {feedbackList.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Chưa có đánh giá nào được gửi từ trình duyệt này. Hãy chia sẻ cảm nhận của bạn để nhóm hoàn thiện thêm gợi ý thực đơn sinh viên.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {feedbackList.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="tabular-nums font-bold text-[var(--accent)]">
                          {entry.rating}/5 sao
                        </span>
                        <span className="tabular-nums text-[var(--text-secondary)]">
                          {entry.createdAt}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                        {entry.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* 5-month implementation roadmap */}
        <div className="mt-12 border-t border-[var(--border-subtle)] pt-12">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Lộ trình triển khai 5 tháng (01/2027 - 05/2027)
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Kế hoạch gồm 21 đầu việc từ khảo sát, phát triển website đến tổ chức workshop và đánh giá hiệu quả.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {roadmapMilestones.map((milestone) => (
              <div
                key={milestone.month}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <p className="tabular-nums text-xs font-bold text-[var(--accent)]">
                  {milestone.month}
                </p>
                <h4 className="mt-1.5 text-base font-bold text-[var(--text-primary)]">
                  {milestone.title}
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {milestone.deliverables.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
