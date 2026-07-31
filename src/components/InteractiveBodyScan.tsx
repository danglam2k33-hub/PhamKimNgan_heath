import React, { useState } from 'react';
import { Activity, Zap, CheckCircle2, AlertTriangle, ArrowRight, Stethoscope, Sparkles } from 'lucide-react';
import { BODY_ZONES } from '../data/expertData';
import { BodyZone } from '../types';

interface InteractiveBodyScanProps {
  onSelectZoneForBooking: (zoneVnName: string) => void;
  onSelectZoneForAi: (zoneVnName: string) => void;
}

export const InteractiveBodyScan: React.FC<InteractiveBodyScanProps> = ({
  onSelectZoneForBooking,
  onSelectZoneForAi
}) => {
  const [selectedZone, setSelectedZone] = useState<BodyZone>(BODY_ZONES[0]);
  const [userSeverity, setUserSeverity] = useState<'nhẹ' | 'vừa' | 'nặng'>('vừa');

  return (
    <section id="scan" className="py-20 bg-slate-900/90 border-t border-slate-800 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Activity className="w-3.5 h-3.5" />
            <span>MÔ PHỎNG CHẨN ĐOÁN NĂNG LƯỢNG KINAH LẠC</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Kiểm Tra Điểm Nghẽn Kinh Lạc <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">Cơ Thể Bạn</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Chọn vùng cơ thể đang gặp đau mỏi để xem bản đồ kinh lạc, mức tắc nghẽn điện thế và phác đồ tần số điện sinh học đề xuất từ Chuyên gia Phạm Kim Ngân.
          </p>
        </div>

        {/* Diagnostic Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Human Body Diagram & Zone Buttons */}
          <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                1. Chọn Vùng Cơ Thể Cần Chẩn Đoán
              </span>
              <span className="text-[11px] text-amber-400 font-mono">Chạm vào vùng bên dưới</span>
            </div>

            {/* Zone Buttons List */}
            <div className="space-y-2">
              {BODY_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZone.id;
                return (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-950/60 to-slate-900 border-amber-400 shadow-md shadow-amber-500/10'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}>
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className={`text-xs font-bold ${isSelected ? 'text-amber-300' : 'text-slate-200'}`}>
                          {zone.vnName}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {zone.meridians.join(', ')}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        zone.impedanceLevel === 'Tắc nghẽn nặng'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {zone.impedanceLevel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Severity selector */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <label className="text-xs text-slate-300 font-semibold block">
                2. Mức Độ Đau Mỏi Của Bạn:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['nhẹ', 'vừa', 'nặng'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setUserSeverity(lvl)}
                    className={`py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all cursor-pointer ${
                      userSeverity === lvl
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    Mức {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Diagnostic Result Sheet */}
          <div className="lg:col-span-7 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-amber-500/30 space-y-6 shadow-xl relative overflow-hidden">
            
            {/* Top Bar of Result Sheet */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <div className="text-[11px] text-amber-400 font-mono uppercase tracking-widest">
                  Phân Tích Tần Số Sinh Học & Kinh Lạc
                </div>
                <h3 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
                  <span>{selectedZone.vnName}</span>
                  <span className="text-xs font-normal text-slate-400">({selectedZone.name})</span>
                </h3>
              </div>

              <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-right">
                <div className="text-[10px] text-slate-400">Tần Số Đề Xuất</div>
                <div className="text-xs font-mono font-bold text-cyan-300">
                  {selectedZone.recommendedFrequency}
                </div>
              </div>
            </div>

            {/* Description & Meridians */}
            <div className="space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                {selectedZone.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-amber-300 uppercase">
                    Đường Kinh Mạch Đi Qua
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {selectedZone.meridians.map((m, idx) => (
                      <span key={idx} className="bg-amber-500/10 text-amber-200 text-[11px] px-2 py-0.5 rounded border border-amber-500/20">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-cyan-300 uppercase">
                    Huyệt Đạo Trọng Tâm
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {selectedZone.keyAcupoints.map((ap, idx) => (
                      <span key={idx} className="bg-cyan-500/10 text-cyan-200 text-[11px] px-2 py-0.5 rounded border border-cyan-500/20">
                        {ap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Common Symptoms List */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Biểu Hiện Tắc Nghẽn Thường Gặp Vùng Này</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {selectedZone.commonSymptoms.map((symp, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{symp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technique Notes */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-amber-950/30 border border-cyan-500/30 space-y-1">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Phác Đồ Kỹ Thuật Tần Số Phạm Kim Ngân:</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {selectedZone.techniqueNotes} ({userSeverity === 'nặng' ? 'Khuyên dùng liệu trình 5-7 buổi kết hợp châm điện thảo dược.' : 'Phù hợp trải nghiệm ngay buổi đầu 60 phút.'})
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onSelectZoneForBooking(selectedZone.vnName)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 cursor-pointer"
              >
                <span>Đặt Lịch Trị Liệu Vùng {selectedZone.vnName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectZoneForAi(selectedZone.vnName)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 text-xs font-semibold cursor-pointer"
              >
                <Stethoscope className="w-4 h-4 text-cyan-400" />
                <span>Hỏi Trợ Lý AI Về Vùng Này</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
