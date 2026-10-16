import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { MessageCircle, ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const FinalCta: React.FC = () => {
  return (
    <section
      id="contato"
      className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden"
      aria-label="Chamada Final para Atendimento com Luis Edgard"
    >
      {/* Background Lighting: Deep black with electric blue & cyan core */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-blue-600/20 via-cyan-500/20 to-blue-600/20 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        
        {/* Glowing Crest Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[2px] shadow-[0_0_50px_rgba(0,240,255,0.4)] mb-8 animate-float">
          <div className="w-full h-full bg-[#050814] rounded-[22px] flex items-center justify-center">
            <Zap className="w-10 h-10 text-cyan-400" />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Atendimento Direto & Personalizado</span>
        </div>

        {/* Exact Title */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.1] mb-6 max-w-4xl mx-auto">
          PRECISA DE MANUTENÇÃO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
            OU QUER UM NOVO SMARTPHONE?
          </span>
        </h2>

        {/* Exact Text */}
        <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
          Fale com a Edycell14 e consulte nossos serviços e aparelhos disponíveis.
        </p>

        {/* Exact Button: FALAR COM LUIS EDGARD */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(STORE_INFO.defaultWhatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3.5 px-9 py-5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 text-slate-950 font-display font-black text-lg tracking-wider uppercase shadow-[0_0_40px_rgba(0,240,255,0.45)] hover:shadow-[0_0_60px_rgba(0,240,255,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6 text-slate-950" />
            <span>FALAR COM LUIS EDGARD</span>
            <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Reassurance Tags */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono-tech">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Resposta Ágil no WhatsApp</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>Orçamento Sem Compromisso</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>6 Anos de Experiência no Cohatrac</span>
          </div>
        </div>

      </div>
    </section>
  );
};
