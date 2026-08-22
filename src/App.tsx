/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { RecentWorkSection } from './components/RecentWorkSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { QuoteModal } from './components/QuoteModal';
import { CostEstimatorModal } from './components/CostEstimatorModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Project, ServiceItem } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isEstimatorModalOpen, setIsEstimatorModalOpen] = useState(false);
  const [activeFormService, setActiveFormService] = useState<string>('Gate & Grill Fabrication');
  const [quotePrefillProject, setQuotePrefillProject] = useState<string | undefined>(undefined);

  const handleOpenQuoteWithService = (serviceTitle: string) => {
    setActiveFormService(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestProjectQuote = (project: Project) => {
    setQuotePrefillProject(project.title);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0e0e11] text-[#e4e4e7] font-body selection:bg-[#ea580c] selection:text-white flex flex-col justify-between">
      {/* Navigation Bar */}
      <Navbar
        onOpenQuoteModal={() => {
          setQuotePrefillProject(undefined);
          setIsQuoteModalOpen(true);
        }}
        onOpenEstimatorModal={() => setIsEstimatorModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section with Top Headline, Welder Image & 3 Service Cards */}
        <HeroSection
          onSelectService={(service) => setSelectedService(service)}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* 2. About Us Section with Workshop Image & History */}
        <AboutSection />

        {/* 3. Our Recent Work Section with 3 Project Cards & View Project Modals */}
        <RecentWorkSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 4. Why Choose Us Section with 4 Value Pillars */}
        <WhyChooseUsSection />

        {/* 5. Contact Us & Request A Free Quote Section */}
        <ContactSection
          initialService={activeFormService}
          onOpenEstimatorModal={() => setIsEstimatorModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals & Floating Tools */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestProjectQuote}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectForQuote={handleOpenQuoteWithService}
      />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        defaultService={activeFormService}
        defaultProjectTitle={quotePrefillProject}
      />

      <CostEstimatorModal
        isOpen={isEstimatorModalOpen}
        onClose={() => setIsEstimatorModalOpen(false)}
      />

      <FloatingWhatsApp />
    </div>
  );
}
