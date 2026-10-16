import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createSmartphone3D } from './3d/SmartphoneModel';
import type { Smartphone3DInstance } from './3d/SmartphoneModel';
import { Cpu, Battery, Camera, Smartphone, ShieldCheck, Sliders, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const ExplodedPhoneView: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const phoneInstanceRef = useRef<Smartphone3DInstance | null>(null);

  // Active step index (0, 1, 2)
  const [activeStep, setActiveStep] = useState<number>(0);
  const [explosionValue, setExplosionValue] = useState<number>(0);
  const [isManualControl, setIsManualControl] = useState<boolean>(false);
  const [manualSlider, setManualSlider] = useState<number>(0);

  useEffect(() => {
    const container = canvasContainerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Dynamic Lighting
    const ambientLight = new THREE.AmbientLight(0x0a1020, 2.8);
    scene.add(ambientLight);

    const blueLight = new THREE.DirectionalLight(0x0066FF, 4.5);
    blueLight.position.set(6, 6, 5);
    scene.add(blueLight);

    const cyanLight = new THREE.DirectionalLight(0x00F0FF, 3.8);
    cyanLight.position.set(-6, -4, -4);
    scene.add(cyanLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 2.5, 12);
    pointLight.position.set(0, 0, 4);
    scene.add(pointLight);

    // Create 3D Phone
    const phone = createSmartphone3D();
    phoneInstanceRef.current = phone;
    phone.updateExplosion(0);
    phone.rootGroup.rotation.set(0.25, -0.45, 0.05);
    scene.add(phone.rootGroup);

    // Render loop
    let animId: number;
    let targetRotY = -0.45;
    let targetRotX = 0.25;
    let currentRotY = -0.45;
    let currentRotX = 0.25;

    const render = () => {
      animId = requestAnimationFrame(render);
      currentRotX += (targetRotX - currentRotX) * 0.08;
      currentRotY += (targetRotY - currentRotY) * 0.08;
      phone.rootGroup.rotation.x = currentRotX;
      phone.rootGroup.rotation.y = currentRotY;
      renderer.render(scene, camera);
    };
    render();

    // Mouse tilt tracking
    const handleMouseMove = (e: MouseEvent) => {
      if (isManualControl) return;
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotX = 0.25 + normY * 0.15;
      targetRotY = -0.45 + normX * 0.25;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // --- GSAP SCROLLTRIGGER SCROLLYTELLING PINNING ---
    let trigger: ScrollTrigger | null = null;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.8,
        onUpdate: (self) => {
          if (isManualControl) return;
          const p = self.progress;

          // Steps calculation
          if (p < 0.35) {
            setActiveStep(0);
          } else if (p < 0.72) {
            setActiveStep(1);
          } else {
            setActiveStep(2);
          }

          // Explosion curve:
          // 0.00 -> 0.12: closed, tilting
          // 0.12 -> 0.45: expanding smoothly from 0 to 1
          // 0.45 -> 0.75: suspended at full explosion (1.0) with cinematic rotation
          // 0.75 -> 0.95: smoothly reassembling from 1 to 0
          // 0.95 -> 1.00: snaps shut and locks
          let exp = 0;
          if (p < 0.12) {
            exp = 0;
            targetRotY = -0.45 + p * 0.5;
            targetRotX = 0.25 + p * 0.2;
          } else if (p < 0.45) {
            const t = (p - 0.12) / (0.45 - 0.12);
            exp = t;
            targetRotY = -0.4 + t * -0.35;
            targetRotX = 0.28 + t * 0.12;
          } else if (p < 0.75) {
            exp = 1;
            const t = (p - 0.45) / (0.75 - 0.45);
            targetRotY = -0.75 + Math.sin(t * Math.PI) * 0.4;
            targetRotX = 0.4 - t * 0.15;
          } else if (p < 0.95) {
            const t = (p - 0.75) / (0.95 - 0.75);
            exp = 1 - t; // Reassembling
            targetRotY = -0.75 + t * 0.3;
            targetRotX = 0.25;
          } else {
            exp = 0;
            targetRotY = -0.45;
            targetRotX = 0.25;
          }

          phone.updateExplosion(exp);
          setExplosionValue(Math.round(exp * 100));
        }
      });
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (trigger) trigger.kill();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      phone.dispose();
    };
  }, [isManualControl]);

  // Handle manual slider adjustment
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setManualSlider(val);
    if (phoneInstanceRef.current) {
      phoneInstanceRef.current.updateExplosion(val);
      setExplosionValue(Math.round(val * 100));
    }
  };

  return (
    <section
      ref={sectionRef}
      id="desmontagem"
      className="relative min-h-screen w-full bg-[#030712] overflow-hidden flex flex-col justify-between py-8 px-4 sm:px-8 border-b border-cyan-500/10"
      aria-label="Smartphone desmontando em camadas 3D com precisão técnica"
    >
      {/* Background Ambience & Grid */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-cyan-400/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header bar of the 3D Section */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono-tech uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Engenharia & Desmontagem de Alta Precisão
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            ARQUITETURA INTERNA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white">EM CAMADAS 3D</span>
          </h2>
        </div>

        {/* Manual Inspection Toggle */}
        <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-cyan-500/20">
          <button
            onClick={() => {
              setIsManualControl(!isManualControl);
              if (!isManualControl && phoneInstanceRef.current) {
                phoneInstanceRef.current.updateExplosion(manualSlider);
              }
            }}
            className={`flex items-center gap-2 text-xs font-mono-tech px-3 py-1.5 rounded-lg transition-all ${
              isManualControl
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            {isManualControl ? 'Controle Manual Ativo' : 'Ativar Controle Manual'}
          </button>

          {isManualControl && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono-tech text-cyan-400">0%</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={manualSlider}
                onChange={handleSliderChange}
                className="w-28 sm:w-36 accent-cyan-400 cursor-pointer"
                title="Deslize para explodir componentes"
              />
              <span className="text-[11px] font-mono-tech text-cyan-400">100%</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Interactive Stage: 3D Canvas + Scrollytelling Narrative Overlay */}
      <div className="relative z-10 w-full flex-1 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-4">
        
        {/* Left Column: Dynamic Storytelling Narrative Cards */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center space-y-6">
          
          {/* Card 1: Diagnóstico cuidadoso */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activeStep === 0
                ? 'bg-gradient-to-br from-slate-900/90 to-blue-950/40 border-cyan-400/60 shadow-[0_0_30px_-5px_rgba(0,240,255,0.25)] translate-x-2'
                : 'bg-slate-900/30 border-white/5 opacity-40 hover:opacity-70'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono-tech text-sm font-bold border border-cyan-500/30">
                01
              </span>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400">
                Fase de Entrada
              </span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              "Diagnóstico cuidadoso."
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Identificamos a causa raiz de cada anomalia antes de tocar em qualquer componente. Avaliação precisa com osciloscópio, termografia infravermelha e teste de consumo de corrente.
            </p>
          </div>

          {/* Card 2: Precisão em cada detalhe */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activeStep === 1
                ? 'bg-gradient-to-br from-slate-900/90 to-blue-950/40 border-cyan-400/60 shadow-[0_0_30px_-5px_rgba(0,240,255,0.25)] translate-x-2'
                : 'bg-slate-900/30 border-white/5 opacity-40 hover:opacity-70'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-mono-tech text-sm font-bold border border-blue-500/30">
                02
              </span>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400">
                Desmontagem Cirúrgica
              </span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              "Precisão em cada detalhe."
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Separação milimétrica em camadas: tela OLED Super Retina, bateria de lítio selada, placa lógica com processador, módulos de câmera e chassi aeroespacial. Cada blindagem é respeitada.
            </p>
          </div>

          {/* Card 3: Qualidade e confiança em cada reparo */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activeStep === 2
                ? 'bg-gradient-to-br from-slate-900/90 to-blue-950/40 border-cyan-400/60 shadow-[0_0_30px_-5px_rgba(0,240,255,0.25)] translate-x-2'
                : 'bg-slate-900/30 border-white/5 opacity-40 hover:opacity-70'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-mono-tech text-sm font-bold border border-teal-500/30">
                03
              </span>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-300">
                Reconstrução & Encaixe
              </span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              "Qualidade e confiança em cada reparo."
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              No final do ciclo, todos os módulos convergem de volta com vedação térmica e testes completos de sensores, touch, câmeras e conectividade. Aparelho novo de novo.
            </p>
          </div>

        </div>

        {/* Right / Center Column: Three.js Canvas with Exploding Layers */}
        <div className="lg:col-span-7 order-1 lg:order-2 relative w-full h-[420px] sm:h-[540px] lg:h-[620px] flex items-center justify-center">
          
          {/* Real Three.js Canvas Container */}
          <div
            ref={canvasContainerRef}
            className="w-full h-full relative z-10 cursor-grab active:cursor-grabbing"
            aria-label="Visualização 3D do smartphone desmontando"
          />

          {/* Holographic Layer Badges overlaying around the phone */}
          <div className="absolute top-4 right-2 sm:right-6 z-20 flex flex-col gap-2 pointer-events-none">
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/30 text-xs font-mono-tech text-cyan-300 shadow-lg">
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Tela OLED Super Retina</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-blue-500/30 text-xs font-mono-tech text-blue-300 shadow-lg">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>Placa Lógica B14 Pro</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-yellow-500/30 text-xs font-mono-tech text-yellow-300 shadow-lg">
              <Battery className="w-3.5 h-3.5 text-yellow-400" />
              <span>Bateria 4.500mAh</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-purple-500/30 text-xs font-mono-tech text-purple-300 shadow-lg">
              <Camera className="w-3.5 h-3.5 text-purple-400" />
              <span>Câmeras Triplas Ópticas</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-500/30 text-xs font-mono-tech text-slate-300 shadow-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Aro em Titânio</span>
            </div>
          </div>

          {/* Live Expansion Gauge */}
          <div className="absolute bottom-4 left-4 z-20 bg-slate-950/85 backdrop-blur-md px-4 py-2 rounded-xl border border-cyan-500/30 flex items-center gap-3">
            <Layers className="w-4 h-4 text-cyan-400" />
            <div className="text-xs font-mono-tech">
              <span className="text-slate-400">Separação de Camadas: </span>
              <span className="text-cyan-400 font-bold">{explosionValue}%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer hint indicator of the section */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between text-xs text-slate-400 border-t border-white/5 pt-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>GSAP ScrollTrigger 3D Sincronizado</span>
        </div>
        <div className="hidden sm:block text-slate-400 font-mono-tech">
          Role a página para ver a desmontagem e reconstrução completa
        </div>
        <div className="text-cyan-400 font-mono-tech">
          Edycell14 • Padrão de Engenharia
        </div>
      </div>
    </section>
  );
};
