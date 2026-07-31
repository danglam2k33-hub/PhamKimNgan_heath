export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'Lý Thuyết' | 'Kỹ Thuật Spa Tần Số' | 'Bệnh Lý & Phác Đồ' | 'Tần Số Chữa Lành';
  summary: string;
  content: {
    overview: string;
    keyPoints: string[];
    clinicalSymptoms?: string[];
    preclinicalNotes?: string;
    pathologyMechanism?: string;
    ddsTechnique?: string;
  };
}

export interface CurriculumModule {
  id: string;
  moduleNumber: number;
  title: string;
  badge: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

export const CURRICULUM_DATA: CurriculumModule[] = [
  {
    id: "module-sleep-healing",
    moduleNumber: 1,
    title: "Chuyên Đề 1: Tần Số Điện Sinh Học, Sóng Não & Âm Thanh Chữa Lành Ngủ Sâu",
    badge: "Sóng Âm & Điện Sinh Học",
    description: "Nghiên cứu ứng dụng sóng não Binaural Beats, Tần số Solfeggio và cơ chế kích thích sản sinh Melatonin/Serotonin tự nhiên xua tan mất ngủ mãn tính.",
    icon: "Moon",
    lessons: [
      {
        id: "lesson-1-1",
        title: "1.1 Bản Chất Sinh Học Của Sóng Brainwave & Giấc Ngủ",
        duration: "25 Phút",
        type: "Tần Số Chữa Lành",
        summary: "Phân tích 4 dải sóng não chính (Delta, Theta, Alpha, Beta) và vai trò của tần số 3.0Hz trong phục hồi tế bào thần kinh.",
        content: {
          overview: "Sóng não là các giao thoa điện từ sinh học sinh ra bởi hàng tỷ tế bào thần kinh (neuron) trong vỏ não. Khi gặp áp lực tâm lý hoặc tắc nghẽn kinh lạc, sóng não bị kẹt ở dải Beta cao (20-30Hz), khiến vỏ não liên tục kích thích hưng phấn, dẫn đến mất ngủ, giật mình và lo âu.",
          keyPoints: [
            "Sóng Delta (0.5 - 4.0 Hz): Xuất hiện khi ngủ sâu (Deep Sleep). Tuyến yên tiết hormone HGH sửa chữa mô tổn thương.",
            "Sóng Theta (4.0 - 8.0 Hz): Trạng thái thiền sâu, mơ màng trước giấc ngủ, kích hoạt khả năng phục hồi năng lượng.",
            "Sóng Alpha (8.0 - 12.0 Hz): Trạng thái thư giãn nhẹ, thả lỏng cơ bắp và xả stress.",
            "Cơ chế Binaural Beats: Tai trái nhận 432Hz, tai phải nhận 435Hz -> Não tự đồng bộ tần số hiệu 3Hz (Delta)."
          ],
          preclinicalNotes: "Bệnh nhân tiền lâm sàng thường có dải sóng Beta chiếm ưu thế vào ban đêm, nhịp tim không giảm khi nằm xuống, chân tay bồn chồn.",
          pathologyMechanism: "Do sự suy giảm chất dẫn truyền thần kinh GABA và Serotonin, kết hợp với điện thế màng tế bào vỏ não bị sụt giảm.",
          ddsTechnique: "Kết hợp mở huyệt An Miên, Bách Hội bằng dòng điện sinh học vi lượng dịu nhẹ 2-3mA song song phát sóng Delta 3.0Hz."
        }
      },
      {
        id: "lesson-1-2",
        title: "1.2 Tần Số Solfeggio (174Hz, 432Hz, 528Hz) & Cộng Hưởng Schumann",
        duration: "30 Phút",
        type: "Tần Số Chữa Lành",
        summary: "Ứng dụng các tần số âm thanh có bước sóng cộng hưởng tự nhiên giúp tái cấu trúc chuỗi nước tế bào và làm dịu rễ thần kinh.",
        content: {
          overview: "Tần số Solfeggio là hệ thống tần số âm thanh toán học tự nhiên. Khi cơ thể tiếp xúc với sóng mang 432Hz hoặc 528Hz, các phân tử nước trong dịch tủy sống và máu chuyển sang cấu trúc hình học lục giác chuẩn, tối ưu hóa quá trình trao đổi chất.",
          keyPoints: [
            "174 Hz: Tần số giảm đau tự nhiên, xoa dịu vùng bó cơ vai gáy và cột sống đang bị viêm sưng.",
            "432 Hz: Tần số đồng bộ sinh học với Trái Đất, làm hạ nhịp tim và cân bằng hệ thần kinh giao cảm.",
            "528 Hz: Tần số biến đổi năng lượng, kích thích enzyme endonucleases tự sửa chữa mã di truyền DNA tổn thương.",
            "7.83 Hz Schumann: Tần số tim Trái Đất, giúp giải tỏa điện tích âm tiêu cực tích tụ từ sóng wifi, điện thoại."
          ],
          preclinicalNotes: "Bệnh nhân sống trong môi trường đô thị nhiều sóng vô tuyến thường bị loạn nhịp sinh học, ngủ không sâu và thức dậy mệt mỏi.",
          pathologyMechanism: "Năng lượng điện từ tiêu cực phá vỡ điện thế nghỉ (-90mV) của tế bào thần kinh.",
          ddsTechnique: "Phát chuỗi tần số 174Hz + 432Hz qua hệ thống âm thanh tần số chuẩn trong lúc KTV chạy liệu trình kinh Bàng Quang."
        }
      }
    ]
  },
  {
    id: "module-meridians-12",
    moduleNumber: 2,
    title: "Chuyên Đề 2: Hệ Thống 12 Đường Kinh Lạc, Mạch Nhâm Đốc & Giờ Kinh Khí",
    badge: "Kinh Lạc Y Học Cổ Truyền",
    description: "Giáo trình chi tiết lộ trình vận hành 12 đường kinh chính, Nhâm-Đốc mạch, các điểm á thị huyệt và thời gian kinh khí vượng suy.",
    icon: "Activity",
    lessons: [
      {
        id: "lesson-2-1",
        title: "2.1 Đồng Hồ Sinh Học 12 Giờ Kinh Khí Vận Hành",
        duration: "35 Phút",
        type: "Lý Thuyết",
        summary: "Phân tích quy luật kinh khí lưu thông qua 12 tạng phủ tương ứng với 12 canh giờ trong ngày để chọn giờ trị liệu hiệu quả nhất.",
        content: {
          overview: "Đông Y coi kinh lạc là mạng lưới sông ngòi dẫn khí huyết nuôi dưỡng toàn thân. Trong 24 giờ, dòng khí huyết sẽ đạt đỉnh (vượng) tại một đường kinh cụ thể trong 2 tiếng. Việc truyền tần số điện sinh học đúng giờ kinh vượng sẽ tăng hiệu quả trị liệu gấp 3 lần.",
          keyPoints: [
            "Giờ Tý (23h - 01h) - Kinh Đảm: Mật lọc chất độc, cơ thể cần ngủ sâu hoàn toàn.",
            "Giờ Sửu (01h - 03h) - Kinh Can: Gan thải độc và tái tạo máu. Tỉnh giấc giờ này báo hiệu Can khí uất kết.",
            "Giờ Dần (03h - 05h) - Kinh Phế: Phổi phân bổ khí huyết toàn thân. Người bệnh ho nhiều vào giờ này do Phế hư.",
            "Giờ Mão (05h - 07h) - Kinh Đại Tràng: Đào thải cặn bã. Giờ Mão nên uống nước ấm và bài tiết.",
            "Giờ Tỵ (09h - 11h) - Kinh Tỳ: Tỳ vận hóa dinh dưỡng, thời điểm vàng để trị liệu dưỡng sinh."
          ],
          clinicalSymptoms: ["Mất ngủ hay giật mình lúc 1h-3h sáng (Can uất)", "Đau vai gáy nặng nhất lúc 15h-17h (Bàng quang kinh)"],
          pathologyMechanism: "Khí huyết đến đường kinh bị tắc nghẽn sẽ sinh ra áp lực nội bế, gây đau nhói hoặc bồn chồn đúng giờ đó.",
          ddsTechnique: "Chọn giờ Tỵ (9-11h) hoặc Thân (15-17h) để chạy dòng tần số khai thông toàn bộ dải kinh Bàng Quang và kinh Đảm."
        }
      },
      {
        id: "lesson-2-2",
        title: "2.2 Phân Loại Thủ/Túc Tam Âm - Thủ/Túc Tam Dương & Mạch Nhâm Đốc",
        duration: "40 Phút",
        type: "Kỹ Thuật Spa Tần Số",
        summary: "Đường đi 12 kinh chính: Phế, Đại Tràng, Vị, Tỳ, Tâm, Tiểu Tràng, Bàng Quang, Thận, Tâm Bao, Tam Tiêu, Đảm, Can.",
        content: {
          overview: "12 đường kinh chính chia thành 6 kinh ở tay (Thủ) và 6 kinh ở chân (Túc). Kinh Dương đi từ trên xuống hoặc từ ngoài vào, Kinh Âm đi từ dưới lên. Mạch Đốc quản lý tất cả kinh Dương (chạy dọc sống lưng), Mạch Nhâm quản lý tất cả kinh Âm (chạy dọc đường giữa bụng).",
          keyPoints: [
            "Mạch Đốc (Governing Vessel): Chạy từ đốt sống cổ C1 xuống xương cúc L5. Là gốc của năng lượng Dương. Đi tần số điện sinh học mạch Đốc giúp nâng cao thể trạng.",
            "Mạch Nhâm (Conception Vessel): Chạy dọc đường giữa ngực bụng. Quản lý Âm huyết và nội tiết tố.",
            "Thủ Tam Âm (Phế, Tâm, Tâm Bao): Chạy từ ngực ra ngón tay. Đặc trị đau ngực, khó thở, lo âu, tê ngón tay.",
            "Túc Tam Dương (Vị, Bàng Quang, Đảm): Chạy từ đầu xuống ngón chân. Kinh Bàng Quang chứa các huyệt Du phản ánh tạng phủ."
          ],
          preclinicalNotes: "Ấn dọc mạch Đốc thấy các đốt sống bị nổi cục hoặc lõm xuống là dấu hiệu thoái hóa xương khớp tiền lâm sàng.",
          pathologyMechanism: "Tắc nghẽn mạch Đốc khiến dòng điện sinh học não bộ không truyền tới các dây thần kinh tủy sống.",
          ddsTechnique: "Dùng kỹ thuật nhấn nhả ngón tay KTV đi điện tần số dọc Mạch Đốc từ Đại Chùy xuống Mệnh Môn với xung dịu êm."
        }
      }
    ]
  },
  {
    id: "module-pathology-preclinical",
    moduleNumber: 3,
    title: "Chuyên Đề 3: Chẩn Đoán Tiền Lâm Sàng, Cơ Lý Bệnh Lý Đông-Tây Y",
    badge: "Chẩn Đoán Y Khoa Chuẩn",
    description: "Giải mã các chứng bệnh văn phòng & tuổi trung niên: Vai gáy C3-C7, Thoát vị L4-L5, Tê bì chi, Rối loạn thần kinh thực vật.",
    icon: "ShieldAlert",
    lessons: [
      {
        id: "lesson-3-1",
        title: "3.1 Dấu Hiệu Tiền Lâm Sàng & Phân Tích Chỉ Số Điện Trở Màng Tế Bào",
        duration: "30 Phút",
        type: "Bệnh Lý & Phác Đồ",
        summary: "Cách nhận biết xơ cứng cơ, tích tụ Lactic và sự biến đổi điện thế màng tế bào trước khi phát bệnh trên phim X-quang.",
        content: {
          overview: "Giai đoạn Tiền Lâm Sàng (Pre-clinical stage) là thời điểm cơ thể đã xuất hiện tắc nghẽn và suy giảm điện thế tế bào (-90mV giảm xuống -40mV) nhưng chưa có tổn thương thực thể rõ ràng trên phim chụp X-quang hay MRI. Đây là 'thời điểm vàng' để điều trị phục hồi.",
          keyPoints: [
            "Biểu hiện Tiền Lâm Sàng 1: Đau mỏi mơ hồ vùng cổ vai gáy khi ngủ dậy, quay cổ nghe tiếng kêu rắc rắc.",
            "Biểu hiện Tiền Lâm Sàng 2: Lạnh lòng bàn tay, bàn chân, hay bị hụt hơi khi leo cầu thang.",
            "Biểu hiện Tiền Lâm Sàng 3: Thường xuyên chập chờn giấc ngủ, thức dậy cảm thấy đầu óc nặng trịch (Brain Fog).",
            "Đo Điện Trở Tần Số: Vùng cơ bị viêm xơ cứng có điện trở cao (Impedance tăng), khi dòng tần số đi qua khách hàng cảm giác nhói nhẹ."
          ],
          clinicalSymptoms: ["Đau lan từ vai xuống cánh tay", "Chóng mặt khi thay đổi tư thế đột ngột", "Tê bì 2 ngón tay út và áp út"],
          pathologyMechanism: "Do tư thế ngồi sai lâu ngày làm giảm lưu lượng máu nuôi đĩa đệm, tích tụ axit lactic gây co thắt bó cơ sâu.",
          ddsTechnique: "Sử dụng thiết bị tần số chẩn đoán: Dẫn sóng nhẹ 2mA lướt qua vùng vai gáy, vị trí nào giật mạnh hoặc đau tức chính là điểm tắc nghẽn."
        }
      },
      {
        id: "lesson-3-2",
        title: "3.2 Cơ Lý Bệnh Lý Thoát Vị Đốt Sống Thắt Lưng (L4-L5, L5-S1) & Thần Kinh Tọa",
        duration: "40 Phút",
        type: "Bệnh Lý & Phác Đồ",
        summary: "Phân tích sự chèn ép rễ thần kinh tủy sống L4-L5 và phác đồ điện sinh học giải ép đĩa đệm tự nhiên.",
        content: {
          overview: "Đốt sống L4-L5 và L5-S1 chịu 80% trọng lực toàn bộ cơ thể. Khi vòng sợi đĩa đệm bị rách, nhân nhầy thoát ra ngoài chèn ép vào rễ dây thần kinh tọa (Sciatic Nerve), gây đau dữ dội lan từ thắt lưng xuống mông, đùi và bắp chân.",
          keyPoints: [
            "Giai đoạn 1 (Phồng đĩa đệm): Đau âm ỉ thắt lưng khi ngồi lâu, cúi người khó khăn.",
            "Giai đoạn 2 (Thoát vị chèn ép): Đau buốt dọc đường đi kinh Bàng Quang, đi lại khập khiễng, tê rần mu bàn chân.",
            "Giai đoạn 3 (Biến chứng): Teo cơ cẳng chân, rối loạn cơ tròn (tiểu tiện không tự chủ).",
            "Cơ chế Tần Số: Dòng điện sinh học vi lượng kích thích các sợi cơ co bóp nhịp nhàng, tạo lực kéo giãn đốt sống tự nhiên (Negative Pressure) hút nhân nhầy về vị trí cũ."
          ],
          preclinicalNotes: "Nằm ngửa nâng thẳng chân lên 45 độ thấy đau giật đùi sau (Dấu hiệu Lasegue dương tính).",
          pathologyMechanism: "Thiếu máu nuôi dưỡng màng xương và đĩa đệm khiến sụn bị thoái hóa giòn gãy.",
          ddsTechnique: "Chạy tần số điện sinh học vùng Thận Du, Mệnh Môn, Trật Biên, Hoàn Khiêu, Ủy Trung."
        }
      }
    ]
  },
  {
    id: "module-dds-protocols",
    moduleNumber: 4,
    title: "Chuyên Đề 4: Phác Đồ Trị Liệu Spa & Tần Số Chữa Lành Chuẩn Chuyên Gia Phạm Kim Ngân",
    badge: "Quy Trình Trị Liệu Thật",
    description: "Bộ phác đồ thao tác tay chuẩn y khoa Đông Y hiện đại giúp KTV và chủ Spa làm chủ kỹ thuật điều trị cho bệnh nhân.",
    icon: "Sparkles",
    lessons: [
      {
        id: "lesson-4-1",
        title: "4.1 Quy Trình 5 Bước Thao Tác Tay Dẫn Điện Tần Số Của KTV Spa",
        duration: "25 Phút",
        type: "Kỹ Thuật Spa Tần Số",
        summary: "Kỹ thuật KTV làm cầu nối dẫn dòng điện sinh học tần số qua bối bàn tay, ngón tay truyền vào huyệt vị khách hàng an toàn 100%.",
        content: {
          overview: "Kỹ thuật viên Spa sử dụng đôi bàn tay đã qua huấn luyện chuyên sâu làm cầu nối dẫn biến tần dòng điện sinh học dịu nhẹ, truyền dòng năng lượng êm dịu nhất vào cơ thể người bệnh.",
          keyPoints: [
            "Bước 1 (Khởi động dòng): KTV kiểm tra mức điện lượng bàn chân từ 1.0 đến 3.0mA.",
            "Bước 2 (Thoa tinh dầu thảo dược): Giúp giảm điện trở bề mặt da và dẫn điện mượt mà.",
            "Bước 3 (Miết đẩy đường kinh): Dùng mu bàn tay miết từ trên xuống dọc 2 bên sống lưng.",
            "Bước 4 (Điểm huyệt dồn điện tần số): Dùng ngón tay ngón trỏ/ngón cái ấn giữ huyệt trọng điểm 5-10 giây.",
            "Bước 5 (Xả điện & Thu hồi năng lượng): Rút tay từ từ để khách hàng không bị giật mình."
          ],
          pathologyMechanism: "Bàn tay KTV có nhiệt độ và điện thế sống giúp kích hoạt hệ thống thần kinh cảm giác thụ thể nhanh hơn.",
          ddsTechnique: "Luôn duy trì tư thế đứng vững vàng, điều hòa nhịp thở theo dòng tần số."
        }
      },
      {
        id: "lesson-4-2",
        title: "4.2 Phác Đồ Khai Thông Vai Gáy - Đau Đầu Mất Ngủ Mãn Tính Cho Spa",
        duration: "35 Phút",
        type: "Bệnh Lý & Phác Đồ",
        summary: "Phác đồ đặc trị giải phóng chèn ép động mạch đốt sống cổ, đưa máu lên não và dứt điểm mất ngủ sau 3 buổi.",
        content: {
          overview: "Phác đồ ứng dụng kết hợp điện sinh học tần số tại vùng cổ C1-C7 cùng âm tần 3.0Hz Delta giúp giải phóng hoàn toàn sự co thắt của bó cơ thang và cơ nâng vai, giúp động mạch đốt sống thân nền lưu thông 100% lượng máu đưa oxy lên não.",
          keyPoints: [
            "Huyệt vị trọng tâm: Phong Trì, Phong Phủ, Đại Chùy, Kiên Wells, An Miên, Bách Hội.",
            "Thời gian điều trị: 45 - 60 Phút/buổi.",
            "Liệu trình chuẩn: 5 - 10 buổi tùy mức độ xơ cứng cơ vai gáy.",
            "Kết quả dự kiến: Sau 1 buổi giảm 60% đau mỏi, giấc ngủ sâu kéo dài 6-7 tiếng liên tục."
          ],
          clinicalSymptoms: ["Đau nửa đầu hoa mắt", "Mất ngủ chập chờn 2-3 tiếng/đêm", "Cổ bị cứng không ngoái được"],
          pathologyMechanism: "Thiếu máu não cục bộ do hẹp lỗ ngang đốt sống cổ C3-C5.",
          ddsTechnique: "Dùng 2 ngón tay trỏ đi điện tần số day tròn huyệt Phong Trì 3 phút, sau đó miết kéo dài xuống huyệt Kiên Tỉnh."
        }
      }
    ]
  }
];
