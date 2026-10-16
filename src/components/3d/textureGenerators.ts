import * as THREE from 'three';

/**
 * Creates a high-resolution, procedural canvas texture for the smartphone front OLED screen
 */
export function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep black background
    ctx.fillStyle = '#050814';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Glowing futuristic wallpaper curves
    const grad1 = ctx.createRadialGradient(512, 1100, 50, 512, 1100, 700);
    grad1.addColorStop(0, 'rgba(0, 240, 255, 0.45)');
    grad1.addColorStop(0.4, 'rgba(0, 102, 255, 0.35)');
    grad1.addColorStop(0.8, 'rgba(15, 23, 42, 0.1)');
    grad1.addColorStop(1, 'transparent');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Fluid glowing energy ribbon
    ctx.beginPath();
    ctx.moveTo(100, 1700);
    ctx.bezierCurveTo(400, 1400, 200, 800, 600, 600);
    ctx.bezierCurveTo(900, 450, 850, 200, 950, 100);
    ctx.lineWidth = 14;
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur = 35;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(50, 1800);
    ctx.bezierCurveTo(350, 1300, 300, 900, 750, 700);
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(0, 102, 255, 0.8)';
    ctx.shadowColor = '#0066FF';
    ctx.shadowBlur = 25;
    ctx.stroke();

    ctx.shadowBlur = 0; // Reset shadow

    // Digital Status Bar (Top)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('14:14', 120, 130);

    // Status Icons (5G, Wifi, Battery)
    ctx.font = '32px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('5G  ●●●●  100%', 920, 130);
    ctx.textAlign = 'left';

    // Dynamic Island / Pill cutout indicator
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.roundRect(380, 75, 264, 75, 38);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Central Brand Badge
    ctx.textAlign = 'center';
    
    // Subdued glow aura behind logo
    const logoGlow = ctx.createRadialGradient(512, 950, 10, 512, 950, 350);
    logoGlow.addColorStop(0, 'rgba(0, 240, 255, 0.25)');
    logoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = logoGlow;
    ctx.fillRect(200, 700, 624, 500);

    // Glowing E14 Hexagon / Monogram icon
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 8;
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(512, 850, 90, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#00F0FF';
    ctx.font = '900 68px sans-serif';
    ctx.fillText('E14', 512, 875);

    // Brand Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 76px sans-serif';
    ctx.letterSpacing = '4px';
    ctx.fillText('EDYCELL14', 512, 1020);

    // Subtitle
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 36px sans-serif';
    ctx.fillText('MANUTENÇÃO & SMARTPHONES', 512, 1090);

    // Pill badge: 6 ANOS DE EXPERIÊNCIA
    ctx.fillStyle = 'rgba(0, 102, 255, 0.25)';
    ctx.beginPath();
    ctx.roundRect(260, 1140, 504, 60, 30);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('★ 6 ANOS DE EXPERIÊNCIA ★', 512, 1180);

    // Bottom Lockscreen Bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.roundRect(330, 1960, 364, 12, 6);
    ctx.fill();

    // Subtle diagonal glass glare streak
    const glare = ctx.createLinearGradient(0, 0, 1024, 2048);
    glare.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    glare.addColorStop(0.35, 'rgba(255, 255, 255, 0.02)');
    glare.addColorStop(0.4, 'rgba(255, 255, 255, 0.12)');
    glare.addColorStop(0.45, 'rgba(255, 255, 255, 0.01)');
    glare.addColorStop(1, 'transparent');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

/**
 * Creates high-detail procedural texture for Motherboard / Logic Board (PCB)
 */
export function createMotherboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Dark matte blue-black PCB substrate
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle micro grid
    ctx.strokeStyle = 'rgba(0, 102, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 1024; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 1024);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(1024, i);
      ctx.stroke();
    }

    // Gold bus circuit lines
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 3;
    ctx.beginPath();
    // Circuit traces
    ctx.moveTo(100, 200); ctx.lineTo(300, 200); ctx.lineTo(350, 250); ctx.lineTo(450, 250);
    ctx.moveTo(150, 240); ctx.lineTo(280, 240); ctx.lineTo(320, 280); ctx.lineTo(450, 280);
    ctx.moveTo(600, 250); ctx.lineTo(750, 250); ctx.lineTo(820, 320); ctx.lineTo(820, 500);
    ctx.moveTo(600, 350); ctx.lineTo(700, 350); ctx.lineTo(780, 430); ctx.lineTo(880, 430);
    ctx.moveTo(200, 750); ctx.lineTo(350, 750); ctx.lineTo(450, 650);
    ctx.moveTo(600, 650); ctx.lineTo(750, 650); ctx.lineTo(850, 750);
    ctx.stroke();

    // Cyan glowing high-speed data buses
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(400, 100); ctx.lineTo(400, 350);
    ctx.moveTo(440, 80); ctx.lineTo(440, 350);
    ctx.moveTo(580, 80); ctx.lineTo(580, 350);
    ctx.moveTo(620, 100); ctx.lineTo(620, 350);
    ctx.moveTo(350, 500); ctx.lineTo(150, 500);
    ctx.moveTo(680, 500); ctx.lineTo(900, 500);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Central Bionic / Silicon Processor
    ctx.fillStyle = '#0b111e';
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 4;
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur = 20;
    ctx.fillRect(380, 380, 264, 264);
    ctx.strokeRect(380, 380, 264, 264);
    ctx.shadowBlur = 0;

    // Laser etching on chip
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EDYCELL-B14', 512, 470);

    ctx.fillStyle = '#00F0FF';
    ctx.font = '600 24px monospace';
    ctx.fillText('PRECISION APU', 512, 515);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px monospace';
    ctx.fillText('4nm 64-BIT ULTRA', 512, 555);

    // Surrounding micro-capacitors / SMD components
    ctx.fillStyle = '#cbd5e1';
    for (let x = 320; x <= 700; x += 30) {
      ctx.fillRect(x, 340, 16, 8);
      ctx.fillRect(x, 670, 16, 8);
    }
    for (let y = 390; y <= 630; y += 30) {
      ctx.fillRect(340, y, 8, 16);
      ctx.fillRect(670, y, 8, 16);
    }

    // Gold test pins array
    ctx.fillStyle = '#eab308';
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 8; col++) {
        ctx.beginPath();
        ctx.arc(150 + col * 20, 800 + row * 20, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Storage NAND Flash Chip
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.fillRect(400, 720, 224, 180);
    ctx.strokeRect(400, 720, 224, 180);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('UFS 4.0 NVMe', 512, 800);
    ctx.font = '18px monospace';
    ctx.fillText('HIGH-SPEED FLASH', 512, 835);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

/**
 * Creates texture for High-Capacity Lithium-Ion Battery
 */
export function createBatteryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Matte dark graphite cell wrap
    ctx.fillStyle = '#11151e';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle metallic brush sheen
    const brush = ctx.createLinearGradient(0, 0, 1024, 0);
    brush.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
    brush.addColorStop(0.3, 'rgba(255, 255, 255, 0.09)');
    brush.addColorStop(0.7, 'rgba(255, 255, 255, 0.02)');
    brush.addColorStop(1, 'rgba(255, 255, 255, 0.06)');
    ctx.fillStyle = brush;
    ctx.fillRect(0, 0, 1024, 1024);

    // Battery Brand Header
    ctx.textAlign = 'left';
    ctx.fillStyle = '#00F0FF';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('EDYCELL14 POWER CELL', 80, 120);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText('4,500 mAh', 80, 210);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 28px monospace';
    ctx.fillText('3.87V  17.41Wh  Li-ion Polymer', 80, 260);

    // Thin separator line
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 310);
    ctx.lineTo(940, 310);
    ctx.stroke();

    // High Quality Certification Badges
    ctx.fillStyle = '#94a3b8';
    ctx.font = '24px monospace';
    ctx.fillText('● EDYCELL QUALITY CERTIFIED 100% CYCLE', 80, 380);
    ctx.fillText('● OVERHEAT & SHORT-CIRCUIT PROTECTION', 80, 430);
    ctx.fillText('● TESTADO EM SÃO LUÍS — MARANHÃO', 80, 480);
    ctx.fillText('● DESCARTE ADEQUADO - RECICLÁVEL', 80, 530);

    // Stylized QR Code placeholder
    ctx.fillStyle = '#00F0FF';
    ctx.fillRect(720, 680, 180, 180);
    ctx.fillStyle = '#11151e';
    ctx.fillRect(740, 700, 140, 140);
    ctx.fillStyle = '#00F0FF';
    ctx.fillRect(760, 720, 100, 100);

    // Warning icons
    ctx.fillStyle = '#eab308';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('⚠ AVISO: NÃO PERFURAR OU INCINERAR', 80, 780);
    ctx.fillStyle = '#64748b';
    ctx.font = '22px sans-serif';
    ctx.fillText('Substituição recomendada por técnico qualificado.', 80, 825);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
