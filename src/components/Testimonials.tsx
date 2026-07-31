import React from 'react';
import { Star, Quote, CheckCircle2, Award } from 'lucide-react';
import { TESTIMONIALS } from '../data/expertData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>KẾT QUẢ PHỤC HỒI THỰC TẾ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Cảm Nhận Từ Khách Hàng <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">& Học Viên Spa Tần Số</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Hơn 5.000 khách hàng đã thoát khỏi sự hành hạ của đau vai gáy, thoát vị cột sống và mất ngủ nhờ phương pháp điện sinh học của Chuyên gia Phạm Kim Ngân.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              <Quote className="absolute top-4 right-4 w-10 h-10 text-slate-800/60" />

              <div className="space-y-3 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Symptom & Recovery Highlight Badge */}
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Tình trạng trước trị liệu:</div>
                  <div className="text-xs font-semibold text-rose-300">{t.symptom}</div>
                  <div className="text-[11px] font-bold text-emerald-400 pt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t.improvement}</span>
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-xs text-slate-300 italic leading-relaxed pt-1">
                  "{t.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.clientName}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-400/60"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{t.clientName}</h4>
                  <div className="text-[11px] text-slate-400">
                    {t.age} tuổi • {t.location}
                  </div>
                  <div className="text-[10px] text-amber-300 font-semibold">
                    {t.sessionCount}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
