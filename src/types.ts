export interface BodyZone {
  id: string;
  name: string;
  vnName: string;
  description: string;
  meridians: string[];
  commonSymptoms: string[];
  impedanceLevel: 'Thấp' | 'Trung bình' | 'Tắc nghẽn nặng';
  recommendedFrequency: string; // e.g., "15Hz - 25Hz"
  keyAcupoints: string[];
  techniqueNotes: string;
  icon: string;
  coordinates: { x: number; y: number }; // percentage position on human body diagram
}

export interface TherapyService {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  originalPrice?: string;
  description: string;
  benefits: string[];
  category: 'Trị Liệu Dưỡng Sinh' | 'Phục Hồi Chuyên Sâu' | 'Đào Tạo Chuyển Giao';
  popular?: boolean;
  tag?: string;
}

export interface Appointment {
  id: string;
  bookingCode: string;
  fullName: string;
  phone: string;
  email?: string;
  serviceId: string;
  serviceTitle: string;
  preferredDate: string;
  preferredTime: string;
  symptomNotes: string;
  status: 'Xác nhận ngay' | 'Đã nhắc lịch' | 'Hoàn thành';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'expert_ai';
  text: string;
  timestamp: string;
  bodyZone?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  age: number;
  location: string;
  symptom: string;
  improvement: string;
  sessionCount: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'An Toàn & Cơ Chế' | 'Quy Trình Trị Liệu' | 'Đào Tạo & Chuyển Giao';
}
