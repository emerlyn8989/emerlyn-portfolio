import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Users,
  Compass,
  Camera,
  ShieldCheck,
  Facebook,
  Instagram,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { CourseOption, COURSE_OPTIONS, DIVE_TIPS } from '../data/programs';
import { WhatsAppIcon } from './Icons';

const FACEBOOK_BOOKING_URL = 'https://www.facebook.com/profile.php?id=61596781545919';
const INSTAGRAM_BOOKING_URL =
  'https://www.instagram.com/emerlynxin?stkn=MXV2MGF0OTRhc2N2&utm_source=qr';

interface BookingModalProps {
  isOpen: boolean;
  initialProgram?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialProgram, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(initialProgram || COURSE_OPTIONS[0].title);
  const [preferredDate, setPreferredDate] = useState('');
  const [experience, setExperience] = useState('First-time diver');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialProgram) {
      setProgram(initialProgram);
    }
  }, [initialProgram]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const requestMessage = [
    "Hi Emerlyn! I'd like to send a dive request:",
    `• Name: ${name.trim()}`,
    `• Contact: ${email.trim()}`,
    `• Program: ${program}`,
    preferredDate ? `• Preferred Date: ${preferredDate}` : null,
    `• Comfort Level: ${experience}`,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const copyRequestToClipboard = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(requestMessage)
        .then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 3000);
        })
        .catch(() => {
          setCopied(false);
        });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email or contact details.');
      return;
    }
    setError('');
    copyRequestToClipboard();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCopied(false);
    setError('');
    onClose();
  };

  const isFormReady = Boolean(name.trim() && email.trim());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031B3E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#0A214A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ocean Header */}
        <div className="bg-gradient-to-r from-[#025BA0] to-[#0682CC] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#D9F64E]">
              PADI Instructor #542768 · Bali &amp; Beyond
            </p>
            <h3 id="booking-modal-title" className="text-xl font-bold mt-0.5">
              Book Your Dive Journey
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Close booking dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-7 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FDF2F8] flex items-center justify-center text-[#E1306C]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-[#0A214A]">
              Ready to Send on Instagram, {name}!
            </h4>
            <p className="text-sm text-[#35507A] leading-relaxed">
              {copied
                ? 'Your dive request details have been copied to your clipboard—just paste and send to @emerlynxin on Instagram!'
                : 'Copy your dive request details below and send directly to @emerlynxin on Instagram.'}
            </p>

            <div className="rounded-xl bg-[#EEF7FF] border border-[#C6DDF3] p-3.5 text-left space-y-2">
              <pre className="whitespace-pre-wrap font-sans text-xs text-[#15335E] leading-relaxed">
                {requestMessage}
              </pre>
              <button
                type="button"
                onClick={copyRequestToClipboard}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#025BA0] hover:text-[#0A214A] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied to clipboard!' : 'Copy dive request message'}
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={INSTAGRAM_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-95 text-white font-bold text-sm transition-opacity shadow-sm"
              >
                <Instagram className="w-4 h-4" />
                Send on Instagram (@emerlynxin) &rarr;
              </a>
              <a
                href={FACEBOOK_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#1465D0] text-white font-bold text-sm transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 rounded-full bg-[#D9F64E] hover:bg-[#cde940] text-[#0A214A] font-bold text-sm transition-colors cursor-pointer"
              >
                Back to Page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="rounded-xl bg-[#EEF7FF] border border-[#C6DDF3] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#15335E]">
                <p className="font-bold text-[#0A214A]">Prefer instant DM?</p>
                <p className="text-[#35507A]">Message Emerlyn directly on Instagram or Facebook.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={INSTAGRAM_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-95 px-3.5 py-2 text-xs font-bold text-white transition-opacity whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram &rarr;
                </a>
                <a
                  href={FACEBOOK_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] hover:bg-[#1465D0] px-3.5 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Facebook &rarr;
                </a>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2.5 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                  Email or Phone *
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com or +62..."
                  className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2.5 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                Experience / Course Option
              </label>
              <select
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2.5 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
              >
                {COURSE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.title}>
                    {opt.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2.5 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                  Comfort Level
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2.5 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
                >
                  <option>First-time diver</option>
                  <option>Tried before, felt nervous</option>
                  <option>Certified Open Water</option>
                  <option>Advanced / Experienced diver</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2A4570] mb-1">
                Questions or Goals (optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell Emerlyn if you'd like extra pool practice, underwater photos, or specific Bali dates..."
                className="w-full rounded-lg border border-[#C6DDF3] bg-[#F7FBFF] px-3.5 py-2 text-sm text-[#0A214A] focus:outline-none focus:ring-2 focus:ring-[#1B8EE6]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="text-xs text-[#4C6894] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1B8EE6]" />
                No prepayment required
              </span>
              {isFormReady ? (
                <a
                  href={INSTAGRAM_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setError('');
                    copyRequestToClipboard();
                    setSubmitted(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#cde940] px-6 py-2.5 text-sm font-bold text-[#0A214A] shadow-sm transition-all cursor-pointer"
                >
                  <Instagram className="w-4 h-4" />
                  Send Dive Request to Instagram &rarr;
                </a>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#cde940] px-6 py-2.5 text-sm font-bold text-[#0A214A] shadow-sm transition-all cursor-pointer"
                >
                  <Instagram className="w-4 h-4" />
                  Send Dive Request to Instagram &rarr;
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface CourseModalProps {
  course: CourseOption | null;
  onClose: () => void;
  onBook: (courseTitle: string) => void;
}

export function CourseModal({ course, onClose, onBook }: CourseModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031B3E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#0A214A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-[#042651]/70 text-white hover:bg-[#042651] transition-colors cursor-pointer"
            aria-label="Close program details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs font-semibold text-[#1B8EE6]">{course.level}</p>
            <h3 id="course-modal-title" className="text-2xl font-bold text-[#0A214A] mt-0.5">
              {course.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#35507A] border-y border-[#E5F2FE] py-2.5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#1B8EE6]" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#1B8EE6]" />
              {course.depthLimit}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#1B8EE6]" />
              {course.ratio || 'Small Group · 1-on-1 / 1-on-2 (Max 1-on-3)'}
            </span>
          </div>

          <p className="text-sm text-[#2B4670] leading-relaxed">{course.overview}</p>

          {course.subCourses && course.subCourses.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1B8EE6]">
                Courses Offered
              </p>
              <div className="grid grid-cols-1 gap-2">
                {course.subCourses.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-xl bg-[#F3F9FF] border border-[#D8EBFC] px-3.5 py-2.5"
                  >
                    <p className="text-sm font-bold text-[#0A214A]">{sub.name}</p>
                    <p className="text-xs text-[#35507A] mt-0.5 leading-relaxed">{sub.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <ul className="space-y-2">
            {course.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#15335E]">
                <CheckCircle2 className="w-4 h-4 text-[#1B8EE6] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-[#4C6894] hover:text-[#0A214A] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const title = course.title;
                onClose();
                onBook(title);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#cde940] px-6 py-2.5 text-sm font-bold text-[#0A214A] transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Book This Option &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoDrawerModalProps {
  mode: 'tips' | 'gallery' | null;
  onClose: () => void;
  onBook?: () => void;
}

interface GalleryPhoto {
  src: string;
  caption: string;
  positionClass: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/IMG_2675_190f5ffe.jpeg',
    caption: 'Underwater Adventure · Guided Reef Dive',
    positionClass: 'object-center',
  },
  {
    src: '/assets/aistudio/P3161947_c500c3b6.JPG',
    caption: 'Blacktip Reef Sharks · Ocean Encounter',
    positionClass: 'object-center',
  },
  {
    src: '/assets/aistudio/IMG_0785_5955609f.JPG',
    caption: 'Boat Dive Crew · Ocean Day Out',
    positionClass: 'object-[50%_28%]',
  },
  {
    src: '/assets/aistudio/IMG_0940_10bdbdae.JPG',
    caption: 'Surface Interval Smiles · Small-Group Trip',
    positionClass: 'object-[50%_25%]',
  },
  {
    src: '/assets/aistudio/eff2d69426bb4b3c2a7cfbb92f091033_9dccd869.JPG',
    caption: 'Harbor Dive Memories · Bali & Beyond',
    positionClass: 'object-[50%_22%]',
  },
];

export function InfoModal({ mode, onClose }: InfoDrawerModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!mode) {
      setActivePhotoIdx(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePhotoIdx !== null) {
          setActivePhotoIdx(null);
        } else {
          onClose();
        }
      } else if (activePhotoIdx !== null && mode === 'gallery') {
        if (e.key === 'ArrowRight') {
          setActivePhotoIdx((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length));
        } else if (e.key === 'ArrowLeft') {
          setActivePhotoIdx((prev) =>
            prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, activePhotoIdx, onClose]);

  if (!mode) return null;

  const activePhoto = activePhotoIdx !== null ? GALLERY_PHOTOS[activePhotoIdx] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031B3E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${
          mode === 'gallery' ? 'max-w-3xl' : 'max-w-2xl'
        } max-h-[90vh] flex flex-col rounded-2xl bg-white text-[#0A214A] shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#025BA0] to-[#0682CC] px-6 py-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            {mode === 'gallery' && <Camera className="w-5 h-5 text-[#D9F64E]" />}
            <h3 className="text-lg font-bold">
              {mode === 'tips' ? "Emerlyn's Essential Dive Tips" : 'Dive Gallery · Bali & Beyond'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {mode === 'tips' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIVE_TIPS.map((tip) => (
                <div
                  key={tip.title}
                  className="rounded-xl bg-[#EEF7FF] border border-[#D4E9FC] p-4 space-y-1.5"
                >
                  <h4 className="font-bold text-sm text-[#0A214A]">{tip.title}</h4>
                  <p className="text-xs text-[#2B4670] leading-relaxed">{tip.summary}</p>
                </div>
              ))}
            </div>
          ) : activePhoto ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActivePhotoIdx(null)}
                  className="text-xs font-semibold text-[#025BA0] hover:text-[#0A214A] cursor-pointer"
                >
                  &larr; Back to Dive Gallery ({GALLERY_PHOTOS.length} photos)
                </button>
                <span className="text-xs text-[#3B557D] font-medium">
                  {(activePhotoIdx ?? 0) + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-[#042651] flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="max-h-[58vh] w-auto max-w-full object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) =>
                      prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0A214A] flex items-center justify-center shadow-md cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length))
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0A214A] flex items-center justify-center shadow-md cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm font-semibold text-[#0A214A] text-center">
                {activePhoto.caption}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className="group rounded-xl overflow-hidden border border-[#DCECFD] bg-[#F7FBFF] text-left transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md cursor-pointer flex flex-col"
                >
                  <div className="w-full aspect-[4/3] overflow-hidden bg-[#E5F2FE]">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className={`w-full h-full object-cover ${photo.positionClass} transition-transform duration-300 group-hover:scale-105`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="px-3 py-2.5 text-xs font-semibold text-[#2B4670] leading-snug">
                    {photo.caption}
                  </p>
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <a
              href={FACEBOOK_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9F64E] hover:bg-[#cde940] px-5 py-2.5 text-sm font-bold text-[#0A214A] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Book Your Dive Journey Now &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
