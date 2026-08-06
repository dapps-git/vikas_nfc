'use client';

import { X, Copy, Check, Share2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('https://www.vikasmoney.com/');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200">
      <div className="relative w-full max-w-xs bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl text-center flex flex-col items-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Share2 className="w-4 h-4" /> Share NFC Card
        </div>
        
        <h3 className="text-lg font-bold text-white mb-1">Pradeep Menon A</h3>
        <p className="text-xs text-slate-400 mb-5">Scan QR Code to view digital card</p>

        {/* QR Code Frame */}
        <div className="p-4 bg-white rounded-2xl shadow-inner mb-5 border-4 border-slate-800 flex items-center justify-center">
          <QRCodeSVG
            value={currentUrl}
            size={180}
            level="H"
            includeMargin={false}
          />
        </div>

        {/* Copy Link Action */}
        <button
          onClick={handleCopy}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-medium text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-300" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy Card Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
