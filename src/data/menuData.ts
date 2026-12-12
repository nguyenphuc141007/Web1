import bentoChallengeImg from "../assets/images/bento-challenge.jpg";
import dishBanhMiChuoiImg from "../assets/images/dish-banh-mi-chuoi.jpg";
import dishBanhMiTrungImg from "../assets/images/dish-banh-mi-trung.jpg";
import dishBunCaChuaDauImg from "../assets/images/dish-bun-ca-chua-dau.jpg";
import dishBunTronThitImg from "../assets/images/dish-bun-tron-thit.jpg";
import dishCaBasaNgheImg from "../assets/images/dish-ca-basa-nghe.jpg";
import dishCaSotCaChuaImg from "../assets/images/dish-ca-sot-ca-chua.jpg";
import dishCanhChuaCaImg from "../assets/images/dish-canh-chua-ca.jpg";
import dishCanhRauNgotImg from "../assets/images/dish-canh-rau-ngot.jpg";
import dishChaoYenMachImg from "../assets/images/dish-chao-yen-mach.jpg";
import dishComChienTrungImg from "../assets/images/dish-com-chien-trung.jpg";
import dishDauPhuNhoiThitImg from "../assets/images/dish-dau-phu-nhoi-thit.jpg";
import dishDauPhuSotCaImg from "../assets/images/dish-dau-phu-sot-ca.jpg";
import dishGaKhoSaImg from "../assets/images/dish-ga-kho-sa.jpg";
import dishKhoaiLangSuaImg from "../assets/images/dish-khoai-lang-sua.jpg";
import dishMienGaXeImg from "../assets/images/dish-mien-ga-xe.jpg";
import dishPhoGaImg from "../assets/images/dish-pho-ga.jpg";
import dishThitBamRauMuongImg from "../assets/images/dish-thit-bam-rau-muong.jpg";
import dishThitKhoTrungImg from "../assets/images/dish-thit-kho-trung.jpg";
import dishThitLuocCanhBauImg from "../assets/images/dish-thit-luoc-canh-bau.jpg";
import dishTrungDucThitImg from "../assets/images/dish-trung-duc-thit.jpg";
import dishTrungHapLacRangImg from "../assets/images/dish-trung-hap-lac-rang.jpg";
import dishXoiXeoImg from "../assets/images/dish-xoi-xeo.jpg";
import heroMealImg from "../assets/images/hero-meal.jpg";

export type MealType = "sang" | "trua" | "toi";

export interface Recipe {
  id: string;
  mealType: MealType;
  name: string;
  prepMinutes: number;
  difficulty: "Dễ làm" | "Rất nhanh";
  costVnd: number;
  nutritionGroup: string;
  image: string;
  imageAlt: string;
  ingredients: string[];
  ingredientTags: string[];
  quickSteps: string[];
  reuseTip: string;
}

export interface DayPlanSlot {
  day: number;
  week: 1 | 2 | 3 | 4;
  weekdayCode: string;
  label: string;
  defaultRecipeIds: {
    sang: string;
    trua: string;
    toi: string;
  };
}

export const mealTypeLabels: Record<MealType, string> = {
  sang: "Bữa sáng",
  trua: "Bữa trưa",
  toi: "Bữa tối",
};

export const ingredientFilterChips: string[] = [
  "Trứng",
  "Đậu phụ",
  "Gà",
  "Thịt heo",
  "Cá",
  "Rau xanh",
  "Cà chua",
  "Bánh mì / Xôi",
  "Mì / Bún",
];

export const recipeCatalog: Recipe[] = [
  // Bữa sáng (8 món)
  {
    id: "banh-mi-trung",
    mealType: "sang",
    name: "Bánh mì trứng",
    prepMinutes: 10,
    difficulty: "Dễ làm",
    costVnd: 15000,
    nutritionGroup: "Tinh bột + Đạm + Rau tươi",
    image: dishBanhMiTrungImg,
    imageAlt: "Bánh mì giòn kẹp trứng chiên, dưa chuột và rau mùi",
    ingredients: ["1 ổ bánh mì", "2 quả trứng gà", "1/2 quả dưa chuột", "Rau mùi, xì dầu"],
    ingredientTags: ["Trứng", "Rau xanh", "Bánh mì / Xôi"],
    quickSteps: [
      "Làm nóng chảo với 1 thìa dầu ăn, ốp la hoặc chiên tơi 2 quả trứng gà.",
      "Rửa sạch dưa chuột, thái lát mỏng cùng ít rau mùi.",
      "Xẻ bánh mì, xếp dưa chuột và trứng vào, thêm chút xì dầu và tiêu rồi ăn nóng.",
    ],
    reuseTip: "Dưa chuột còn lại cắt sẵn cất hộp dùng kèm bữa trưa.",
  },
  {
    id: "xoi-xeo",
    mealType: "sang",
    name: "Xôi xéo",
    prepMinutes: 10,
    difficulty: "Dễ làm",
    costVnd: 15000,
    nutritionGroup: "Tinh bột + Đạm thực vật",
    image: dishXoiXeoImg,
    imageAlt: "Đĩa xôi xéo vàng nghệ phủ đậu xanh, hành phi giòn kèm trứng luộc và dưa chuột",
    ingredients: ["1 gói xôi xéo đậu xanh", "1 quả trứng gà luộc", "Ít dưa chuột ăn kèm"],
    ingredientTags: ["Trứng", "Bánh mì / Xôi"],
    quickSteps: [
      "Luộc trứng sẵn từ tối hôm trước hoặc sáng sớm trong 7 phút.",
      "Chuẩn bị phần xôi xéo đậu xanh hành phi vừa ăn.",
      "Ăn kèm trứng luộc và vài lát dưa chuột để bổ sung đạm và chất xơ.",
    ],
    reuseTip: "Phù hợp cho những buổi sáng có tiết 1 lúc 7h00 cần ăn nhanh.",
  },
  {
    id: "mi-trung-cai-xanh",
    mealType: "sang",
    name: "Mì trứng nấu cải xanh",
    prepMinutes: 10,
    difficulty: "Rất nhanh",
    costVnd: 17000,
    nutritionGroup: "Tinh bột + Đạm + Rau lá xanh",
    image: bentoChallengeImg,
    imageAlt: "Tô mì trứng nấu rau cải xanh và trứng luộc",
    ingredients: ["1 vắt mì trứng", "1 quả trứng gà", "1 nắm cải xanh", "Hành lá, hạt nêm"],
    ingredientTags: ["Trứng", "Rau xanh", "Mì / Bún"],
    quickSteps: [
      "Đun sôi 400ml nước, cho mì trứng vào nấu khoảng 2 phút.",
      "Thêm cải xanh cắt khúc và trứng gà vào nấu chín tới.",
      "Nêm gia vị vừa ăn, rắc hành lá thái nhỏ là có bữa sáng nóng hổi.",
    ],
    reuseTip: "Cải xanh rửa sạch để ráo lót giấy ăn giữ tươi 3-4 ngày trong tủ lạnh.",
  },
  {
    id: "chao-yen-mach-trung",
    mealType: "sang",
    name: "Cháo yến mạch trứng hành ngò",
    prepMinutes: 10,
    difficulty: "Rất nhanh",
    costVnd: 12000,
    nutritionGroup: "Tinh bột chậm + Đạm",
    image: dishChaoYenMachImg,
    imageAlt: "Bát cháo yến mạch ấm nóng đánh vân trứng gà cùng hành lá và tiêu đen",
    ingredients: ["50g yến mạch cán dẹt", "1 quả trứng gà", "Hành lá, tiêu, hạt nêm"],
    ingredientTags: ["Trứng"],
    quickSteps: [
      "Đun sôi 300ml nước, cho yến mạch vào khuấy nhẹ 3 phút.",
      "Đập trứng gà vào nồi, đánh tan tạo vân mỏng và nêm vừa miệng.",
      "Tắt bếp, rắc hành lá thái nhỏ và tiêu rồi dùng nóng.",
    ],
    reuseTip: "Yến mạch khô trữ lọ kín dùng cho nhiều buổi sáng bận rộn.",
  },
  {
    id: "com-chien-trung-rau-cu",
    mealType: "sang",
    name: "Cơm chiên trứng rau củ nhanh",
    prepMinutes: 12,
    difficulty: "Dễ làm",
    costVnd: 15000,
    nutritionGroup: "Tinh bột + Đạm + Rau củ",
    image: dishComChienTrungImg,
    imageAlt: "Bát cơm chiên trứng vàng tơi hạt cùng cà rốt hạt lựu và hành lá",
    ingredients: ["1 bát cơm nguội", "1 quả trứng gà", "50g cà rốt thái hạt lựu", "Nước mắm, hành lá"],
    ingredientTags: ["Trứng", "Rau xanh"],
    quickSteps: [
      "Phi thơm hành, cho cà rốt thái hạt lựu vào đảo chín tới.",
      "Đập trứng vào đảo đều rồi trút cơm nguội vào rang săn hạt.",
      "Nêm nước mắm, rắc hành lá và dùng nóng trước giờ đi học.",
    ],
    reuseTip: "Tận dụng trực tiếp phần cơm nấu dư từ bữa tối hôm trước.",
  },
  {
    id: "khoai-lang-sua-dau-nanh",
    mealType: "sang",
    name: "Khoai lang luộc và sữa đậu nành",
    prepMinutes: 15,
    difficulty: "Rất nhanh",
    costVnd: 14000,
    nutritionGroup: "Tinh bột tốt + Đạm thực vật",
    image: dishKhoaiLangSuaImg,
    imageAlt: "Khoai lang luộc chín vàng kèm trứng luộc và ly sữa đậu nành buổi sáng",
    ingredients: ["1 củ khoai lang (200g)", "1 hộp sữa đậu nành ít đường", "1 quả trứng luộc"],
    ingredientTags: ["Trứng"],
    quickSteps: [
      "Rửa sạch khoai lang, luộc hoặc hấp khoảng 12-15 phút cho chín mềm.",
      "Kết hợp thêm 1 quả trứng luộc nếu cần nhiều đạm cho ca học dài.",
      "Uống kèm sữa đậu nành ít đường giúp no lâu đến trưa.",
    ],
    reuseTip: "Có thể luộc 3 củ khoai từ tối trước, sáng chỉ cần hâm lại 2 phút.",
  },
  {
    id: "bun-ca-chua-dau-trung",
    mealType: "sang",
    name: "Bún nấu cà chua đậu phụ trứng",
    prepMinutes: 12,
    difficulty: "Dễ làm",
    costVnd: 17000,
    nutritionGroup: "Tinh bột + Đạm kép + Vitamin",
    image: dishBunCaChuaDauImg,
    imageAlt: "Tô bún nóng nấu cùng cà chua tươi, đậu phụ rán và vân trứng gà",
    ingredients: ["150g bún tươi", "1 bìa đậu phụ", "1 quả cà chua", "1 quả trứng gà, hành lá"],
    ingredientTags: ["Trứng", "Đậu phụ", "Cà chua", "Mì / Bún"],
    quickSteps: [
      "Xào nhanh cà chua thái múi cau cho ra màu rồi thêm 400ml nước.",
      "Thả đậu phụ cắt miếng vào đun sôi, sau đó đánh tan trứng vào nồi.",
      "Chan nước dùng nóng lên bát bún và rắc hành lá.",
    ],
    reuseTip: "Cà chua mua sẵn 4-5 quả dùng luân phiên cho cả bữa trưa và tối.",
  },
  {
    id: "banh-mi-bo-dau-phong-chuoi",
    mealType: "sang",
    name: "Bánh mì bơ đậu phộng chuối",
    prepMinutes: 5,
    difficulty: "Rất nhanh",
    costVnd: 15000,
    nutritionGroup: "Tinh bột + Chất béo tốt + Kali",
    image: dishBanhMiChuoiImg,
    imageAlt: "Bánh mì sandwich phết bơ đậu phộng xếp lát chuối chín kèm ly sữa tươi",
    ingredients: ["2 lát bánh mì sandwich", "1 thìa bơ đậu phộng", "1 quả chuối chín", "180ml sữa tươi"],
    ingredientTags: ["Bánh mì / Xôi"],
    quickSteps: [
      "Phết đều bơ đậu phộng lên hai lát bánh mì.",
      "Thái lát chuối xếp lên mặt bánh mì và kẹp lại.",
      "Uống kèm 1 hộp sữa tươi không đường để đủ năng lượng.",
    ],
    reuseTip: "Bơ đậu phộng và bánh mì gối giữ được cả tuần trong bếp trọ.",
  },

  // Bữa trưa (8 món)
  {
    id: "com-thit-kho-trung",
    mealType: "trua",
    name: "Cơm thịt kho trứng",
    prepMinutes: 25,
    difficulty: "Dễ làm",
    costVnd: 26000,
    nutritionGroup: "Tinh bột + Đạm + Năng lượng bền",
    image: dishThitKhoTrungImg,
    imageAlt: "Cơm trắng ăn kèm thịt kho mềm đậm đà và trứng kho",
    ingredients: ["120g thịt ba rọi hoặc nạc vai", "2 quả trứng gà luộc", "1 quả dưa chuột", "Nước mắm, nước hàng, cơm trắng"],
    ingredientTags: ["Thịt heo", "Trứng"],
    quickSteps: [
      "Cắt thịt miếng vừa ăn, ướp với hành băm, nước mắm và tiêu trong 5 phút.",
      "Đảo săn thịt trên lửa vừa rồi thêm nước hàng, nước lọc và trứng luộc bóc vỏ kho 15 phút.",
      "Ăn kèm cơm trắng và vài lát dưa chuột cho đỡ ngấy.",
    ],
    reuseTip: "Kho dư một phần để hộp kín dùng được cho bữa trưa ngày hôm sau.",
  },
  {
    id: "com-ga-kho-sa",
    mealType: "trua",
    name: "Cơm gà kho sả",
    prepMinutes: 25,
    difficulty: "Dễ làm",
    costVnd: 27000,
    nutritionGroup: "Tinh bột + Đạm nạc + Rau kèm",
    image: dishGaKhoSaImg,
    imageAlt: "Đĩa gà kho sả vàng óng ăn kèm cơm trắng và cải chíp luộc xanh",
    ingredients: ["150g đùi hoặc ức gà", "2 cây sả băm", "1 bó nhỏ cải chíp", "Cơm trắng, nước mắm"],
    ingredientTags: ["Gà", "Rau xanh"],
    quickSteps: [
      "Ướp gà chặt miếng với sả băm, nước mắm, chút đường và nghệ trong 5 phút.",
      "Đảo săn thịt gà trên chảo rồi om nhỏ lửa 15 phút cho thấm gia vị.",
      "Luộc nhanh cải chíp ăn kèm cơm nóng để đủ chất xơ.",
    ],
    reuseTip: "Sả băm sẵn chia hộp nhỏ giữ được cả tuần trong ngăn mát.",
  },
  {
    id: "com-thit-bam-rau-muong",
    mealType: "trua",
    name: "Cơm thịt băm sả và rau muống xào",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 25000,
    nutritionGroup: "Tinh bột + Đạm + Rau xanh",
    image: dishThitBamRauMuongImg,
    imageAlt: "Cơm trắng ăn kèm thịt băm rang sả vàng thơm và rau muống xào tỏi",
    ingredients: ["100g thịt nạc băm", "1 bó nhỏ rau muống", "Sả, tỏi băm", "Cơm trắng, nước mắm"],
    ingredientTags: ["Thịt heo", "Rau xanh"],
    quickSteps: [
      "Phi thơm sả băm, cho thịt băm vào rang săn với nước mắm.",
      "Chần sơ rau muống rồi xào nhanh với tỏi đập dập trên lửa lớn.",
      "Bày cùng cơm trắng nóng, gọn nhẹ trong 15 phút.",
    ],
    reuseTip: "Thịt băm rang sả giữ được 2-3 ngày trong hộp kín ngăn mát.",
  },
  {
    id: "com-dau-phu-sot-ca-chua",
    mealType: "trua",
    name: "Cơm đậu phụ sốt cà chua và trứng chiên",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 22000,
    nutritionGroup: "Tinh bột + Đạm kép + Lycopene",
    image: dishDauPhuSotCaImg,
    imageAlt: "Đậu phụ rán sốt cà chua đỏ rắc hành lá ăn kèm trứng chiên và cơm trắng",
    ingredients: ["2 bìa đậu phụ", "2 quả cà chua", "1 quả trứng gà", "Hành lá, cơm trắng"],
    ingredientTags: ["Đậu phụ", "Cà chua", "Trứng"],
    quickSteps: [
      "Áp chảo đậu phụ cho vàng nhẹ rồi om cùng sốt cà chua nêm vừa vị.",
      "Chiên nhanh 1 quả trứng hành hoặc dùng kèm dưa leo tươi.",
      "Dùng cùng cơm trắng rất tiết kiệm và đủ đạm.",
    ],
    reuseTip: "Đậu phụ chiên sẵn có thể dùng luôn cho canh rau tối hôm sau.",
  },
  {
    id: "com-ca-nuc-kho-ca",
    mealType: "trua",
    name: "Cơm cá sốt cà chua và cải thảo luộc",
    prepMinutes: 12,
    difficulty: "Rất nhanh",
    costVnd: 24000,
    nutritionGroup: "Tinh bột + Đạm cá + Chất xơ",
    image: dishCaSotCaChuaImg,
    imageAlt: "Đĩa cá sốt cà chua đậm đà ăn kèm cải thảo luộc và cơm trắng nóng",
    ingredients: ["1 hộp cá sốt cà chua", "200g cải thảo", "Hành lá, tiêu", "Cơm trắng"],
    ingredientTags: ["Cá", "Cà chua", "Rau xanh"],
    quickSteps: [
      "Hâm nóng cá sốt cà chua với chút hành lá và tiêu trên chảo.",
      "Luộc chín cải thảo trong 3 phút để lấy cả rau và nước canh.",
      "Ăn nóng với cơm trắng cực kỳ tiết kiệm thời gian.",
    ],
    reuseTip: "Trữ sẵn 1-2 hộp cá sốt cà cho những tuần ôn thi bận rộn.",
  },
  {
    id: "com-thit-luoc-canh-bau",
    mealType: "trua",
    name: "Cơm thịt luộc chấm mắm tỏi và canh bầu",
    prepMinutes: 20,
    difficulty: "Dễ làm",
    costVnd: 26000,
    nutritionGroup: "Tinh bột + Đạm + Rau thanh mát",
    image: dishThitLuocCanhBauImg,
    imageAlt: "Đĩa thịt luộc thái lát chấm nước mắm tỏi ớt dùng kèm canh bầu và cơm trắng",
    ingredients: ["120g thịt nạc vai", "200g bầu xanh", "Tỏi, ớt, nước mắm", "Cơm trắng"],
    ingredientTags: ["Thịt heo", "Rau xanh"],
    quickSteps: [
      "Luộc chín thịt vai với chút muối và hành tím trong 12 phút rồi thái lát.",
      "Tận dụng nước luộc thịt nấu canh bầu thái lát trong 4 phút.",
      "Pha chén nước mắm tỏi ớt dùng kèm thịt luộc và cơm.",
    ],
    reuseTip: "Nước luộc thịt làm nước dùng canh giúp giảm gia vị và công nấu.",
  },
  {
    id: "bun-tron-thit-nuong-chao",
    mealType: "trua",
    name: "Bún trộn thịt áp chảo và rau sống",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 25000,
    nutritionGroup: "Tinh bột + Đạm + Rau tươi",
    image: dishBunTronThitImg,
    imageAlt: "Tô bún trộn thịt áp chảo vàng ruộm, rau sống, dưa chuột, lạc rang và nước mắm chua ngọt",
    ingredients: ["200g bún tươi", "100g thịt nạc dăm", "Xà lách, dưa chuột", "Lạc rang, mắm chua ngọt"],
    ingredientTags: ["Thịt heo", "Rau xanh", "Mì / Bún"],
    quickSteps: [
      "Ướp thịt với dầu hào, tỏi rồi áp chảo chín xém cạnh.",
      "Rửa sạch rau sống, thái nhỏ xếp cùng bún vào tô.",
      "Xếp thịt, rắc lạc rang và chan nước mắm chua ngọt.",
    ],
    reuseTip: "Pha sẵn 1 chai nhỏ nước mắm chua ngọt giữ tủ lạnh dùng cả tuần.",
  },
  {
    id: "com-trung-cuon-bong-cai",
    mealType: "trua",
    name: "Cơm trứng cuộn và bông cải xanh xào tỏi",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 22000,
    nutritionGroup: "Tinh bột + Đạm + Vitamin C",
    image: heroMealImg,
    imageAlt: "Cơm trắng ăn kèm trứng chiên hành và rau cải xào tỏi",
    ingredients: ["2 quả trứng gà", "150g bông cải xanh", "Tỏi băm, hành lá", "Cơm trắng"],
    ingredientTags: ["Trứng", "Rau xanh"],
    quickSteps: [
      "Đánh tan trứng với hành lá, tráng mỏng và cuộn tròn trên chảo.",
      "Chần sơ bông cải xanh 1 phút rồi xào nhanh với tỏi băm.",
      "Cắt trứng khoanh vừa ăn, xếp cùng cơm vào hộp.",
    ],
    reuseTip: "Bông cải cắt sẵn thành miếng vừa ăn giữ được 4 ngày trong ngăn mát.",
  },

  // Bữa tối (8 món)
  {
    id: "canh-chua-ca-com",
    mealType: "toi",
    name: "Canh chua cá + cơm",
    prepMinutes: 20,
    difficulty: "Dễ làm",
    costVnd: 28000,
    nutritionGroup: "Tinh bột + Đạm cá + Vitamin C",
    image: dishCanhChuaCaImg,
    imageAlt: "Tô canh chua cá basa nấu dứa, cà chua, giá đỗ và thì là ăn kèm cơm trắng",
    ingredients: ["150g cá basa hoặc cá lóc cắt khúc", "2 quả cà chua", "1/4 quả dứa, giá đỗ", "Me hoặc quất, thì là, cơm trắng"],
    ingredientTags: ["Cá", "Cà chua", "Rau xanh"],
    quickSteps: [
      "Xào sơ cà chua và dứa cho thơm rồi đổ 500ml nước đun sôi.",
      "Thả cá vào nấu chín trong 8 phút, nêm nước cốt me, nước mắm vừa ăn.",
      "Cho giá đỗ và rau thơm vào trước khi tắt bếp, dùng kèm cơm trắng.",
    ],
    reuseTip: "Cá phi lê cấp đông không xương dăm giúp nấu cực nhanh vào buổi tối.",
  },
  {
    id: "canh-rau-ngot-dau-phu",
    mealType: "toi",
    name: "Canh rau ngót đậu phụ",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 18000,
    nutritionGroup: "Đạm thực vật + Rau xanh thanh mát",
    image: dishCanhRauNgotImg,
    imageAlt: "Tô canh rau ngót xanh nấu đậu phụ non trắng mịn dùng kèm cơm trắng",
    ingredients: ["1 mớ rau ngót", "2 bìa đậu phụ non", "1 thìa dầu ăn, hạt nêm", "Cơm trắng (hoặc ăn kèm trứng chiên)"],
    ingredientTags: ["Đậu phụ", "Rau xanh"],
    quickSteps: [
      "Tuốt rau ngót, rửa sạch và vò nhẹ cho lá mềm dễ ra nước ngọt.",
      "Đun sôi 500ml nước với chút dầu ăn và hạt nêm, thả rau ngót vào nấu 3 phút.",
      "Thêm đậu phụ non cắt khối vào đun sôi lại 1 phút rồi tắt bếp.",
    ],
    reuseTip: "Rau ngót tuốt sẵn cất hộp khô dùng dần trong 3 ngày rất tiện.",
  },
  {
    id: "trung-duc-thit-canh-cai-thao",
    mealType: "toi",
    name: "Trứng đúc thịt và canh cải thảo gừng",
    prepMinutes: 15,
    difficulty: "Dễ làm",
    costVnd: 24000,
    nutritionGroup: "Tinh bột + Đạm + Rau ấm bụng",
    image: dishTrungDucThitImg,
    imageAlt: "Đĩa trứng đúc thịt băm vàng ươm cắt miếng dùng kèm canh cải thảo gừng và cơm trắng",
    ingredients: ["2 quả trứng gà", "60g thịt băm", "150g cải thảo", "Vài lát gừng, cơm trắng"],
    ingredientTags: ["Trứng", "Thịt heo", "Rau xanh"],
    quickSteps: [
      "Trộn đều trứng với thịt băm, hành lá rồi chiên chín vàng hai mặt.",
      "Nấu canh cải thảo với vài lát gừng đập dập giúp nhẹ bụng buổi tối.",
      "Dùng lượng cơm vừa phải cho bữa tối dễ tiêu hóa.",
    ],
    reuseTip: "Cải thảo nguyên bắp giữ tươi lâu hơn 5-6 ngày trong tủ lạnh.",
  },
  {
    id: "mien-ga-xe-nam-cai",
    mealType: "toi",
    name: "Miến gà xé và nấm cải ngọt",
    prepMinutes: 15,
    difficulty: "Rất nhanh",
    costVnd: 23000,
    nutritionGroup: "Tinh bột nhẹ + Đạm nạc + Chất xơ",
    image: dishMienGaXeImg,
    imageAlt: "Tô miến gà xé nóng hổi với nấm hương, cải ngọt và hành phi giòn",
    ingredients: ["80g miến dong", "80g ức gà xé", "3 tai nấm hương khô", "1 nắm cải ngọt"],
    ingredientTags: ["Gà", "Rau xanh", "Mì / Bún"],
    quickSteps: [
      "Ngâm mềm miến và nấm hương trong nước ấm 5 phút.",
      "Đun sôi nước dùng với nấm hương và thịt gà xé, nêm vừa ăn.",
      "Chần miến và cải ngọt vào tô rồi chan nước dùng nóng.",
    ],
    reuseTip: "Tận dụng phần ức gà luộc hoặc kho nhẹ dư từ bữa trưa.",
  },
  {
    id: "dau-phu-nhoi-thit-su-su",
    mealType: "toi",
    name: "Đậu phụ nhồi thịt sốt tương và su su luộc",
    prepMinutes: 20,
    difficulty: "Dễ làm",
    costVnd: 25000,
    nutritionGroup: "Tinh bột + Đạm + Rau luộc ít dầu",
    image: dishDauPhuNhoiThitImg,
    imageAlt: "Đậu phụ rán nhồi thịt sốt đậm đà dùng kèm su su luộc và cơm trắng",
    ingredients: ["2 bìa đậu phụ", "70g thịt băm", "1 quả su su", "Nước tương, cơm trắng"],
    ingredientTags: ["Đậu phụ", "Thịt heo", "Rau xanh"],
    quickSteps: [
      "Khoét nhẹ đậu phụ, nhồi thịt băm và áp chảo trước khi rưới sốt tương.",
      "Gọt vỏ su su, thái miếng và luộc chín trong 5 phút.",
      "Chấm su su với nước sốt đậu phụ đậm đà, ít dầu mỡ.",
    ],
    reuseTip: "Làm 4 bìa một lần, để riêng 2 bìa cho hộp cơm trưa hôm sau.",
  },
  {
    id: "lac-rang-trung-hap-canh-muop",
    mealType: "toi",
    name: "Trứng hấp nồi cơm, lạc rang và canh mướp",
    prepMinutes: 15,
    difficulty: "Rất nhanh",
    costVnd: 18000,
    nutritionGroup: "Tinh bột + Đạm kép + Rau mát",
    image: dishTrungHapLacRangImg,
    imageAlt: "Bát trứng hấp hành lá ăn kèm lạc rang muối, canh mướp xanh và cơm trắng",
    ingredients: ["2 quả trứng gà", "50g lạc rang muối", "1 quả mướp hương", "Cơm trắng"],
    ingredientTags: ["Trứng", "Rau xanh"],
    quickSteps: [
      "Đánh tan trứng với 50ml nước lọc, đặt vào xửng hấp ngay khi nấu cơm.",
      "Nấu canh mướp thái lát nhanh trong 4 phút với chút hạt nêm.",
      "Ăn cùng lạc rang muối vừng vừa rẻ vừa đủ chất béo tốt.",
    ],
    reuseTip: "Rang 1 hũ lạc muối vừng ăn dần trong 2 tuần cho ngày cuối tháng.",
  },
  {
    id: "ca-basa-ap-chao-canh-gia",
    mealType: "toi",
    name: "Cá basa áp chảo nghệ và canh cà chua giá",
    prepMinutes: 18,
    difficulty: "Dễ làm",
    costVnd: 27000,
    nutritionGroup: "Tinh bột + Đạm cá + Rau thanh nhiệt",
    image: dishCaBasaNgheImg,
    imageAlt: "Cá basa áp chảo ướp nghệ vàng thơm dùng kèm canh cà chua giá đỗ và cơm trắng",
    ingredients: ["150g phi lê cá basa", "Bột nghệ, tỏi", "100g giá đỗ, 1 quả cà chua", "Cơm trắng"],
    ingredientTags: ["Cá", "Cà chua", "Rau xanh"],
    quickSteps: [
      "Ướp phi lê cá với bột nghệ và muối 5 phút, áp chảo vàng đều hai mặt.",
      "Nấu nhanh canh cà chua và giá đỗ trong 4 phút.",
      "Dùng cơm tối gọn nhẹ, giàu omega-3 hỗ trợ tập trung học tập.",
    ],
    reuseTip: "Phi lê cá basa dễ chia từng miếng 150g cấp đông cho cả tuần.",
  },
  {
    id: "pho-ga-phong-tro",
    mealType: "toi",
    name: "Phở gà nấu nhanh tại phòng trọ",
    prepMinutes: 12,
    difficulty: "Rất nhanh",
    costVnd: 24000,
    nutritionGroup: "Tinh bột + Đạm + Thảo mộc",
    image: dishPhoGaImg,
    imageAlt: "Tô phở gà nóng với thịt gà thái lát, hành ngò và chanh ớt",
    ingredients: ["150g bánh phở", "80g thịt gà xé", "1 gói cốt phở", "Hành tây, hành lá, rau mùi"],
    ingredientTags: ["Gà", "Mì / Bún", "Rau xanh"],
    quickSteps: [
      "Đun sôi 450ml nước với gói gia vị phở và vài lát hành tây.",
      "Chần bánh phở qua nước sôi, xếp thịt gà xé lên trên.",
      "Chan nước dùng đang sôi và rắc hành mùi ăn nóng.",
    ],
    reuseTip: "Giữ sẵn gói cốt phở trong tủ bếp để đổi bữa khi ngán cơm.",
  },
];

export const featuredTodayPresets: {
  title: string;
  recipeIds: { sang: string; trua: string; toi: string };
}[] = [
  {
    title: "Gợi ý cân đối phổ biến",
    recipeIds: {
      sang: "banh-mi-trung",
      trua: "com-thit-kho-trung",
      toi: "canh-chua-ca-com",
    },
  },
  {
    title: "Gợi ý siêu nhanh ngày bận rộn",
    recipeIds: {
      sang: "xoi-xeo",
      trua: "com-ga-kho-sa",
      toi: "canh-rau-ngot-dau-phu",
    },
  },
  {
    title: "Gợi ý tiết kiệm cuối tháng",
    recipeIds: {
      sang: "chao-yen-mach-trung",
      trua: "com-dau-phu-sot-ca-chua",
      toi: "lac-rang-trung-hap-canh-muop",
    },
  },
];

const breakfastOrder = [
  "xoi-xeo",
  "banh-mi-trung",
  "mi-trung-cai-xanh",
  "chao-yen-mach-trung",
  "com-chien-trung-rau-cu",
  "khoai-lang-sua-dau-nanh",
  "bun-ca-chua-dau-trung",
  "banh-mi-bo-dau-phong-chuoi",
];

const lunchOrder = [
  "com-ga-kho-sa",
  "com-thit-kho-trung",
  "com-thit-bam-rau-muong",
  "com-dau-phu-sot-ca-chua",
  "com-ca-nuc-kho-ca",
  "com-thit-luoc-canh-bau",
  "bun-tron-thit-nuong-chao",
  "com-trung-cuon-bong-cai",
];

const dinnerOrder = [
  "canh-rau-ngot-dau-phu",
  "canh-chua-ca-com",
  "trung-duc-thit-canh-cai-thao",
  "mien-ga-xe-nam-cai",
  "dau-phu-nhoi-thit-su-su",
  "lac-rang-trung-hap-canh-muop",
  "ca-basa-ap-chao-canh-gia",
  "pho-ga-phong-tro",
];

const weekdayCodes = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function getWeekNumber(day: number): 1 | 2 | 3 | 4 {
  if (day <= 7) return 1;
  if (day <= 14) return 2;
  if (day <= 21) return 3;
  return 4;
}

export const thirtyDayDefaultPlan: DayPlanSlot[] = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const week = getWeekNumber(day);
  const offset = week - 1;
  const weekdayIndex = index % 7;

  return {
    day,
    week,
    weekdayCode: weekdayCodes[weekdayIndex],
    label: `Ngày ${day}`,
    defaultRecipeIds: {
      sang: breakfastOrder[(index + offset) % breakfastOrder.length],
      trua: lunchOrder[(index + offset * 2) % lunchOrder.length],
      toi: dinnerOrder[(index + offset * 3) % dinnerOrder.length],
    },
  };
});

export const weekOptions: { week: 1 | 2 | 3 | 4; label: string; rangeLabel: string }[] = [
  { week: 1, label: "Tuần 1", rangeLabel: "Ngày 1-7" },
  { week: 2, label: "Tuần 2", rangeLabel: "Ngày 8-14" },
  { week: 3, label: "Tuần 3", rangeLabel: "Ngày 15-21" },
  { week: 4, label: "Tuần 4", rangeLabel: "Ngày 22-30" },
];

export function getRecipeById(id: string): Recipe {
  return recipeCatalog.find((item) => item.id === id) ?? recipeCatalog[0];
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}
