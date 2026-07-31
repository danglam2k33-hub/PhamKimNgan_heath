import { BodyZone, TherapyService, Testimonial, FAQItem } from '../types';

export const EXPERT_INFO = {
  name: "Phạm Kim Ngân",
  title: "NCS Tiến Sĩ - Dược Sĩ - Lương Y - Chuyên Gia Máy Tần Số Công Nghệ Cao",
  brand: "Phúc An Đường - Vì sức khỏe người Việt",
  avatarImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80",
  subtitle: "Trị Liệu Tận Gốc Rối Loạn Cảm Xúc - Chữa Lành Tâm Trí - Đào Tạo Spa Chăm Sóc Sức Khỏe",
  experienceYears: "10+",
  clientsServed: "5.000+",
  spasTrained: "150+",
  hotline: "0389.615.431",
  zaloPhone: "0389.615.431",
  address: "Phúc An Đường - Tầng 3, Tòa Nhà Health Sanctuary, Số 88 Đường Lê Văn Lương, Cầu Giấy, Hà Nội",
  workingHours: "08:30 - 20:00 (Tất cả các ngày trong tuần)",
  bio: "Chuyên gia NCS Tiến Sĩ - Dược Sĩ - Lương Y Phạm Kim Ngân là người tiên phong ứng dụng Liệu Trình Trị Liệu Tần Số Công Nghệ Cao kết hợp lý luận Y Học Cổ Truyền Đông Y với Khoa Học Tần Số Chữa Lành Tâm Trí & Tần Số Ngủ Ngon. Phúc An Đường - Vì Sức Khỏe Người Việt cam kết mang lại giải pháp trị liệu tận gốc rối loạn cảm xúc, rối loạn lo âu giấc ngủ, chữa lành tâm trí, vun đắp cuộc sống viên mãn và đào tạo chuyển giao nghề Spa chăm sóc sức khỏe uy tín.",
  philosophy: "Cơ thể và tâm trí con người là một cỗ máy tần số sinh học kỳ diệu. Thông thì không đau, đau thì không thông. Khi tần số năng lượng được điều hòa chuẩn xác (Solfeggio, Binaural Beats, Tần số sinh học), cơ thể sẽ giải tỏa tận gốc rối loạn cảm xúc, phục hồi giấc ngủ và tự chữa lành viên mãn.",
  achievements: [
    "NCS Tiến Sĩ - Dược Sĩ - Lương Y Chuyên Gia Máy Tần Số Công Nghệ Cao",
    "Thương Hiệu Phúc An Đường - Vì Sức Khỏe Người Việt",
    "Chữa lành tận gốc rối loạn cảm xúc, rối loạn lo âu & giấc ngủ",
    "Chuyển giao công nghệ & đào tạo cho hơn 150 chủ Spa / Viện Dưỡng Sinh"
  ]
};

export const BODY_ZONES: BodyZone[] = [
  {
    id: "head-neck",
    name: "Head & Neck",
    vnName: "Đầu - Cổ - Vai Gáy",
    description: "Vùng tắc nghẽn phổ biến nhất ở người làm việc văn phòng, lái xe, người chịu áp lực căng thẳng thần kinh kéo dài.",
    meridians: ["Đốc Mạch", "Kinh Đảm", "Kinh Bàng Quang", "Kinh Tam Tiêu"],
    commonSymptoms: ["Đau mỏi cổ vai gáy", "Đau đầu hoa mắt", "Mất ngủ kéo dài", "Tê bì xuống cánh tay"],
    impedanceLevel: "Tắc nghẽn nặng",
    recommendedFrequency: "15Hz - 30Hz (Tần số rung dịu nhẹ)",
    keyAcupoints: ["Phong Trì", "Kiên Tỉnh", "Đại Chùy", "Bách Hội"],
    techniqueNotes: "Đi xung lực chạy dọc Đốc Mạch từ Đại Chùy lên Phong Trì, giải tỏa chèn ép dây thần kinh chẩm và đốt sống C3-C7.",
    icon: "Brain",
    coordinates: { x: 50, y: 18 }
  },
  {
    id: "spine-back",
    name: "Spine & Back",
    vnName: "Cột Sống & Thắt Lưng",
    description: "Nơi tập trung Nhâm Đốc nhị mạch và hệ thần kinh trung ương điều khiển mọi cơ quan tạng phủ.",
    meridians: ["Kinh Bàng Quang", "Đốc Mạch", "Kinh Thận"],
    commonSymptoms: ["Đau thắt lưng", "Thoái hóa đốt sống L1-L5", "Thoát vị đĩa đệm", "Đau dây thần kinh tọa"],
    impedanceLevel: "Tắc nghẽn nặng",
    recommendedFrequency: "25Hz - 45Hz (Xung sâu thẩm thấu cơ tầng sâu)",
    keyAcupoints: ["Thận Du", "Mệnh Môn", "Yêu Dương Quan", "Hoàn Khiêu"],
    techniqueNotes: "Sử dụng bàn tay điện năng vuốt dọc 2 dải Kinh Bàng Quang song song cột sống để xả axit lactic tích tụ.",
    icon: "Activity",
    coordinates: { x: 50, y: 42 }
  },
  {
    id: "chest-abdomen",
    name: "Chest & Abdomen",
    vnName: "Vực Bụng & Tạng Phủ",
    description: "Vùng trung tâm năng lượng, quản lý tiêu hóa, bài tiết, nội tiết tố và nhịp sinh học cơ thể.",
    meridians: ["Nhâm Mạch", "Kinh Tỳ", "Kinh Vị", "Kinh Can"],
    commonSymptoms: ["Lạnh bụng", "Tiêu hóa kém", "Mỡ thừa tích tụ", "Đau bụng kinh", "Mệt mỏi mãn tính"],
    impedanceLevel: "Trung bình",
    recommendedFrequency: "20Hz - 35Hz (Điện xung vòng tròn)",
    keyAcupoints: ["Trung Quản", "Thần Khuyết", "Khí Hải", "Quan Nguyên"],
    techniqueNotes: "Xoa dịu dòng điện xoay tròn quanh rốn kích hoạt nhu động ruột, ấm tử cung và thải độc tạng phủ.",
    icon: "HeartPulse",
    coordinates: { x: 50, y: 55 }
  },
  {
    id: "upper-limbs",
    name: "Upper Limbs",
    vnName: "Hai Tay & Đốt Sống Cổ Tay",
    description: "Đường truyền tín hiệu từ cổ gáy đến bàn tay, nơi chứa 6 đường kinh tay (Thủ tam âm, Thủ tam dương).",
    meridians: ["Kinh Phế", "Kinh Tâm", "Kinh Đại Trường"],
    commonSymptoms: ["Tê bì đầu ngón tay", "Viêm gân cổ tay", "Mỏi khớp vai", "Yếu lực cầm nắm"],
    impedanceLevel: "Trung bình",
    recommendedFrequency: "10Hz - 20Hz",
    keyAcupoints: ["Khúc Trì", "Nội Quan", "Hợp Cốc"],
    techniqueNotes: "Đẫn dòng điện từ Kiên Nhuông xuống Khúc Trì và xả ra đầu các ngón tay để đẩy phong hàn.",
    icon: "Zap",
    coordinates: { x: 25, y: 48 }
  },
  {
    id: "lower-limbs",
    name: "Lower Limbs",
    vnName: "Hai Chân & Khớp Gối",
    description: "Nền tảng đỡ nâng cơ thể, có dải kinh mạch kéo dài xuống huyệt Dũng Tuyền dưới lòng bàn chân.",
    meridians: ["Kinh Vị", "Kinh Đảm", "Kinh Thận"],
    commonSymptoms: ["Lạnh chân tay", "Đau mỏi khớp gối", "Sưng phù bắp chân", "Chuột rút ban đêm"],
    impedanceLevel: "Thấp",
    recommendedFrequency: "30Hz - 50Hz (Kích thích lưu thông huyết khối)",
    keyAcupoints: ["Túc Tam Lý", "Âm Lăng Tuyền", "Ủy Trung", "Dũng Tuyền"],
    techniqueNotes: "Kết hợp ngâm chân điện sinh học và châm điện tay kích thích huyệt Dũng Tuyền làm ấm toàn thân.",
    icon: "Footprints",
    coordinates: { x: 42, y: 82 }
  }
];

export const SERVICES: TherapyService[] = [
  {
    id: "spa-training-transfer",
    title: "Khóa Đào Tạo Chăm Sóc Sức Khỏe Spa & Tần Số Chữa Lành Chuyên Sâu",
    subtitle: "Chuyên Gia Tần Số Phạm Kim Ngân cầm tay chỉ việc - Đào tạo chuẩn KTV & Chủ Spa chuyên nghiệp",
    duration: "3 - 5 Ngày Chuyên Sâu 1:1",
    price: "Hotline: 0389.615.431",
    description: "Khóa đào tạo toàn diện dành cho các chủ Spa, Thẩm Mỹ Viện, Kỹ Thuật Viên Dưỡng Sinh muốn đột phá doanh thu và tay nghề với giáo trình Tần Số Chữa Lành, 12 Đường Kinh Lạc, Tần Số Ngủ Ngon và Kỹ thuật Điện Sinh Học Chăm Sóc Sức Khỏe chuẩn y khoa.",
    benefits: [
      "Cấp chứng nhận hoàn thành khóa Đào Tạo Chăm Sóc Sức Khỏe Spa & Tần Số Chữa Lành",
      "Tặng trọn bộ giáo trình 4 Chuyên Đề Bệnh Lý, 12 Kinh Lạc & Tần Số Ngủ Ngon 3.0Hz",
      "Chuyển giao 18 phác đồ trị liệu thực chiến và công nghệ sóng tần số năng lượng",
      "Hỗ trợ tư vấn setup phòng trị liệu Spa và tư vấn chuyên môn trọn đời từ Chuyên gia"
    ],
    category: "Đào Tạo Chuyển Giao",
    popular: true,
    tag: "Khóa Học Bán Chạy Nhất Cho Chủ Spa"
  },
  {
    id: "neck-shoulder-dds",
    title: "Trị Liệu Tần Số Khai Thông Kinh Lạc Vai Gáy & Cổ Sống",
    subtitle: "Xả co thắt cơ sâu - Giải chèn ép dây thần kinh - Cân bằng điện thế màng tế bào",
    duration: "60 Phút / Buổi",
    price: "490.000 đ",
    originalPrice: "850.000 đ",
    description: "Liệu trình ứng dụng dòng tần số sinh học kết hợp sóng âm 174Hz tác động chính xác vào vùng co thắt cổ gáy, giải phóng chèn ép đốt sống C1-C7, giúp huyết lưu thông lên não ngay lập tức.",
    benefits: [
      "Hết ngay 80% cảm giác nặng vai, mỏi cổ sau buổi đầu tiên",
      "Giảm đau đầu hoa mắt, cải thiện lưu thông máu não",
      "Làm mềm các bó cơ co thắt lâu năm tầng sâu",
      "Tặng kèm chẩn đoán chỉ số nghẽn kinh lạc tiền lâm sàng"
    ],
    category: "Trị Liệu Dưỡng Sinh",
    popular: true,
    tag: "Khuyên Dùng Cho Dân Văn Phòng"
  },
  {
    id: "spine-disc-recovery",
    title: "Phục Hồi Cột Sống & Thoát Vị Đĩa Đệm Tần Số Năng Lượng",
    subtitle: "Tái tạo điện thế màng tế bào đĩa đệm - Tăng tuần hoàn nuôi dưỡng sụn khớp",
    duration: "75 Phút / Buổi",
    price: "690.000 đ",
    originalPrice: "1.200.000 đ",
    description: "Phác đồ đặc biệt của Chuyên gia Tần số Phạm Kim Ngân kết hợp liệu pháp điện sinh học vi dòng, chiếu sóng năng lượng hồng ngoại và thảo dược chốt kinh mạch thắt lưng L1-L5.",
    benefits: [
      "Giải phóng chèn ép rễ thần kinh tọa dội xuống chân",
      "Kích thích đĩa đệm hấp thu dinh dưỡng và tự thẩm thấu",
      "Khôi phục độ linh hoạt thắt lưng, gập cúi không đau",
      "Tăng cường chức năng Thận khí và sinh lực"
    ],
    category: "Phục Hồi Chuyên Sâu",
    tag: "Phác Đồ Chuyên Sâu Cột Sống"
  },
  {
    id: "fullbody-meridian-detox",
    title: "Liệu Trình Tần Số Ngủ Ngon & Thải Độc Kinh Lạc Toàn Thân",
    subtitle: "Khai thông Nhâm Đốc nhị mạch - Đồng bộ sóng Delta 3.0Hz - Ngủ sâu mộng mị",
    duration: "90 Phút / Buổi",
    price: "890.000 đ",
    originalPrice: "1.500.000 đ",
    description: "Trải nghiệm trị liệu toàn diện từ đầu tới chân. Tần số điện sinh học dịu nhẹ kết hợp âm tần Schumann 7.83Hz và Solfeggio 432Hz giúp bóc tách độc tố tích tụ lâu năm, xua tan mất ngủ mãn tính.",
    benefits: [
      "Giải độc axit lactic, hạ gút, giảm axit uric vôi hóa",
      "Giúp ngủ sâu từ 6-8 tiếng liền mạch không mộng mị",
      "Làm ấm tử cung, điều hòa kinh nguyệt & nội tiết",
      "Cân bằng huyết áp & nhịp tim sinh học"
    ],
    category: "Trị Liệu Dưỡng Sinh",
    tag: "Trải Nghiệm Toàn Diện"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    clientName: "Lê Thị Bích Thủy (Chủ Spa Dưỡng Sinh)",
    age: 36,
    location: "Hải Phòng",
    symptom: "Học Khóa Đào Tạo Chuyển Giao Chăm Sóc Sức Khỏe Spa & Tần Số",
    improvement: "Doanh thu Spa tăng gấp 3 lần sau 2 tháng học",
    sessionCount: "Khóa Đào Tạo Chuyển Giao 5 Ngày",
    quote: "Chuyên gia Tần Số Phạm Kim Ngân dạy vô cùng tâm huyết, cầm tay chỉ việc từng thế bấm huyệt, phác đồ 12 kinh lạc và cách căn chỉnh tần số điện sinh học cho từng cơ địa khách hàng. Sau khi áp dụng dịch vụ tần số chữa lành vào Spa, khách đăng ký thẻ liệu trình rất đông!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t2",
    clientName: "Trần Thị Mai Phương",
    age: 42,
    location: "Thanh Xuân, Hà Nội",
    symptom: "Mất ngủ kéo dài, tê dại 2 bàn tay ban đêm",
    improvement: "Ngủ sâu 7 tiếng, hết hẳn tê tay nhờ Tần Số 3.0Hz",
    sessionCount: "6 Buổi Liệu Trình Tần Số",
    quote: "Mỗi đêm tôi chỉ ngủ được 2-3 tiếng, tay cứ tê rần lên rất khó chịu. Nhờ Chuyên gia Ngân trực tiếp đi tần số điện sinh học khai thông kinh mạch tỳ vị và cho nghe nhạc sóng Delta 3.0Hz, đến buổi thứ 3 tôi về nhà đặt lưng là ngủ một mạch tới sáng!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t3",
    clientName: "Nguyễn Văn Hùng",
    age: 48,
    location: "Cầu Giấy, Hà Nội",
    symptom: "Thoái hóa cổ C4-C6 & Đau vai gáy 5 năm",
    improvement: "Giảm 85% đau nhức, quay cổ nhẹ nhàng",
    sessionCount: "5 Buổi Trị Liệu Tần Số Vai Gáy",
    quote: "Tôi từng dùng đủ loại thuốc tây và xoa bóp nhưng chỉ đỡ được vài tiếng. Đến với Chuyên gia Tần số Phạm Kim Ngân, dòng điện sinh học dịu nhẹ chạy qua vai gáy kết hợp tần số chữa lành 174Hz xả sạch co thắt bó cơ. Giờ tôi ngủ rất ngon và không còn đau nhức!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Khóa đào tạo chăm sóc sức khỏe Spa & Tần số chữa lành dành cho ai?",
    answer: "Khóa học được thiết kế chuẩn y khoa và thực chiến cho các Chủ Spa, Kỹ Thuật Viên Spa, Viện Dưỡng Sinh, Y sĩ Y học cổ truyền hoặc người muốn bắt đầu khởi nghiệp kinh doanh Spa Chăm Sóc Sức Khỏe Công Nghệ Tần Số. Học viên được Chuyên gia Phạm Kim Ngân trực tiếp cầm tay chỉ việc 1:1.",
    category: "Đào Tạo & Chuyển Giao"
  },
  {
    id: "faq-2",
    question: "Liệu trình Tần số Điện sinh học & Tần số Ngủ ngon hoạt động ra sao?",
    answer: "Phương pháp ứng dụng dòng điện sinh học vi lượng (micro-current) tần số an toàn tương thích với điện thế màng tế bào (20mV-80mV) kết hợp cùng sóng âm Solfeggio và Binaural Beats 3.0Hz Delta. Sự kết hợp này kích thích lưu thông khí huyết, giải xơ cứng cơ vai gáy, thải độc tố và giúp bộ não chìm vào giấc ngủ sâu tự nhiên.",
    category: "An Toàn & Cơ Chế"
  },
  {
    id: "faq-3",
    question: "Bao nhiêu buổi trị liệu thì sẽ thấy hiệu quả rõ rệt?",
    answer: "Hầu hết khách hàng cảm nhận sự thư giãn nhẹ nhõm, xả co thắt cơ đến 60%-80% ngay từ buổi trị liệu tần số đầu tiên (60 phút). Đối với các trường hợp mãn tính như thoát vị đĩa đệm, thoái hóa nặng, Chuyên gia Phạm Kim Ngân thường thiết kế phác đồ từ 5 đến 10 buổi để đạt sự ổn định lâu dài.",
    category: "Quy Trình Trị Liệu"
  },
  {
    id: "faq-4",
    question: "Tôi muốn đăng ký Khóa học Đào tạo Spa Chăm Sóc Sức Khỏe thì liên hệ Hotline nào?",
    answer: "Bạn có thể để lại thông tin tại mục 'Đăng Ký Đào Tạo' hoặc gọi / Zalo trực tiếp Hotline: 0389.615.431. Chuyên gia Tần Số Phạm Kim Ngân nhận đào tạo trực tiếp 1:1 hoặc lớp nhóm nhỏ từ 3-5 học viên để đảm bảo đầu ra giỏi nghề 100%.",
    category: "Đào Tạo & Chuyển Giao"
  }
];
