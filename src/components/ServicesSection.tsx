import React, { useState } from 'react';
import { SERVICES } from '../data/expertData';
import { TherapyService } from '../types';
import { Zap, Clock, Check, ArrowRight, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất Cả');

  const categories = ['Tất Cả', 'Trị Liệu Dưỡng Sinh', 'Phục Hồi Chuyên Sâu', 'Đào Tạo Chuyển Giao'];

  const filteredServices = selectedCategory === 'Tất Cả'
    ? SERVICES
    : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-20 bg-slate-900/80 border-t border-slate-800 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>DANH MỤC DỊCH VỤ & TRỊ LIỆU</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Liệu Trình Trị Liệu & <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">Đào Tạo Spa Tần Số</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Các gói trị liệu chuẩn y khoa Đông Y hiện đại được trực tiếp Chuyên gia Phạm Kim Ngân thiết kế phác đồ và đào tạo kỹ thuật viên thực hiện.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="bg-slate-950 p-1.5 rounded-2xl border border-slate-800 flex items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`relative bg-slate-950 border rounded-2xl p-6 sm:p-8 space-y-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                service.popular
                  ? 'border-amber-400/80 shadow-xl shadow-amber-500/10'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Popular Tag */}
              {service.tag && (
                <div className="absolute -top-3 left-6 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{service.tag}</span>
                </div>
              )}

              <div className="space-y-4 pt-1">
                {/* Duration & Category */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {service.duration}
                  </span>
                  <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-amber-300 font-semibold">
                    {service.category}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-amber-300">
                    {service.title}
                  </h3>
                  <p className="text-xs text-amber-300/90 font-medium mt-1">
                    {service.subtitle}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-black text-amber-400 tracking-tight">
                    {service.price}
                  </span>
                  {service.originalPrice && (
                    <span className="text-xs text-slate-500 line-through font-medium">
                      {service.originalPrice}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Benefits List */}
                <div className="space-y-2 pt-2 border-t border-slate-900">
                  <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                    Hiệu Quả Đạt Được:
                  </div>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <button
                  onClick={() => onOpenBooking(service.id)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wide transition-all shadow-md shadow-amber-500/20 cursor-pointer"
                >
                  <span>Đặt Lịch Liệu Trình Này</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
