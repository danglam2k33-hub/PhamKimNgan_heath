import React from 'react';
import { Phone, MapPin, Clock, Zap, MessageCircle, Heart, ShieldAlert } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-amber-500/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Expert Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20">
                <Zap className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                  Phúc An Đường - Máy Tần Số Công Nghệ Cao
                </div>
                <h3 className="text-base font-extrabold text-slate-100">
                  Chuyên Gia {EXPERT_INFO.name}
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              {EXPERT_INFO.bio.slice(0, 220)}...
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs hover:from-amber-400 hover:to-amber-500 transition-colors cursor-pointer"
              >
                Đặt Lịch Tư Vấn 1:1
              </button>

              <a
                href={`https://zalo.me/${EXPERT_INFO.zaloPhone.replace(/\./g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat Zalo Trực Tiếp</span>
              </a>
            </div>
          </div>

          {/* Col 2: Contact Info & Address */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
              Thông Tin Liên Hệ & Địa Chỉ
            </h4>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{EXPERT_INFO.address}</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Hotline: <strong className="text-amber-300">{EXPERT_INFO.hotline}</strong></span>
              </li>

              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>{EXPERT_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
              Liên Kết Nhanh
            </h4>

            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#profile" className="hover:text-amber-300 transition-colors">Về Chuyên Gia Phạm Kim Ngân</a>
              </li>
              <li>
                <a href="#technology" className="hover:text-amber-300 transition-colors">Máy Tần Số Sinh Học Công Nghệ Cao</a>
              </li>
              <li>
                <a href="#sleep-frequency" className="hover:text-amber-300 transition-colors">Tần Số Ngủ Ngon 3.0Hz</a>
              </li>
              <li>
                <a href="#scan" className="hover:text-amber-300 transition-colors">Chẩn Đoán Kinh Lạc AI</a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-300 transition-colors">Bảng Giá Trị Liệu & Đào Tạo</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-300 transition-colors">Hỏi Đáp An Toàn Y Khoa</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500/80" />
            <span>Lưu ý: Phương pháp điện sinh học hỗ trợ phục hồi sức khỏe tự nhiên, không thay thế hoàn toàn chẩn đoán y khoa cấp cứu chuyên sâu.</span>
          </div>

          <div>
            © 2026 Trung Tâm Trị Liệu Điện Sinh Học Phạm Kim Ngân. All rights reserved.
          </div>
        </div>

      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          href={`https://zalo.me/${EXPERT_INFO.zaloPhone.replace(/\./g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/40 hover:scale-110 transition-transform cursor-pointer"
          aria-label="Chat Zalo"
          title="Chat Zalo với Chuyên gia"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        <a
          href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/40 hover:scale-110 transition-transform cursor-pointer animate-bounce"
          aria-label="Gọi Hotline"
          title="Gọi Hotline Chuyên Gia"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </footer>
  );
};
