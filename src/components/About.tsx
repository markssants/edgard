import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { ShieldCheck, Award, MapPin, Sparkles, MessageCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section
      id="sobre"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050814] overflow-hidden border-b border-cyan-500/10"
      aria-label="Sobre a Edycell14 e trajetória de 6 anos"
    >
      {/* Background radial gradient */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            Nossa História & Propósito
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            TECNOLOGIA, EXPERIÊNCIA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              E CONFIANÇA.
            </span>
          </h2>
        </div>

        {/* Content Grid: Sculpted Number 6 + Storytelling & Founder Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Monumental Animated Number 6 */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-slate-900/90 to-blue-950/40 border border-cyan-500/30 shadow-[0_0_50px_rgba(0,102,255,0.25)] flex flex-col items-center text-center">
              
              {/* Outer Rotating Neon Aura */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600/20 to-cyan-400/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              {/* The Number 6 with Electric Shimmer */}
              <div className="relative flex items-center justify-center">
                <span className="font-display font-black text-8xl sm:text-9xl lg:text-[140px] leading-none text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 via-blue-500 to-indigo-600 drop-shadow-[0_0_35px_rgba(0,240,255,0.6)] animate-pulse-subtle select-none">
                  6
                </span>
                <span className="absolute -top-2 -right-4 px-3 py-1 rounded-full bg-cyan-500 text-black font-mono-tech font-extrabold text-xs shadow-[0_0_15px_#00f0ff]">
                  ANOS
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <span className="text-lg font-display font-bold text-white tracking-wide">
                  DE EXPERIÊNCIA NO MERCADO
                </span>
                <span className="text-xs font-mono-tech text-cyan-400 tracking-wider mt-1">
                  CONSOLIDADA EM SÃO LUÍS — MA
                </span>
              </div>

              {/* Decorative laser line */}
              <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent my-6" />

              <div className="flex items-center gap-2 text-xs text-slate-300 font-mono-tech">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Atendimento Cohatrac & Toda Ilha</span>
              </div>
            </div>
          </div>

          {/* Right Column: Mission Text & Core Values */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Main Narrative Paragraph */}
            <div className="p-8 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-cyan-400" />
              <p className="text-lg sm:text-xl text-slate-200 font-normal leading-relaxed">
                "A <strong className="text-white font-bold">Edycell14</strong> é uma loja virtual de manutenção e vendas de smartphones, com <span className="text-cyan-400 font-bold">6 anos de experiência</span> no mercado. Nosso compromisso é oferecer qualidade, confiança e atendimento próximo, ajudando você a cuidar do seu aparelho e encontrar seu próximo smartphone."
              </p>
            </div>

            {/* Founder Card Spotlight */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900/90 to-blue-950/60 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[2px]">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-display font-black text-xl text-cyan-400">
                    LE
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">
                    {STORE_INFO.owner}
                  </h3>
                  <p className="text-xs font-mono-tech text-cyan-400">
                    Responsável Técnico & Fundador da Edycell14
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Atendimento transparente e direto via WhatsApp
                  </p>
                </div>
              </div>

              <a
                href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Olá, Luis Edgard! Gostaria de conversar sobre um serviço da Edycell14.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 hover:text-white text-xs font-mono-tech transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Conversar com Luis Edgard</span>
              </a>
            </div>

            {/* 3 Pillars Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
                <ShieldCheck className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="font-display font-bold text-white text-sm mb-1">Qualidade Rigorosa</h4>
                <p className="text-xs text-slate-400">Peças homologadas e testes completos de bancada.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
                <Award className="w-6 h-6 text-blue-400 mb-2" />
                <h4 className="font-display font-bold text-white text-sm mb-1">Confiança Total</h4>
                <p className="text-xs text-slate-400">Sem surpresas no orçamento e prazo combinado.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
                <Sparkles className="w-6 h-6 text-indigo-400 mb-2" />
                <h4 className="font-display font-bold text-white text-sm mb-1">Tecnologia de Ponta</h4>
                <p className="text-xs text-slate-400">Ferramentas de alta precisão para smartphones modernos.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
