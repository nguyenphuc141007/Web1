export interface SiteConfig {
  gaMeasurementId: string;
  googleFormWorkshopUrl: string;
  googleFormFeedbackUrl: string;
  fanpageUrl: string;
  tiktokUrl: string;
  contactEmail: string;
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
