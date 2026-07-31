import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Activity, Award, ArrowRight, Sparkles, UserCheck, Stethoscope, CheckCircle2 } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { PhucAnDuongPosterGraphic } from './PhucAnDuongPosterGraphic';

interface HeroProps {
  onOpenBooking: () => void;
  onStartScan: () => void;
  onOpenAiChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onStartScan, onOpenAiChat }) => {
  const [pulseFrequency, setPulseFrequency] = useState<number>(24);
  const [isElectrifying, setIsElectrifying] = useState<boolean>(true);

  // Auto pulsing bio-electric wave indicator
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseFrequency((prev) => (prev >= 45 ? 15 : prev + 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-slate-950 text-slate-100">
      {/* Bio-Electric Wave & Glowing Orbs Background Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/10 via-cyan-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-md shadow-amber-500/10">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>CHUYÊN GIA TẦN SỐ PHẠM KIM NGÂN</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-medium">
                <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Đào Tạo Chăm Sóc Sức Khỏe Spa</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Khai Thông Kinh Lạc — <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-100 bg-clip-text text-transparent">
                Cân Bằng Điện Thế Tế Bào
              </span>
              <br />
              Phục Hồi Sinh Lực Từ Gốc
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Giải pháp chăm sóc sức khỏe đột phá không xâm lấn cùng <strong className="text-amber-300 font-semibold">Chuyên gia Phạm Kim Ngân</strong>. Sử dụng tần số điện sinh học vi mô đánh tan phong hàn, giải xả co thắt vai gáy, thoát vị cột sống và hồi phục giấc ngủ tự nhiên.
            </p>

            {/* Key Value Checklist */}
            <div className="grid sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-200 font-medium bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Không tiêm - Không đau - Không can thiệp</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200 font-medium bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Cảm nhận nhẹ nhõm ngay buổi 1</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200 font-medium bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Đội ngũ chứng nhận y khoa chuẩn</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              <button
                id="hero-book-now-btn"
                onClick={onOpenBooking}
                className="group relative flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                <span>Đặt Lịch Tư Vấn 1:1 Với Chuyên Gia</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-scan-btn"
                onClick={onStartScan}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 font-semibold text-sm transition-all cursor-pointer hover:border-cyan-400"
              >
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>Kiểm Tra Bản Đồ Kinh Lạc (AI)</span>
              </button>

              <a
                href="#sleep-frequency"
                className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 border border-indigo-500/40 font-semibold text-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Tần Số Ngủ Ngon</span>
              </a>
            </div>

            {/* Social Trust Metrics */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4">
              <div>
                <div className="text-xl lg:text-2xl font-black text-amber-400 tracking-tight">10+ Năm</div>
                <div className="text-xs text-slate-400">Nghiên cứu Điện Sinh Học</div>
              </div>
              <div>
                <div className="text-xl lg:text-2xl font-black text-cyan-400 tracking-tight">5.000+</div>
                <div className="text-xs text-slate-400">Khách hàng phục hồi</div>
              </div>
              <div>
                <div className="text-xl lg:text-2xl font-black text-amber-300 tracking-tight">120+ Spa</div>
                <div className="text-xs text-slate-400">Chuyển giao công nghệ</div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Tech Bio-Electric Device Interactive Card & Expert Avatar */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-cyan-500 to-amber-600 rounded-3xl blur-md opacity-40 animate-pulse" />
              
              <div className="relative bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden p-6 shadow-2xl backdrop-blur-xl">
                
                {/* Header inside Card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">Tần Số Điện Sinh Học Online</span>
                  </div>
                  <div className="text-xs font-mono text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-800">
                    {pulseFrequency} Hz • FREQ-2026
                  </div>
                </div>

                {/* Expert Card Feature Display with Poster Graphic */}
                <div className="my-5">
                  <PhucAnDuongPosterGraphic compact={true} />
                </div>

                  {/* Dynamic Bio-electric Impulse Wave Indicator */}
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                      <span>Mô Phỏng Xung Điện Tần Số Sinh Học:</span>
                      <span className="text-amber-300 font-mono font-bold">Kinh Lạc Khai Thông 98.4%</span>
                    </div>

                    <div className="h-10 w-full bg-slate-900 rounded-lg overflow-hidden border border-slate-800 flex items-center justify-around px-2">
                      {[30, 60, 45, 90, 70, 40, 85, 100, 65, 40, 80, 50, 95, 30].map((height, i) => (
                        <div
                          key={i}
                          className="w-1.5 rounded-full bg-gradient-to-t from-amber-500 to-cyan-400 transition-all duration-500"
                          style={{
                            height: `${(height * (pulseFrequency / 30)).toFixed(0)}%`,
                            opacity: (i % 2 === 0 ? 0.9 : 0.6)
                          }}
                        />
                      ))}
                    </div>
                  </div>

                {/* Quick AI Consultant Bar inside Card */}
                <div className="bg-gradient-to-r from-slate-950 to-cyan-950/40 p-3.5 rounded-xl border border-cyan-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Trợ Lý AI Phạm Kim Ngân</div>
                      <div className="text-[10px] text-slate-400">Tư vấn triệu chứng đau vai gáy / mất ngủ miễn phí</div>
                    </div>
                  </div>
                  <button
                    onClick={onOpenAiChat}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Hỏi AI
                  </button>
                </div>

                {/* Safety Guarantee */}
                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>An toàn tuyệt đối • Không xâm lấn • Chuẩn y khoa Đông Y</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
