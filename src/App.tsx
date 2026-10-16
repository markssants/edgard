import React from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExplodedPhoneView } from './components/ExplodedPhoneView';
import { About } from './components/About';
import { Services } from './components/Services';
import { SmartphonesCatalog } from './components/SmartphonesCatalog';
import { HowItWorks } from './components/HowItWorks';
import { Differentials } from './components/Differentials';
import { InstagramFeed } from './components/InstagramFeed';
import { Location } from './components/Location';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Top Real-time Scroll Progress Bar */}
      <ScrollProgress />

      {/* Floating Action WhatsApp */}
      <FloatingWhatsApp />

      {/* Dynamic Header Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* 1. Hero: Cinematographic Presentation with 3D Smartphone */}
        <Hero />

        {/* 2. Efeito Principal: Smartphone Desmontando no Scroll (Exploded View 3D) */}
        <ExplodedPhoneView />

        {/* 3. Sobre a Edycell14: 6 Anos de Experiência e Confiança */}
        <About />

        {/* 4. Serviços Especializados: 8 Cards Interativos */}
        <Services />

        {/* 5. Venda de Smartphones: Aparelhos Selecionados com Garantia */}
        <SmartphonesCatalog />

        {/* 6. Como Funciona: Linha do Tempo em 4 Etapas */}
        <HowItWorks />

        {/* 7. Diferenciais: Os 4 Pilares da Edycell14 */}
        <Differentials />

        {/* 8. Instagram: Comunidade Oficial @Edycell14 */}
        <InstagramFeed />

        {/* 9. Localização: Estamos no Cohatrac, São Luís — MA */}
        <Location />

        {/* 10. Chamada Final de Alta Conversão */}
        <FinalCta />
      </main>

      {/* Rodapé Oficial */}
      <Footer />
    </div>
  );
};

export default App;
