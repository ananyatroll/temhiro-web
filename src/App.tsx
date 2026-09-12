import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Timer,
  Layers,
  Apple,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Award,
  BookMarked,
  Download,
  ExternalLink,
  FileText
} from 'lucide-react';

export default function App() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeDocModal, setActiveDocModal] = useState<'privacy' | 'terms' | 'eula' | null>(null);

  // Exact 7 transparent PNG images from the updated "slideshow section"
  const slideshowImages = [
    "/slideshow_section/screenshot-15-removebg-preview.png",
    "/slideshow_section/screenshot-16-removebg-preview.png",
    "/slideshow_section/screenshot-17-removebg-preview.png",
    "/slideshow_section/screenshot-18-removebg-preview.png",
    "/slideshow_section/screenshot-19-removebg-preview.png",
    "/slideshow_section/screenshot-20-removebg-preview.png",
    "/slideshow_section/Gemini_Generated_Image_s5p7jfs5p7jfs5p7-removebg-preview.png"
  ];

  // Auto-slideshow for the 7 transparent images in Hero Section (Seamless blend into light background)
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Auto-carousel timer for features slideshow (one at a time)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      id: 0,
      title: "Grade 9–12 Digital Textbooks & Chapter Summaries",
      desc: "Complete Ethiopian Ministry of Education curriculum textbooks with unit search, syllabus outlines, key concept summaries, and zero data offline reading.",
      icon: BookOpen,
      image: "/screenshots/screenshot-5.png"
    },
    {
      id: 1,
      title: "EUEE & Matric Timed Exam Simulator",
      desc: "Practice real national entrance exam questions under timed pressure with live countdown timers, automated score calculation, and step-by-step answer rationales.",
      icon: Timer,
      image: "/screenshots/screenshot-7.png"
    },
    {
      id: 2,
      title: "Spaced Repetition Active Recall Flashcards",
      desc: "Smart active recall flashcard decks with Leitner spaced repetition algorithms engineered for rapid Biology, Civics, History, and Chemistry memory retention.",
      icon: Layers,
      image: "/screenshots/screenshot-8.png"
    },
    {
      id: 3,
      title: "Freshman University Course Modules",
      desc: "Curated study guides, lecture summaries, and past semester exams for higher education Year 1 courses including Communicative English, Applied Calculus, and Logic.",
      icon: GraduationCap,
      image: "/screenshots/screenshot-3.png"
    },
    {
      id: 4,
      title: "AAU UAT Entrance Test Prep",
      desc: "Elite preparation suite for Addis Ababa University Undergraduate Admission Test featuring verbal reasoning, speed math, and analytical logic banks.",
      icon: BookMarked,
      image: "/screenshots/screenshot-4.png"
    },
    {
      id: 5,
      title: "Department Exit Exam Qualification",
      desc: "Comprehensive review banks for Engineering, Medicine & Health Sciences, and Business department exit qualification exams.",
      icon: Award,
      image: "/screenshots/screenshot-14.png"
    }
  ];

  const faqs = [
    {
      q: "Does ተምህሮ work completely offline?",
      a: "Yes! Once you install ተምህሮ, all textbooks, past exam questions, unit notes, and flashcard sets operate 100% offline without requiring an active internet connection."
    },
    {
      q: "How do I download the app on my Android device?",
      a: "Click the 'Get App' or 'Google Play' button to open our official Play Store application page."
    },
    {
      q: "When will the iOS version be available?",
      a: "The iOS version for iPhone users is currently in development and marked as 'Coming Soon'."
    },
    {
      q: "Which programs are included inside ተምህሮ?",
      a: "ተምህሮ includes Grade 9–12 EUEE Prep, Freshman University courses, AAU UAT Entrance prep, and Department Exit Exam qualification modules."
    }
  ];

  const legalDocs = {
    privacy: {
      title: "Privacy Policy",
      content: `Last Updated: September 2026\n\nተምህሮ ("Temhiro Educational Ecosystem") is committed to protecting your privacy. This policy explains how we process data:\n\n1. Offline Data Storage: All user progress, flashcard retention scores, and chapter readings are stored 100% locally on your mobile device inside encrypted SQLite storage.\n2. Personal Information: We do not collect or sell your personal details to third parties.\n3. Analytics & Telemetry: Minimal anonymous crash report logs may be collected to improve app stability when an internet connection is available.`
    },
    terms: {
      title: "Terms of Service",
      content: `Last Updated: September 2026\n\nWelcome to ተምህሮ. By using our application, you agree to these terms:\n\n1. Intellectual Property: Digital textbooks, syllabus summaries, and question banks are provided for personal educational candidate preparation.\n2. License Use: The app grants you a personal, non-transferable, non-exclusive license to use the study materials offline.\n3. Activation & Codes: Purchased redeem codes (via CBE/Telebirr verification) are bound to your account and device.`
    },
    eula: {
      title: "End User License Agreement (EULA)",
      content: `Last Updated: September 2026\n\n1. End-User License: This EULA governs your use of the ተምህሮ mobile software application. By downloading the software, you accept these license terms.\n2. Restrictions: You may not reverse engineer, decompile, or redistribute the proprietary exam engine software.\n3. Compliance: All curriculum materials conform strictly to FDRE Ministry of Education public educational blueprints.`
    }
  };

  return (
    <div class="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white overflow-x-hidden antialiased">
      
      {/* SECTION 1: MINIMAL CLEAN HEADER WITH SOCIAL LINKS & TEXTLESS LOGO */}
      <header class="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-md">
        <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Only - Pure Image Image with no white container/box */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            class="w-12 h-12 flex items-center justify-center cursor-pointer"
          >
            <img src="/backgroundless.png" alt="Temhiro Logo" class="w-full h-full object-contain" />
          </motion.div>

          {/* Top Bar Navigation & Actions */}
          <div class="flex items-center space-x-6">
            
            {/* Top Navigation Links */}
            <div class="hidden sm:flex items-center space-x-6 text-sm font-medium text-slate-300">
              <a href="#features" class="hover:text-emerald-400 transition-colors">Features</a>
              <a href="#faq" class="hover:text-emerald-400 transition-colors">FAQ</a>
              <a 
                href="#docs" 
                onClick={(e) => {
                  // If external docs link is provided or trigger legal docs
                  setActiveDocModal('terms');
                }}
                class="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold flex items-center space-x-1 cursor-pointer"
                title="Documentation & Guides"
              >
                <span>Docs</span>
                <ExternalLink class="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Social Media Icons (TikTok, Instagram, Facebook, X / Twitter) */}
            <div class="hidden md:flex items-center space-x-4 text-slate-400">
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" class="hover:text-white transition-colors" title="TikTok">
                <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-1.37V9.12a6.32 6.32 0 0 0-5.76 6.3 6.34 6.34 0 0 0 10.86 4.43V11.8a8.16 8.16 0 0 0 5.01 1.7V10a4.85 4.85 0 0 1-3.72-3.31z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noreferrer" class="hover:text-white transition-colors" title="Instagram">
                <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noreferrer" class="hover:text-white transition-colors" title="Facebook">
                <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* X / Twitter */}
              <a href="https://x.com" target="_blank" rel="noreferrer" class="hover:text-white transition-colors" title="X (Twitter)">
                <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>

            {/* Top Bar Action Button - Links to external Play Store app link */}
            <motion.a 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              class="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs tracking-wide shadow-sm transition-all flex items-center space-x-2"
            >
              <span>Get App</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </motion.a>

          </div>

        </div>
      </header>

      {/* SECTION 2: CLEAN LIGHT HERO */}
      <section id="hero" class="py-20 px-6 max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Left Content */}
          <div class="lg:col-span-6 text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring', bounce: 0 }}
              class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-6"
            >
              Master Your Exams <br />
              <span class="text-emerald-600">With ተምህሮ</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, type: 'spring', bounce: 0 }}
              class="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed mb-10 font-normal"
            >
              Access Ethiopian Ministry of Education textbooks, national exam questions, active recall flashcards, and high-yield notes — built for offline mobile learning.
            </motion.p>

            {/* Store Download Buttons (Fully Optimized Official Logos) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, type: 'spring', bounce: 0 }}
              class="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6"
            >
              {/* Google Play Button */}
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://play.google.com/store" 
                target="_blank"
                rel="noreferrer"
                class="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white flex items-center space-x-4 shadow-lg shadow-emerald-600/20 transition-all border border-emerald-500/30"
              >
                <div class="w-8 h-8 flex items-center justify-center">
                  <svg viewBox="0 0 512 512" class="w-7 h-7">
                    <path fill="#00E676" d="M49.7 20.3C38.6 31.4 32 47.9 32 67.8v376.4c0 19.9 6.6 36.4 17.7 47.5l2.4 2.4 233.1-233.1v-5.6L52.1 17.9l-2.4 2.4z"/>
                    <path fill="#00B0FF" d="M363.1 316.5l-77.9-77.9v-5.6l77.9-77.9 2.5 1.4 92.5 52.6c26.4 15 26.4 39.6 0 54.6l-92.5 52.8-2.5 1.4z"/>
                    <path fill="#FF3D00" d="M287.6 233L52.1 493.9c8.6 9.1 21.2 14.5 35.7 6.3l275.3-156.4-75.5-75.8z"/>
                    <path fill="#FFC107" d="M287.6 279l75.5-75.5L87.8 47.1C73.3 38.8 60.7 44.3 52.1 53.4L287.6 279z"/>
                  </svg>
                </div>
                <div class="text-left leading-tight">
                  <div class="text-[10px] uppercase font-bold text-emerald-100 tracking-widest mb-0.5">GET IT ON</div>
                  <div class="text-base font-extrabold text-white tracking-tight">Google Play</div>
                </div>
              </motion.a>

              {/* App Store Button (Coming Soon State) */}
              <div 
                class="px-6 py-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-slate-400 flex items-center space-x-4 opacity-75 cursor-not-allowed select-none"
              >
                <Apple class="w-7 h-7 text-slate-400 fill-slate-400" />
                <div class="text-left leading-tight">
                  <div class="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-0.5">Download on the</div>
                  <div class="text-sm font-extrabold text-slate-600 flex items-center space-x-1.5">
                    <span>App Store</span>
                    <span class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-500 uppercase tracking-wider">Coming Soon</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Prominent Action Button relocated to Hero */}
            <div class="flex justify-center lg:justify-start">
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                class="px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all inline-flex items-center space-x-3"
              >
                <span>Get App Now</span>
                <ExternalLink class="w-4 h-4 text-emerald-400" />
              </motion.a>
            </div>

          </div>

          {/* Hero Right Column: Fast, Zoomed-In 7-Image Animated Slideshow */}
          <div class="lg:col-span-6 relative flex justify-center items-center py-6">
            <div class="relative w-full max-w-[420px] sm:max-w-[480px] h-[520px] sm:h-[580px] flex justify-center items-center overflow-hidden">
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={heroSlide}
                  initial={{ opacity: 0, scale: 1.05, y: 15 }}
                  animate={{ opacity: 1, scale: 1.15, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, y: -15 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  class="w-full h-full flex items-center justify-center p-2"
                >
                  <motion.img 
                    animate={{
                      y: [0, -8, 0],
                      rotate: [0, 0.8, -0.8, 0]
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut"
                    }}
                    src={slideshowImages[heroSlide]} 
                    alt={`App Preview ${heroSlide + 1}`} 
                    class="max-w-full max-h-full object-contain transform transition-transform hover:scale-105" 
                  />
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: WHAT DOES TEMHIRO INCLUDE (ENHANCED SHOWCASE WITH ROUNDED CORNERS) */}
      <section id="features" class="py-20 px-6 max-w-6xl mx-auto border-t border-slate-200">
        <div class="text-center max-w-2xl mx-auto mb-16">
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600 block mb-2">Comprehensive Platform</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">What does ተምህሮ include?</h2>
          <p class="text-slate-600 text-sm sm:text-base">Explore all core modules built for Ethiopian high school and candidate preparation.</p>
        </div>

        {/* 1-at-a-time Prominent Slideshow Container */}
        <div class="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 sm:p-14 relative overflow-hidden">
          
          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            
            {/* Left Screenshot Display with Rounded Corners */}
            <div class="md:col-span-5 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeFeature}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, type: 'spring', bounce: 0 }}
                  class="w-full max-w-[280px] flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 shadow-md bg-white p-2"
                >
                  <img 
                    src={features[activeFeature].image} 
                    alt={features[activeFeature].title} 
                    class="w-full h-auto object-cover rounded-xl" 
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Detailed Feature Info */}
            <div class="md:col-span-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeFeature}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, type: 'spring', bounce: 0 }}
                >
                  <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-200 shadow-inner">
                    {React.createElement(features[activeFeature].icon, { class: "w-7 h-7" })}
                  </div>
                  <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">{features[activeFeature].title}</h3>
                  <p class="text-slate-600 text-base leading-relaxed mb-8">{features[activeFeature].desc}</p>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls & Slide Dots */}
              <div class="flex items-center justify-between pt-6 border-t border-slate-100">
                <div class="flex space-x-2">
                  {features.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveFeature(idx)}
                      class={`h-2.5 rounded-full transition-all ${activeFeature === idx ? 'w-8 bg-emerald-600' : 'w-2.5 bg-slate-300'}`}
                    />
                  ))}
                </div>

                <div class="flex items-center space-x-2">
                  <button 
                    onClick={() => setActiveFeature((prev) => (prev === 0 ? features.length - 1 : prev - 1))}
                    class="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
                  >
                    <ChevronLeft class="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setActiveFeature((prev) => (prev + 1) % features.length)}
                    class="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
                  >
                    <ChevronRight class="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: FAQ ACCORDION */}
      <section id="faq" class="py-16 px-6 max-w-3xl mx-auto border-t border-slate-200 mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Frequently Asked Questions</h2>
          <p class="text-slate-600 text-sm">Clear answers about ተምህሮ and how it works.</p>
        </div>

        <div class="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              class="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm"
            >
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                class="w-full p-5 text-left font-bold text-slate-900 text-sm sm:text-base flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown class={`w-5 h-5 text-emerald-600 transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  class="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50"
                >
                  {faq.a}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5: CLEAN FOOTER */}
      <footer class="border-t border-slate-200 bg-white py-12">
        <div class="max-w-6xl mx-auto px-6">
          <div class="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div>© 2026 ተምህሮ / Temhiro. All rights reserved.</div>
            <div class="flex space-x-6 font-medium">
              <button onClick={() => setActiveDocModal('privacy')} class="hover:text-emerald-600 transition-colors">Privacy Policy</button>
              <button onClick={() => setActiveDocModal('terms')} class="hover:text-emerald-600 transition-colors">Terms of Service</button>
              <button onClick={() => setActiveDocModal('eula')} class="hover:text-emerald-600 transition-colors">EULA Compliance</button>
            </div>
          </div>
        </div>
      </footer>

      {/* LEGAL DOCUMENTS MODAL */}
      <AnimatePresence>
        {activeDocModal && (
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              class="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative"
            >
              <div class="flex items-center space-x-3 mb-4 text-emerald-600">
                <FileText class="w-6 h-6" />
                <h3 class="text-xl font-bold text-slate-900">{legalDocs[activeDocModal].title}</h3>
              </div>
              
              <div class="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line mb-6 max-h-[60vh] overflow-y-auto pr-2">
                {legalDocs[activeDocModal].content}
              </div>

              <div class="flex justify-end pt-4 border-t border-slate-100">
                <button 
                  onClick={() => setActiveDocModal(null)}
                  class="px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                >
                  Close Document
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
