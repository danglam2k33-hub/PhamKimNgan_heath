import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Copy, Sparkles, ShieldCheck, MapPin } from 'lucide-react';
import { SERVICES, EXPERT_INFO } from '../data/expertData';
import { Appointment } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  initialNote?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
  initialNote
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedServiceId || SERVICES[0].id
  );
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState<string>('09:00 - 10:00');
  const [symptomNotes, setSymptomNotes] = useState<string>(initialNote || '');

  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
    }
    if (initialNote) {
      setSymptomNotes(initialNote);
    }
    // Set default tomorrow date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setPreferredDate(tomorrow.toISOString().split('T')[0]);
  }, [preselectedServiceId, initialNote]);

  if (!isOpen) return null;

  const timeSlots = [
    '08:30 - 09:30',
    '09:30 - 10:30',
    '10:30 - 11:30',
    '14:00 - 15:00',
    '15:30 - 16:30',
    '17:00 - 18:00',
    '18:30 - 19:30'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !preferredDate) return;

    const matchedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
    const code = `PAD-${Math.floor(1000 + Math.random() * 9000)}-PKN`;

    const newBooking: Appointment = {
      id: `app-${Date.now()}`,
      bookingCode: code,
      fullName,
      phone,
      email,
      serviceId: matchedService.id,
      serviceTitle: matchedService.title,
      preferredDate,
      preferredTime,
      symptomNotes,
      status: 'Xác nhận ngay',
      createdAt: new Date().toLocaleDateString('vi-VN')
    };

    setConfirmedBooking(newBooking);
  };

  const handleCopyCode = () => {
    if (!confirmedBooking) return;
    navigator.clipboard.writeText(confirmedBooking.bookingCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-slate-100">
              {confirmedBooking ? 'Phiếu Xác Nhận Lịch Tư Vấn' : 'Đặt Lịch Tư Vấn & Trị Liệu 1:1'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!confirmedBooking ? (
            /* Step 1: Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Service Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Chọn Liệu Trình / Khóa Học:
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-400" /> Họ và Tên (*)
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-400" /> Số Điện Thoại (*)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912.345.678"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Ngày Đặt Khám (*)
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" /> Khung Giờ MONG MUỐN
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Symptom Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-slate-400" /> Mô Tả Triệu Chứng Đau Mỏi (Nếu có)
                </label>
                <textarea
                  rows={2}
                  value={symptomNotes}
                  onChange={(e) => setSymptomNotes(e.target.value)}
                  placeholder="Ví dụ: Đau mỏi cổ vai gáy 1 năm, hay bị đau đầu buổi tối..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 cursor-pointer transition-all"
                >
                  Xác Nhận Đặt Lịch Trị Liệu Ngay
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Bảo mật thông tin khách hàng tuyệt đối</span>
              </div>

            </form>
          ) : (
            /* Step 2: Instant Receipt Confirmation */
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-xl font-extrabold text-slate-100">
                  ĐẶT LỊCH THÀNH CÔNG!
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  Cảm ơn <strong className="text-amber-300">{confirmedBooking.fullName}</strong>. Trợ lý Chuyên gia Phạm Kim Ngân đã tiếp nhận thông tin và sẵn sàng đón tiếp.
                </p>
              </div>

              {/* Receipt Box */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-left space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Mã Đặt Lịch:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-300 font-bold text-sm">
                      {confirmedBooking.bookingCode}
                    </span>
                    <button
                      onClick={handleCopyCode}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-200"
                    >
                      {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-300">
                  <div>
                    <span className="text-slate-500 block text-[10px]">LIỆU TRÌNH:</span>
                    <span className="font-semibold text-slate-200">{confirmedBooking.serviceTitle}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">THỜI GIAN:</span>
                    <span className="font-semibold text-cyan-300">{confirmedBooking.preferredDate} ({confirmedBooking.preferredTime})</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-start gap-2 text-[11px] text-slate-400">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{EXPERT_INFO.address}</span>
                </div>
              </div>

              {/* Action */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://zalo.me/${EXPERT_INFO.zaloPhone.replace(/\./g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  Gửi Mã Qua Zalo Cho Chuyên Gia
                </a>
                <button
                  onClick={onClose}
                  className="py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs cursor-pointer"
                >
                  Hoàn Tất
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
