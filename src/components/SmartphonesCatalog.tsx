import React, { useState } from 'react';
import { STORE_INFO, PRODUCT_TIERS } from '../data/storeData';
import { ShoppingBag, MessageCircle, Check, Smartphone, ArrowRight, Sparkles } from 'lucide-react';

export const SmartphonesCatalog: React.FC = () => {
  const [activeBrand, setActiveBrand] = useState<'Todos' | 'Apple' | 'Samsung' | 'Xiaomi'>('Todos');

  const filteredTiers = activeBrand === 'Todos'
    ? PRODUCT_TIERS
    : PRODUCT_TIERS.filter((t) => t.brand === activeBrand);

  return (
    <section
      id="smartphones"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050814] overflow-hidden border-b border-cyan-500/10"
      aria-label="Venda de smartphones selecionados na Edycell14"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
            Vendas & Aparelhos Selecionados
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            ENCONTRE SEU PRÓXIMO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              SMARTPHONE.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Aparelhos com procedência verificada, revisados minuciosamente e com suporte dedicado pós-venda.
          </p>
        </div>

        {/* Dynamic Stock Notice Callout Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900/80 to-cyan-950/40 border border-cyan-500/30 shadow-[0_0_40px_rgba(0,102,255,0.15)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-lg sm:text-xl flex items-center gap-2">
                <span>Estoque Dinâmico & Atualizado Semanalmente</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  AO VIVO
                </span>
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Para garantir os melhores preços e aparelhos sempre revisados, nosso catálogo gira rapidamente. Consulte a disponibilidade imediata de modelos, cores, saúde de bateria e valores diretamente com Luis Edgard.
              </p>
            </div>
          </div>

          <a
            href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent('Olá, Luis Edgard! Gostaria de consultar quais smartphones estão disponíveis para venda no momento.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(0,240,255,0.3)] hover:scale-105 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-slate-950" />
            <span>Consultar Estoque no WhatsApp</span>
          </a>
        </div>

        {/* Brand Filter Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-12">
          {(['Todos', 'Apple', 'Samsung', 'Xiaomi'] as const).map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-tech transition-all ${
                activeBrand === brand
                  ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Product Tier Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTiers.map((tier) => (
            <div
              key={tier.id}
              className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-cyan-400/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_-10px_rgba(0,240,255,0.2)] group"
            >
              <div>
                {/* Header Tag & Brand */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    {tier.brand}
                  </span>
                  <span className="text-[10px] font-mono-tech bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-white/10">
                    {tier.tag}
                  </span>
                </div>

                {/* Device Visual Representation Box */}
                <div className="w-full h-36 rounded-xl bg-slate-950/80 border border-white/5 flex flex-col items-center justify-center p-4 mb-5 group-hover:border-cyan-500/30 transition-colors relative overflow-hidden">
                  <div className="absolute inset-0 cyber-dots opacity-20 pointer-events-none" />
                  <Smartphone className="w-12 h-12 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-mono-tech text-slate-400 text-center">
                    Modelos Selecionados
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-display font-bold text-white text-lg sm:text-xl mb-1.5">
                  {tier.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {tier.subtitle}
                </p>

                {/* Specs: Storage Options */}
                <div className="mb-4">
                  <span className="text-[11px] font-mono-tech text-slate-400 uppercase tracking-wider block mb-1.5">
                    Armazenamento:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tier.storageOptions.map((st) => (
                      <span
                        key={st}
                        className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-white/5"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specs: Condition */}
                <div className="mb-5">
                  <span className="text-[11px] font-mono-tech text-slate-400 uppercase tracking-wider block mb-1.5">
                    Estado:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tier.conditions.map((cd) => (
                      <span
                        key={cd}
                        className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-blue-950/50 text-cyan-300 border border-blue-500/20"
                      >
                        {cd}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 mb-6">
                  {tier.highlights.map((hl, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status & Consult Action */}
              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="text-slate-400">Disponibilidade:</span>
                  <span className="text-emerald-400 font-mono-tech font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Sob Consulta
                  </span>
                </div>

                <a
                  href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(`Olá, Luis Edgard! Gostaria de consultar quais aparelhos da linha ${tier.title} estão disponíveis hoje na Edycell14.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-black font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-cyan-500/30 hover:border-cyan-400"
                >
                  <span>Ver Modelos no WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
