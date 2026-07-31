import React, { useState } from 'react';
import { Zap, ShieldCheck, Activity, Cpu, Sparkles, RefreshCw, Check, AlertCircle } from 'lucide-react';

export const BioTechnologySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mechanism' | 'benefits' | 'comparison'>('benefits');

  const benefits = [
    {
      title: "1. Khai Thông 12 Đường Kinh Lạc",
      desc: "Dòng điện sinh học tự tìm đến và thẩm thấu qua các điểm huyệt vị bị tắc nghẽn, xả phong hàn nhâm đốc mạch nhanh gấp 10 lần bấm huyệt bằng tay.",
      icon: Zap,
      color: "from-amber-500 to-amber-600"
    },
    {
      title: "2. Giải Xả Co Thắt Bó Cơ Tầng Sâu",
      desc: "Xung điện vi mô luồn lách vào các nhóm cơ sâu bên dưới dải gân mà xoa bóp bằng tay không bao giờ chạm tới được, bóc tách xơ hóa chỉ sau 15 phút.",
      icon: Activity,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      title: "3. Tăng Cường Máu Máu & Oxy Tế Bào",
      desc: "Kích thích mao mạch giãn nở tự nhiên, đưa lượng máu chứa oxy đến nuôi dưỡng đĩa đệm, khớp gối và các cơ quan tạng phủ suy yếu.",
      icon: RefreshCw,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      title: "4. Đào Thải Axit Lactic & Vôi Hóa",
      desc: "Thúc đẩy hệ bạch huyết hoạt động mạnh mẽ, cuốn trôi độc tố, lắng đọng axit uric gây đau mỏi ra ngoài qua hệ bài tiết và mồ hôi.",
      icon: Sparkles,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "5. Sâu Giấc Ngủ & Cân Bằng Thần Kinh",
      desc: "Dòng điện tần số alpha dịu nhẹ xoa dịu vỏ não, đưa sóng não về trạng thái thư thái tuyệt đối, giúp ngủ một mạch từ tối tới sáng.",
      icon: ShieldCheck,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "6. Tái Tạo Điện Thế Màng Tế Bào",
      desc: "Khôi phục điện thế tế bào về mức chuẩn 70mV - 90mV (tế bào mệt mỏi thường giảm xuống dưới 30mV), giúp cơ thể tràn đầy sinh lực.",
      icon: Cpu,
      color: "from-amber-400 to-orange-500"
    }
  ];

  return (
    <section id="technology" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>CÔNG NGHỆ ĐỘT PHÁ 2026</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Máy Tần Số Sinh Học <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">Công Nghệ Cao</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Chuyển hóa dòng điện an toàn thành sóng điện sinh học tương thích 100% với tế bào người. Sự kết hợp hoàn hảo giữa Y Học Cổ Truyền & Công Nghệ Tần Số Hiện Đại.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex flex-wrap gap-1 max-w-xl w-full">
            <button
              onClick={() => setActiveTab('benefits')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'benefits'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              6 Lợi Ích Cốt Lõi
            </button>
            <button
              onClick={() => setActiveTab('mechanism')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'mechanism'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Cơ Chế Điện Sinh Học
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'comparison'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              So Sánh Với PP Khác
            </button>
          </div>
        </div>

        {/* Tab Content: 6 Benefits Grid */}
        {activeTab === 'benefits' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {benefits.map((b, idx) => {
              const IconComp = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition-all hover:-translate-y-1 group space-y-3"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/10`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab Content: Mechanism explanation */}
        {activeTab === 'mechanism' && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Cơ Chế Biến Đổi Tần Số Sinh Học
                </span>
                <h3 className="text-xl font-bold text-slate-100">
                  Từ Điện Lưới 220V Thành Dòng Điện Vi Mô 8V-12V Tương Thích Tế Bào
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Máy Tần Số Sinh Học Điện Từ đi qua bộ điều chỉnh biến tần đa cấp. Khi kỹ thuật viên chạm tay vào cơ thể bệnh nhân, dòng điện đóng vai trò như chiếc "chìa khóa năng lượng" mở toang các huyệt vị bế tắc.
                </p>
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" /> Điện thế màng tế bào chuẩn: 70mV - 90mV
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" /> Điểm chèn ép kinh lạc: Giảm xuống 20mV
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" /> Kích thích dòng điện sinh học: Phục hồi lại điện thế chuẩn
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-4">
                <div className="relative w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-amber-500/20 to-cyan-500/20 border-2 border-amber-400/50 flex items-center justify-center animate-pulse">
                  <Zap className="w-12 h-12 text-amber-400" />
                </div>
                <div className="text-xs font-mono text-cyan-300">
                  Xung sinh học 15Hz - 50Hz • Cực kỳ dịu nhẹ
                </div>
                <p className="text-[11px] text-slate-400">
                  Không gây co giật cơ, cảm giác như những dòng nước ấm thẩm thấu xoa bóp khắp cơ thể.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Comparison Table */}
        {activeTab === 'comparison' && (
          <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 animate-in fade-in duration-300">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                  <th className="p-3">Tiêu chí so sánh</th>
                  <th className="p-3 text-amber-300 bg-amber-950/40 font-bold">Máy Sinh Học Điện Từ (Phạm Kim Ngân)</th>
                  <th className="p-3 text-slate-300">Châm Cứu Truyền Thống</th>
                  <th className="p-3 text-slate-300">Xoa Bóp / Massage Bằng Tay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-xs text-slate-300">
                <tr>
                  <td className="p-3 font-semibold text-slate-200">Độ can thiệp / Đau đớn</td>
                  <td className="p-3 text-emerald-400 font-semibold bg-amber-950/20">Không xâm lấn, không đau kim</td>
                  <td className="p-3 text-amber-400">Dùng kim châm vào da, có thể đau</td>
                  <td className="p-3 text-slate-300">Không xâm lấn, có thể ê ẩm sau massage</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-200">Độ sâu tác động bó cơ</td>
                  <td className="p-3 text-emerald-400 font-semibold bg-amber-950/20">Tác động cơ tầng sâu & kinh lạc</td>
                  <td className="p-3 text-slate-300">Tác động theo điểm huyệt kim châm</td>
                  <td className="p-3 text-slate-400">Chỉ chạm đến nhóm cơ nông bên ngoài</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-200">Cảm nhận hiệu quả</td>
                  <td className="p-3 text-emerald-400 font-semibold bg-amber-950/20">Rõ rệt ngay sau 30-60 phút đầu</td>
                  <td className="p-3 text-slate-300">Cần 3-5 buổi để giảm nhẹ</td>
                  <td className="p-3 text-slate-300">Dễ chịu chốc lát, dễ tái phát đau</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-200">Đào thải độc tố & Giấc ngủ</td>
                  <td className="p-3 text-emerald-400 font-semibold bg-amber-950/20">Toàn thân xả axit, ngủ sâu ngay đêm đầu</td>
                  <td className="p-3 text-slate-300">Trung bình</td>
                  <td className="p-3 text-slate-400">Nhẹ nhàng</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </div>
    </section>
  );
};
