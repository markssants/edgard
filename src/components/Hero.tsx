import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { Hero3DCanvas } from './3d/Hero3DCanvas';
import { ArrowRight, MessageCircle, Wrench, Shield, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#030712]"
      aria-label="Apresentação Cinematográfica Edycell14"
    >
      {/* Background Lighting & Radial Accents */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/12 rounded-full blur-[160px] pointer-events-none" />

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Brand Storytelling & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left pt-6 sm:pt-0">
          
          {/* Badge: 6 ANOS DE EXPERIÊNCIA */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-mono-tech tracking-wider uppercase mb-6 shadow-[0_0_20px_rgba(0,240,255,0.15)] animate-pulse-subtle">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-white tracking-widest">6 ANOS DE EXPERIÊNCIA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-slate-300">SÃO LUÍS — MA</span>
          </div>

          {/* Main Title: SEU SMARTPHONE EM BOAS MÃOS */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.08] mb-6">
            SEU SMARTPHONE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-white text-glow-cyan">
              EM BOAS MÃOS.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl mb-8">
            {STORE_INFO.subtagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            {/* Solicitar Orçamento */}
            <a
              href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Olá, Luis Edgard! Gostaria de solicitar um orçamento para meu smartphone.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-slate-950 font-display font-extrabold text-base tracking-wide shadow-[0_0_30px_rgba(0,240,255,0.35)] hover:shadow-[0_0_45px_rgba(0,240,255,0.6)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-5 h-5 text-slate-950" />
              <span>Solicitar Orçamento</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Conhecer nossos serviços */}
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-cyan-500/50 text-slate-200 hover:text-white font-medium text-base transition-all duration-300 hover:bg-slate-800/80"
            >
              <Wrench className="w-5 h-5 text-cyan-400" />
              <span>Conhecer nossos serviços</span>
            </a>
          </div>

          {/* Trust Highlights Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 w-full">
            <div className="flex items-center gap-2.5 text-xs text-slate-300 font-mono-tech">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Peças Selecionadas</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300 font-mono-tech">
              <Shield className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Qualidade & Confiança</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300 font-mono-tech col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span>Localização Cohatrac</span>
            </div>
          </div>

        </div>

        {/* Right Column: 3D Floating Smartphone Canvas */}
        <div className="lg:col-span-6 relative w-full h-[450px] sm:h-[550px] lg:h-[650px] flex items-center justify-center">
          
          {/* Subtle glowing pedestal ring */}
          <div className="absolute bottom-6 w-[280px] sm:w-[360px] h-[70px] rounded-[100%] bg-cyan-500/10 blur-xl border border-cyan-400/20 transform rotate-[-8deg] pointer-events-none" />

          {/* Interactive 3D Canvas */}
          <Hero3DCanvas />

          {/* Floating Micro-Badge on 3D viewport */}
          <div className="absolute bottom-8 right-4 sm:right-8 bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/30 flex items-center gap-2 shadow-xl pointer-events-none">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[11px] font-mono-tech text-slate-300">
              Interaja: mova o mouse para rotacionar
            </span>
          </div>

        </div>

      </div>

      {/* Animated Scroll Down Indicator */}
      <a
        href="#desmontagem"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors group"
        aria-label="Rolar para a seção de desmontagem 3D"
      >
        <span className="text-[11px] font-mono-tech tracking-widest uppercase">
          Role para ver o interior 3D
        </span>
        <div className="w-5 h-9 rounded-full border-2 border-slate-600 group-hover:border-cyan-400 flex items-start justify-center p-1 transition-colors">
          <div className="w-1.5 h-2 bg-cyan-400 rounded-full animate-bounce" />
        </div>
        <ChevronDown className="w-4 h-4 text-cyan-400 group-hover:translate-y-1 transition-transform" />
      </a>
    </section>
  );
};
