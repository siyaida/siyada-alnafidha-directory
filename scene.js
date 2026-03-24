// Neural Network 3D Hero Scene - Three.js ES Module
// Siyada Al-Nafidha Directory
// Uses Three.js v0.160.0 via importmap

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

(function init() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) {
    console.warn('heroCanvas element not found, retrying after DOMContentLoaded');
    document.addEventListener('DOMContentLoaded', () => {
      const c = document.getElementById('heroCanvas');
      if (c) startScene(c);
      else console.error('heroCanvas element not found in DOM');
    });
    return;
  }
  startScene(canvas);
})();

function startScene(canvas) {
  // ── Constants & Config ──────────────────────────────────────────────
  const BG_COLOR = 0x040609;
  const COLORS = [
    new THREE.Color(0x10b981), // emerald
    new THREE.Color(0x0891b2), // cyan
    new THREE.Color(0xa855f7), // purple
  ];
  const isMobile = window.innerWidth < 768;
  const NODE_COUNT = isMobile ? 30 : 70;
  const PARTICLE_COUNT = isMobile ? 60 : 200;
  const CONNECTION_DISTANCE = 8;
  const CONNECTION_UPDATE_INTERVAL = 3; // frames
  const BLOOM_ENABLED = !isMobile;

  // ── State ───────────────────────────────────────────────────────────
  let mouse = { x: 0, y: 0 };
  let animationId = null;
  let frameCount = 0;
  let isVisible = true;

  // ── Renderer ────────────────────────────────────────────────────────
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (e) {
    console.error('WebGL not supported:', e);
    return;
  }

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(BG_COLOR, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // ── Scene & Camera ──────────────────────────────────────────────────
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG_COLOR);

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 30);

  // ── Post-Processing ─────────────────────────────────────────────────
  let composer = null;
  if (BLOOM_ENABLED) {
    try {
      composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.8,  // strength
        0.4,  // radius
        0.2   // threshold
      );
      composer.addPass(bloomPass);

      const outputPass = new OutputPass();
      composer.addPass(outputPass);
    } catch (e) {
      console.warn('Post-processing setup failed, falling back to basic render:', e);
      composer = null;
    }
  }

  // ── Neural Network Nodes ────────────────────────────────────────────
  const nodeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
  const nodes = [];

  for (let i = 0; i < NODE_COUNT; i++) {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const material = new THREE.MeshBasicMaterial({ color: color.clone() });
    const mesh = new THREE.Mesh(nodeGeometry, material);

    const x = THREE.MathUtils.randFloatSpread(30);  // -15 to 15
    const y = THREE.MathUtils.randFloatSpread(20);  // -10 to 10
    const z = THREE.MathUtils.randFloatSpread(16);  // -8 to 8

    mesh.position.set(x, y, z);

    // Point light per node
    const light = new THREE.PointLight(color.clone(), 0.3, 8);
    light.position.copy(mesh.position);
    mesh.add(light);

    scene.add(mesh);

    nodes.push({
      mesh,
      light,
      basePosition: new THREE.Vector3(x, y, z),
      phaseX: Math.random() * Math.PI * 2,
      phaseY: Math.random() * Math.PI * 2,
      phaseZ: Math.random() * Math.PI * 2,
      amplitudeX: 0.3 + Math.random() * 0.5,
      amplitudeY: 0.3 + Math.random() * 0.5,
      amplitudeZ: 0.1 + Math.random() * 0.3,
      speedX: 0.2 + Math.random() * 0.4,
      speedY: 0.2 + Math.random() * 0.4,
      speedZ: 0.15 + Math.random() * 0.3,
    });
  }

  // ── Connection Lines ────────────────────────────────────────────────
  const connectionGroup = new THREE.Group();
  scene.add(connectionGroup);

  // Pre-allocate reusable materials at different opacity levels for performance
  const lineMaterials = [];
  const OPACITY_STEPS = 8;
  for (let i = 0; i < OPACITY_STEPS; i++) {
    const opacity = 0.08 + (0.07 * (1 - i / (OPACITY_STEPS - 1)));
    lineMaterials.push(
      new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity,
        depthWrite: false,
      })
    );
  }

  function updateConnections() {
    // Dispose old geometries
    while (connectionGroup.children.length > 0) {
      const child = connectionGroup.children[0];
      if (child.geometry) child.geometry.dispose();
      connectionGroup.remove(child);
    }

    const positions = nodes.map((n) => n.mesh.position);

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = positions[i].distanceTo(positions[j]);
        if (dist < CONNECTION_DISTANCE) {
          const points = [positions[i].clone(), positions[j].clone()];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);

          // Map distance to material index (closer = more opaque = lower index)
          const t = dist / CONNECTION_DISTANCE;
          const matIndex = Math.min(
            Math.floor(t * OPACITY_STEPS),
            OPACITY_STEPS - 1
          );

          const line = new THREE.Line(geometry, lineMaterials[matIndex]);
          line.frustumCulled = false;
          connectionGroup.add(line);
        }
      }
    }
  }

  // Initial connections
  updateConnections();

  // ── Central Torus Knot ──────────────────────────────────────────────
  const torusKnotGeometry = new THREE.TorusKnotGeometry(3, 0.8, 100, 16);
  const torusKnotMaterial = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const torusKnot = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
  torusKnot.position.set(0, 0, 0);
  scene.add(torusKnot);

  // ── Background Particles ───────────────────────────────────────────
  const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // Random position on a sphere surface, distributed within radius 40
    const radius = 10 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    particlePositions[i * 3 + 2] = radius * Math.cos(phi);
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(particlePositions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.08,
    color: 0xffffff,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particleSystem);

  // ── Subtle Ambient Light ────────────────────────────────────────────
  const ambientLight = new THREE.AmbientLight(0x111111, 0.5);
  scene.add(ambientLight);

  // ── Mouse Parallax ─────────────────────────────────────────────────
  const targetCameraPos = { x: 0, y: 0 };

  function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    targetCameraPos.x = mouse.x * 2.5;
    targetCameraPos.y = mouse.y * 1.5;
  }

  // Touch parallax for mobile
  function onTouchMove(event) {
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;
      targetCameraPos.x = mouse.x * 2.5;
      targetCameraPos.y = mouse.y * 1.5;
    }
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });

  // ── Scroll Fade ─────────────────────────────────────────────────────
  function onScroll() {
    const heroSection = canvas.parentElement || canvas.closest('section') || canvas;
    const rect = heroSection.getBoundingClientRect();
    const heroHeight = rect.height || window.innerHeight;

    // Calculate how far we've scrolled past the hero
    const scrolled = Math.max(0, -rect.top);
    const fadeStart = heroHeight * 0.3;
    const fadeEnd = heroHeight * 0.9;

    if (scrolled <= fadeStart) {
      canvas.style.opacity = '1';
      isVisible = true;
    } else if (scrolled >= fadeEnd) {
      canvas.style.opacity = '0';
      isVisible = false;
    } else {
      const t = (scrolled - fadeStart) / (fadeEnd - fadeStart);
      canvas.style.opacity = String(1 - t);
      isVisible = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Resize Handler ──────────────────────────────────────────────────
  function onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (composer) {
      composer.setSize(width, height);
    }
  }

  window.addEventListener('resize', onResize, { passive: true });

  // ── Animation Loop ──────────────────────────────────────────────────
  const clock = new THREE.Clock();

  function animate() {
    animationId = requestAnimationFrame(animate);

    // Skip rendering when fully scrolled away
    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();
    frameCount++;

    // ── Animate Nodes (sinusoidal floating) ──
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const mesh = node.mesh;

      mesh.position.x =
        node.basePosition.x +
        Math.sin(elapsed * node.speedX + node.phaseX) * node.amplitudeX;
      mesh.position.y =
        node.basePosition.y +
        Math.sin(elapsed * node.speedY + node.phaseY) * node.amplitudeY;
      mesh.position.z =
        node.basePosition.z +
        Math.sin(elapsed * node.speedZ + node.phaseZ) * node.amplitudeZ;
    }

    // ── Update Connections (every N frames) ──
    if (frameCount % CONNECTION_UPDATE_INTERVAL === 0) {
      updateConnections();
    }

    // ── Rotate Central Torus Knot ──
    torusKnot.rotation.x += 0.002;
    torusKnot.rotation.y += 0.003;
    torusKnot.rotation.z += 0.001;

    // ── Rotate Particle System ──
    particleSystem.rotation.y += 0.0003;
    particleSystem.rotation.x += 0.0001;

    // ── Mouse Parallax on Camera ──
    camera.position.x += (targetCameraPos.x - camera.position.x) * 0.03;
    camera.position.y += (targetCameraPos.y - camera.position.y) * 0.03;
    camera.rotation.y = -mouse.x * 0.02;
    camera.rotation.x = mouse.y * 0.02;
    camera.lookAt(
      camera.position.x * 0.3,
      camera.position.y * 0.3,
      0
    );

    // ── Render ──
    if (composer) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  // ── Visibility API (pause when tab hidden) ──────────────────────────
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      clock.stop();
    } else {
      clock.start();
      if (!animationId) {
        animate();
      }
    }
  });

  // ── Start ───────────────────────────────────────────────────────────
  animate();
}
