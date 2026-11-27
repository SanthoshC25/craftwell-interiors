import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroThreeScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1D1D1B, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 5.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Architectural Pavilion Group
    const pavilionGroup = new THREE.Group();
    scene.add(pavilionGroup);

    const bronzeColor = new THREE.Color(0xB18A62);
    const beigeColor = new THREE.Color(0xD8C7B3);

    // Slabs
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

    const cantileverGeo = new THREE.BoxGeometry(1.6, 0.04, 1.6);
    const cantilever = new THREE.Mesh(cantileverGeo, slabMat);
    cantilever.position.set(0.4, 1.25, -0.2);
    pavilionGroup.add(cantilever);

    // Columns
    const columnGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.8, 16);
    const columnMat = new THREE.MeshStandardMaterial({
      color: bronzeColor,
      roughness: 0.25,
      metalness: 0.85
    });

    const colPositions = [
      [-1.2, 0, -1.2],
      [1.2, 0, -1.2],
      [-1.2, 0, 1.2],
      [1.2, 0, 1.2],
      [0.4, 0, 0.4]
    ];
    colPositions.forEach(pos => {
      const col = new THREE.Mesh(columnGeo, columnMat);
      col.position.set(pos[0], pos[1], pos[2]);
      pavilionGroup.add(col);
    });

    // Glass Screen Panels
    const screenGeo = new THREE.PlaneGeometry(1.1, 1.74);
    const screenMat = new THREE.MeshPhysicalMaterial({
      color: beigeColor,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      transmission: 0.8,
      ior: 1.5,
      side: THREE.DoubleSide
    });

    const screen1 = new THREE.Mesh(screenGeo, screenMat);
    screen1.position.set(-0.6, 0, 0.8);
    pavilionGroup.add(screen1);

    const screen2 = new THREE.Mesh(screenGeo, screenMat);
    screen2.rotation.y = Math.PI / 2;
    screen2.position.set(0.8, 0, -0.4);
    pavilionGroup.add(screen2);

    // Kinetic Diamond Core
    const kineticGeo = new THREE.IcosahedronGeometry(0.4, 0);
    const kineticMat = new THREE.MeshStandardMaterial({
      color: bronzeColor,
      wireframe: true,
      roughness: 0.1,
      metalness: 0.95
    });
    const kineticMesh = new THREE.Mesh(kineticGeo, kineticMat);
    pavilionGroup.add(kineticMesh);

    const coreGeo = new THREE.OctahedronGeometry(0.2, 0);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xFFE8D1 });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    kineticMesh.add(coreMesh);

    // Ambient Dust Particles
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
    const pointLight = new THREE.PointLight(bronzeColor, 2.5, 8);
    pointLight.position.set(0, 0.2, 0);
    pavilionGroup.add(pointLight);

    // Positioning
    function updatePosition() {
      const isMobile = window.innerWidth < 992;
      if (isMobile) {
        pavilionGroup.position.set(0, -0.2, -0.5);
        pavilionGroup.scale.set(0.75, 0.75, 0.75);
      } else {
        pavilionGroup.position.set(1.4, 0.1, 0);
        pavilionGroup.scale.set(1.15, 1.15, 1.15);
      }
    }
    updatePosition();

    // Mouse Interaction
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e) => {
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = mouseX * 0.35;
      targetRotationX = mouseY * 0.25;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Animation Loop
    let clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        pavilionGroup.rotation.y += (targetRotationY - pavilionGroup.rotation.y) * 0.04 + delta * 0.06;
        pavilionGroup.rotation.x += (targetRotationX - pavilionGroup.rotation.x) * 0.04;
        kineticMesh.rotation.y += delta * 0.4;
        kineticMesh.rotation.x += delta * 0.25;
        coreMesh.rotation.y -= delta * 0.6;
        pavilionGroup.position.y += Math.sin(elapsed * 1.2) * 0.0008;
        particleSystem.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
      updatePosition();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="cw-hero-three-container"></div>;
}
