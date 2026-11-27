/**
 * CRAFTWELL INTERIORS - 3D ARCHITECTURAL HERO SCENE (THREE.JS)
 * Creates an interactive, elegant 3D architectural pavilion with wireframe aesthetics,
 * warm bronze lighting, and floating spatial particles.
 */

(function () {
  'use strict';

  // Check if WebGL and container exist
  const canvasContainer = document.getElementById('cw-hero-three-canvas');
  if (!canvasContainer || typeof THREE === 'undefined') return;

  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1D1D1B, 0.035);

  const camera = new THREE.PerspectiveCamera(
    45,
    canvasContainer.clientWidth / canvasContainer.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 1.2, 5.8);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  canvasContainer.appendChild(renderer.domElement);

  // Group to hold our architectural pavilion
  const pavilionGroup = new THREE.Group();
  scene.add(pavilionGroup);

  // Colors based on brand palette
  const bronzeColor = new THREE.Color(0xB18A62);
  const beigeColor = new THREE.Color(0xD8C7B3);
  const charcoalColor = new THREE.Color(0x252321);

  // 1. Monolithic Architectural Slabs (Tiered Pavilion Floors & Roof)
  const slabGeo = new THREE.BoxGeometry(2.8, 0.06, 2.8);
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x2A2A28,
    roughness: 0.3,
    metalness: 0.6
  });

  const baseSlab = new THREE.Mesh(slabGeo, slabMat);
  baseSlab.position.y = -0.9;
  pavilionGroup.add(baseSlab);

  const roofSlab = new THREE.Mesh(slabGeo, slabMat);
  roofSlab.position.y = 0.9;
  pavilionGroup.add(roofSlab);

  // Upper cantilever slab
  const upperCantileverGeo = new THREE.BoxGeometry(1.6, 0.04, 1.6);
  const upperCantilever = new THREE.Mesh(upperCantileverGeo, slabMat);
  upperCantilever.position.set(0.4, 1.25, -0.2);
  pavilionGroup.add(upperCantilever);

  // 2. Slender Architectural Bronze Columns
  const columnGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.8, 16);
  const columnMat = new THREE.MeshStandardMaterial({
    color: bronzeColor,
    roughness: 0.25,
    metalness: 0.85
  });

  const columnPositions = [
    [-1.2, 0, -1.2],
    [1.2, 0, -1.2],
    [-1.2, 0, 1.2],
    [1.2, 0, 1.2],
    [0.4, 0, 0.4]
  ];

  columnPositions.forEach(pos => {
    const col = new THREE.Mesh(columnGeo, columnMat);
    col.position.set(pos[0], pos[1], pos[2]);
    pavilionGroup.add(col);
  });

  // 3. Fluted Glass / Bronze Architectural Screen Panels
  const screenGeo = new THREE.PlaneGeometry(1.1, 1.74);
  const screenMat = new THREE.MeshPhysicalMaterial({
    color: beigeColor,
    transparent: true,
    opacity: 0.45,
    roughness: 0.1,
    transmission: 0.8,
    ior: 1.5,
    reflectivity: 0.5,
    side: THREE.DoubleSide
  });

  const screen1 = new THREE.Mesh(screenGeo, screenMat);
  screen1.position.set(-0.6, 0, 0.8);
  pavilionGroup.add(screen1);

  const screen2 = new THREE.Mesh(screenGeo, screenMat);
  screen2.rotation.y = Math.PI / 2;
  screen2.position.set(0.8, 0, -0.4);
  pavilionGroup.add(screen2);

  // 4. Central Geometric Kinetic Sculpture (Icosahedron / Diamond)
  const kineticGeo = new THREE.IcosahedronGeometry(0.4, 0);
  const kineticMat = new THREE.MeshStandardMaterial({
    color: bronzeColor,
    wireframe: true,
    roughness: 0.1,
    metalness: 0.95
  });
  const kineticMesh = new THREE.Mesh(kineticGeo, kineticMat);
  kineticMesh.position.set(0, 0, 0);
  pavilionGroup.add(kineticMesh);

  // Inner solid core
  const coreGeo = new THREE.OctahedronGeometry(0.2, 0);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xFFE8D1,
    wireframe: false
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  kineticMesh.add(coreMesh);

  // 5. Ambient Atmospheric Dust / Light Motes
  const particleCount = 180;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePos[i] = (Math.random() - 0.5) * 8;
    particlePos[i + 1] = (Math.random() - 0.5) * 6;
    particlePos[i + 2] = (Math.random() - 0.5) * 6;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

  const particleMat = new THREE.PointsMaterial({
    color: bronzeColor,
    size: 0.035,
    transparent: true,
    opacity: 0.55
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.4);
  keyLight.position.set(4, 5, 4);
  scene.add(keyLight);

  const bronzePointLight = new THREE.PointLight(bronzeColor, 2.5, 8);
  bronzePointLight.position.set(0, 0.2, 0);
  pavilionGroup.add(bronzePointLight);

  // Position pavilion towards the right half of the hero for balance with text
  function updatePavilionPosition() {
    const isMobile = window.innerWidth < 992;
    if (isMobile) {
      pavilionGroup.position.set(0, -0.2, -0.5);
      pavilionGroup.scale.set(0.75, 0.75, 0.75);
    } else {
      pavilionGroup.position.set(1.4, 0.1, 0);
      pavilionGroup.scale.set(1.15, 1.15, 1.15);
    }
  }
  updatePavilionPosition();

  // Mouse Interactivity & Parallax
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    targetRotationY = mouseX * 0.35;
    targetRotationX = mouseY * 0.25;
  }, { passive: true });

  // Animation Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const elapsedTime = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      // Subtle continuous floating rotation
      pavilionGroup.rotation.y += (targetRotationY - pavilionGroup.rotation.y) * 0.04 + delta * 0.06;
      pavilionGroup.rotation.x += (targetRotationX - pavilionGroup.rotation.x) * 0.04;

      // Kinetic sculpture internal spin
      kineticMesh.rotation.y += delta * 0.4;
      kineticMesh.rotation.x += delta * 0.25;
      coreMesh.rotation.y -= delta * 0.6;

      // Gentle vertical floating bob
      pavilionGroup.position.y += Math.sin(elapsedTime * 1.2) * 0.0008;

      // Slow particle float
      particleSystem.rotation.y = elapsedTime * 0.02;
    }

    renderer.render(scene, camera);
  }

  animate();

  // Resize Handler
  window.addEventListener('resize', () => {
    if (!canvasContainer) return;
    const width = canvasContainer.clientWidth;
    const height = canvasContainer.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    updatePavilionPosition();
  });
})();
