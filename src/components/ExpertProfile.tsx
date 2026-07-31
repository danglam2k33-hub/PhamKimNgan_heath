import React from 'react';
import { Award, CheckCircle, Shield, Heart, Sparkles, UserCheck, BookOpen } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { PhucAnDuongPosterGraphic } from './PhucAnDuongPosterGraphic';

export const ExpertProfile: React.FC = () => {
  return (
    <section id="profile" className="py-20 bg-slate-900/60 border-y border-slate-800 text-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>NGƯỜI TIÊN PHONG TRỊ LIỆU ĐIỆN SINH HỌC</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Chuyên Gia <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent">{EXPERT_INFO.name}</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {EXPERT_INFO.subtitle}
          </p>
        </div>

        {/* Profile Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Authentic Poster Graphic Frame */}
          <div className="lg:col-span-5">
            <PhucAnDuongPosterGraphic compact={false} />
          </div>

          {/* Right Column: Bio & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                Hành Trình 10+ Năm Đem Công Nghệ Sinh Học Điện Từ Phục Hồi Sức Khỏe Cho Người Việt
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {EXPERT_INFO.bio}
              </p>
            </div>

            {/* Philosophy Highlight Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-cyan-950/30 border border-amber-500/30 relative">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wide">
                    Triết Lý Trị Liệu Điện Sinh Học
                  </h4>
                  <p className="text-xs text-slate-200 italic leading-relaxed">
                    "{EXPERT_INFO.philosophy}"
                  </p>
                </div>
              </div>
            </div>

            {/* Key Accomplishments Checklist */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Thành Tựu & Chứng Nhận Nổi Bật
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {EXPERT_INFO.achievements.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
