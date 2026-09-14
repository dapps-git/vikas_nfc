'use client';

import { X, Copy, Check, Share2, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xs bg-[#24140c] border border-[#d4a017]/40 rounded-2xl p-6 shadow-2xl text-center flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(212,160,23,0.15)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 text-[#d4a017]/70 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-1.5 text-[#d4a017] text-[11px] font-semibold uppercase tracking-widest mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#e5b842]" /> Share Digital Card
        </div>
        
        <h3 className="text-base font-bold text-white tracking-wide">KM Anil Kumar</h3>
        <p className="text-[11px] text-[#d6c4b2] mb-4">Malabar Heritage Resorts & Spa</p>

        {/* QR Code Frame */}
        <div className="p-3.5 bg-white rounded-xl shadow-lg mb-4 border-2 border-[#d4a017]/30 flex items-center justify-center">
          <QRCodeSVG
            value={currentUrl || 'https://malabarheritageresorts.com'}
            size={160}
            level="H"
            fgColor="#24140c"
            bgColor="#ffffff"
            includeMargin={false}
          />
        </div>

        <p className="text-[10.5px] text-[#d6c4b2]/80 mb-4">
          Scan QR Code to view or save digital card
        </p>

        {/* Copy Link Action */}
        <button
          onClick={handleCopy}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-[#d4a017] via-[#e5b842] to-[#b8860b] hover:brightness-110 text-[#24140c] font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#1a0e08]" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#24140c]" />
              <span>Copy Card Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
