import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Globe,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from 'lucide-react';
import {
  Padi60Logo,
  PadiTrustBadge,
  WhatsAppIcon,
  DiveMaskIcon,
  LimeSwoosh,
  TikTokIcon,
} from './components/Icons';
import { COURSE_OPTIONS, CourseOption } from './data/programs';
import { BookingModal, CourseModal, InfoModal } from './components/Modals';

interface Testimonial {
  name: string;
  quote: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah, UK',
    quote:
      '"Emerlyn is an amazing instructor! Patient, professional and truly passionate about diving."',
    avatar: '/assets/site/client_avatar1.jpg',
  },
  {
    name: 'David, Australia',
    quote:
      '"I felt safe and confident throughout the course. Highly recommended!"',
    avatar: '/assets/site/client_avatar2.jpg',
  },
  {
    name: 'Chen, Malaysia',
    quote: '"An unforgettable experience in Bali. Thank you, Emerlyn!"',
    avatar: '/assets/site/client_avatar3.jpg',
  },
];

const HERO_CHECKLIST_ITEMS = [
  "It's your first time, and you're a bit nervous?",
  'You want to learn with a patient instructor?',
  "You're not sure which course is right for you?",
  'You just want to feel safe and enjoy the ocean?',
];

const ABOUT_CREDENTIALS = [
  'PADI Certified Instructor',
  'Professional Underwater Photographer',
  'Safety-First Teaching Approach',
];

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingProgram, setBookingProgram] = useState<string | undefined>(undefined);
  const [selectedCourse, setSelectedCourse] = useState<CourseOption | null>(null);
  const [infoMode, setInfoMode] = useState<'tips' | 'gallery' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [highlightedCourseId, setHighlightedCourseId] = useState<string | null>(null);

  const openBooking = (programTitle?: string) => {
    setBookingProgram(programTitle);
    setBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: id === 'dive-trips' ? 'center' : 'start',
      });
      if (id === 'dive-trips') {
        setHighlightedCourseId('dive-trips');
        window.setTimeout(() => {
          setHighlightedCourseId((curr) => (curr === 'dive-trips' ? null : curr));
        }, 2200);
      }
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#042651] text-white">
      {/* ============================================================
          SECTION 1: HEADER + BRIGHT SUNLIT UNDERWATER HERO
          ============================================================ */}
      <section
        id="home"
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/site/hero_bg_clean.jpg')",
          backgroundColor: '#015E9E',
        }}
      >
        {/* Top Navigation Bar */}
        <header className="relative z-20 max-w-[1200px] mx-auto px-6 pt-5 pb-3 flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9F64E] rounded-lg"
            aria-label="Emerlyn PADI 60 Years Home"
          >
            <Padi60Logo />
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-white"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="whitespace-nowrap shrink-0 hover:text-[#D9F64E] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="whitespace-nowrap shrink-0 border-b-2 border-[#75D4FF] pb-0.5 text-white hover:text-[#D9F64E] transition-colors"
            >
              About
            </a>
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('courses');
              }}
              className="whitespace-nowrap shrink-0 hover:text-[#D9F64E] transition-colors"
            >
              Courses
            </a>
            <a
              href="#dive-trips"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('dive-trips');
              }}
              className="whitespace-nowrap shrink-0 hover:text-[#D9F64E] transition-colors"
            >
              Dive Trips
            </a>
            <button
              type="button"
              onClick={() => setInfoMode('gallery')}
              className="whitespace-nowrap shrink-0 hover:text-[#D9F64E] transition-colors cursor-pointer"
            >
              Gallery
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="whitespace-nowrap shrink-0 hover:text-[#D9F64E] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#E4FA6C] text-[#082244] font-bold text-sm px-5 py-2.5 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book a Dive</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="relative z-20 lg:hidden mx-6 mb-4 rounded-xl bg-[#053674]/95 backdrop-blur-md border border-white/15 p-4 flex flex-col gap-3 text-sm font-medium">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('dive-trips')}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              Dive Trips
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setInfoMode('gallery');
              }}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="text-left py-1.5 hover:text-[#D9F64E]"
            >
              Contact
            </button>
          </div>
        )}

        {/* Hero Main Content: Left Text + Right Portrait Squarely on the Right */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-4 lg:pt-6 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 pb-8 lg:pb-14 pt-2 lg:pt-6">
            <p className="text-[#D9F64E] text-sm sm:text-[15px] font-bold tracking-[0.05em] uppercase">
              STOP JUST TRYING DIVING
            </p>

            <h1 className="mt-2 leading-[1.06] tracking-[-0.01em] text-balance">
              <span className="block text-[28px] sm:text-[44px] lg:text-[50px] sm:whitespace-nowrap">
                <span className="font-extrabold text-white">START</span>{' '}
                <span className="font-normal text-white">EXPERIENCING</span>
              </span>
              <span className="block text-[34px] sm:text-[50px] lg:text-[58px] mt-0.5 sm:whitespace-nowrap">
                <span className="font-normal text-white">THE</span>{' '}
                <span className="font-extrabold text-[#57C9F6]">OCEAN</span>
              </span>
              <span className="block text-[24px] sm:text-[32px] lg:text-[34px] font-bold text-white mt-2">
                The right way.
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.55] text-white/95 max-w-[470px]">
              Professional PADI Instructor offering safe, personalized and unforgettable
              diving experiences in Bali and beyond.
            </p>

            <div className="mt-7">
              <a
                href="https://www.facebook.com/profile.php?id=61596781545919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D9F64E] hover:bg-[#E4FA6C] text-[#082244] font-bold text-[15px] px-7 py-3.5 shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
                <span>Book Your Dive Journey Now &rarr;</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <PadiTrustBadge />

              <div className="flex flex-col items-center text-center gap-1">
                <ShieldCheck className="w-7 h-7 text-white stroke-[1.8]" aria-hidden="true" />
                <span className="text-[12.5px] font-semibold text-white whitespace-nowrap">
                  Safety First
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-1">
                <DiveMaskIcon className="w-9 h-7 text-white" />
                <span className="text-[12.5px] font-semibold text-white whitespace-nowrap">
                  Expert Guidance
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-1">
                <Globe className="w-7 h-7 text-white stroke-[1.6]" aria-hidden="true" />
                <span className="text-[12.5px] font-semibold text-white whitespace-nowrap">
                  Worldwide Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right: Emerlyn placed squarely on the right */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end self-end">
            <img
              src="/assets/site/hero_emerlyn_right.png"
              alt="Emerlyn, Professional PADI Scuba Diving Instructor"
              className="w-full max-w-[460px] lg:max-w-[540px] h-auto object-contain object-bottom block select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: LIGHT ICE-BLUE REASSURANCE BAND
          ============================================================ */}
      <section
        className="relative overflow-hidden text-[#0B234B] bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/site/sec2_bg_clean.jpg')",
          backgroundColor: '#C5E4FE',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-[28px] sm:text-[32px] font-extrabold leading-[1.18] text-[#0A224A]">
              If You&rsquo;ve Tried Diving
              <br />
              Before And Felt Unsure...
              <br />
              You&rsquo;re Not Alone.
            </h2>

            <ul className="mt-6 space-y-3">
              {HERO_CHECKLIST_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1B8EE6] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] sm:text-[16px] font-medium text-[#11305D] leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => openBooking(COURSE_OPTIONS[0].title)}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#E2FA68] text-[#082244] font-bold text-[15px] px-7 py-3 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <span>Let&rsquo;s Dive In Together &rarr;</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(7,46,96,0.14)]">
              <img
                src="/assets/aistudio/images_0fff86c5.jpeg"
                alt="Two scuba divers signaling OK to each other underwater beneath sunlit rays above coral reef"
                className="w-full h-auto object-cover block"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: DEEP OCEAN NAVY — MEET EMERLYN
          ============================================================ */}
      <section
        id="about"
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/site/sec3_bg_clean.jpg')",
          backgroundColor: '#042A57',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Portrait */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <img
                src="/assets/site/sec3_emerlyn.png"
                alt="Emerlyn, PADI scuba diving instructor underwater surrounded by sunlit bubbles"
                className="w-full h-auto object-cover block"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Center Bio */}
          <div className="lg:col-span-5 lg:pl-2">
            <h2 className="text-[32px] sm:text-[38px] font-extrabold leading-tight">
              <span className="text-white">Meet </span>
              <span className="text-[#D9F64E]">Emerlyn</span>
            </h2>
            <p className="mt-1 text-[17px] sm:text-[19px] font-bold text-white">
              A Passionate Scuba Diving Instructor
            </p>

            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-white/90">
              With international diving experience and a deep love for the ocean,
              I&rsquo;m here to help you explore the underwater world with confidence.
              Whether you&rsquo;re a beginner or an experienced diver, I&rsquo;m committed
              to providing a safe, fun and inspiring diving journey.
            </p>

            <ul className="mt-5 space-y-2.5">
              {ABOUT_CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#D9F64E] text-[#052352] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-semibold text-white">{cred}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Handwritten Callout */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center lg:border-l lg:border-white/20 lg:pl-6 py-4">
            <p className="font-script text-[34px] sm:text-[38px] leading-[1.08] text-white text-center -rotate-3 select-none">
              Let&rsquo;s explore
              <br />
              the ocean together!
            </p>
            <LimeSwoosh className="w-48 mt-1 -rotate-2" />
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: LIGHT ICE-BLUE — 4 COURSE & EXPERIENCE CARDS
          ============================================================ */}
      <section
        id="courses"
        className="relative overflow-hidden text-[#0B234B] bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/site/sec4_bg_clean.jpg')",
          backgroundColor: '#E1EFFD',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
          <h2 className="text-center text-[26px] sm:text-[32px] font-extrabold leading-[1.2] text-[#0A224A] mb-9 text-balance">
            Your Path To Fitness Starts Here &mdash;
            <br className="hidden sm:block" /> Choose The Option That Fits You Best
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSE_OPTIONS.map((course) => (
              <article
                key={course.id}
                id={course.id}
                className={`bg-white rounded-xl overflow-hidden shadow-[0_6px_22px_rgba(9,42,88,0.08)] flex flex-col text-center transition-all duration-300 hover:-translate-y-1 scroll-mt-10 ${
                  highlightedCourseId === course.id
                    ? 'ring-4 ring-[#D9F64E] shadow-[0_12px_32px_rgba(217,246,78,0.45)] -translate-y-1.5'
                    : ''
                }`}
              >
                <div className="w-full aspect-[200/88] overflow-hidden bg-[#CBE6FD]">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover block"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="px-4 pt-4 pb-5 flex-1 flex flex-col items-center justify-between">
                  <div>
                    <h3 className="text-[16px] font-extrabold text-[#0A224A] leading-snug">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#3B557D] leading-snug">
                      {course.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#D9F64E] hover:bg-[#E2FA68] text-[#082244] font-bold text-[13px] px-5 py-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Learn More &rarr;</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: DEEP OCEAN BLUE — WHAT CLIENTS ARE SAYING
          ============================================================ */}
      <section
        className="bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/site/sec5_bg_clean.jpg')",
          backgroundColor: '#042651',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-14">
          <h2 className="text-center text-[28px] sm:text-[32px] font-extrabold text-white mb-9">
            What Clients Are Saying
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex items-start gap-4 py-5 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/80 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-white/95">
                    {t.quote}
                  </p>
                  <p className="mt-2 text-[13px] font-semibold text-white/90">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: OCEAN SILHOUETTE BANNER CTA
          ============================================================ */}
      <section
        id="contact"
        className="relative bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: "url('/assets/site/footer_ocean_bg.jpg')",
          backgroundColor: '#004B96',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-6 lg:pt-16 lg:pb-8 flex flex-col items-center text-center">
          <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white leading-tight text-balance">
            Your <span className="text-[#D9F64E]">Ocean Journey</span> Starts Here.
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-[16px] text-white/95 leading-relaxed max-w-[540px]">
            Don&rsquo;t just watch the ocean &mdash; be part of it.
            <br />
            Book your dive today and discover a new world beneath the surface.
          </p>

          <a
            href="https://www.facebook.com/profile.php?id=61596781545919"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#D9F64E] hover:bg-[#E4FA6C] text-[#082244] font-bold text-[15px] px-7 py-3.5 shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" />
            <span>Book Your Dive Journey Now &rarr;</span>
          </a>

          {/* Bottom Brand & Social Icons Row inside Panorama */}
          <div className="w-full mt-8 flex items-end justify-between gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              aria-label="Back to top"
            >
              <Padi60Logo />
            </a>

            <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-5 text-white">
              <a
                href="https://www.instagram.com/emerlynxin?stkn=MXV2MGF0OTRhc2N2&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9F64E] transition-colors p-1 cursor-pointer"
                aria-label="Emerlyn Instagram"
                title="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61596781545919"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9F64E] transition-colors p-1 cursor-pointer"
                aria-label="Message Emerlyn on Facebook to book a dive"
                title="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://www.youtube.com/@emerlynwongyixin9265"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9F64E] transition-colors p-1 cursor-pointer"
                aria-label="Emerlyn YouTube Channel"
                title="YouTube"
              >
                <Youtube className="w-6 h-6" />
              </a>
              <a
                href="https://www.tiktok.com/@emerlynwong?lang=zh-Hans"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9F64E] transition-colors p-1 cursor-pointer"
                aria-label="Emerlyn TikTok"
                title="TikTok"
              >
                <TikTokIcon className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/emerlyn-wong-4a3279390/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9F64E] transition-colors p-1 cursor-pointer"
                aria-label="Emerlyn LinkedIn"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://folista.com/u/emerlyn-wong#services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/45 hover:border-[#D9F64E] hover:text-[#D9F64E] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                aria-label="Emerlyn Service Website"
                title="Service Website"
              >
                <Globe className="w-4 h-4" />
                <span>Service Website</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: BOTTOM FOOTER BAR
          ============================================================ */}
      <footer className="bg-[#02214A] border-t border-white/10 py-4 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-[12px] text-white/85">
          <span>&copy; 2026 Emerlyn. All rights reserved.</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <span>Bali, Indonesia</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <span>PADI Instructor #542768</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <span>Let&rsquo;s Dive. Together.</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>
          <span>Design created by @emerlynxin &#9829;</span>
        </div>
      </footer>

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        initialProgram={bookingProgram}
        onClose={() => setBookingOpen(false)}
      />
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onBook={(title) => openBooking(title)}
      />
      <InfoModal
        mode={infoMode}
        onClose={() => setInfoMode(null)}
        onBook={() => openBooking()}
      />
    </div>
  );
}
