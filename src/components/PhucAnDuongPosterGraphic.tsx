import React from 'react';
import { Phone, HeartHandshake, Moon, Brain, Sparkles } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

interface PhucAnDuongPosterGraphicProps {
  className?: string;
  compact?: boolean;
}

export const PhucAnDuongPosterGraphic: React.FC<PhucAnDuongPosterGraphicProps> = ({ className = '', compact = false }) => {
  if (compact) {
    return (
      <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 border-2 border-emerald-400/60 p-3 shadow-xl ${className}`}>
        <div className="flex items-center gap-3">
          {/* Circular avatar frame matching poster */}
          <div className="relative w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-emerald-400 via-teal-300 to-amber-300 flex-shrink-0 shadow-md">
            <img
              src={EXPERT_INFO.avatarImage}
              alt={`NCS Tiến Sĩ Dược Sĩ Lương Y ${EXPERT_INFO.name}`}
              className="w-full h-full object-cover rounded-full filter contrast-105"
            />
          </div>

          <div className="space-y-0.5 flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-300 font-serif tracking-wider uppercase">Phúc An Đường</span>
            </div>
            <h4 className="text-xs font-black text-slate-100 truncate">
              Phạm Kim Ngân
            </h4>
            <p className="text-[9px] text-emerald-200/90 leading-tight line-clamp-2">
              NCS Tiến Sĩ • Dược Sĩ • Lương Y<br/>Chuyên Gia Máy Tần Số Công Nghệ Cao
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#055B49] via-[#08493C] to-[#043329] border-2 border-emerald-400/50 p-6 sm:p-8 text-white shadow-2xl ${className}`}>
      
      {/* Decorative background curve */}
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-[16px] border-emerald-400/10 pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Bar: Brand Logo & Slogan */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="bg-white/95 backdrop-blur px-4 py-2 rounded-full flex items-center gap-3 shadow-md border border-emerald-100 text-slate-900">
          <div className="w-8 h-8 rounded-full bg-[#055B49] text-white flex items-center justify-center font-bold text-base font-serif shadow-inner">
            ☯
          </div>
          <div>
            <div className="text-sm font-black text-[#055B49] leading-none tracking-wide">
              Phúc An Đường
            </div>
            <div className="text-[10px] text-emerald-800 font-semibold leading-tight">
              Vì sức khỏe người Việt
            </div>
          </div>
        </div>
      </div>

      {/* Main Poster Content & Doctor Image */}
      <div className="grid sm:grid-cols-12 gap-6 items-center">
        
        {/* Left Column Text */}
        <div className="sm:col-span-7 space-y-4">
          
          <div className="space-y-1">
            <div className="text-xs font-black text-emerald-200 uppercase tracking-wider">
              TRỊ LIỆU TẬN GỐC
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Rối loạn cảm xúc
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
              Chữa lành tâm trí, vun đắp cuộc sống viên mãn
            </p>
          </div>

          {/* Expert Title Badge (Black Chevron style from poster) */}
          <div className="bg-slate-950/90 text-white p-3 rounded-xl border-l-4 border-emerald-400 shadow-lg space-y-0.5">
            <div className="text-[11px] font-extrabold text-emerald-300">
              NCS Tiến Sĩ - Dược Sĩ - Lương Y
            </div>
            <div className="text-xs font-extrabold text-amber-300">
              Chuyên Gia Máy Tần Số Công Nghệ Cao
            </div>
            <div className="text-sm font-black text-white">
              Phạm Kim Ngân
            </div>
          </div>

        </div>

        {/* Right Column Doctor Image in Circular Frame */}
        <div className="sm:col-span-5 flex justify-center">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 bg-gradient-to-tr from-emerald-300 via-emerald-100 to-amber-300 shadow-2xl">
            <img
              src={EXPERT_INFO.avatarImage}
              alt={`NCS Tiến Sĩ Dược Sĩ Lương Y ${EXPERT_INFO.name} - Phúc An Đường`}
              className="w-full h-full object-cover rounded-full filter contrast-105"
            />
            <div className="absolute -bottom-1 -right-1 bg-emerald-400 text-slate-950 px-2.5 py-0.5 rounded-full text-[10px] font-black shadow">
              Phúc An Đường
            </div>
          </div>
        </div>

      </div>

      {/* 3 Circular Focus Badges from Poster */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 pt-4 border-t border-emerald-400/20">
        
        <div className="text-center space-y-1">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mx-auto text-emerald-200">
            <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <p className="text-[10px] sm:text-xs font-semibold text-emerald-100 leading-tight">
            Cuộc sống hôn nhân
          </p>
        </div>

        <div className="text-center space-y-1">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mx-auto text-emerald-200">
            <Moon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <p className="text-[10px] sm:text-xs font-semibold text-emerald-100 leading-tight">
            Rối loạn lo âu, giấc ngủ
          </p>
        </div>

        <div className="text-center space-y-1">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mx-auto text-emerald-200">
            <Brain className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <p className="text-[10px] sm:text-xs font-semibold text-emerald-100 leading-tight">
            Rối loạn nhiễu cảm xúc
          </p>
        </div>

      </div>

      {/* Bottom CTA Bar */}
      <div className="mt-6 pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-400/30">
        <div className="bg-white text-[#055B49] px-5 py-2 rounded-full font-black text-xs tracking-wider uppercase shadow-md flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>LIÊN HỆ NGAY</span>
        </div>

        <a
          href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
          className="flex items-center gap-2 text-white font-mono font-bold text-sm bg-emerald-950/80 px-4 py-2 rounded-full border border-emerald-400/40 hover:bg-emerald-900 transition-colors"
        >
          <Phone className="w-4 h-4 text-emerald-300 animate-pulse" />
          <span>{EXPERT_INFO.zaloPhone}</span>
        </a>
      </div>

    </div>
  );
};
