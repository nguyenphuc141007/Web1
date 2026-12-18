import { useMemo, useState } from "react";
import guideVideoPosterImg from "../assets/images/guide-video-poster.jpg";
import { siteConfig } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";
import { BotanicalSprig, IndigoDottedRule, OrganicBlob } from "./BotanicalAccents";
import { ArrowRight, Play, ShoppingCart, VideoCamera, X } from "./Icons";

interface VideoGuideSectionProps {
  onOpenShoppingList: () => void;
}

type ResolvedVideo =
  | { kind: "placeholder" }
  | { kind: "video"; src: string }
  | { kind: "iframe"; embedUrl: string };

function resolveVideoSource(rawUrl: string): ResolvedVideo {
  const url = rawUrl.trim();
  if (!url) return { kind: "placeholder" };

  // Local or direct MP4/WebM/OGG video file
  if (/^\/[^/]/.test(url) || /\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: "video", src: url };
  }

  // YouTube (watch?v=, youtu.be/, shorts/, embed/)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&autoplay=1`,
    };
  }

  // Google Drive share link
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch?.[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { kind: "iframe", embedUrl: url };
}

const quickGuideSteps = [
  {
    number: "01",
    title: "Chọn bữa hôm nay hoặc lịch 30 ngày",
    detail: "Xem sẵn 3 bữa cân đối và đổi món linh hoạt ngay trên trình duyệt, không cần đăng nhập.",
    href: "#thuc-don-30-ngay",
    cta: "Mở lịch 30 ngày",
  },
  {
    number: "02",
    title: "Lọc nhanh theo thời gian & ngân sách",
    detail: "Nhập nguyên liệu đang có ở bếp trọ để tìm món nấu gọn trong 10 đến 25 phút.",
    href: "#cong-thuc",
    cta: "Tìm công thức",
  },
  {
    number: "03",
    title: "Tự động tạo danh sách đi chợ",
    detail: "Bấm + Đi chợ ở từng món để gom nguyên liệu, bỏ món đã có sẵn và sao chép nhanh.",
    href: "",
    cta: "Mở danh sách đi chợ",
  },
];

export function VideoGuideSection({ onOpenShoppingList }: VideoGuideSectionProps) {
  const { guideVideo } = siteConfig;
  const videoSource = useMemo(() => resolveVideoSource(guideVideo.url), [guideVideo.url]);
  const [isActive, setIsActive] = useState(false);

  const isPortrait = guideVideo.aspect === "portrait";
  const hasVideo = videoSource.kind !== "placeholder";

  const handleActivate = () => {
    setIsActive(true);
    trackEvent("open_guide_video", {
      mode: videoSource.kind,
    });
  };

  return (
    <section
      id="huong-dan"
      aria-labelledby="video-guide-heading"
      className="relative bg-[#fbf9f6] pt-14 pb-10 sm:pt-18 sm:pb-14 overflow-x-clip"
    >
      <OrganicBlob
        variant="honey"
        className="hidden lg:block absolute -right-24 top-10 w-[260px] h-[260px] opacity-35"
      />
      <BotanicalSprig
        variant="branch"
        color="#6aa8dc"
        className="hidden lg:block absolute -left-3 bottom-4 w-32 h-40 opacity-55"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-7 lg:gap-y-6 lg:gap-x-12 items-start">
          {/* Heading block: top on mobile & top-left on desktop */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h2
              id="video-guide-heading"
              className="font-display text-4xl sm:text-5xl leading-[1.0] text-[#234386]"
            >
              HƯỚNG DẪN SỬ DỤNG NHANH
            </h2>
            <IndigoDottedRule className="my-4" count={10} />
            <p className="font-script text-3xl text-[#234386]">
              Xem trọn bộ giới thiệu & hướng dẫn ({guideVideo.durationLabel})
            </p>
          </div>

          {/* Video Stage: appears immediately below heading on mobile, centered right column on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div
              className={`relative overflow-hidden bg-[#162a57] card-recipe-shadow ${
                isPortrait
                  ? "w-full max-w-[320px] mx-auto aspect-[9/16] rounded-[24px] border-[6px] border-[#234386]"
                  : "w-full aspect-video rounded-[16px] border border-[#234386]/15"
              }`}
            >
              {isActive && videoSource.kind === "iframe" ? (
                <iframe
                  src={videoSource.embedUrl}
                  title={guideVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : isActive && videoSource.kind === "video" ? (
                <video
                  src={videoSource.src}
                  poster={guideVideoPosterImg}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-[#0d1933]"
                />
              ) : isActive && !hasVideo ? (
                /* Interactive quick walkthrough fallback until final video URL is attached */
                <div className="w-full h-full bg-[#234386] text-[#ffffff] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[16px] bg-[#ffc400] text-[#234386] text-[11px] font-bold uppercase tracking-[0.12em]">
                        <VideoCamera size={13} weight="bold" />
                        <span>Video đang hoàn thiện</span>
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#ffffff] mt-3 leading-tight">
                        TRẢI NGHIỆM NHANH 3 TÍNH NĂNG CHÍNH
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsActive(false)}
                      aria-label="Quay lại ảnh bìa video hướng dẫn"
                      className="w-9 h-9 rounded-full bg-[#ffffff]/15 text-[#ffffff] flex items-center justify-center hover:bg-[#ffffff]/25 transition-colors cursor-pointer shrink-0"
                    >
                      <X size={18} weight="bold" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#ffffff]/85 leading-relaxed my-3">
                    Video hướng dẫn quay trực tiếp sẽ được phát ngay tại khung này. Trong lúc chờ,
                    bạn có thể đi thẳng tới từng tính năng bên dưới:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {quickGuideSteps.map((step) =>
                      step.href ? (
                        <a
                          key={step.number}
                          href={step.href}
                          className="rounded-[10px] bg-[#ffffff]/10 border border-[#ffffff]/20 px-3.5 py-3 hover:bg-[#ffc400] hover:text-[#234386] hover:border-[#ffc400] transition-colors group"
                        >
                          <span className="block font-display text-lg text-[#ffc400] group-hover:text-[#234386] tabular-nums">
                            {step.number}
                          </span>
                          <span className="block text-xs font-bold mt-0.5">{step.cta}</span>
                        </a>
                      ) : (
                        <button
                          key={step.number}
                          type="button"
                          onClick={onOpenShoppingList}
                          className="text-left rounded-[10px] bg-[#ffffff]/10 border border-[#ffffff]/20 px-3.5 py-3 hover:bg-[#ffc400] hover:text-[#234386] hover:border-[#ffc400] transition-colors group cursor-pointer"
                        >
                          <span className="block font-display text-lg text-[#ffc400] group-hover:text-[#234386] tabular-nums">
                            {step.number}
                          </span>
                          <span className="block text-xs font-bold mt-0.5">{step.cta}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              ) : (
                /* Video Poster Facade (fast initial load, instant click-to-play) */
                <button
                  type="button"
                  onClick={handleActivate}
                  aria-label={
                    hasVideo
                      ? `Phát video ${guideVideo.title}`
                      : "Xem hướng dẫn nhanh trong lúc chờ video hoàn thiện"
                  }
                  className="group relative block w-full h-full text-left cursor-pointer"
                >
                  <img
                    src={guideVideoPosterImg}
                    alt="Ảnh bìa video giới thiệu và hướng dẫn sử dụng website NGÀY 3 BỮA"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      hasVideo
                        ? "bg-[#0d1933]/12 group-hover:bg-[#0d1933]/20 transition-colors"
                        : "bg-gradient-to-t from-[#0d1933]/88 via-[#0d1933]/18 to-transparent"
                    }`}
                  />

                  {/* Top status pill */}
                  <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-[32px] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] shadow-sm ${
                        hasVideo
                          ? "bg-[#234386] text-[#ffffff]"
                          : "bg-[#ffc400] text-[#234386]"
                      }`}
                    >
                      <VideoCamera size={14} weight="bold" />
                      <span>
                        {hasVideo
                          ? `Video hướng dẫn · ${guideVideo.durationLabel}`
                          : `Video hướng dẫn · Sắp cập nhật`}
                      </span>
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#ffc400] text-[#234386] flex items-center justify-center ring-6 sm:ring-8 ring-[#234386]/25 shadow-xl transition-transform duration-200 group-hover:scale-108"
                  >
                    <Play size={26} weight="fill" className="translate-x-0.5 sm:scale-115" />
                  </span>

                  {/* Bottom bar: clean action cue when video poster already carries title art */}
                  {hasVideo ? (
                    <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[32px] bg-[#234386]/92 text-[#ffffff] text-[11px] font-semibold uppercase tracking-[0.12em] shadow-sm">
                        <span>Bấm để phát</span>
                        <ArrowRight size={13} weight="bold" />
                      </span>
                    </div>
                  ) : (
                    <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6">
                      <p className="font-display text-lg sm:text-3xl leading-[1.05] text-[#ffffff]">
                        {guideVideo.title}
                      </p>
                      <p className="hidden sm:block text-sm text-[#ffffff]/90 mt-1 max-w-lg leading-relaxed">
                        Video hướng dẫn chi tiết sẽ phát trực tiếp tại khung này ngay khi nhóm hoàn
                        tất.
                      </p>
                    </div>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Steps + CTAs block: below video on mobile, bottom-left on desktop */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <ol className="border-y border-[#000000]/12 divide-y divide-[#000000]/10 mb-6">
              {quickGuideSteps.map((step) => (
                <li key={step.number} className="py-3.5 flex items-start gap-3.5">
                  <span className="font-display text-2xl leading-none text-[#c44f0e] tabular-nums pt-0.5 shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#234386] leading-snug">{step.title}</h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#000000]/75 mt-1">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-2.5">
              <a href="#hom-nay" className="btn-indigo !py-3 !px-5 !text-[12px]">
                <span>BẮT ĐẦU CHỌN BỮA</span>
                <ArrowRight size={14} weight="bold" />
              </a>
              <button
                type="button"
                onClick={onOpenShoppingList}
                className="btn-orange-outline !py-2.5 !px-4 !text-[12px]"
              >
                <ShoppingCart size={14} weight="bold" />
                <span>DANH SÁCH ĐI CHỢ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
