export interface GuideVideoConfig {
  /** Dán link YouTube (watch, youtu.be, shorts), link Google Drive hoặc file MP4 trong public/ (ví dụ: "/guide-video.mp4") */
  url: string;
  /** "landscape" cho video ngang 16:9 hoặc "portrait" cho video dọc 9:16 (TikTok/Reels) */
  aspect: "landscape" | "portrait";
  /** Thời lượng hiển thị trên khung xem trước, ví dụ: "01:15" */
  durationLabel: string;
  title: string;
  caption: string;
}

export interface SiteConfig {
  gaMeasurementId: string;
  googleFormWorkshopUrl: string;
  googleFormFeedbackUrl: string;
  fanpageUrl: string;
  tiktokUrl: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  guideVideo: GuideVideoConfig;
  projectMeta: {
    name: string;
    slogan: string;
    group: string;
    classCode: string;
    university: string;
    pilotDuration: string;
    pilotScale: string;
  };
}

export const siteConfig: SiteConfig = {
  // Điền mã Google Analytics 4 (ví dụ: "G-XXXXXXXXXX") khi deploy thực tế
  gaMeasurementId: "",
  // Gắn link Google Forms thật của nhóm khi mở đăng ký / khảo sát
  googleFormWorkshopUrl: "",
  googleFormFeedbackUrl: "",
  fanpageUrl: "https://www.facebook.com/",
  tiktokUrl: "https://www.tiktok.com/",
  contactEmail: "ngaybabuaN3B@gmail.com",
  contactPhone: "0858120289",
  contactAddress: "Số 2, Phạm Văn Đồng, Phường Cầu Giấy, Hà Nội",
  // Video hướng dẫn sử dụng NGÀY 3 BỮA (phát trực tiếp từ public/guide-video.mp4, không phụ thuộc quyền Google Drive)
  guideVideo: {
    url: "/guide-video.mp4",
    aspect: "landscape",
    durationLabel: "04:45",
    title: "Khám phá & hướng dẫn dùng NGÀY 3 BỮA",
    caption:
      "Giới thiệu dự án và hướng dẫn chi tiết cách chọn thực đơn 30 ngày, lọc món theo nguyên liệu và lập danh sách đi chợ.",
  },
  projectMeta: {
    name: "NGÀY 3 BỮA",
    slogan: 'Ăn đủ bữa, sống đủ "chất" - đơn giản mỗi ngày, khỏe mạnh dài lâu',
    group: "Nhóm 108",
    classCode: "Lớp FLF1007",
    university: "Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)",
    pilotDuration: "01/2027 - 05/2027 (5 tháng)",
    pilotScale: "30-50 sinh viên ULIS",
  },
};
