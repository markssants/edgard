import React, { useState } from 'react';
import { SERVICES_DATA, STORE_INFO } from '../data/storeData';
import { 
  Smartphone, 
  BatteryCharging, 
  Zap, 
  Activity, 
  Cpu, 
  Terminal, 
  Wrench, 
  ShoppingBag, 
  ArrowUpRight,
  CheckCircle,
  Filter
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-6 h-6 text-cyan-400" />,
  BatteryCharging: <BatteryCharging className="w-6 h-6 text-cyan-400" />,
  Zap: <Zap className="w-6 h-6 text-yellow-400" />,
  Activity: <Activity className="w-6 h-6 text-emerald-400" />,
  Cpu: <Cpu className="w-6 h-6 text-blue-400" />,
  Terminal: <Terminal className="w-6 h-6 text-indigo-400" />,
  Wrench: <Wrench className="w-6 h-6 text-teal-400" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-cyan-300" />
};

export const Services: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hardware' | 'maintenance' | 'software' | 'vendas'>('all');

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="servicos"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden border-b border-cyan-500/10"
      aria-label="Serviços especializados de manutenção de smartphones"
    >
      {/* Background Grid & Lights */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-40" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech uppercase tracking-wider mb-4">
            <Wrench className="w-3.5 h-3.5 text-cyan-400" />
            Assistência Técnica & Comercial
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            SOLUÇÕES PARA O SEU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan">
              SMARTPHONE.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Diagnóstico preciso, ferramentas calibradas e peças selecionadas. Cada serviço é realizado com máxima atenção aos detalhes e respeito ao seu aparelho.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all flex items-center gap-2 ${
              selectedCategory === 'all'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Todos os Serviços ({SERVICES_DATA.length})
          </button>
          <button
            onClick={() => setSelectedCategory('hardware')}
            className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all ${
              selectedCategory === 'hardware'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
            }`}
          >
            Hardware & Telas
          </button>
          <button
            onClick={() => setSelectedCategory('maintenance')}
            className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all ${
              selectedCategory === 'maintenance'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
            }`}
          >
            Diagnóstico & Preventiva
          </button>
          <button
            onClick={() => setSelectedCategory('software')}
            className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all ${
              selectedCategory === 'software'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
            }`}
          >
            Software & Firmware
          </button>
          <button
            onClick={() => setSelectedCategory('vendas')}
            className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all ${
              selectedCategory === 'vendas'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
            }`}
          >
            Venda de Aparelhos
          </button>
        </div>

        {/* 8 Interactive Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-cyan-400/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_-10px_rgba(0,240,255,0.25)]"
            >
              {/* Glowing Corner Indicator */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-tr-2xl pointer-events-none" />

              <div>
                {/* Icon & Counter Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400 transition-all shadow-md">
                    {iconMap[service.icon] || <Wrench className="w-6 h-6 text-cyan-400" />}
                  </div>
                  <span className="text-[11px] font-mono-tech text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Feature bullets */}
                <div className="space-y-1.5 mb-6">
                  {service.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300 font-mono-tech">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consult on WhatsApp Button */}
              <a
                href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(service.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-cyan-500 text-slate-200 hover:text-black font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-cyan-500/20 group-hover:border-cyan-400 shadow-sm"
              >
                <span>Consultar pelo WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

            </div>
          ))}
        </div>

        {/* Note / Disclaimer */}
        <div className="mt-12 p-4 rounded-xl bg-slate-900/50 border border-white/5 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-400 font-mono-tech">
            ✦ Todos os orçamentos e prazos são confirmados individualmente com Luis Edgard após análise técnica do modelo e estado do aparelho.
          </p>
        </div>

      </div>
    </section>
  );
};
