import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { ArrowUpRight, Play, Wrench, Smartphone, Battery, Sparkles } from 'lucide-react';
import { InstagramIcon } from './icons/InstagramIcon';

const instagramPreviewCards = [
  {
    id: 1,
    tag: 'REPARO ESPECIALIZADO',
    title: 'Troca de tela com display OLED de altíssima definição',
    category: 'Manutenção',
    icon: <Wrench className="w-4 h-4 text-cyan-400" />,
    badge: 'Feed'
  },
  {
    id: 2,
    tag: 'NOVO NO ESTOQUE',
    title: 'Aparelhos selecionados e revisados prontos para entrega',
    category: 'Vendas',
    icon: <Smartphone className="w-4 h-4 text-blue-400" />,
    badge: 'Destaque'
  },
  {
    id: 3,
    tag: 'SAÚDE DA BATERIA',
    title: 'Substituição de bateria com autonomia de ciclo novo',
    category: 'Manutenção',
    icon: <Battery className="w-4 h-4 text-emerald-400" />,
    badge: 'Reels'
  },
  {
    id: 4,
    tag: 'BASTIDORES COHATRAC',
    title: 'Precisão na bancada com Luis Edgard cuidando de cada detalhe',
    category: 'Bastidores',
    icon: <Sparkles className="w-4 h-4 text-purple-400" />,
    badge: 'Stories'
  }
];

export const InstagramFeed: React.FC = () => {
  return (
    <section
      id="instagram"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden border-b border-cyan-500/10"
      aria-label="Perfil do Instagram Edycell14"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-pink-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/30 text-pink-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
            Comunidade & Redes Sociais
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            ACOMPANHE A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-300">
              EDYCELL14.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Confira nossas novidades, serviços e smartphones.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-500 text-white font-display font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(236,72,153,0.3)] hover:shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:scale-105 transition-all"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>Seguir no Instagram</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Profile Card Mockup Header */}
        <div className="max-w-4xl mx-auto mb-12 p-6 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2.5px] shrink-0">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                <InstagramIcon className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-white text-lg">
                  {STORE_INFO.instagramHandle}
                </span>
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Manutenção e venda de smartphones • Cohatrac, São Luís — MA
              </p>
              <p className="text-[11px] font-mono-tech text-cyan-400 mt-1">
                6 anos de experiência • Qualidade e Confiança
              </p>
            </div>
          </div>

          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono-tech transition-colors text-center border border-white/10"
          >
            Abrir perfil oficial
          </a>
        </div>

        {/* Feed Grid (Ready for real publications, without invented content) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {instagramPreviewCards.map((card) => (
            <a
              key={card.id}
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-pink-500/40 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(236,72,153,0.15)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono-tech uppercase tracking-wider text-pink-400 bg-pink-950/60 px-2 py-0.5 rounded border border-pink-500/30">
                    {card.badge}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                    {card.icon}
                  </div>
                </div>

                <div className="w-full h-40 rounded-xl bg-slate-950/80 border border-white/5 flex flex-col items-center justify-center p-4 mb-4 group-hover:border-pink-500/30 transition-colors relative overflow-hidden">
                  <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
                  <Play className="w-8 h-8 text-pink-400 mb-2 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  <span className="text-[10px] font-mono-tech text-slate-400 text-center uppercase tracking-wider">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-display font-medium text-white text-sm line-clamp-2 group-hover:text-pink-300 transition-colors">
                  {card.title}
                </h3>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                <span>{card.category}</span>
                <span className="text-pink-400 font-mono-tech flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Ver no Instagram →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
