import { FormEvent, useState } from "react";
import { ArrowRight, CalendarBlank, CheckCircle, MapPin, Star, Users } from "./Icons";
import bentoWorkshopImg from "../assets/images/bento-workshop.jpg";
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
    <section id="workshop" className="bg-[#d8e5d6] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={bentoWorkshopImg}
              alt="Sinh viên ULIS thực hành lập thực đơn tuần tại workshop"
              className="aspect-[4/3] w-full rounded-[20px] object-cover"
              loading="lazy"
            />

            <div className="mt-7 space-y-3 text-[15px] text-[#0e150e]">
              <div className="flex items-center gap-3">
                <CalendarBlank size={18} weight="bold" className="shrink-0 text-[#00473c]" aria-hidden="true" />
                <span>Thời gian dự kiến: 10-15/03/2027</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} weight="bold" className="shrink-0 text-[#00473c]" aria-hidden="true" />
                <span>Địa điểm: Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)</span>
              </div>
              <div className="flex items-center gap-3">
                <Users size={18} weight="bold" className="shrink-0 text-[#00473c]" aria-hidden="true" />
                <span>Quy mô thí điểm: 30-50 sinh viên tham dự trực tiếp</span>
              </div>
              {siteConfig.googleFormWorkshopUrl && (
                <div className="pt-2">
                  <a
                    href={siteConfig.googleFormWorkshopUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost-link"
                  >
                    <span>Mở biểu mẫu Google Forms chính thức</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[14px] font-bold tracking-[0.05em] text-[#00473c] uppercase">
              HOẠT ĐỘNG TRỰC TIẾP TẠI ULIS
            </p>
            <h2 className="font-display mt-2 text-4xl leading-[0.95] text-[#0e150e] sm:text-[48px]">
              Workshop Tối giản hóa thực đơn đủ chất
            </h2>
            <p className="mt-3 text-[16px] leading-[1.35] text-[#0e150e]/85">
              Thực hành lên thực đơn mẫu dựa trên lịch học và ngân sách cá nhân, kèm hướng dẫn bảo quản thực phẩm an toàn.
            </p>

            <div className="mt-7 rounded-[24px] bg-[#f4f3e7] p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle
                    size={40}
                    weight="fill"
                    className="mx-auto text-[#00473c]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-3 text-3xl text-[#0e150e]">
                    Đã ghi nhận đăng ký
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.35] text-[#555555]">
                    Cảm ơn {formState.fullName}. Nhóm 108 sẽ gửi thông tin phòng học qua email {formState.email} trước ngày sự kiện.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-forest-outline mt-6 cursor-pointer"
                  >
                    Đăng ký thêm người tham dự
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="text-[20px] font-bold text-[#0e150e]">
                    Đăng ký giữ chỗ tham gia Workshop
                  </h3>

                  <div>
                    <label
                      htmlFor="ws-fullname"
                      className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
                    >
                      Họ và tên
                    </label>
                    <input
                      id="ws-fullname"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      placeholder="Nguyễn Văn An"
                      className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3.5 py-2.5 text-[15px] text-[#0e150e] placeholder:text-[#555555]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[13px] font-bold text-[#00473c]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ws-code"
                        className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
                      >
                        Mã sinh viên / Khoa
                      </label>
                      <input
                        id="ws-code"
                        type="text"
                        value={formState.studentCode}
                        onChange={(e) => setFormState({ ...formState, studentCode: e.target.value })}
                        placeholder="2504xxxx - Khoa NN Anh"
                        className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3.5 py-2.5 text-[15px] text-[#0e150e] placeholder:text-[#555555]"
                      />
                      {errors.studentCode && (
                        <p className="mt-1 text-[13px] font-bold text-[#00473c]">
                          {errors.studentCode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ws-email"
                        className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
                      >
                        Email liên hệ
                      </label>
                      <input
                        id="ws-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="tenban@ulis.edu.vn"
                        className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3.5 py-2.5 text-[15px] text-[#0e150e] placeholder:text-[#555555]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[13px] font-bold text-[#00473c]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ws-goal"
                      className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
                    >
                      Nội dung quan tâm nhất
                    </label>
                    <select
                      id="ws-goal"
                      value={formState.goal}
                      onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                      className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3.5 py-2.5 text-[15px] text-[#0e150e]"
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

                  <button type="submit" className="btn-lime w-full cursor-pointer">
                    <span>Đăng ký Workshop</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* User Feedback & Experience Rating */}
        <div className="mt-16 rounded-[24px] bg-[#f4f3e7] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-display text-3xl leading-[1.0] text-[#0e150e]">
                Phản hồi và đánh giá trải nghiệm
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.35] text-[#555555]">
                Đóng góp của bạn giúp Nhóm 108 cải thiện bộ thực đơn 30 ngày và đo lường mục tiêu 90% phản hồi tích cực.
              </p>

              <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                <div>
                  <p className="text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase">
                    Mức độ hữu ích
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Đánh giá ${starValue} sao`}
                        className="cursor-pointer rounded-full p-1"
                      >
                        <Star
                          size={22}
                          weight={starValue <= rating ? "fill" : "regular"}
                          className={starValue <= rating ? "text-[#00473c]" : "text-[#8c8c82]"}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 tabular-nums text-[14px] font-bold text-[#00473c]">
                      {rating}/5 sao
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="user-feedback-text"
                    className="block text-[13px] font-bold tracking-[0.04em] text-[#0e150e] uppercase"
                  >
                    Góp ý món ăn hoặc tính năng mong muốn
                  </label>
                  <textarea
                    id="user-feedback-text"
                    rows={3}
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder="Ví dụ: Thực đơn dễ nấu, mong nhóm bổ sung thêm món chay hoặc món mang đi học..."
                    className="mt-1.5 w-full rounded-[8px] border border-[#8c8c82]/50 bg-[#f4f3e7] px-3.5 py-2.5 text-[15px] text-[#0e150e] placeholder:text-[#555555]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn-lime cursor-pointer">
                    <span>Gửi phản hồi</span>
                  </button>
                  {feedbackSaved && (
                    <span className="text-[14px] font-bold text-[#00473c]">
                      Cảm ơn bạn, đánh giá đã được lưu lại.
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="rounded-[20px] bg-[#e8dcc6]/70 p-6 lg:col-span-6">
              <h4 className="text-[13px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                Phản hồi gần đây trên thiết bị này ({feedbackList.length})
              </h4>
              {feedbackList.length === 0 ? (
                <p className="mt-3 text-[15px] leading-[1.35] text-[#555555]">
                  Chưa có đánh giá nào được gửi từ trình duyệt này. Chia sẻ cảm nhận để nhóm hoàn thiện thêm thực đơn sinh viên.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {feedbackList.map((entry) => (
                    <li key={entry.id} className="rounded-[16px] bg-[#f4f3e7] px-4 py-3">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="tabular-nums font-bold text-[#00473c]">
                          {entry.rating}/5 sao
                        </span>
                        <span className="tabular-nums text-[#555555]">{entry.createdAt}</span>
                      </div>
                      <p className="mt-1 text-[14px] leading-[1.35] text-[#0e150e]">
                        {entry.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* 5-month roadmap */}
        <div className="mt-16">
          <h3 className="font-display text-3xl leading-[1.0] text-[#0e150e]">
            Lộ trình triển khai 5 tháng (01/2027 - 05/2027)
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {roadmapMilestones.map((milestone) => (
              <div key={milestone.month} className="rounded-[20px] bg-[#f4f3e7] p-5">
                <p className="tabular-nums text-[12px] font-bold tracking-[0.04em] text-[#00473c] uppercase">
                  {milestone.month}
                </p>
                <h4 className="mt-1.5 text-[18px] font-bold text-[#0e150e]">
                  {milestone.title}
                </h4>
                <ul className="mt-3 space-y-2 text-[14px] leading-[1.35] text-[#555555]">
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
