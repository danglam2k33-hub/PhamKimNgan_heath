import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ExpertProfile } from './components/ExpertProfile';
import { BioTechnologySection } from './components/BioTechnologySection';
import { SleepFrequencyPlayer } from './components/SleepFrequencyPlayer';
import { CurriculumSection } from './components/CurriculumSection';
import { InteractiveBodyScan } from './components/InteractiveBodyScan';
import { AIConsultant } from './components/AIConsultant';
import { ServicesSection } from './components/ServicesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { PhucAnDuongBanner } from './components/PhucAnDuongBanner';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [bookingNote, setBookingNote] = useState<string | undefined>(undefined);
  const [aiSelectedZone, setAiSelectedZone] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string, note?: string) => {
    setBookingServiceId(serviceId);
    setBookingNote(note);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectZoneForBooking = (zoneVnName: string) => {
    handleOpenBooking(undefined, `Cần kiểm tra trị liệu vùng kinh lạc: ${zoneVnName}`);
  };

  const handleSelectZoneForAi = (zoneVnName: string) => {
    setAiSelectedZone(zoneVnName);
    scrollToSection('ai-consultant');
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Fixed Header Navigation */}
      <Header
        onOpenBooking={handleOpenBooking}
        onNavigateToAi={() => scrollToSection('ai-consultant')}
        onNavigateToScan={() => scrollToSection('scan')}
      />

      {/* Main Content Area */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onStartScan={() => scrollToSection('scan')}
          onOpenAiChat={() => scrollToSection('ai-consultant')}
        />

        {/* Phuc An Duong Therapy Banner Poster */}
        <PhucAnDuongBanner onOpenBooking={handleOpenBooking} />

        {/* Expert Pham Kim Ngan Profile */}
        <ExpertProfile />

        {/* High-Tech Bio-Electromagnetic Frequency Technology Overview */}
        <BioTechnologySection />

        {/* Ambient Bio-Electric Sleep Frequencies Generator */}
        <SleepFrequencyPlayer />

        {/* Clinical Curriculum & Frequency Protocols */}
        <CurriculumSection
          onOpenBooking={handleOpenBooking}
          onConsultAi={(promptText) => {
            scrollToSection('ai-consultant');
          }}
        />

        {/* Interactive Body Meridian Energy Diagnostic Tool */}
        <InteractiveBodyScan
          onSelectZoneForBooking={handleSelectZoneForBooking}
          onSelectZoneForAi={handleSelectZoneForAi}
        />

        {/* Gemini AI Consultation Engine */}
        <AIConsultant
          onOpenBookingWithNote={(note) => handleOpenBooking(undefined, note)}
          initialBodyZone={aiSelectedZone}
        />

        {/* Therapeutic Services & Spa Transfer Training Menu */}
        <ServicesSection onOpenBooking={handleOpenBooking} />

        {/* Client Testimonials & Recovery Stories */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Footer with Contact Details & Floating Quick Action Buttons */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedServiceId={bookingServiceId}
        initialNote={bookingNote}
      />

    </div>
  );
}
