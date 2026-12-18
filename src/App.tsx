/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ROUTES, PageRoute, ProjectItem, ServiceItem } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { AchievementsPage, MilestonePreview } from './pages/AchievementsPage';
import { WhatWeDo } from './components/home/WhatWeDo';
import { SelectedWork } from './components/home/SelectedWork';
import { HowWeWork } from './components/home/HowWeWork';
import { AboutSection } from './components/home/AboutSection';
import { ClosingCTA } from './components/home/ClosingCTA';

import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { ApproachPage } from './pages/ApproachPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

import { ProjectModal } from './components/modals/ProjectModal';
import { ServiceModal } from './components/modals/ServiceModal';
import { PrivacyModal } from './components/modals/PrivacyModal';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function parseRoute(): PageRoute {
  const hash = window.location.hash.slice(1).toLowerCase();
  return Object.hasOwn(ROUTES, hash) ? hash as PageRoute : 'home';
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseRoute);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const [interest, setInterest] = useState('');

  useEffect(() => {
    const handleHash = () => {
      const page = parseRoute();
      setCurrentPage(page);
      setSelectedProject(null);
      setSelectedService(null);
      setPrivacyModalOpen(false);
      if (page !== 'contact') setInterest('');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    document.title = currentPage === 'home'
      ? 'ALZA.Net IT Solutions — Practical Software Engineering & GovTech'
      : ROUTES[currentPage] + ' — ALZA.Net IT Solutions';
  }, [currentPage]);

  const handleNavigate = (page: PageRoute) => {
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreWork = () => {
    const workSection = document.getElementById('selected-work-section');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleNavigate('work');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#050506] text-[#0E0E10] dark:text-[#F5F5F7] transition-colors duration-300">
      {/* Top Bar Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Content Area with Smooth Route Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          >
            {currentPage === 'home' && (
              <>
                <Hero onNavigate={handleNavigate} onExploreWork={handleExploreWork} />
                <div id="selected-work-section" className="scroll-mt-18">
                  <SelectedWork onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
                </div>
                <WhatWeDo onNavigate={handleNavigate} onSelectService={setSelectedService} />
                <MilestonePreview onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
                <HowWeWork onNavigate={handleNavigate} />
                <AboutSection onNavigate={handleNavigate} />
                <ClosingCTA onNavigate={handleNavigate} />
              </>
            )}

            {currentPage === 'services' && (
              <ServicesPage
                onNavigate={handleNavigate}
                onSelectService={setSelectedService}
              />
            )}

            {currentPage === 'work' && (
              <WorkPage
                onNavigate={handleNavigate}
                onSelectProject={setSelectedProject}
              />
            )}

            {currentPage === 'achievements' && (
              <AchievementsPage onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
            )}

            {currentPage === 'approach' && <ApproachPage onNavigate={handleNavigate} />}

            {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

            {currentPage === 'contact' && (
              <ContactPage initialInterest={interest} onOpenPrivacy={() => setPrivacyModalOpen(true)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
      />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={() => handleNavigate('contact')}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={() => {
          setInterest(selectedService?.title ?? '');
          handleNavigate('contact');
        }}
      />

      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </MotionConfig>
  );
}
