import * as THREE from 'three';
import { createScreenTexture, createMotherboardTexture, createBatteryTexture } from './textureGenerators';

export interface Smartphone3DInstance {
  rootGroup: THREE.Group;
  screenMesh: THREE.Mesh;
  chassisMesh: THREE.Mesh;
  motherboardMesh: THREE.Mesh;
  batteryMesh: THREE.Mesh;
  cameraGroup: THREE.Group;
  backCoverMesh: THREE.Mesh;
  updateExplosion: (progress: number) => void;
  dispose: () => void;
}

/**
 * Helper to build a 2D rounded rectangle shape
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

export function createSmartphone3D(): Smartphone3DInstance {
  const rootGroup = new THREE.Group();

  const PHONE_WIDTH = 2.4;
  const PHONE_HEIGHT = 4.9;
  const CORNER_RADIUS = 0.42;
  const BODY_THICKNESS = 0.28;

  // 1. CHASSIS / TITANIUM FRAME
  const frameShape = createRoundedRectShape(PHONE_WIDTH, PHONE_HEIGHT, CORNER_RADIUS);
  const frameGeometry = new THREE.ExtrudeGeometry(frameShape, {
    depth: BODY_THICKNESS,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04
  });
  frameGeometry.center();

  const titaniumMaterial = new THREE.MeshStandardMaterial({
    color: 0x141a24,
    metalness: 0.88,
    roughness: 0.28,
  });

  const chassisMesh = new THREE.Mesh(frameGeometry, titaniumMaterial);
  rootGroup.add(chassisMesh);

  // Buttons & Details on Chassis
  // Volume Up & Down (Left side)
  const buttonGeo = new THREE.BoxGeometry(0.04, 0.45, 0.06);
  const buttonMat = new THREE.MeshStandardMaterial({ color: 0x00F0FF, metalness: 0.9, roughness: 0.2 });
  const volUp = new THREE.Mesh(buttonGeo, buttonMat);
  volUp.position.set(-PHONE_WIDTH / 2 - 0.02, 0.8, 0);
  chassisMesh.add(volUp);

  const volDown = new THREE.Mesh(buttonGeo, buttonMat);
  volDown.position.set(-PHONE_WIDTH / 2 - 0.02, 0.2, 0);
  chassisMesh.add(volDown);

  // Power Button (Right side)
  const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 0.06), buttonMat);
  powerBtn.position.set(PHONE_WIDTH / 2 + 0.02, 0.5, 0);
  chassisMesh.add(powerBtn);

  // USB-C Port cutout visual at bottom
  const usbcGeo = new THREE.BoxGeometry(0.35, 0.08, 0.08);
  const usbcMat = new THREE.MeshBasicMaterial({ color: 0x0066FF });
  const usbcMesh = new THREE.Mesh(usbcGeo, usbcMat);
  usbcMesh.position.set(0, -PHONE_HEIGHT / 2 - 0.02, 0);
  chassisMesh.add(usbcMesh);

  // 2. FRONT SCREEN (OLED)
  const screenShape = createRoundedRectShape(PHONE_WIDTH - 0.08, PHONE_HEIGHT - 0.08, CORNER_RADIUS - 0.04);
  const screenGeometry = new THREE.ShapeGeometry(screenShape);
  const screenTexture = createScreenTexture();

  const screenMaterial = new THREE.MeshBasicMaterial({
    map: screenTexture,
    transparent: true,
  });

  const screenMesh = new THREE.Mesh(screenGeometry, screenMaterial);
  screenMesh.position.set(0, 0, BODY_THICKNESS / 2 + 0.045);
  rootGroup.add(screenMesh);

  // Glass Bezel around screen
  const bezelGeo = new THREE.RingGeometry(0.1, 0.12, 32);
  const bezelMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF, wireframe: true, transparent: true, opacity: 0.15 });
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  screenMesh.add(bezelMesh);

  // 3. MOTHERBOARD / LOGIC BOARD (PCB)
  const mbGeo = new THREE.PlaneGeometry(1.9, 1.8);
  const mbTexture = createMotherboardTexture();
  const mbMaterial = new THREE.MeshStandardMaterial({
    map: mbTexture,
    metalness: 0.7,
    roughness: 0.35,
    emissive: 0x002244,
    emissiveIntensity: 0.4
  });
  const motherboardMesh = new THREE.Mesh(mbGeo, mbMaterial);
  motherboardMesh.position.set(0, 1.0, 0.04);
  rootGroup.add(motherboardMesh);

  // Micro Heatsink copper plate
  const copperPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.9, roughness: 0.25 })
  );
  copperPlate.position.set(0.4, 0.3, 0.03);
  motherboardMesh.add(copperPlate);

  // 4. LITHIUM-ION BATTERY PACK
  const battGeo = new THREE.BoxGeometry(1.85, 2.3, 0.1);
  const battTexture = createBatteryTexture();
  const battMaterial = new THREE.MeshStandardMaterial({
    map: battTexture,
    metalness: 0.5,
    roughness: 0.4,
  });
  const batteryMesh = new THREE.Mesh(battGeo, battMaterial);
  batteryMesh.position.set(0, -1.0, -0.02);
  rootGroup.add(batteryMesh);

  // Gold Ribbon Connector for battery
  const ribbonGeo = new THREE.BoxGeometry(0.25, 0.5, 0.02);
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.3 });
  const battRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  battRibbon.position.set(0.5, 1.25, 0.04);
  batteryMesh.add(battRibbon);

  // 5. TRIPLE PRO CAMERA MODULE
  const cameraGroup = new THREE.Group();
  cameraGroup.position.set(-0.45, 1.45, -BODY_THICKNESS / 2 - 0.04);

  // Camera Island base plate
  const camBaseShape = createRoundedRectShape(1.15, 1.15, 0.25);
  const camBaseGeo = new THREE.ExtrudeGeometry(camBaseShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.02,
    bevelThickness: 0.02
  });
  camBaseGeo.center();
  const camBaseMat = new THREE.MeshStandardMaterial({
    color: 0x090e17,
    metalness: 0.85,
    roughness: 0.3
  });
  const camBaseMesh = new THREE.Mesh(camBaseGeo, camBaseMat);
  cameraGroup.add(camBaseMesh);

  // 3 Camera Lenses
  const lensPositions = [
    [-0.26, 0.26],
    [-0.26, -0.26],
    [0.26, 0]
  ];

  lensPositions.forEach(([lx, ly]) => {
    // Metal Ring barrel
    const ringGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.1, 32);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.95,
      roughness: 0.15
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(lx, ly, -0.05);
    cameraGroup.add(ringMesh);

    // Cyan glowing rim ring
    const cyanRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.015, 16, 32),
      new THREE.MeshBasicMaterial({ color: 0x00F0FF })
    );
    cyanRim.position.set(lx, ly, -0.1);
    cameraGroup.add(cyanRim);

    // Convex Optical Glass Element with multi-coating reflection
    const glassGeo = new THREE.SphereGeometry(0.18, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    glassGeo.rotateX(-Math.PI / 2);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x020617,
      transmission: 0.85,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.55,
      specularColor: new THREE.Color(0x38bdf8),
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(lx, ly, -0.08);
    cameraGroup.add(glassMesh);
  });

  // LiDAR & Flash
  const flashMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.1, 16),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  flashMesh.position.set(0.26, 0.32, -0.05);
  cameraGroup.add(flashMesh);

  const lidarMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.08, 16),
    new THREE.MeshBasicMaterial({ color: 0x020617 })
  );
  lidarMesh.position.set(0.26, -0.32, -0.05);
  cameraGroup.add(lidarMesh);

  rootGroup.add(cameraGroup);

  // 6. REAR COVER (Matte Titanium Frosted Glass)
  const backShape = createRoundedRectShape(PHONE_WIDTH - 0.02, PHONE_HEIGHT - 0.02, CORNER_RADIUS);
  const backGeometry = new THREE.ShapeGeometry(backShape);
  const backMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0f1d,
    metalness: 0.8,
    roughness: 0.38,
    side: THREE.DoubleSide
  });
  const backCoverMesh = new THREE.Mesh(backGeometry, backMaterial);
  backCoverMesh.position.set(0, 0, -BODY_THICKNESS / 2 - 0.035);
  rootGroup.add(backCoverMesh);

  // Subtle rear Edycell emblem
  const rearLogo = new THREE.Mesh(
    new THREE.RingGeometry(0.15, 0.2, 32),
    new THREE.MeshBasicMaterial({ color: 0x00F0FF, transparent: true, opacity: 0.3 })
  );
  rearLogo.position.set(0, 0, -0.01);
  backCoverMesh.add(rearLogo);

  // Original Resting Coordinates
  const restScreenZ = BODY_THICKNESS / 2 + 0.045;
  const restMotherboardZ = 0.04;
  const restBatteryZ = -0.02;
  const restCameraZ = -BODY_THICKNESS / 2 - 0.04;
  const restBackZ = -BODY_THICKNESS / 2 - 0.035;

  /**
   * Explodes or reassembles the smartphone components along 3D axes
   * @param progress 0 (fully assembled) to 1 (maximum exploded view)
   */
  const updateExplosion = (progress: number) => {
    const clampedProgress = Math.max(0, Math.min(1, progress));

    // Screen separates forward along +Z and tilts slightly for dramatic perspective
    screenMesh.position.z = restScreenZ + clampedProgress * 2.3;
    screenMesh.rotation.y = clampedProgress * 0.12;

    // Motherboard lifts forward and shifts right
    motherboardMesh.position.z = restMotherboardZ + clampedProgress * 1.35;
    motherboardMesh.position.x = clampedProgress * 0.45;
    motherboardMesh.rotation.z = clampedProgress * -0.08;

    // Battery pulls forward slightly less and shifts left
    batteryMesh.position.z = restBatteryZ + clampedProgress * 0.95;
    batteryMesh.position.x = -clampedProgress * 0.55;
    batteryMesh.rotation.y = clampedProgress * -0.1;

    // Camera module elevates backwards along -Z and shifts up
    cameraGroup.position.z = restCameraZ - clampedProgress * 1.35;
    cameraGroup.position.y = 1.45 + clampedProgress * 0.35;
    cameraGroup.rotation.x = clampedProgress * -0.15;

    // Back cover pushes backwards along -Z
    backCoverMesh.position.z = restBackZ - clampedProgress * 1.95;
    backCoverMesh.rotation.y = clampedProgress * -0.1;

    // Chassis stays central anchor with subtle breathing
    chassisMesh.position.z = 0;
  };

  const dispose = () => {
    frameGeometry.dispose();
    titaniumMaterial.dispose();
    screenGeometry.dispose();
    screenTexture.dispose();
    screenMaterial.dispose();
    mbGeo.dispose();
    mbTexture.dispose();
    mbMaterial.dispose();
    battGeo.dispose();
    battTexture.dispose();
    battMaterial.dispose();
    camBaseGeo.dispose();
    camBaseMat.dispose();
    backGeometry.dispose();
    backMaterial.dispose();
  };

  return {
    rootGroup,
    screenMesh,
    chassisMesh,
    motherboardMesh,
    batteryMesh,
    cameraGroup,
    backCoverMesh,
    updateExplosion,
    dispose
  };
}
