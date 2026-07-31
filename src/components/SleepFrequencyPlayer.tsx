import React, { useState, useEffect, useRef } from 'react';
import { Moon, Volume2, VolumeX, Play, Square, Clock, Sparkles, Zap, ShieldCheck, HeartPulse, Info, Headphones, Radio } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export interface FrequencyPreset {
  id: string;
  name: string;
  category: string;
  carrierFreq: number; // Main tone e.g., 432Hz
  binauralFreq: number; // Beat difference e.g., 3Hz Delta
  waveType: string;
  description: string;
  benefits: string[];
  recommendedDuration: string;
  iconColor: string;
}

export const SLEEP_FREQUENCIES: FrequencyPreset[] = [
  {
    id: "delta-3hz",
    name: "3.0 Hz Delta - Tần Số Ngủ Sâu & Phục Hồi Tế Bào",
    category: "Sóng Não Ngủ Sâu",
    carrierFreq: 432,
    binauralFreq: 3.0,
    waveType: "Delta Wave",
    description: "Sóng Delta tần số 3.0 Hz kết hợp sóng gốc 432 Hz giúp bộ não nhanh chóng giải phóng melatonin tự nhiên, đưa cơ thể vào trạng thái ngủ sâu giấc và kích hoạt cơ chế tự sửa chữa màng tế bào.",
    benefits: [
      "Đi vào giấc ngủ sâu nhanh chóng sau 10-15 phút",
      "Kích thích tuyến yên tiết ra hormone tăng trưởng HGH phục hồi mô cơ",
      "Xả hoàn toàn căng thẳng mệt mỏi tích tụ cả ngày"
    ],
    recommendedDuration: "30 - 45 Phút trước khi ngủ",
    iconColor: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10"
  },
  {
    id: "theta-6hz",
    name: "6.0 Hz Theta - Tần Số Thiền Định & An Thần Kinh Lạc",
    category: "Thả Lỏng & Thiền Định",
    carrierFreq: 528,
    binauralFreq: 6.0,
    waveType: "Theta Wave",
    description: "Sóng Theta 6.0 Hz kết hợp tần số 528 Hz (Tần số sửa chữa DNA). Giảm xung thần kinh quá tải ở vùng vỏ não, xoa dịu triệu chứng suy nhược thần kinh và đau đầu mãn tính.",
    benefits: [
      "Làm dịu hệ thần kinh thực vật đang bị quá tải",
      "Giảm nhịp tim và huyết áp về chỉ số sinh học an toàn",
      "Chuẩn bị tâm trí thả lỏng hoàn toàn trước giờ đi ngủ"
    ],
    recommendedDuration: "20 - 30 Phút",
    iconColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10"
  },
  {
    id: "schumann-783hz",
    name: "7.83 Hz - Cộng Hưởng Schumann (Nhịp Trái Đất)",
    category: "Cân Bằng Sinh Học",
    carrierFreq: 432,
    binauralFreq: 7.83,
    waveType: "Schumann Resonance",
    description: "Tần số cộng hưởng từ trường tự nhiên của Trái Đất (7.83 Hz). Giúp đồng bộ hóa điện thế tế bào cơ thể với môi trường, cân bằng âm dương và xả độc năng lượng tiêu cực.",
    benefits: [
      "Tái lập điện thế màng tế bào chuẩn 70mV - 90mV",
      "Giảm chứng giật mình, mộng mị và gián đoạn giấc ngủ nửa đêm",
      "Tăng cường sức đề kháng tự nhiên của cơ thể"
    ],
    recommendedDuration: "30 - 60 Phút",
    iconColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
  },
  {
    id: "freq-174hz",
    name: "174 Hz - Tần Số Xả Đau Mỏi Vai Gáy & Cơ Thể",
    category: "Giảm Đau & Giãn Cơ",
    carrierFreq: 174,
    binauralFreq: 2.5,
    waveType: "Solfeggio 174Hz",
    description: "Tần số Solfeggio 174 Hz như một liều thuốc an thần sinh học tự nhiên, trực tiếp xoa dịu các rễ thần kinh bị chèn ép vùng đốt sống cổ C1-C7 và thắt lưng L1-L5.",
    benefits: [
      "Xả co thắt các bó cơ tầng sâu vùng vai gáy",
      "Giảm cảm giác tê rần và đau nhức xương khớp ban đêm",
      "Giúp cơ thể thư giãn không bị giật cơ khi nằm"
    ],
    recommendedDuration: "20 - 45 Phút",
    iconColor: "text-amber-400 border-amber-500/30 bg-amber-500/10"
  }
];

export const SleepFrequencyPlayer: React.FC = () => {
  const [selectedFreq, setSelectedFreq] = useState<FrequencyPreset>(SLEEP_FREQUENCIES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.3); // 30% default volume
  const [timerMinutes, setTimerMinutes] = useState<number>(30); // 30 mins
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);

  // Web Audio API refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const leftOscRef = useRef<OscillatorNode | null>(null);
  const rightOscRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Audio Context & Oscillators for Binaural Beats
  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;

      // Master Gain
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.connect(ctx.destination);
      gainNodeRef.current = gainNode;

      // Stereo Merger for Binaural effect (Left ear: carrier, Right ear: carrier + binauralFreq)
      const merger = ctx.createChannelMerger(2);
      merger.connect(gainNode);

      // Left Channel Oscillator
      const leftOsc = ctx.createOscillator();
      leftOsc.type = 'sine';
      leftOsc.frequency.setValueAtTime(selectedFreq.carrierFreq, ctx.currentTime);
      leftOsc.connect(merger, 0, 0); // Left channel

      // Right Channel Oscillator
      const rightOsc = ctx.createOscillator();
      rightOsc.type = 'sine';
      rightOsc.frequency.setValueAtTime(selectedFreq.carrierFreq + selectedFreq.binauralFreq, ctx.currentTime);
      rightOsc.connect(merger, 0, 1); // Right channel

      leftOsc.start();
      rightOsc.start();

      leftOscRef.current = leftOsc;
      rightOscRef.current = rightOsc;

      setIsPlaying(true);

      // Start countdown timer if specified
      if (timerMinutes > 0) {
        setTimeRemaining(timerMinutes * 60);
      } else {
        setTimeRemaining(null);
      }
    } catch (e) {
      console.error('Web Audio API error:', e);
    }
  };

  const stopAudio = () => {
    if (leftOscRef.current) {
      try { leftOscRef.current.stop(); } catch { /* ignore */ }
      leftOscRef.current.disconnect();
      leftOscRef.current = null;
    }
    if (rightOscRef.current) {
      try { rightOscRef.current.stop(); } catch { /* ignore */ }
      rightOscRef.current.disconnect();
      rightOscRef.current = null;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.disconnect();
      gainNodeRef.current = null;
    }
    setIsPlaying(false);
    setTimeRemaining(null);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  // Update volume in real-time
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Update frequency if changed while playing
  useEffect(() => {
    if (isPlaying) {
      stopAudio();
      setTimeout(() => {
        startAudio();
      }, 100);
    }
  }, [selectedFreq]);

  // Handle countdown timer
  useEffect(() => {
    if (isPlaying && timeRemaining !== null) {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev === null || prev <= 1) {
            stopAudio();
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (!isPlaying && timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isPlaying, timeRemaining]);

  // Clean up audio context on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section id="sleep-frequency" className="py-20 bg-slate-950 text-slate-100 relative overflow-hidden border-t border-slate-800">
      
      {/* Background Decorative Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide">
            <Moon className="w-3.5 h-3.5 text-indigo-400" />
            <span>TẦN SỐ NĂNG LƯỢNG NGỦ NGON & AN THẦN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Trình Phát <span className="bg-gradient-to-r from-indigo-300 via-amber-300 to-cyan-300 bg-clip-text text-transparent">Tần Số Điện Sinh Học Ngủ Sâu</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Kết hợp giữa khoa học sóng não Binaural Beats, tần số Solfeggio 432Hz/528Hz và phác đồ thư giãn kinh lạc của Chuyên gia Phạm Kim Ngân giúp bạn chìm vào giấc ngủ sâu tự nhiên.
          </p>
        </div>

        {/* Audio Player Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Console Player Controls (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            
            {/* Visualizer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl ${selectedFreq.iconColor}`}>
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-indigo-300 block">
                    Đang Chọn Tần Số:
                  </span>
                  <h3 className="text-sm font-bold text-slate-100">
                    {selectedFreq.waveType} ({selectedFreq.carrierFreq}Hz + {selectedFreq.binauralFreq}Hz)
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                <Headphones className="w-3.5 h-3.5" />
                <span>Nên Đeo Tai Nghe</span>
              </div>
            </div>

            {/* Pulsating Wave Dynamic Visualizer Canvas */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-2xl h-36 flex flex-col items-center justify-center relative overflow-hidden p-4">
              {isPlaying ? (
                <div className="flex items-center gap-1.5 h-16">
                  {[40, 75, 50, 90, 60, 100, 45, 80, 65, 95, 55, 85, 40].map((h, idx) => (
                    <div
                      key={idx}
                      className="w-1.5 bg-gradient-to-t from-indigo-500 via-amber-400 to-cyan-400 rounded-full animate-pulse"
                      style={{
                        height: `${h}%`,
                        animationDuration: `${0.6 + (idx % 4) * 0.2}s`
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center space-y-2 text-slate-500">
                  <Moon className="w-8 h-8 mx-auto text-slate-600 animate-bounce" />
                  <p className="text-xs font-mono">Nhấn "Phát Tần Số" để bắt đầu phát sóng sinh học</p>
                </div>
              )}

              {/* Timer status badge overlay */}
              {isPlaying && timeRemaining !== null && (
                <div className="absolute bottom-2 right-3 bg-slate-900/90 text-amber-300 text-[11px] font-mono border border-amber-500/30 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>Tắt sau: {formatTime(timeRemaining)}</span>
                </div>
              )}
            </div>

            {/* Play & Pause Main Action */}
            <div className="space-y-4">
              <button
                onClick={togglePlay}
                className={`w-full py-4 px-6 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xl ${
                  isPlaying
                    ? 'bg-rose-500/20 border-2 border-rose-500/60 text-rose-300 hover:bg-rose-500/30'
                    : 'bg-gradient-to-r from-amber-500 via-amber-600 to-indigo-600 text-slate-950 hover:brightness-110 shadow-amber-500/20'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-5 h-5 fill-rose-300" />
                    <span>Dừng Phát Tần Số Ngủ Ngon</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-slate-950" />
                    <span>Phát Tần Số Ngủ Ngon Ngay</span>
                  </>
                )}
              </button>

              {/* Volume & Timer Controls */}
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                {/* Volume slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-1 font-semibold">
                      {volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
                      Âm Lượng:
                    </span>
                    <span className="font-mono text-slate-200">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                </div>

                {/* Sleep Timer Preset */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> Hen Giờ Tắt:
                    </span>
                  </div>
                  <select
                    value={timerMinutes}
                    onChange={(e) => setTimerMinutes(parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none"
                  >
                    <option value={15}>15 Phút</option>
                    <option value={30}>30 Phút (Khuyên dùng)</option>
                    <option value={45}>45 Phút</option>
                    <option value={60}>60 Phút</option>
                    <option value={0}>Liên tục (Không hẹn giờ)</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Instructions box */}
            <div className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 flex items-start gap-2">
              <Info className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Mẹo Chuyên Gia:</strong> Đeo tai nghe chụp tai stereo hoặc tai nghe nhét tai để trải nghiệm trọn vẹn hiệu ứng sóng não Binaural Beats kép (tai trái nhận 432Hz, tai phải nhận 435Hz để não bộ tự đồng bộ sóng Delta 3Hz).
              </span>
            </div>

          </div>

          {/* Right Presets Selector Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Danh Mục Các Tần Số Điện Sinh Học Đặc Trị:</span>
            </div>

            <div className="space-y-3">
              {SLEEP_FREQUENCIES.map((item) => {
                const isSelected = selectedFreq.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedFreq(item)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start gap-4 ${
                      isSelected
                        ? 'bg-slate-900 border-amber-400/80 shadow-lg shadow-amber-500/10'
                        : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    {/* Icon Badge */}
                    <div className={`p-3 rounded-xl flex-shrink-0 ${item.iconColor}`}>
                      <Zap className="w-5 h-5" />
                    </div>

                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-300 uppercase font-mono">
                          {item.category}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {item.recommendedDuration}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                        {item.name}
                        {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
                      </h4>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="grid sm:grid-cols-2 gap-1.5 pt-1 text-[11px] text-slate-300">
                        {item.benefits.map((b, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-slate-300">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Combination Therapy Advice Note */}
            <div className="p-5 bg-gradient-to-r from-slate-900 to-indigo-950/80 rounded-2xl border border-indigo-500/30 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <HeartPulse className="w-4 h-4 text-rose-400" />
                <span>Lời Khuyên Từ Chuyên Gia {EXPERT_INFO.name}:</span>
              </div>
              <p className="leading-relaxed">
                "Nếu bạn bị mất ngủ mãn tính trên 6 tháng, việc kết hợp <strong>1 buổi Trị Liệu Khai Thông Kinh Lạc Tần Số Sinh Học</strong> tại trung tâm cùng thói quen <strong>nghe tần số 3.0Hz Delta 20 phút trước khi ngủ</strong> tại nhà sẽ mang lại hiệu quả phục hồi giấc ngủ tự nhiên lên tới 95% mà không cần lạm dụng thuốc an thần."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
