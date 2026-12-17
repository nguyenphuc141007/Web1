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
  contactEmail: "ngay3bua.nhom108@ulis.edu.vn",
  // Khi làm xong video hướng dẫn, chỉ cần dán link YouTube / Google Drive hoặc "/guide-video.mp4" vào trường url bên dưới
  guideVideo: {
    url: "",
    aspect: "landscape",
    durationLabel: "1 phút",
    title: "Hướng dẫn sử dụng NGÀY 3 BỮA",
    caption: "Xem nhanh cách chọn thực đơn 30 ngày, lọc món theo nguyên liệu và xuất danh sách đi chợ.",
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
