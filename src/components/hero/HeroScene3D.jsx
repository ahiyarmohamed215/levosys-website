import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import styles from './HeroScene3D.module.css';

/**
 * PROVISIONAL & REPLACEABLE 3D HERO SCENE ("Ascending Precision")
 *
 * Modular Three.js composition inspired directly by the supplied Levosys LS monogram:
 * stepped architectural glass/metallic prisms representing connected business systems,
 * bisected by a crisp luminous ascending white diagonal slash.
 *
 * Swap instructions: Once the owner uploads a hero reference into
 * `src/assets/hero-reference/`, refine or replace this module while keeping
 * graceful disposal, WebGL context-loss handling, and the `paused` prop intact.
 */

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createAscendingSlashShape() {
  // Tapered ascending comet wedge matching the diagonal slash on the LS logo.
  const shape = new THREE.Shape();
  shape.moveTo(-2.75, -1.32);
  shape.quadraticCurveTo(-0.35, -0.02, 2.08, 1.38);
  shape.absarc(2.2, 1.12, 0.28, Math.PI * 0.35, -Math.PI * 0.35, true);
  shape.quadraticCurveTo(-0.08, -0.25, -2.72, -1.42);
  shape.closePath();
  return shape;
}

export default function HeroScene3D({ paused = false, onFallback, onReady }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let animationFrameId = 0;
    let isDisposed = false;
    let isInView = true;
    const geometries = [];
    const materials = [];

    const trackGeo = (geo) => {
      geometries.push(geo);
      return geo;
    };

    const trackMat = (mat) => {
      materials.push(mat);
      return mat;
    };

    try {
      const width = Math.max(container.clientWidth, 300);
      const height = Math.max(container.clientHeight, 300);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;
      renderer.domElement.className = styles.canvas;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
      camera.position.set(0.35, 0.45, 7.6);
      camera.lookAt(0, 0.05, 0);

      // Studio-grade multi-hue lighting anchored to the brand navy/cerulean palette
      const hemiLight = new THREE.HemisphereLight(0xd0e2ee, 0x091e49, 1.4);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4.5, 6.0, 5.5);
      scene.add(keyLight);

      const cyanRim = new THREE.PointLight(0x38bdf8, 18, 16, 1.7);
      cyanRim.position.set(-3.2, 2.5, 3.2);
      scene.add(cyanRim);

      const tealBounce = new THREE.PointLight(0x2dd4bf, 11, 14, 1.8);
      tealBounce.position.set(2.8, -2.4, 2.6);
      scene.add(tealBounce);

      const amberAccent = new THREE.PointLight(0xf59e0b, 8, 12, 1.9);
      amberAccent.position.set(3.8, 2.2, -1.2);
      scene.add(amberAccent);

      const cobaltBack = new THREE.DirectionalLight(0x2676b5, 1.4);
      cobaltBack.position.set(-4, -2, -5);
      scene.add(cobaltBack);

      // Master sculptural group
      const sculpture = new THREE.Group();
      sculpture.rotation.set(0.14, -0.34, 0.02);
      scene.add(sculpture);

      // 6 stepped architectural prisms echoing the LS monogram & 6 service categories
      const prismSpecs = [
        // Rear indigo module
        {
          w: 0.72,
          h: 1.82,
          d: 0.48,
          pos: [-1.72, -0.18, -0.68],
          color: 0x4f5ee0,
          emissive: 0x1e256b,
          emissiveIntensity: 0.35,
          metalness: 0.45,
          roughness: 0.22,
          phase: 0.0,
          amp: 0.07,
        },
        // Primary left glacier-sky L-pillar
        {
          w: 0.88,
          h: 2.86,
          d: 0.62,
          pos: [-0.88, 0.28, -0.14],
          color: 0x9bc4e2,
          emissive: 0x2676b5,
          emissiveIntensity: 0.18,
          metalness: 0.55,
          roughness: 0.16,
          phase: 1.1,
          amp: 0.06,
        },
        // Upper center cerulean block (top of S)
        {
          w: 1.24,
          h: 1.16,
          d: 0.58,
          pos: [0.34, 1.06, -0.22],
          color: 0x38bdf8,
          emissive: 0x0c4a6e,
          emissiveIntensity: 0.28,
          metalness: 0.48,
          roughness: 0.18,
          phase: 2.0,
          amp: 0.065,
        },
        // Lower center operational teal prism
        {
          w: 1.12,
          h: 1.38,
          d: 0.54,
          pos: [0.22, -0.78, -0.26],
          color: 0x14b8a6,
          emissive: 0x0b4a46,
          emissiveIntensity: 0.32,
          metalness: 0.42,
          roughness: 0.2,
          phase: 2.9,
          amp: 0.06,
        },
        // Right deep cerulean cobalt S-pillar
        {
          w: 0.92,
          h: 2.48,
          d: 0.64,
          pos: [1.26, -0.12, -0.12],
          color: 0x2676b5,
          emissive: 0x0c2d57,
          emissiveIntensity: 0.32,
          metalness: 0.52,
          roughness: 0.16,
          phase: 3.8,
          amp: 0.065,
        },
        // Crisp warm amber accent prism for restrained colourful warmth
        {
          w: 0.56,
          h: 1.18,
          d: 0.44,
          pos: [2.04, -0.42, -0.58],
          color: 0xf59e0b,
          emissive: 0x78350f,
          emissiveIntensity: 0.3,
          metalness: 0.42,
          roughness: 0.22,
          phase: 4.7,
          amp: 0.08,
        },
      ];

      const animatedPrisms = [];

      prismSpecs.forEach((spec) => {
        const shape = createRoundedRectShape(spec.w, spec.h, 0.14);
        const geo = trackGeo(
          new THREE.ExtrudeGeometry(shape, {
            depth: spec.d,
            bevelEnabled: true,
            bevelThickness: 0.055,
            bevelSize: 0.045,
            bevelSegments: 4,
            curveSegments: 10,
          })
        );
        geo.center();

        const mat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: spec.color,
            emissive: spec.emissive,
            emissiveIntensity: spec.emissiveIntensity,
            metalness: spec.metalness,
            roughness: spec.roughness,
            clearcoat: 0.95,
            clearcoatRoughness: 0.12,
            reflectivity: 0.9,
          })
        );

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);

        // Delicate specular edge highlight for crisp architectural definition
        const edgeGeo = trackGeo(new THREE.EdgesGeometry(geo, 38));
        const edgeMat = trackMat(
          new THREE.LineBasicMaterial({
            color: 0xd0e2ee,
            transparent: true,
            opacity: 0.18,
          })
        );
        mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));

        sculpture.add(mesh);
        animatedPrisms.push({ mesh, baseY: spec.pos[1], phase: spec.phase, amp: spec.amp });
      });

      // Base translucent glass platform tie-bar echoing the grounded L-S base
      const baseShape = createRoundedRectShape(3.55, 0.34, 0.12);
      const baseGeo = trackGeo(
        new THREE.ExtrudeGeometry(baseShape, {
          depth: 0.56,
          bevelEnabled: true,
          bevelThickness: 0.04,
          bevelSize: 0.035,
          bevelSegments: 3,
        })
      );
      baseGeo.center();
      const baseMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x1c588e,
          metalness: 0.6,
          roughness: 0.22,
          clearcoat: 1.0,
          transparent: true,
          opacity: 0.88,
        })
      );
      const baseBar = new THREE.Mesh(baseGeo, baseMat);
      baseBar.position.set(0.18, -1.62, -0.05);
      sculpture.add(baseBar);

      // Signature luminous pure-white ascending diagonal slash (direct LS logo homage)
      const slashShape = createAscendingSlashShape();
      const slashGeo = trackGeo(
        new THREE.ExtrudeGeometry(slashShape, {
          depth: 0.16,
          bevelEnabled: true,
          bevelThickness: 0.035,
          bevelSize: 0.025,
          bevelSegments: 4,
          curveSegments: 16,
        })
      );
      slashGeo.center();
      const slashMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xfefefe,
          emissive: 0xd0e2ee,
          emissiveIntensity: 0.42,
          metalness: 0.12,
          roughness: 0.1,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
        })
      );
      const slashMesh = new THREE.Mesh(slashGeo, slashMat);
      slashMesh.position.set(0.08, -0.06, 0.72);
      sculpture.add(slashMesh);

      // Companion ultra-slim sky-blue vector tube beneath the white slash
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.65, -1.58, 0.52),
        new THREE.Vector3(-0.35, -0.45, 0.62),
        new THREE.Vector3(2.38, 1.05, 0.54),
      ]);
      const trailGeo = trackGeo(new THREE.TubeGeometry(curve, 32, 0.024, 8, false));
      const trailMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.85,
        })
      );
      sculpture.add(new THREE.Mesh(trailGeo, trailMat));

      // Two serene precision orbital rings
      const ringGeo1 = trackGeo(new THREE.TorusGeometry(2.68, 0.012, 12, 120));
      const ringMat1 = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x81b3d8,
          transparent: true,
          opacity: 0.28,
        })
      );
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.set(1.22, -0.34, 0.42);
      sculpture.add(ring1);

      const ringGeo2 = trackGeo(new THREE.TorusGeometry(2.18, 0.01, 10, 96));
      const ringMat2 = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.2,
        })
      );
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.set(-1.12, 0.44, 0.18);
      sculpture.add(ring2);

      // Crisp orbital anchor nodes
      const nodeGeo = trackGeo(new THREE.SphereGeometry(0.065, 16, 16));
      const nodeConfigs = [
        { pos: [-2.12, 1.24, 0.42], color: 0x38bdf8 },
        { pos: [2.42, 1.02, 0.52], color: 0xfefefe },
        { pos: [1.85, -1.52, 0.36], color: 0x2dd4bf },
        { pos: [-1.45, -1.48, 0.62], color: 0xf59e0b },
        { pos: [0.52, 2.02, -0.18], color: 0x818cf8 },
      ];
      const nodes = nodeConfigs.map((cfg) => {
        const mat = trackMat(new THREE.MeshBasicMaterial({ color: cfg.color }));
        const node = new THREE.Mesh(nodeGeo, mat);
        node.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        sculpture.add(node);
        return node;
      });

      // Gentle ambient dust field (lightweight, calm depth)
      const count = 42;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 * 3;
        const radius = 2.4 + (i % 5) * 0.48;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = ((i % 7) - 3) * 0.72;
        positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.6;
      }
      const particleGeo = trackGeo(new THREE.BufferGeometry());
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = trackMat(
        new THREE.PointsMaterial({
          color: 0xbdd3ea,
          size: 0.045,
          transparent: true,
          opacity: 0.52,
          sizeAttenuation: true,
        })
      );
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Subtle pointer parallax (desktop pointer only)
      const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
      const handlePointerMove = (event) => {
        if (event.pointerType === 'touch' || pausedRef.current) return;
        const nx = (event.clientX / window.innerWidth) * 2 - 1;
        const ny = (event.clientY / window.innerHeight) * 2 - 1;
        pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
        pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      // Responsive container resize observer
      const resizeObserver = new ResizeObserver((entries) => {
        if (isDisposed || !entries.length) return;
        const { width: nextW, height: nextH } = entries[0].contentRect;
        if (nextW < 10 || nextH < 10) return;
        camera.aspect = nextW / nextH;
        // Scale camera distance gracefully on narrow canvases so prisms never clip
        const baseZ = nextW < 420 ? 9.1 : 7.55;
        camera.position.z = baseZ;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
        renderer.render(scene, camera);
      });
      resizeObserver.observe(container);

      // Pause loop while scrolled off-screen to preserve GPU/battery
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          isInView = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.02 }
      );
      visibilityObserver.observe(container);

      // Graceful WebGL context-loss handler
      const handleContextLost = (event) => {
        event.preventDefault();
        if (!isDisposed && typeof onFallback === 'function') {
          onFallback();
        }
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      // Render first frame immediately so scene appears crisp right away
      renderer.render(scene, camera);
      setReady(true);
      if (typeof onReady === 'function') onReady();

      let elapsed = 0;
      let lastTime = performance.now();

      const animate = (now) => {
        if (isDisposed) return;
        animationFrameId = window.requestAnimationFrame(animate);

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (document.hidden || !isInView || pausedRef.current) {
          return;
        }

        elapsed += dt;

        pointer.x += (pointer.targetX - pointer.x) * 0.045;
        pointer.y += (pointer.targetY - pointer.y) * 0.045;

        sculpture.rotation.y = -0.34 + Math.sin(elapsed * 0.36) * 0.11 + pointer.x * 0.18;
        sculpture.rotation.x = 0.14 + Math.cos(elapsed * 0.28) * 0.045 + pointer.y * 0.1;

        for (let i = 0; i < animatedPrisms.length; i += 1) {
          const p = animatedPrisms[i];
          p.mesh.position.y = p.baseY + Math.sin(elapsed * 0.9 + p.phase) * p.amp;
        }

        slashMesh.position.y = -0.06 + Math.sin(elapsed * 0.72 + 0.6) * 0.04;
        ring1.rotation.z = 0.42 + elapsed * 0.07;
        ring2.rotation.z = 0.18 - elapsed * 0.055;
        particles.rotation.y = elapsed * 0.03;

        nodes.forEach((node, idx) => {
          const s = 1 + Math.sin(elapsed * 1.6 + idx * 1.3) * 0.16;
          node.scale.setScalar(s);
        });

        renderer.render(scene, camera);
      };

      animationFrameId = window.requestAnimationFrame(animate);

      return () => {
        isDisposed = true;
        window.cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', handlePointerMove);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
        if (renderer?.domElement) {
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer?.dispose();
      };
    } catch {
      if (typeof onFallback === 'function') {
        onFallback();
      }
      return undefined;
    }
  }, [onFallback, onReady]);

  return (
    <div
      ref={containerRef}
      className={`${styles.canvasWrap} ${ready ? styles.ready : ''}`}
      aria-hidden="true"
    />
  );
}
