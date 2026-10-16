import React from 'react';
import { STORE_INFO } from '../data/storeData';
import { Smartphone, MessageCircle, MapPin, Award, ArrowUp } from 'lucide-react';
import { InstagramIcon } from './icons/InstagramIcon';


export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#02040a] text-slate-400 border-t border-cyan-500/15 pt-16 pb-12 overflow-hidden">
      {/* Background glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[1.5px] shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                <div className="w-full h-full bg-[#090e17] rounded-[10px] flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="font-display font-black text-2xl tracking-wider text-white">
                EDYCELL<span className="text-cyan-400">14</span>
              </span>
            </div>

            <p className="text-slate-300 text-sm font-medium">
              Manutenção e vendas de smartphones
            </p>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Assistência especializada com foco em precisão, qualidade e confiança. Cuidamos do seu aparelho e oferecemos smartphones de procedência comprovada.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 border border-cyan-500/20 text-xs font-mono-tech text-cyan-300">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                <span>6 anos de experiência</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 border border-white/10 text-xs font-mono-tech text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Cohatrac — São Luís — MA</span>
              </div>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase mb-4">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#inicio" className="hover:text-cyan-400 transition-colors">Início</a>
              </li>
              <li>
                <a href="#desmontagem" className="hover:text-cyan-400 transition-colors">Engenharia 3D</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-cyan-400 transition-colors">Sobre nós</a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">Serviços</a>
              </li>
              <li>
                <a href="#smartphones" className="hover:text-cyan-400 transition-colors">Smartphones</a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-cyan-400 transition-colors">Como funciona</a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-cyan-400 transition-colors">Instagram</a>
              </li>
              <li>
                <a href="#contato" className="hover:text-cyan-400 transition-colors">Contato</a>
              </li>
            </ul>
          </div>

          {/* Contact & Social (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase mb-4">
              Canais Oficiais
            </h4>

            {/* WhatsApp Card */}
            <a
              href={`${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(STORE_INFO.defaultWhatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-cyan-500/20 hover:border-cyan-400/50 hover:bg-slate-800 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">WhatsApp Oficial</span>
                <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {STORE_INFO.phoneDisplay}
                </span>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-pink-500/20 hover:border-pink-400/50 hover:bg-slate-800 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center shrink-0">
                <InstagramIcon className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Instagram Oficial</span>
                <span className="text-sm font-bold text-white group-hover:text-pink-400 transition-colors">
                  {STORE_INFO.instagramHandle}
                </span>
              </div>
            </a>

            <div className="text-xs text-slate-400 pt-2 font-mono-tech">
              Responsável: <strong className="text-white font-bold">{STORE_INFO.owner}</strong>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} Edycell14. Todos os direitos reservados. Cohatrac — São Luís, MA.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 text-xs font-mono-tech transition-colors"
            aria-label="Voltar ao topo da página"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
