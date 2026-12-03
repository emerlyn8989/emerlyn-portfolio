import React from 'react';

export function Padi60Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/assets/site/padi_logo_official.png"
        alt="PADI"
        className="h-14 w-auto object-contain drop-shadow-sm"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export function PadiTrustBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/assets/site/padi_globe_official.png"
        alt="PADI"
        className="w-9 h-9 object-contain shrink-0 drop-shadow-sm"
        referrerPolicy="no-referrer"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-[17px] font-extrabold tracking-tight text-white">PADI</span>
        <span className="text-[10px] font-bold tracking-[0.12em] text-white/95 uppercase">
          INSTRUCTOR
        </span>
      </div>
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.5 1.8 3.2 3.5 3.8.5.2 1-.1 1.3-.4l.7-.7c.2-.2.6-.2.8 0l1.2 1.2c.2.2.2.6 0 .8-.6.7-1.6 1-2.6.8-2.6-.5-5.3-3.1-5.8-5.8-.2-1 .1-2 .8-2.6.2-.2.6-.2.8 0l1.2 1.2c.2.2.2.6 0 .8l-.7.7c-.3.3-.4.8-.2 1.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DiveMaskIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 10 C5 7, 9 6, 18 6 C27 6, 31 7, 31 10 L31 16 C31 20, 27 22, 23 22 C20.5 22, 19.5 19, 18 19 C16.5 19, 15.5 22, 13 22 C9 22, 5 20, 5 16 Z" />
      <path d="M2 12 L5 12 M31 12 L34 12" />
      <path d="M15 19 L16.5 14 L19.5 14 L21 19" />
    </svg>
  );
}

export function LimeSwoosh({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12 C 62 3, 145 3, 204 9"
        stroke="#D9F64E"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
