import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { MapPin, Navigation, MessageCircle, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Location: React.FC = () => {
  return (
    <section
      id="localizacao"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050814] overflow-hidden border-b border-cyan-500/10"
      aria-label="Localização da Edycell14 no Cohatrac, São Luís"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            Região de Atendimento
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            ESTAMOS NO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              COHATRAC.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Atendemos em São Luís, Maranhão. Entre em contato para consultar informações sobre localização e atendimento.
          </p>
        </div>

        {/* Central High-Tech Location Card & Stylized Radar Visual */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-cyan-500/30 p-8 sm:p-12 shadow-[0_0_50px_rgba(0,102,255,0.2)] relative overflow-hidden">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Highlight details */}
            <div className="md:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-mono-tech font-bold">
                <Navigation className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>{STORE_INFO.neighborhood} — {STORE_INFO.city}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                Atendimento Rápido e de Fácil Acesso em São Luís — MA
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Como operamos com modelo de loja virtual e atendimento focado, combinamos previamente cada entrega, recebimento de aparelho ou retirada de smartphones pelo WhatsApp com total segurança e conveniência.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Horários flexíveis e combinados diretamente com Luis Edgard</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Segurança e confirmação em cada serviço realizado</span>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Olá, Luis Edgard! Gostaria de consultar informações sobre localização e opções de atendimento no Cohatrac.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(0,240,255,0.35)] hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-slate-950" />
                  <span>Consultar Localização no WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

            </div>

            {/* Right: High-Tech Stylized Radar Map Graphic */}
            <div className="md:col-span-5 flex items-center justify-center">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-cyan-500/30 bg-slate-950/90 flex items-center justify-center overflow-hidden shadow-[inset_0_0_30px_rgba(0,240,255,0.15)]">
                
                {/* Concentric radar rings */}
                <div className="absolute w-48 h-48 rounded-full border border-cyan-500/20" />
                <div className="absolute w-32 h-32 rounded-full border border-cyan-500/30" />
                <div className="absolute w-16 h-16 rounded-full border border-cyan-500/40" />

                {/* Radar sweep beam */}
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(0,240,255,0.25)_360deg)] animate-spin rounded-full pointer-events-none" style={{ animationDuration: '4s' }} />

                {/* Crosshairs */}
                <div className="absolute w-full h-[1px] bg-cyan-500/20" />
                <div className="absolute h-full w-[1px] bg-cyan-500/20" />

                {/* Center Pulse Pin */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-cyan-400/20 animate-ping absolute" />
                    <div className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_15px_#00f0ff]" />
                  </div>
                  <span className="mt-2 text-[10px] font-mono-tech font-bold text-white bg-slate-900/90 px-2 py-0.5 rounded border border-cyan-500/30 tracking-wider">
                    COHATRAC
                  </span>
                  <span className="text-[9px] font-mono-tech text-cyan-400">
                    SÃO LUÍS — MA
                  </span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
