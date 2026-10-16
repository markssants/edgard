import React from 'react';
import { DIFFERENTIALS_DATA } from '../data/storeData';
import { Clock, ShieldAlert, Handshake, Sparkles, CheckCircle2 } from 'lucide-react';

const differentialIcons: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-7 h-7 text-cyan-400" />,
  ShieldAlert: <ShieldAlert className="w-7 h-7 text-blue-400" />,
  Handshake: <Handshake className="w-7 h-7 text-emerald-400" />,
  Sparkles: <Sparkles className="w-7 h-7 text-indigo-400" />
};

export const Differentials: React.FC = () => {
  return (
    <section
      id="diferenciais"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050814] overflow-hidden border-b border-cyan-500/10"
      aria-label="Por que escolher a Edycell14"
    >
      {/* Background radial light */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            Nossos Pilares
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            POR QUE ESCOLHER A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              EDYCELL14?
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Valores inegociáveis que consolidam nossa reputação há 6 anos no mercado de São Luís.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIFFERENTIALS_DATA.map((item, index) => (
            <div
              key={item.title}
              className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,102,255,0.2)] group flex flex-col justify-between"
            >
              <div>
                {/* Badge Tag & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400 transition-all">
                    {differentialIcons[item.icon]}
                  </div>
                  <span className="text-[10px] font-mono-tech text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
                    0{index + 1}
                  </span>
                </div>

                <span className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider block mb-2">
                  {item.badge}
                </span>

                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom decorative accent line */}
              <div className="mt-8 pt-4 border-t border-white/5">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
