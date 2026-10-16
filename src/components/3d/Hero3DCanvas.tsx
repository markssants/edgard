import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createSmartphone3D } from './SmartphoneModel';

export const Hero3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0a1224, 2.5);
    scene.add(ambientLight);

    // Key Light - Electric Blue
    const blueKeyLight = new THREE.DirectionalLight(0x0066FF, 4.0);
    blueKeyLight.position.set(5, 6, 4);
    scene.add(blueKeyLight);

    // Rim Light - Cyber Cyan
    const cyanRimLight = new THREE.DirectionalLight(0x00F0FF, 3.5);
    cyanRimLight.position.set(-6, -4, -3);
    scene.add(cyanRimLight);

    // Subtle front fill light
    const frontFillLight = new THREE.PointLight(0x38bdf8, 2.0, 15);
    frontFillLight.position.set(0, 1, 5);
    scene.add(frontFillLight);

    // Create Smartphone Instance
    const phone = createSmartphone3D();
    // Default closed state for Hero
    phone.updateExplosion(0);
    // Initial isometric angled tilt
    phone.rootGroup.rotation.set(0.18, -0.4, 0.08);
    scene.add(phone.rootGroup);

    // Subtle floating particles around the smartphone
    const particlesCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 10;
      posArray[i + 1] = (Math.random() - 0.5) * 8;
      posArray[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0x00F0FF,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particlesMesh);

    // Mouse movement parallax
    let targetRotX = 0.18;
    let targetRotY = -0.4;
    let currentRotX = 0.18;
    let currentRotY = -0.4;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotX = 0.18 + normY * 0.35;
      targetRotY = -0.4 + normX * 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp mouse parallax
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;

      phone.rootGroup.rotation.x = currentRotX + Math.sin(elapsedTime * 0.8) * 0.05;
      phone.rootGroup.rotation.y = currentRotY + Math.cos(elapsedTime * 0.6) * 0.08;
      // Gentle floating levitation
      phone.rootGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      // Rotate subtle ambient light
      frontFillLight.position.x = Math.sin(elapsedTime * 0.5) * 3;
      frontFillLight.position.y = Math.cos(elapsedTime * 0.5) * 2;

      // Particle gentle drift
      particlesMesh.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      phone.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[480px] lg:min-h-[640px] relative pointer-events-auto cursor-grab active:cursor-grabbing flex items-center justify-center"
      aria-label="Modelo 3D interativo do smartphone Edycell14"
    />
  );
};
