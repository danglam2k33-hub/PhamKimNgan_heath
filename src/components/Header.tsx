import React, { useState, useEffect } from 'react';
import { Zap, Phone, Calendar, Menu, X, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
  onNavigateToAi: () => void;
  onNavigateToScan: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onNavigateToAi, onNavigateToScan }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giới Thiệu', href: '#profile' },
    { name: 'Công Nghệ Điện Sinh Học', href: '#technology' },
    { name: 'Tần Số Ngủ Ngon', href: '#sleep-frequency' },
    { name: 'Giáo Trình & Phác Đồ', href: '#curriculum' },
    { name: 'Chẩn Đoán Kinh Lạc', href: '#scan', action: onNavigateToScan },
    { name: 'Dịch Vụ Trị Liệu', href: '#services' },
    { name: 'Trợ Lý AI Tư Vấn', href: '#ai-consultant', action: onNavigateToAi },
    { name: 'Đánh Giá Khách Hàng', href: '#testimonials' },
    { name: 'Hỏi Đáp', href: '#faq' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-amber-500/20 shadow-lg shadow-cyan-950/20 py-3'
          : 'bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-400 via-teal-300 to-amber-300 p-0.5 shadow-md shadow-emerald-500/30 group-hover:scale-105 transition-transform flex-shrink-0">
              <img
                src={EXPERT_INFO.avatarImage}
                alt={`Logo ${EXPERT_INFO.name} - Phúc An Đường`}
                className="w-full h-full object-cover rounded-full filter contrast-105"
                referrerPolicy="no-referrer"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full flex items-center justify-center text-[8px] font-bold text-slate-950">
                ✓
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs uppercase tracking-widest font-semibold text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Phúc An Đường
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-500/30">
                  Tần Số
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight flex items-center gap-1.5">
                Chuyên Gia <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent font-extrabold">{EXPERT_INFO.name}</span>
              </h1>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                    const el = document.querySelector(link.href);
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
              id="header-hotline-button"
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:text-amber-300 hover:border-amber-500/40 text-xs font-medium transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>{EXPERT_INFO.hotline}</span>
            </a>

            <button
              id="header-book-button"
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-semibold text-xs shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 transition-all cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Đặt Lịch Tư Vấn</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              id="header-book-mobile-icon"
              onClick={() => onOpenBooking()}
              className="p-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-amber-400 border border-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-amber-500/20 px-4 pt-3 pb-6 mt-2 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                    const el = document.querySelector(link.href);
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-amber-400 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-slate-600">→</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <a
              href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-amber-400 border border-amber-500/30 text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>Gọi Hotline: {EXPERT_INFO.hotline}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Đặt Lịch Tư Vấn Ngay</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
