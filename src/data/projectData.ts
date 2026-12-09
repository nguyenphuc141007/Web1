export interface SurveyStat {
  id: string;
  value: string;
  countLabel: string;
  title: string;
  description: string;
}

export interface SurveyCause {
  id: string;
  label: string;
  percentage: string;
  numericPercent: number;
  selectedByProject: boolean;
  summary: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  subtitle: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface OverviewItem {
  id: string;
  label: string;
  value: string;
}

export interface NutritionTab {
  id: "balance" | "budget" | "safety";
  label: string;
  headline: string;
  summary: string;
  principles: {
    title: string;
    detail: string;
  }[];
  checklistTitle: string;
  checklist: string[];
}

export interface RoadmapMilestone {
  month: string;
  title: string;
  deliverables: string[];
}

export interface TeamMember {
  name: string;
  studentId: string;
  role: string;
  isLeader?: boolean;
}

export const valuePillars: ValuePillar[] = [
  {
    id: "menu",
    title: "Thực đơn đa dạng",
    subtitle: "Dễ làm, tiết kiệm",
  },
  {
    id: "recipe",
    title: "Công thức chi tiết",
    subtitle: "Bước làm rõ ràng",
  },
  {
    id: "nutrition",
    title: "Kiến thức dinh dưỡng",
    subtitle: "Gần gũi, dễ hiểu",
  },
  {
    id: "workshop",
    title: "Workshop & hoạt động",
    subtitle: "Cùng xây thói quen tốt",
  },
];

export const howItWorksHighlights = [
  {
    id: "daily",
    title: "Gợi ý thực đơn hằng ngày & 30 ngày",
    description: "Thực đơn đơn giản, đủ 3 bữa, phù hợp nhịp học của sinh viên.",
  },
  {
    id: "recipes",
    title: "Cung cấp công thức nấu ăn",
    description: "Các món Việt Nam quen thuộc, dễ làm, chi phí hợp lý.",
  },
  {
    id: "knowledge",
    title: "Chia sẻ kiến thức ăn uống",
    description: "Kiến thức dinh dưỡng, an toàn thực phẩm ở mức cơ bản, dễ áp dụng.",
  },
  {
    id: "workshop",
    title: "Thông tin workshop",
    description: "Cập nhật các buổi chia sẻ, hoạt động trải nghiệm trực tiếp tại trường.",
  },
];

export const plannerWorkflowSteps: WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Truy cập website",
    description: "Sử dụng trực tiếp trên điện thoại hoặc máy tính, không cần đăng nhập.",
  },
  {
    stepNumber: "02",
    title: "Lựa chọn nhu cầu ăn uống",
    description: "Lọc nhanh theo Thời gian rảnh, Ngân sách tối đa và Nguyên liệu sẵn có.",
  },
  {
    stepNumber: "03",
    title: "Website đề xuất món phù hợp",
    description: "Gợi ý thực đơn sáng, trưa, tối cân đối dinh dưỡng và chi phí sinh viên.",
  },
  {
    stepNumber: "04",
    title: "Xem công thức & tùy chỉnh thực đơn",
    description: "Đổi món linh hoạt cho từng ngày trong tuần và lưu các món yêu thích.",
  },
  {
    stepNumber: "05",
    title: "Lưu thực đơn & danh sách mua sắm",
    description: "Tự động tổng hợp giỏ đi chợ theo ngày hoặc tuần ngay trên trình duyệt.",
  },
];

export const projectOverviewItems: OverviewItem[] = [
  {
    id: "type",
    label: "Loại website",
    value: "Trang thông tin & trợ lý lập kế hoạch ăn uống lành mạnh cho sinh viên.",
  },
  {
    id: "audience",
    label: "Đối tượng",
    value: "Sinh viên ULIS (thí điểm 30-50 SV), có thể mở rộng liên trường.",
  },
  {
    id: "goal",
    label: "Mục tiêu",
    value: "Giúp sinh viên duy trì thói quen ăn đủ 3 bữa, đơn giản, tiết kiệm và an toàn.",
  },
];

export const surveyOverview = {
  sampleSize: 176,
  stats: [
    {
      id: "busy",
      value: "76,1%",
      countLabel: "134 / 176 sinh viên",
      title: "Lịch trình khá bận đến rất bận",
      description: "39,2% rất bận kín tuần và 36,9% thời gian eo hẹp do học tập, làm thêm, CLB.",
    },
    {
      id: "irregular",
      value: "77,8%",
      countLabel: "137 / 176 sinh viên",
      title: "Ăn uống không đúng giờ cố định",
      description: "Thói quen ăn lệch bữa kéo dài làm giảm khả năng tập trung trên giảng đường.",
    },
    {
      id: "skip",
      value: "72,2%",
      countLabel: "127 / 176 sinh viên",
      title: "Thường xuyên bỏ bữa",
      description: "Phổ biến nhất là bỏ bữa sáng hoặc bữa trưa khi vội ca học.",
    },
    {
      id: "fastfood",
      value: "71,0%",
      countLabel: "125 / 176 sinh viên",
      title: "Dùng đồ ăn nhanh thay bữa chính",
      description: "Cùng 58,0% (102 sinh viên) ăn món tiện lợi ngoài quán, ít chú ý dinh dưỡng.",
    },
  ] as SurveyStat[],
  causes: [
    {
      id: "time",
      label: "Hạn chế về thời gian học và làm việc",
      percentage: "41,5%",
      numericPercent: 41.5,
      selectedByProject: true,
      summary: "Chiếm tỷ lệ cao nhất, khiến sinh viên khó tự nấu và hay chọn món nhanh thiếu chất.",
    },
    {
      id: "finance",
      label: "Hạn chế về tài chính sinh hoạt",
      percentage: "20,5%",
      numericPercent: 20.5,
      selectedByProject: false,
      summary: "Sinh viên sống xa nhà thường ưu tiên đồ giá rẻ hoặc chế biến sẵn để tiết kiệm.",
    },
    {
      id: "prep",
      label: "Ngại đi chợ, sơ chế và dọn dẹp",
      percentage: "14,2%",
      numericPercent: 14.2,
      selectedByProject: false,
      summary: "Toàn bộ quy trình trước và sau khi nấu dễ làm nản lòng khi ở trọ một mình.",
    },
    {
      id: "social",
      label: "Ảnh hưởng từ xu hướng mạng xã hội",
      percentage: "14,2%",
      numericPercent: 14.2,
      selectedByProject: false,
      summary: "Sức hút từ đồ ăn nhanh, món chiên rán phổ biến trên các nền tảng trực tuyến.",
    },
    {
      id: "skills",
      label: "Thiếu kỹ năng lên thực đơn khoa học, tiết kiệm",
      percentage: "9,7%",
      numericPercent: 9.7,
      selectedByProject: true,
      summary: "Chưa biết cách chọn, kết hợp nguyên liệu và tận dụng đồ ăn cho nhiều bữa.",
    },
  ] as SurveyCause[],
};

export const nutritionTabs: NutritionTab[] = [
  {
    id: "balance",
    label: "Cân đối nhóm chất",
    headline: "Công thức đĩa ăn 3 phần gọn nhẹ cho sinh viên",
    summary:
      "Không cần cân đo phức tạp, chỉ cần giữ đủ 3 nhóm cơ bản trong mỗi bữa chính để duy trì năng lượng suốt ca học.",
    principles: [
      {
        title: "1/2 đĩa là rau củ và chất xơ",
        detail: "Ưu tiên rau theo mùa giá rẻ như cải ngọt, rau muống, bí xanh, cà chua, dưa chuột.",
      },
      {
        title: "1/4 đĩa là chất đạm dễ chế biến",
        detail: "Xoay vòng trứng gà, đậu phụ, ức gà, thịt băm, cá hộp hoặc lạc rang để ổn định chi phí.",
      },
      {
        title: "1/4 đĩa là tinh bột tạo no lâu",
        detail: "Cơm trắng, bún, bánh mì hoặc khoai lang giúp giữ đường huyết ổn định, hạn chế ăn vặt.",
      },
      {
        title: "Gợi ý bữa sáng 10 phút không bỏ bữa",
        detail: "Bánh mì trứng ốp la, xôi xéo kèm dưa góp hoặc cháo yến mạch trứng nấu nhanh.",
      },
    ],
    checklistTitle: "Checklist 4 nhóm cần có mỗi lần đi chợ",
    checklist: [
      "1 loại tinh bột nền (gạo, bún khô, bánh mì hoặc yến mạch)",
      "2 nguồn đạm luân phiên (trứng, đậu phụ, thịt hoặc cá)",
      "2-3 loại rau lá và củ quả dùng được 2-3 ngày",
      "Gia vị cơ bản (hành, tỏi, nước mắm, dầu ăn)",
    ],
  },
  {
    id: "budget",
    label: "Mua sắm & quản lý chi phí",
    headline: "Tận dụng nguyên liệu chéo bữa để giảm lãng phí",
    summary:
      "Chìa khóa tiết kiệm không nằm ở việc cắt bớt chất dinh dưỡng, mà ở việc lên danh sách mua sắm và xoay vòng nguyên liệu.",
    principles: [
      {
        title: "Chốt danh sách trước khi ra chợ",
        detail: "Liệt kê đúng số bữa tự nấu trong tuần để tránh mua dư dẫn đến hỏng thực phẩm.",
      },
      {
        title: "Một nguyên liệu chế biến 2-3 kiểu",
        detail: "Mua 1 vỉ trứng hoặc 500g thịt gà có thể chia làm món kho sả, áp chảo và nấu miến.",
      },
      {
        title: "Sơ chế nền vào tối Chủ nhật hoặc thứ Tư",
        detail: "Rửa sạch, chia hộp rau củ và ướp sẵn thịt giúp rút ngắn thời gian đứng bếp còn dưới 15 phút.",
      },
      {
        title: "Giữ quỹ dự phòng cho ngày quá bận",
        detail: "Chừa sẵn mì trứng, đậu phụ, trứng gà và cà chua để nấu nhanh khi về muộn.",
      },
    ],
    checklistTitle: "Thói quen giữ ví tiền ăn uống ổn định",
    checklist: [
      "Chia ngân sách theo tuần thay vì chi tự phát từng ngày",
      "Luôn kiểm tra tủ lạnh trước khi đặt mua đồ mới",
      "Ưu tiên thực phẩm theo mùa tại chợ dân sinh gần trường",
      "Mang theo hộp cơm hoặc nước lọc khi có lịch học cả ngày",
    ],
  },
  {
    id: "safety",
    label: "Lựa chọn & bảo quản ATTP",
    headline: "An toàn thực phẩm trong không gian bếp trọ nhỏ",
    summary:
      "Sinh viên ở trọ thường dùng tủ lạnh chung hoặc bếp nhỏ, nên nguyên tắc tách sống - chín và bảo quản đúng hạn rất quan trọng.",
    principles: [
      {
        title: "Tách riêng thực phẩm sống và chín",
        detail: "Dùng hộp có nắp kín cho thịt cá sống ở ngăn dưới, tránh rỉ nước lên rau ăn liền.",
      },
      {
        title: "Rau lá nên làm ráo nước trước khi cất",
        detail: "Lót giấy ăn khô trong hộp rau giúp giữ tươi 3-4 ngày mà không bị úng nát.",
      },
      {
        title: "Đồ nấu sẵn dùng trong tối đa 24-48 giờ",
        detail: "Để nguội bớt trước khi đậy nắp cất tủ lạnh và hâm nóng kỹ trên 70 độ C trước khi ăn.",
      },
      {
        title: "Kiểm tra kỹ đồ đóng gói và hàng quán",
        detail: "Xem hạn sử dụng, tránh đồ chiên rán dùng dầu tái chế nhiều lần và ưu tiên quán sạch sẽ.",
      },
    ],
    checklistTitle: "Nguyên tắc 4 điểm kiểm tra tủ lạnh trọ",
    checklist: [
      "Thịt cá sống bọc kín, đặt ngăn riêng hoặc ngăn đá chia phần",
      "Không để thức ăn đã nấu quá 2 ngày trong ngăn mát",
      "Rửa sạch thớt và dao bằng nước rửa chén giữa đồ sống và chín",
      "Ghi nhớ ngày mua trên nắp hộp khi sơ chế nhiều bữa",
    ],
  },
];

export const roadmapMilestones: RoadmapMilestone[] = [
  {
    month: "Tháng 1/2027",
    title: "Chuẩn bị & Định hình",
    deliverables: [
      "Phân tích dữ liệu khảo sát 176 sinh viên ULIS",
      "Thiết kế logo, bộ nhận diện NGÀY 3 BỮA",
      "Lập Fanpage và xây khung cấu trúc website",
    ],
  },
  {
    month: "Tháng 2/2027",
    title: "Xây dựng & Kết nối",
    deliverables: [
      "Phát triển website và kiểm tra hiển thị di động",
      "Triển khai truyền thông trên Facebook, TikTok",
      "Hoàn thiện giáo án workshop và kết nối hỗ trợ",
    ],
  },
  {
    month: "Tháng 3/2027",
    title: "Tổ chức Workshop",
    deliverables: [
      "Mở form đăng ký cho 30-50 sinh viên ULIS",
      "Tổ chức workshop Tối giản hóa thực đơn đủ chất (10-15/03)",
      "Thu thập phản hồi và chia sẻ tư liệu sự kiện",
    ],
  },
  {
    month: "Tháng 4/2027",
    title: "Vận hành chính thức",
    deliverables: [
      "Ra mắt trọn bộ Thực đơn 30 ngày - 3 bữa trên web",
      "Phát động thử thách 30 ngày ăn uống chủ động",
      "Theo dõi lượt truy cập và tương tác người dùng",
    ],
  },
  {
    month: "Tháng 5/2027",
    title: "Đánh giá & Tổng kết",
    deliverables: [
      "Khảo sát thay đổi thói quen và mức độ hài lòng",
      "Đối chiếu KPI (1.000 lượt truy cập, 90% hài lòng)",
      "Hoàn thiện báo cáo và đề xuất nhân rộng liên trường",
    ],
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Nguyễn Tiến Thành",
    studentId: "25041151",
    role: "Nhóm trưởng - Điều phối & Kết nối",
    isLeader: true,
  },
  {
    name: "Trần Lê Minh Tâm",
    studentId: "25041051",
    role: "Phân tích khảo sát & Nội dung dinh dưỡng",
  },
  {
    name: "Nguyễn Phương Thanh",
    studentId: "25040187",
    role: "Thiết kế thực đơn & Tổ chức workshop",
  },
  {
    name: "Nguyễn Vi Ngọc Thanh",
    studentId: "25041056",
    role: "Truyền thông & Quản lý ngân sách",
  },
  {
    name: "Bùi Công Thành",
    studentId: "25041971",
    role: "Thiết kế ấn phẩm & Công thức mẫu",
  },
  {
    name: "Nguyễn Hữu Thành",
    studentId: "25041060",
    role: "Hậu cần workshop & Kết nối đối tác",
  },
];

export const companionUnits: string[] = [
  "Trường Đại học Ngoại ngữ - ĐHQGHN (ULIS)",
  "Các Câu lạc bộ sinh viên, Đoàn - Hội ULIS và Văn phòng các Khoa",
  "Giảng viên, người có chuyên môn về dinh dưỡng và an toàn thực phẩm",
  "Cộng đồng sinh viên ULIS tham gia trải nghiệm và lan tỏa thử thách",
];
