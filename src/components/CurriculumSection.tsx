import React, { useState } from 'react';
import { CURRICULUM_DATA, CurriculumModule, Lesson } from '../data/curriculumData';
import { BookOpen, Moon, Activity, ShieldAlert, Sparkles, Clock, CheckCircle2, ChevronRight, X, Search, Award, FileText, ArrowRight, Zap, Headphones, HeartPulse, UserCheck } from 'lucide-react';

interface CurriculumSectionProps {
  onOpenBooking: (serviceId?: string, note?: string) => void;
  onConsultAi: (promptText: string) => void;
}

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({
  onOpenBooking,
  onConsultAi
}) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(CURRICULUM_DATA[0].id);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilterType, setSelectedFilterType] = useState<string>('Tất Cả');

  const activeModule = CURRICULUM_DATA.find((m) => m.id === activeModuleId) || CURRICULUM_DATA[0];

  const filterTypes = ['Tất Cả', 'Tần Số Chữa Lành', 'Lý Thuyết', 'Bệnh Lý & Phác Đồ', 'Kỹ Thuật Spa Tần Số'];

  // All lessons for search & filter
  const allLessons = CURRICULUM_DATA.flatMap((m) => m.lessons.map(l => ({ ...l, moduleTitle: m.title, moduleBadge: m.badge })));

  const filteredLessons = allLessons.filter((lesson) => {
    const matchesSearch = searchQuery === '' || 
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.content.overview.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = selectedFilterType === 'Tất Cả' || lesson.type === selectedFilterType;

    return matchesSearch && matchesType;
  });

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Moon':
        return <Moon className="w-5 h-5 text-indigo-400" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-cyan-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-rose-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      default:
        return <BookOpen className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="curriculum" className="py-20 bg-slate-900 border-t border-slate-800 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>GIÁO TRÌNH & PHÁC ĐỒ Y KHOA ĐÔNG Y HIỆN ĐẠI</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Hệ Thống Kiến Thức <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">Chuyên Sâu 12 Kinh Lạc & Tần Số Ngủ Ngon</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Biên soạn trực tiếp bởi Chuyên gia Phạm Kim Ngân: Giải mã chi tiết cơ lý bệnh lý tiền lâm sàng, 12 đường kinh lạc, tần số sóng năng lượng chữa lành và phác đồ Spa thực chiến.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="bg-slate-950 p-4 sm:p-6 rounded-2xl border border-slate-800 mb-10 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài học, huyệt vị, triệu chứng..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {filterTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedFilterType(type)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedFilterType === type
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Main Curriculum Grid */}
        {searchQuery !== '' || selectedFilterType !== 'Tất Cả' ? (
          /* Filtered search results view */
          <div className="space-y-4">
            <div className="text-xs font-bold text-amber-300 uppercase font-mono">
              Kết Quả Tìm Kiếm ({filteredLessons.length} bài học phù hợp):
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {filteredLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className="bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 cursor-pointer transition-all space-y-3 hover:-translate-y-0.5 group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-[10px]">
                      {lesson.type}
                    </span>
                    <span className="text-slate-400 text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" /> {lesson.duration}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {lesson.title}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {lesson.summary}
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-slate-900 text-xs font-semibold text-amber-400">
                    <span>Đọc Chi Tiết Bài Học</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Standard Module Selector Layout */
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Module Navigation Tabs (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono px-1">
                4 Chuyên Đề Đào Tạo Chuẩn:
              </div>

              {CURRICULUM_DATA.map((module) => {
                const isActive = activeModuleId === module.id;
                return (
                  <div
                    key={module.id}
                    onClick={() => setActiveModuleId(module.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                      isActive
                        ? 'bg-slate-950 border-amber-400/80 shadow-xl shadow-amber-500/10'
                        : 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        {module.badge}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {module.lessons.length} Bài học
                      </span>
                    </div>

                    <div className="flex items-start gap-3 pt-1">
                      <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0">
                        {getModuleIcon(module.icon)}
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                          {module.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Lessons List for Active Module (8 cols) */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              
              {/* Module Banner Header */}
              <div className="pb-4 border-b border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
                  {getModuleIcon(activeModule.icon)}
                  <span>CHUYÊN ĐỀ 0{activeModule.moduleNumber}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-100">
                  {activeModule.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeModule.description}
                </p>
              </div>

              {/* Lessons Cards */}
              <div className="space-y-4">
                {activeModule.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 space-y-3 transition-all group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-amber-300 font-mono text-[10px]">
                        {lesson.type}
                      </span>
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        {lesson.duration}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                      {lesson.title}
                    </h4>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {lesson.summary}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
                      <button
                        onClick={() => setSelectedLesson(lesson)}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Đọc Giáo Trình & Phác Đồ</span>
                      </button>

                      <button
                        onClick={() => onConsultAi(`Tôi muốn tư vấn sâu bài học: ${lesson.title}. Phác đồ tần số áp dụng như thế nào?`)}
                        className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Hỏi AI Chuyên Gia Bài Này</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* Certificate & Training Enrollment CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-950/60 via-slate-900 to-indigo-950/60 border border-amber-500/30 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
              <Award className="w-4 h-4 text-amber-400" />
              <span>CHỨNG CHỈ ĐÀO TẠO KĨ THUẬT VIÊN & CHỦ SPA BẢO HỘ</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100">
              Đăng Ký Khóa Đào Tạo Chăm Sóc Sức Khỏe Spa 1:1 Với Chuyên Gia Tần Số
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Dành cho các chủ Spa, Thẩm mỹ viện và KTV muốn bứt phá tay nghề, làm chủ kỹ thuật tần số chữa lành, 12 đường kinh lạc và ứng dụng liệu trình tần số ngủ ngon cho khách hàng. Hotline/Zalo: 0389.615.431.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto relative z-10">
            <button
              onClick={() => onOpenBooking(undefined, 'Đăng ký Khóa học Đào tạo Chăm sóc sức khỏe Spa 1:1 với Chuyên gia Tần Số (Hotline: 0389.615.431)')}
              className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20 cursor-pointer transition-all flex items-center justify-center gap-2"
            >
              <span>Đăng Ký Khóa Đào Tạo Spa</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Lesson Reader Modal Dialog */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-amber-500/50 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono font-bold">
                  {selectedLesson.type}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Thời lượng: {selectedLesson.duration}
                </span>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Reader Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-xs text-slate-200 leading-relaxed">
              
              {/* Title */}
              <div className="space-y-2 border-b border-slate-800 pb-4">
                <h3 className="text-lg sm:text-xl font-extrabold text-amber-300">
                  {selectedLesson.title}
                </h3>
                <p className="text-xs text-slate-300 font-medium">
                  {selectedLesson.summary}
                </p>
              </div>

              {/* Overview Section */}
              <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <h4 className="text-xs font-bold text-cyan-300 uppercase font-mono flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  Tổng Quan Lý Thuyết & Nguyên Lý:
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {selectedLesson.content.overview}
                </p>
              </div>

              {/* Key Points */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-amber-300 uppercase font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Nội Dung Trọng Tâm Bài Học:
                </h4>
                <ul className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  {selectedLesson.content.keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clinical Symptoms & Preclinical Warnings if present */}
              {selectedLesson.content.preclinicalNotes && (
                <div className="space-y-2 bg-rose-950/20 border border-rose-500/30 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-rose-300 uppercase font-mono flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    Cảnh Báo Dấu Hiệu Tiền Lâm Sàng & Cơ Lý Bệnh Lý:
                  </h4>
                  <p className="text-rose-200/90 leading-relaxed">
                    {selectedLesson.content.preclinicalNotes}
                  </p>
                  {selectedLesson.content.pathologyMechanism && (
                    <p className="text-slate-300 pt-1 border-t border-rose-500/20 text-[11px]">
                      <strong>Cơ chế sinh học:</strong> {selectedLesson.content.pathologyMechanism}
                    </p>
                  )}
                </div>
              )}

              {/* Frequency Technique Note */}
              {selectedLesson.content.ddsTechnique && (
                <div className="space-y-2 bg-emerald-950/20 border border-emerald-500/30 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-emerald-300 uppercase font-mono flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    Kỹ Thuật Spa Tần Số Sinh Học Thực Hành Của Chuyên Gia:
                  </h4>
                  <p className="text-emerald-200/90 leading-relaxed">
                    {selectedLesson.content.ddsTechnique}
                  </p>
                </div>
              )}

            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => {
                  const lessonTitle = selectedLesson.title;
                  setSelectedLesson(null);
                  onConsultAi(`Tư vấn cho tôi chi tiết về bài học: ${lessonTitle}`);
                }}
                className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Hỏi Thêm Trợ Lý AI</span>
              </button>

              <button
                onClick={() => {
                  const lessonTitle = selectedLesson.title;
                  setSelectedLesson(null);
                  onOpenBooking(undefined, `Đăng ký đào tạo / trị liệu theo bài học: ${lessonTitle}`);
                }}
                className="w-full sm:w-auto py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wide shadow-md"
              >
                Đặt Lịch Trị Liệu Theo Bài Này
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
