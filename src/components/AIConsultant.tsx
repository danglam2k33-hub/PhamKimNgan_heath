import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, RefreshCw, AlertCircle, Calendar, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';
import { EXPERT_INFO } from '../data/expertData';

interface AIConsultantProps {
  onOpenBookingWithNote?: (note: string) => void;
  initialBodyZone?: string;
}

export const AIConsultant: React.FC<AIConsultantProps> = ({
  onOpenBookingWithNote,
  initialBodyZone
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'expert_ai',
      text: `Xin chào Anh/Chị! Tôi là Trợ Lý AI Chăm Sóc Sức Khỏe của Chuyên gia Máy Sinh Học Điện Từ PHẠM KIM NGÂN.\n\nAnh/Chị đang gặp tình trạng đau mỏi cổ vai gáy, thoát vị cột sống, mất ngủ hay tê bì tay chân? Hãy chia sẻ với tôi để nhận được phân tích kinh lạc và phác đồ tần số điện sinh học đề xuất nhé!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    "Tôi bị đau cổ vai gáy lan xuống cánh tay, ngủ hay chập chờn.",
    "Máy tần số sinh học công nghệ cao có an toàn không, có giống điện giật không?",
    "Bị thoát vị đĩa đệm thắt lưng L4-L5 trị liệu bao nhiêu buổi thì giảm đau?",
    "Chi phí 1 buổi khai thông kinh lạc là bao nhiêu?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialBodyZone) {
      const prompt = `Tôi muốn tư vấn phác đồ trị liệu điện sinh học cho vùng: ${initialBodyZone}`;
      handleSendMessage(prompt);
    }
  }, [initialBodyZone]);

  const handleSendMessage = async (customText?: string) => {
    const messageToSend = customText || inputText;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/consult', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: messageToSend,
          bodyZone: initialBodyZone
        })
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'expert_ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Consultation error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'expert_ai',
        text: 'Rất tiếc, hệ thống tư vấn đang bận. Anh/Chị có thể liên hệ trực tiếp Hotline/Zalo: 0988.168.899 của Chuyên gia Phạm Kim Ngân để được hỗ trợ tức thì!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-consultant" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Bot className="w-3.5 h-3.5 text-cyan-400" />
            <span>TRỢ LÝ CHẨN ĐOÁN AI PHẠM KIM NGÂN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tư Vấn Tần Số Sinh Học <span className="bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent">Trực Tuyên 24/7</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Ứng dụng trí tuệ nhân tạo Gemini kết hợp với 10+ năm kinh nghiệm trị liệu điện sinh học thực chiến của Chuyên gia Phạm Kim Ngân.
          </p>
        </div>

        {/* Chat Box Frame */}
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[580px] backdrop-blur-md">
          
          {/* Top Bar */}
          <div className="bg-slate-950 px-6 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-emerald-400 to-amber-300 flex-shrink-0 shadow">
                <img
                  src={EXPERT_INFO.avatarImage}
                  alt={`Trợ Lý AI Chuyên Gia ${EXPERT_INFO.name}`}
                  className="w-full h-full object-cover rounded-full filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950" />
              </div>
              <div>
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <span>Trợ Lý Chuyên Gia {EXPERT_INFO.name}</span>
                  <Sparkles className="w-3 h-3 text-amber-400" />
                </div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Sẵn sàng phản hồi tức thì</span>
                </div>
              </div>
            </div>

            <a
              href={`tel:${EXPERT_INFO.hotline.replace(/\./g, '')}`}
              className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
            >
              Hotline: {EXPERT_INFO.hotline}
            </a>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[88%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-cyan-950 border border-cyan-500/40 text-cyan-300'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                    }`}
                  >
                    {msg.text}
                  </div>

                  <div className={`text-[10px] text-slate-500 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 mr-auto max-w-[80%] items-center">
                <div className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-tl-none text-xs text-slate-400 italic flex items-center gap-2">
                  <span>Chuyên gia Phạm Kim Ngân đang suy ngẫm phác đồ cho bạn...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Sample Prompts */}
          <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 overflow-x-auto flex items-center gap-2 no-scrollbar">
            <span className="text-[10px] font-bold text-amber-400 uppercase flex-shrink-0 flex items-center gap-1">
              <MessageSquare className="w-3 h-3" /> Gợi ý câu hỏi:
            </span>
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 px-3 py-1.5 rounded-full border border-slate-800 whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Nhập triệu chứng đau mỏi hoặc thắc mắc của bạn..."
              disabled={isLoading}
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-amber-500/60 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputText.trim()}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Gửi</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
