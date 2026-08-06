'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe,
  Share2,
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';
import QRCodeModal from '@/components/QRCodeModal';

export default function NFCCard() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const phone = "+919388312200";
  const formattedPhone = "+91 9388312200";
  const email = "md@vikasmoney.com";
  const website = "https://www.vikasmoney.com/";
  const displayWebsite = "www.vikasmoney.com";
  const facebook = "https://www.facebook.com/vikasmoneylimited";
  const instagram = "https://www.instagram.com/vikasmoneylimited?igsh=MXN0M3A0cnlrOXBzdQ==";
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Vikas Money Limited, Cherpulassery, Kerala")}`;

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <main
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="h-[100dvh] w-full flex items-center justify-center bg-white overflow-hidden select-none"
    >
      {/* OUTER CARD — sharp corners, white bg, subtle border */}
      <div
        className="relative w-full max-w-[400px] h-full max-h-[840px] bg-white border border-slate-200 overflow-hidden flex flex-col"
        style={{ borderRadius: 0, boxShadow: '0 4px 25px 0 rgba(14,56,122,0.06)' }}
      >

        {/* === TOP-LEFT SMALL CORNER ACCENT (25% smaller) === */}
        <svg
          className="absolute top-0 left-0 pointer-events-none z-0"
          width="56" height="56"
          viewBox="0 0 80 80"
          fill="none"
        >
          <polygon points="0,0 80,0 0,80" fill="#042856" />
          <line x1="0" y1="80" x2="80" y2="0" stroke="#6cae27" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        {/* === RIGHT MID CHEVRON ACCENT (25% smaller) === */}
        <svg
          className="absolute right-0 pointer-events-none z-0"
          style={{ top: '38%' }}
          width="36" height="68"
          viewBox="0 0 52 100"
          fill="none"
        >
          <polygon points="52,0 0,50 52,100" fill="#042856" />
          <polyline points="52,0 2,50" stroke="#6cae27" strokeWidth="3" fill="none" />
        </svg>

        {/* ===================== LOGO SECTION ===================== */}
        <div className="relative z-10 flex flex-col items-center pt-7 pb-1 px-4">
          {/* Transparent Logo */}
          <div className="relative w-56 h-20">
            <Image
              src="/images/logo.png"
              alt="Vikas Money Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p
            className="text-slate-500 mt-1"
            style={{ fontWeight: 400, fontSize: '9px', letterSpacing: '0.22em' }}
          >
            INNOVATE • INSPIRE • GROW
          </p>
        </div>

        {/* ===================== PROFILE SECTION ===================== */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 pb-1 pt-1">
          {/* Avatar Photo — Larger size, NO BORDER, NO CIRCLE BG */}
          <div className="mb-2">
            <div
              className="relative overflow-hidden rounded-full shadow-sm"
              style={{
                width: 130,
                height: 130,
              }}
            >
              <Image
                src="/images/photo.webp"
                alt="Pradeep Menon A"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Name — Reduced Font Size */}
          <h1 style={{ fontWeight: 600, fontSize: '16px', lineHeight: 1.2, letterSpacing: '0.04em' }}>
            <span style={{ color: '#042856' }}>PRADEEP </span>
            <span style={{ color: '#6cae27' }}>MENON A</span>
          </h1>

          {/* Designation */}
          <p
            className="text-slate-600 mt-0.5"
            style={{ fontWeight: 400, fontSize: '10px', letterSpacing: '0.2em' }}
          >
            MANAGING DIRECTOR
          </p>

          {/* Thin underline accent */}
          <div
            className="mt-1.5"
            style={{
              height: 1.5,
              width: 44,
              background: 'linear-gradient(to right, #042856, #6cae27)',
              borderRadius: 0,
            }}
          />
        </div>

        {/* ===================== CONTACT INFO BOX (SHARP CORNERS) ===================== */}
        <div
          className="relative z-10 mx-4 mt-2.5 border border-slate-200 bg-white"
          style={{ borderRadius: 0, boxShadow: '0 2px 10px 0 rgba(14,56,122,0.04)' }}
        >
          {/* Phone Row — Pure Green Icon, NO Circle BG, NO WhatsApp messaging button */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <Phone className="w-4 h-4 text-[#6cae27] flex-shrink-0" />
              <a
                href={`tel:${phone}`}
                className="truncate text-slate-700 hover:text-[#042856] transition-colors"
                style={{ fontWeight: 400, fontSize: '12.5px' }}
              >
                {formattedPhone}
              </a>
            </div>
            <button
              onClick={() => handleCopy(phone, 'phone')}
              className="flex-shrink-0 text-slate-400 hover:text-slate-700 transition-colors p-1"
              title="Copy Number"
            >
              {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div style={{ height: 1, background: '#f1f5f9' }} />

          {/* Email Row — Pure Green Icon, NO Circle BG */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-[#6cae27] flex-shrink-0" />
              <a
                href={`mailto:${email}`}
                className="truncate text-slate-700 hover:text-[#042856] transition-colors"
                style={{ fontWeight: 400, fontSize: '12px' }}
              >
                {email}
              </a>
            </div>
            <button
              onClick={() => handleCopy(email, 'email')}
              className="flex-shrink-0 text-slate-400 hover:text-slate-700 transition-colors p-1"
              title="Copy Email"
            >
              {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div style={{ height: 1, background: '#f1f5f9' }} />

          {/* Website Row — Pure Green Icon, NO Circle BG */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <Globe className="w-4 h-4 text-[#6cae27] flex-shrink-0" />
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-slate-700 hover:text-[#042856] transition-colors"
                style={{ fontWeight: 400, fontSize: '12px' }}
              >
                {displayWebsite}
              </a>
            </div>
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 text-slate-400 hover:text-slate-700 p-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div style={{ height: 1, background: '#f1f5f9' }} />

          {/* Location Row — Pure Green Icon, NO Circle BG */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 min-w-0 group"
            >
              <MapPin className="w-4 h-4 text-[#6cae27] flex-shrink-0" />
              <div className="min-w-0">
                <p
                  className="text-slate-700 group-hover:text-[#042856] transition-colors truncate"
                  style={{ fontWeight: 400, fontSize: '12px' }}
                >
                  Cherpulassery, Kerala, India
                </p>
                <p
                  className="text-slate-500 truncate"
                  style={{ fontWeight: 400, fontSize: '9.5px' }}
                >
                  Pattambi - Cherpulassery Rd, 679503
                </p>
              </div>
            </a>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 text-slate-400 hover:text-slate-700 p-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* ===================== SOCIAL MEDIA ICONS BAR (NO BG CIRCLES / NO BORDERS) ===================== */}
        <div
          className="relative z-10 mx-4 mt-2.5 border border-slate-200 bg-white flex items-center justify-around py-3 px-3"
          style={{ borderRadius: 0, boxShadow: '0 2px 10px 0 rgba(14,56,122,0.04)' }}
        >
          {/* Instagram — Custom Icon Asset */}
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            title="Instagram"
          >
            <div className="relative w-8 h-8">
              <Image
                src="/images/insta.png"
                alt="Instagram"
                fill
                className="object-contain"
              />
            </div>
          </a>

          <div style={{ width: 1, height: 16, background: '#e2e8f0' }} />

          {/* Facebook — Pure SVG Logo */}
          <a
            href={facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center text-[#1877F2] hover:scale-110 active:scale-95 transition-transform"
            title="Facebook"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>

          <div style={{ width: 1, height: 16, background: '#e2e8f0' }} />

          {/* LinkedIn — Pure SVG Logo */}
          <a
            href="https://www.linkedin.com/company/vikasmoneylimited"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center text-[#0A66C2] hover:scale-110 active:scale-95 transition-transform"
            title="LinkedIn"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>

          <div style={{ width: 1, height: 16, background: '#e2e8f0' }} />

          {/* Website — Pure Icon Logo */}
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center text-[#042856] hover:scale-110 active:scale-95 transition-transform"
            title="Website"
          >
            <Globe className="w-5 h-5" />
          </a>

          <div style={{ width: 1, height: 16, background: '#e2e8f0' }} />

          {/* Call Button — replacing Share */}
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center text-[#6cae27] hover:scale-110 active:scale-95 transition-transform"
            title="Call Now"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* ===================== BOTTOM FOOTER ===================== */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-5 gap-2 bg-white">
          {/* Tagline */}
          <div className="flex items-center gap-2">
            <div style={{ width: 20, height: 1, background: 'linear-gradient(to right, transparent, #6cae27)' }} />
            <p style={{ fontWeight: 300, fontSize: '8px', letterSpacing: '0.22em', color: '#94a3b8' }}>
              TAP • CONNECT • GROW
            </p>
            <div style={{ width: 20, height: 1, background: 'linear-gradient(to left, transparent, #6cae27)' }} />
          </div>
        </div>

      </div>

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
      />
    </main>
  );
}
