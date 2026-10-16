import React, { useState, useEffect } from 'react';
import { STORE_INFO } from '../data/storeData';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-cyan-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.5)] text-xs text-white animate-fade-in relative">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Fale direto com Luis Edgard</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-white ml-1 p-0.5"
            aria-label="Fechar dica"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Pulsing WhatsApp Action Button */}
      <a
        href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(STORE_INFO.defaultWhatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:shadow-[0_0_45px_rgba(16,185,129,0.8)] hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Iniciar conversa com Luis Edgard no WhatsApp"
      >
        {/* Pulsing wave ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-40 pointer-events-none" />

        <MessageCircle className="w-7 h-7 relative z-10" />
      </a>
    </div>
  );
};
