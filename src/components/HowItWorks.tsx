import React from 'react';
import { TIMELINE_STEPS } from '../data/storeData';
import { MessageSquare, Search, ShieldCheck, CheckCircle2, GitCommit, ArrowDown } from 'lucide-react';

const stepIconMap: Record<string, React.ReactNode> = {
  MessageSquare: <MessageSquare className="w-5 h-5 text-cyan-400" />,
  Search: <Search className="w-5 h-5 text-blue-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-teal-400" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-emerald-400" />
};

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="como-funciona"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden border-b border-cyan-500/10"
      aria-label="Processo de atendimento em 4 etapas na Edycell14"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <GitCommit className="w-3.5 h-3.5 text-cyan-400" />
            Fluxo Transparente & Ágil
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            COMO FUNCIONA O <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              NOSSO ATENDIMENTO.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Um processo claro, do primeiro contato via WhatsApp até a entrega com testes rigorosos e garantia.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Luminous Neon Vertical Line running through nodes */}
          <div className="absolute top-8 bottom-8 left-6 md:left-1/2 -translate-x-1/2 w-[3px] bg-slate-800 pointer-events-none">
            <div className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-emerald-400 shadow-[0_0_15px_rgba(0,240,255,0.7)]" />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {TIMELINE_STEPS.map((step, index) => {
              const isEven = index % 2 === 1;

              return (
                <div
                  key={step.step}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 sm:gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-2xl bg-slate-950 border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.5)] flex items-center justify-center font-mono-tech font-bold text-sm text-cyan-300">
                    {step.step}
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-40px)] pl-16 md:pl-0 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 shadow-xl group hover:-translate-y-1">
                      
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                        <div className="w-9 h-9 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center">
                          {stepIconMap[step.icon]}
                        </div>
                        <span className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider">
                          Etapa {step.step}
                        </span>
                      </div>

                      <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {step.title}
                      </h3>

                      <p className="text-sm font-medium text-cyan-200 mb-2">
                        {step.description}
                      </p>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {step.detail}
                      </p>

                    </div>
                  </div>

                  {/* Empty side for layout symmetry */}
                  <div className="hidden md:block w-[calc(50%-40px)]" />
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer Prompt */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-slate-400 bg-slate-900/60 px-4 py-2 rounded-full border border-white/5">
            <ArrowDown className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
            <span>Transparência total em cada etapa do reparo</span>
          </div>
        </div>

      </div>
    </section>
  );
};
