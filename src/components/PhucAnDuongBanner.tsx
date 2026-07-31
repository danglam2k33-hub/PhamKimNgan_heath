import React from 'react';
import { Phone, HeartHandshake, Brain, Sparkles, CheckCircle2, ShieldCheck, Heart, Moon } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { PhucAnDuongPosterGraphic } from './PhucAnDuongPosterGraphic';

interface PhucAnDuongBannerProps {
  onOpenBooking: (serviceId?: string, note?: string) => void;
}

export const PhucAnDuongBanner: React.FC<PhucAnDuongBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-12 bg-gradient-to-b from-slate-950 via-emerald-950/40 to-slate-950 border-y border-emerald-900/30 text-slate-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Poster Card Container */}
        <div className="bg-gradient-to-br from-emerald-950/90 via-slate-900 to-emerald-900/80 border-2 border-emerald-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-emerald-950/50 relative overflow-hidden">
          
          {/* Background Decorative Rings */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-8 border-emerald-500/10 pointer-events-none" />
          <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border-4 border-emerald-400/20 pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Brand Emblem */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <div className="w-8 h-8 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center font-bold text-lg font-serif">
                    ☯
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-emerald-300 tracking-wide uppercase">
                    Phúc An Đường
                  </h4>
                  <p className="text-xs text-emerald-200/80 font-medium">
                    Vì sức khỏe người Việt
                  </p>
                </div>
              </div>

              {/* Headline */}
              <div className="space-y-2">
                <div className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  TRỊ LIỆU TẬN GỐC RỐI LOẠN CẢM XÚC
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-100 leading-tight">
                  Chữa Lành Tâm Trí, <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">Vun Đắp Cuộc Sống Viên Mãn</span>
                </h2>
              </div>

              {/* Expert Credentials */}
              <div className="bg-slate-950/70 p-4 rounded-2xl border border-emerald-500/30 flex items-center gap-3">
                <div className="w-2.5 h-10 bg-emerald-400 rounded-full flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-emerald-300 uppercase tracking-wide">
                    {EXPERT_INFO.title}
                  </div>
                  <div className="text-sm font-black text-slate-100">
                    {EXPERT_INFO.name}
                  </div>
                </div>
              </div>

              {/* 3 Core Therapy Modules from Poster */}
              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-2xl p-3.5 text-center space-y-2 hover:border-emerald-400 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-300">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h5 className="text-xs font-bold text-slate-100">Cuộc Sống Hôn Nhân</h5>
                  <p className="text-[10px] text-slate-300">Hàn gắn kết nối & giải tỏa áp lực tâm lý gia đình</p>
                </div>

                <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-2xl p-3.5 text-center space-y-2 hover:border-emerald-400 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-300">
                    <Moon className="w-5 h-5" />
                  </div>
                  <h5 className="text-xs font-bold text-slate-100">Rối Loạn Lo Ââu, Giấc Ngủ</h5>
                  <p className="text-[10px] text-slate-300">Đồng bộ tần số 3.0Hz ngủ sâu không mộng mị</p>
                </div>

                <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-2xl p-3.5 text-center space-y-2 hover:border-emerald-400 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-300">
                    <Brain className="w-5 h-5" />
                  </div>
                  <h5 className="text-xs font-bold text-slate-100">Rối Loạn Nhiễu Cảm Xúc</h5>
                  <p className="text-[10px] text-slate-300">Cân bằng sóng não & tần số sinh học thần kinh</p>
                </div>
              </div>

              {/* Call to action & Hotline */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenBooking(undefined, 'Đăng ký Tư vấn & Trị liệu Tận gốc Rối loạn cảm xúc - Phúc An Đường (Hotline: 0389.615.431)')}
                  className="w-full sm:w-auto py-3.5 px-7 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-600 hover:from-emerald-300 hover:to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-500/20 cursor-pointer transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>LIÊN HỆ NGAY VỚI CHUYÊN GIA</span>
                </button>

                <a
                  href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
                  className="w-full sm:w-auto py-3 px-5 rounded-2xl bg-slate-950/80 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2.5 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="font-mono text-sm tracking-wide">0389 - 615 - 431</span>
                </a>
              </div>

            </div>

            {/* Right Expert Graphic Display (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <PhucAnDuongPosterGraphic compact={false} className="w-full" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
