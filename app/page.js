'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  Check, 
  Copy, 
  ExternalLink,
  X
} from 'lucide-react';
import QRCodeModal from '@/components/QRCodeModal';

export default function NFCCard() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const phone = "+919349991818";
  const formattedPhone = "+91 93499 91818";
  const email = "anilmalabar@gmail.com";
  const heritageMapUrl = "https://share.google/oKcuEzf1Es9DCmA35";
  const kovilakamMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Malabar Kovilakam, Kottakkal Puthoor, Kerala, India")}`;
  const whatsappUrl = "https://wa.me/919349991818?text=Hello%20Mr.%20KM%20Anil%20Kumar%2C%20I%20connected%20with%20you%20via%20your%20Digital%20Card.";

  const handleCopy = (text, fieldName, e) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <main
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="h-[100dvh] w-full flex items-center justify-center bg-[#eae4db] p-0 sm:p-2 select-none overflow-hidden"
    >
      {/* OUTER CARD — Optimized proportions so entire footer is visible on mobile */}
      <div
        className="relative w-full max-w-[440px] h-[100dvh] sm:h-auto sm:max-h-[900px] bg-[#faf8f5] border-0 sm:border border-[#e6dccb] overflow-hidden flex flex-col justify-between shadow-2xl"
        style={{
          borderRadius: 0,
          boxShadow: '0 15px 45px -10px rgba(44, 30, 15, 0.25)'
        }}
      >
        {/* ===================== BOTANICAL PALM FRONDS (TOP RIGHT) ===================== */}
        <svg
          className="absolute top-0 right-0 pointer-events-none z-0 w-32 h-32 opacity-20"
          viewBox="0 0 200 200"
          fill="none"
        >
          <g stroke="#9a8c6d" strokeWidth="1.2" strokeLinecap="round">
            <path d="M220,-20 Q120,40 30,120" strokeWidth="2.5" />
            <path d="M190,0 Q140,0 120,10" />
            <path d="M170,10 Q110,15 90,30" />
            <path d="M150,25 Q90,35 70,55" />
            <path d="M130,40 Q70,55 50,80" />
            <path d="M110,55 Q55,75 35,110" />
            <path d="M90,75 Q40,100 20,135" />
            <path d="M70,95 Q25,120 10,160" />
          </g>
        </svg>

        {/* ===================== BOTANICAL PALM FRONDS (BOTTOM LEFT) ===================== */}
        <svg
          className="absolute bottom-20 left-0 pointer-events-none z-0 w-24 h-32 opacity-20"
          viewBox="0 0 160 220"
          fill="none"
        >
          <g stroke="#9a8c6d" strokeWidth="1.2" strokeLinecap="round">
            <path d="M-20,240 Q40,150 110,60" strokeWidth="2.5" />
            <path d="M0,210 Q40,180 70,150" />
            <path d="M15,180 Q60,150 90,120" />
            <path d="M30,150 Q80,120 110,85" />
            <path d="M50,120 Q95,85 125,50" />
            <path d="M70,90 Q110,55 135,20" />
          </g>
        </svg>

        {/* ===================== TOP HEADER / LOGO ===================== */}
        <div className="relative z-10 flex flex-col items-center justify-center pt-2 sm:pt-3 pb-0 px-4 flex-shrink-0">
          <div className="relative w-44 h-13 sm:h-16">
            <Image
              src="/images/logo.png"
              alt="Malabar Heritage Resorts and Spa"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* ===================== PROFILE PHOTO & TITLES ===================== */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-1 pb-0 flex-shrink-0">
          {/* Avatar — Click to Show Full Image */}
          <div 
            onClick={() => setIsPhotoModalOpen(true)}
            className="relative mb-1 cursor-pointer group"
            title="Click to view full photo"
          >
            <div
              className="relative overflow-hidden rounded-full shadow-md transition-transform group-hover:scale-105"
              style={{
                width: 108,
                height: 108,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)'
              }}
            >
              <Image
                src="/images/photo.webp"
                alt="KM Anil Kumar"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Name */}
          <h1
            onClick={() => setIsBioModalOpen(true)}
            className="text-[18.5px] sm:text-[20px] font-bold tracking-normal text-[#0e3124] leading-tight cursor-pointer hover:text-[#8c6023] transition-colors"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            KM ANIL KUMAR
          </h1>

          {/* Designation & Roles */}
          <p className="text-[#3a443e] text-[10px] sm:text-[10.5px] font-medium mt-0.5 leading-snug">
            Managing Director — Malabar Heritage Resorts & Spa
          </p>
          <p className="text-[#4a554f] text-[9.5px] sm:text-[10px] font-normal leading-snug">
            Former Government Official | Social & Sports Administrator
          </p>

          {/* Know More */}
          <button
            onClick={() => setIsBioModalOpen(true)}
            className="mt-0.5 text-[10px] font-semibold text-[#8c6023] hover:text-[#5a3c14] tracking-wide cursor-pointer transition-colors"
          >
            Know More
          </button>

          {/* Golden Divider Accent */}
          <div className="flex items-center justify-center my-1">
            <div className="w-10 h-[1px] bg-[#d5a847]/40" />
            <div className="w-5 h-[2px] bg-[#c89838] rounded-full mx-1.5" />
            <div className="w-10 h-[1px] bg-[#d5a847]/40" />
          </div>
        </div>

        {/* ===================== CONTACT INFO CARDS ===================== */}
        <div className="relative z-10 px-3.5 sm:px-5 space-y-1.5 flex-1 flex flex-col justify-center min-h-0 my-0.5">
          {/* 1. Phone Card */}
          <div
            onClick={() => window.location.href = `tel:${phone}`}
            className="flex items-center justify-between px-3 py-1.5 sm:py-2 bg-white border border-[#e8dec8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:border-[#c89838] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <svg className="w-4.5 h-4.5 fill-[#222a25]" viewBox="0 0 24 24">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 3.99c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.61c0-.55-.45-1-1-1z"/>
                </svg>
              </div>
              <span className="text-[12px] sm:text-[12.5px] font-medium text-[#222a25] tracking-wide truncate">
                {formattedPhone}
              </span>
            </div>
            <button
              onClick={(e) => handleCopy(phone, 'phone', e)}
              className="p-1 text-[#8c6023] hover:text-[#5a3c14] hover:bg-[#f8f3ea] rounded transition-colors flex-shrink-0"
              title="Copy Phone Number"
            >
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* 2. WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-1.5 sm:py-2 bg-white border border-[#e8dec8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:border-[#25D366] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <div className="w-5.5 h-5.5 rounded-full bg-[#25D366] flex items-center justify-center shadow-xs">
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </div>
              </div>
              <div className="min-w-0">
                <span className="text-[12px] sm:text-[12.5px] font-medium text-[#222a25] tracking-wide truncate block">
                  {formattedPhone}
                </span>
              </div>
            </div>
            <div className="p-1 text-[#25D366] group-hover:scale-110 transition-transform flex-shrink-0">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* 3. Email Card */}
          <div
            onClick={() => window.location.href = `mailto:${email}`}
            className="flex items-center justify-between px-3 py-1.5 sm:py-2 bg-white border border-[#e8dec8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:border-[#c89838] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path fill="#4CAF50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.66,0,3-1.34,3-3V16.2z"/>
                  <path fill="#1E88E5" d="M3,16.2l5,2.75l5,4.75L13,40H6c-1.66,0-3-1.34-3-3V16.2z"/>
                  <path fill="#E53935" d="M35,11.2l-11,8.25L13,11.2V24l11,8.25L35,24V11.2z"/>
                  <path fill="#C62828" d="M3,12.2V16.2l10,7.5V11.2l-6.4-4.8C5.07,5.2,3,6.29,3,8.19V12.2z"/>
                  <path fill="#FBC02D" d="M45,12.2V16.2l-10,7.5V11.2l6.4-4.8c1.53-1.2,3.6-0.11,3.6,1.79V12.2z"/>
                </svg>
              </div>
              <span className="text-[11.5px] sm:text-[12px] font-medium text-[#222a25] tracking-wide truncate">
                {email}
              </span>
            </div>
            <button
              onClick={(e) => handleCopy(email, 'email', e)}
              className="p-1 text-[#8c6023] hover:text-[#5a3c14] hover:bg-[#f8f3ea] rounded transition-colors flex-shrink-0"
              title="Copy Email Address"
            >
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* 4. Location 1 — Malabar Heritage Resorts and Spa */}
          <a
            href={heritageMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-1.5 sm:py-2 bg-white border border-[#e8dec8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:border-[#c89838] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path fill="#4CAF50" d="M24,4C15.717,4,9,10.717,9,19c0,10.428,13.25,23.639,13.816,24.197C23.203,43.585,23.593,44,24,44s0.797-0.415,1.184-0.803C25.75,42.639,39,29.428,39,19C39,10.717,32.283,4,24,4z"/>
                  <path fill="#EA4335" d="M24,4C15.717,4,9,10.717,9,19c0,5.779,3.284,12.607,7.744,19.336L24,24V4z"/>
                  <path fill="#FBBC04" d="M24,4c8.283,0,15,6.717,15,15c0,5.779-3.284,12.607-7.744,19.336L24,24V4z"/>
                  <path fill="#1A73E8" d="M24,44c-0.407,0-0.797-0.415-1.184-0.803C22.25,42.639,9,29.428,9,19c0-2.385,0.564-4.639,1.564-6.639L24,24v20z"/>
                  <circle cx="24" cy="19" r="6.5" fill="#FFFFFF"/>
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] sm:text-[12px] font-medium text-[#222a25] truncate leading-tight group-hover:text-[#8c6023] transition-colors">
                  Malabar Heritage Resorts and Spa
                </p>
                <p className="text-[9.5px] text-slate-500 font-light truncate mt-0.5">
                  Manjeri, Kerala, India
                </p>
              </div>
            </div>
            <div className="p-1 text-[#8c6023] group-hover:text-[#5a3c14] flex-shrink-0">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* 5. Location 2 — Malabar Kovilakam */}
          <a
            href={kovilakamMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-1.5 sm:py-2 bg-white border border-[#e8dec8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:border-[#c89838] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path fill="#4CAF50" d="M24,4C15.717,4,9,10.717,9,19c0,10.428,13.25,23.639,13.816,24.197C23.203,43.585,23.593,44,24,44s0.797-0.415,1.184-0.803C25.75,42.639,39,29.428,39,19C39,10.717,32.283,4,24,4z"/>
                  <path fill="#EA4335" d="M24,4C15.717,4,9,10.717,9,19c0,5.779,3.284,12.607,7.744,19.336L24,24V4z"/>
                  <path fill="#FBBC04" d="M24,4c8.283,0,15,6.717,15,15c0,5.779-3.284,12.607-7.744,19.336L24,24V4z"/>
                  <path fill="#1A73E8" d="M24,44c-0.407,0-0.797-0.415-1.184-0.803C22.25,42.639,9,29.428,9,19c0-2.385,0.564-4.639,1.564-6.639L24,24v20z"/>
                  <circle cx="24" cy="19" r="6.5" fill="#FFFFFF"/>
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] sm:text-[12px] font-medium text-[#222a25] truncate leading-tight group-hover:text-[#8c6023] transition-colors">
                  Malabar Kovilakam
                </p>
                <p className="text-[9.5px] text-slate-500 font-light truncate mt-0.5">
                  Kottakkal Puthoor, Kerala, India
                </p>
              </div>
            </div>
            <div className="p-1 text-[#8c6023] group-hover:text-[#5a3c14] flex-shrink-0">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>

        {/* ===================== BOTTOM LUXURY WAVE FOOTER ===================== */}
        <div className="relative z-10 mt-auto flex-shrink-0 flex flex-col justify-end">
          {/* Wave Graphic */}
          <div className="relative w-full overflow-hidden leading-none">
            <svg
              viewBox="0 0 400 55"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-10 block"
            >
              <defs>
                <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c89838" />
                  <stop offset="50%" stopColor="#f7d070" />
                  <stop offset="100%" stopColor="#a3761c" />
                </linearGradient>
              </defs>
              <path
                d="M0,24 Q110,4 230,30 T400,10 L400,55 L0,55 Z"
                fill="#0b281d"
              />
              <path
                d="M0,24 Q110,4 230,30 T400,10"
                fill="none"
                stroke="url(#goldWaveGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Dark Green Banner Content */}
            <div className="bg-[#0b281d] px-5 pt-0 pb-1.5 sm:pb-2 text-center text-white relative">
              {/* Tagline */}
              <div className="flex items-center justify-center gap-2 mb-0.5">
                <div className="w-8 h-[0.75px] bg-[#d5a847]/70" />
                <p
                  className="text-[10px] sm:text-[11px] italic text-[#f3eedf] font-normal tracking-wider"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Hospitality Beyond Stays
                </p>
                <div className="w-8 h-[0.75px] bg-[#d5a847]/70" />
              </div>

              {/* Company */}
              <p className="text-[7px] sm:text-[7.5px] font-semibold tracking-[0.22em] text-[#d5a847] uppercase">
                KMA RESORTS PRIVATE LIMITED
              </p>
            </div>
          </div>

          {/* Very Bottom Footer Tagline */}
          <div className="bg-[#faf8f5] py-1 sm:py-1.5 flex items-center justify-center gap-2 text-[#73634a]">
            <div className="w-6 h-[1px] bg-[#d5a847]/60" />
            <p className="text-[7px] sm:text-[7.5px] font-bold tracking-[0.28em] uppercase text-[#73634a]">
              TAP • CONNECT • EXPLORE
            </p>
            <div className="w-6 h-[1px] bg-[#d5a847]/60" />
          </div>
        </div>
      </div>

      {/* ===================== FULL IMAGE LIGHTBOX MODAL ===================== */}
      {isPhotoModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
          onClick={() => setIsPhotoModalOpen(false)}
        >
          <div 
            className="relative max-w-sm sm:max-w-md w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsPhotoModalOpen(false)}
              className="absolute -top-11 right-0 text-white/80 hover:text-white p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Full Image Frame */}
            <div className="relative w-full h-[65vh] max-h-[520px] rounded-2xl overflow-hidden border-2 border-[#d5a847]/50 shadow-2xl bg-black">
              <Image
                src="/images/photo.webp"
                alt="KM Anil Kumar"
                fill
                className="object-contain"
                priority
              />
            </div>

            <p className="mt-3 text-sm font-semibold text-[#f7d070] tracking-wide text-center">
              KM Anil Kumar
            </p>
          </div>
        </div>
      )}

      {/* ===================== CLEAN NORMAL TEXT BIOGRAPHY MODAL ===================== */}
      {isBioModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
          onClick={() => setIsBioModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-md bg-[#faf8f5] border border-[#d5a847]/60 p-6 shadow-2xl text-[#1a231e] flex flex-col max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            style={{
              borderRadius: 0,
              boxShadow: '0 25px 60px rgba(0,0,0,0.5)'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsBioModalOpen(false)}
              className="absolute top-4 right-4 text-[#8c6023] hover:text-[#1a231e] p-1.5 hover:bg-[#ebdcc7]/50 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <h3 
              className="text-xl font-bold text-[#0e3124] pr-8"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              KM Anil Kumar
            </h3>

            {/* Subtitle */}
            <p className="text-[11.5px] font-semibold text-[#8c6023] mt-1 mb-4 leading-relaxed">
              Businessman | Hospitality Leader | Former Government Official | Social & Sports Administrator
            </p>

            {/* Clean Normal Text Paragraphs */}
            <div className="text-[12.5px] leading-relaxed text-[#3c4a42] space-y-3.5">
              <p>
                Mr. KM Anil Kumar is a distinguished businessman and hospitality professional associated with <strong>KMA Resorts Private Limited</strong>, operating <strong>Malabar Heritage Resorts and Spa</strong>, Manjeri, and <strong>Malabar Kovilakam</strong>, Kottakkal Puthoor. His business interests reflect his commitment to hospitality, tourism, quality service, and professional management.
              </p>
              <p>
                A former Deputy Collector, Government of Kerala, Mr. Kumar has also held several prominent leadership positions, including District Governor of Lions Clubs International, State President of the Kerala Roller Skating Association, and President of the Federation of Kerala Hotel Association – Malappuram.
              </p>
              <p>
                His journey combines business, hospitality, community service, sports administration, and leadership, with a strong commitment to professional excellence and social development.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
      />
    </main>
  );
}
