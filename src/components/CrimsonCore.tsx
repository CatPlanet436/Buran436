import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type PointerState = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  active: boolean;
};

export default function CrimsonCore() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!host || !canvas || !('WebGLRenderingContext' in window) || reducedMotion) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | undefined;
    let frame = 0;
    let disposed = false;
    let visible = true;
    let geometryFrame = 0;
    let geometryUpdateEvery = 2;
    let qualityFrameCount = 0;
    let qualityWindowStart = performance.now();
    let contextLost = false;
    let observer: IntersectionObserver | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let scrollTween: gsap.core.Tween | undefined;
    let environmentTexture: THREE.Texture | undefined;
    let sculpture: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial> | undefined;
    let keyLight!: THREE.PointLight;
    let fillLight!: THREE.PointLight;
    let scene!: THREE.Scene;
    let camera!: THREE.PerspectiveCamera;
    let group!: THREE.Group;
    let sculptedPositions!: Float32Array;
    let transitionPositions!: Float32Array;
    let sculptedNormals!: Float32Array;

    const pointer: PointerState = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
    const pointerNdc = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const interactionPoint = new THREE.Vector3();
    const targetInteractionPoint = new THREE.Vector3();
    let interactionStrength = 0;
    const cleanups: Array<() => void> = [];

    try {
      const webglRenderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer = webglRenderer;

      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      const cores = navigator.hardwareConcurrency || 4;
      const lowPower = memory <= 4 || cores <= 4;
      const qualityCap = lowPower ? 1 : window.innerWidth < 1500 ? 1.35 : 1.7;
      webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qualityCap));
      webglRenderer.setSize(host.clientWidth, host.clientHeight, false);
      webglRenderer.transmissionResolutionScale = lowPower ? 0.68 : 1;
      webglRenderer.outputColorSpace = THREE.SRGBColorSpace;
      webglRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      webglRenderer.toneMappingExposure = 1.12;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(33, host.clientWidth / host.clientHeight, 0.1, 100);
      camera.position.set(0, 0, 7.3);

      const pmrem = new THREE.PMREMGenerator(webglRenderer);
      const room = new RoomEnvironment();
      environmentTexture = pmrem.fromScene(room, 0.04).texture;
      scene.environment = environmentTexture;
      pmrem.dispose();
      room.dispose();

      group = new THREE.Group();
      scene.add(group);

      // A deliberately asymmetric, tapered silhouette: broad and weighted below,
      // with a soft rising shoulder rather than a conventional spherical outline.
      const geometry = new THREE.SphereGeometry(1.48, lowPower ? 72 : 104, lowPower ? 56 : 76);
      const position = geometry.attributes.position as THREE.BufferAttribute;
      const sourcePositions = new Float32Array(position.array.length);
      sourcePositions.set(position.array as ArrayLike<number>);

      for (let i = 0; i < position.count; i += 1) {
        const offset = i * 3;
        const x = sourcePositions[offset];
        const y = sourcePositions[offset + 1];
        const z = sourcePositions[offset + 2];
        const broadWave =
          1 +
          0.205 * Math.sin(y * 2.25 + z * 1.2) * Math.cos(x * 1.85 - z * 0.7) +
          0.115 * Math.sin(x * 3.05 + y * 1.55) +
          0.07 * Math.cos(z * 3.45 - y * 2.1);
        const upperTaper = 1 - 0.145 * THREE.MathUtils.smoothstep(y, 0.02, 0.94);
        const lowerWeight = 1 + 0.095 * THREE.MathUtils.smoothstep(-y, 0.02, 0.94);
        const leftPinch = 1 - 0.19 * Math.exp(-((x + 0.42) ** 2 + (y - 0.12) ** 2) * 5.2);
        const rightFold = 1 + 0.155 * Math.exp(-((x - 0.48) ** 2 + (y + 0.24) ** 2) * 6.1);
        const asymmetry = (1 + 0.105 * x - 0.07 * y + 0.045 * Math.sin(y * 2.7)) * leftPinch * rightFold;
        const radius = broadWave * upperTaper * lowerWeight * asymmetry;
        const twist = 0.19 * Math.sin(y * 2.05 + z * 1.15);
        const px = x * radius * 1.13;
        const pz = z * radius * 0.9;

        position.setXYZ(
          i,
          px * Math.cos(twist) - pz * Math.sin(twist),
          y * radius * 0.96 + 0.13 * Math.sin(x * 2.1 + z * 1.15) * (1 + y * 0.35) + 0.055 * Math.sin(z * 2.1 - x * 1.25) * THREE.MathUtils.smoothstep(y, -0.15, 0.9),
          px * Math.sin(twist) + pz * Math.cos(twist) + 0.08 * Math.sin(x * 2.65 - y * 1.25),
        );
      }

      geometry.computeVertexNormals();
      sculptedPositions = new Float32Array(position.array.length);
      sculptedPositions.set(position.array as ArrayLike<number>);
      const initialNormals = geometry.attributes.normal as THREE.BufferAttribute;
      sculptedNormals = new Float32Array(initialNormals.array.length);
      sculptedNormals.set(initialNormals.array as ArrayLike<number>);
      transitionPositions = new Float32Array(sculptedPositions.length);

      for (let i = 0; i < position.count; i += 1) {
        const offset = i * 3;
        const x = sourcePositions[offset];
        const y = sourcePositions[offset + 1];
        const z = sourcePositions[offset + 2];
        const softened = 1 + 0.09 * Math.sin(y * 1.8 + z * 0.9) * Math.cos(x * 1.55) + 0.045 * Math.sin(x * 2.3 + y);
        transitionPositions[offset] = x * softened * 1.18;
        transitionPositions[offset + 1] = y * softened * 0.94 + 0.055 * Math.sin(x * 1.6);
        transitionPositions[offset + 2] = z * softened * 0.91;
      }

      const material = new THREE.MeshPhysicalMaterial({
        color: 0x9c1b34,
        metalness: 0.08,
        roughness: 0.072,
        transmission: 0.94,
        thickness: 2.65,
        ior: 1.52,
        clearcoat: 1,
        clearcoatRoughness: 0.055,
        attenuationColor: new THREE.Color(0x751326),
        attenuationDistance: 0.92,
        dispersion: 0.035,
        iridescence: 0.055,
        iridescenceIOR: 1.28,
        iridescenceThicknessRange: [110, 290],
        envMapIntensity: 1.38,
      });
      // A restrained Fresnel response adds a readable polished edge without a
      // synthetic neon outline. Reflections remain environment-driven and rotate
      // naturally with the sculpture's changing surface normals.
      material.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
            float coreFresnel = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.35);
            float coreEdge = smoothstep(0.12, 0.88, coreFresnel);
            outgoingLight += vec3(0.34, 0.018, 0.052) * coreFresnel * 0.46;
            outgoingLight += vec3(0.92, 0.34, 0.40) * pow(coreFresnel, 7.5) * 0.62 * coreEdge;
            #include <opaque_fragment>
          `,
        );
      };
      material.customProgramCacheKey = () => 'buran436-crimson-fresnel-v1';
      sculpture = new THREE.Mesh(geometry, material);
      group.add(sculpture);

      keyLight = new THREE.PointLight(0xffd0d5, 112, 14);
      keyLight.position.set(-3.2, 3.1, 4.2);
      scene.add(keyLight);

      fillLight = new THREE.PointLight(0xe33d50, 34, 11);
      fillLight.position.set(3.2, -0.8, 2.5);
      scene.add(fillLight);

      const rim = new THREE.PointLight(0xffe1e4, 84, 12);
      rim.position.set(1.2, 3.4, -3.2);
      scene.add(rim);
      const low = new THREE.PointLight(0x681329, 22, 9);
      low.position.set(-2, -3, 1);
      scene.add(low);
      scene.add(new THREE.AmbientLight(0x54202d, 0.68));

      const startedAt = performance.now();

      const onMove = (event: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = (event.clientY - rect.top) / rect.height;
        // Keep pointer coordinates in normalized device space for precise surface raycasting.
        pointer.targetX = (nx - 0.5) * 2;
        pointer.targetY = -(ny - 0.5) * 2;
        pointerNdc.set(pointer.targetX, pointer.targetY);
        pointer.active = true;
      };
      const onLeave = () => {
        pointer.targetX = 0;
        pointer.targetY = 0;
        pointer.active = false;
      };

      host.addEventListener('pointermove', onMove, { passive: true });
      host.addEventListener('pointerleave', onLeave, { passive: true });
      cleanups.push(() => {
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      });

      const onContextLost = (event: Event) => {
        event.preventDefault();
        contextLost = true;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        setFallback(true);
      };
      canvas.addEventListener('webglcontextlost', onContextLost, false);
      cleanups.push(() => canvas.removeEventListener('webglcontextlost', onContextLost, false));

      const resize = () => {
        if (!host.clientWidth || !host.clientHeight) return;
        webglRenderer.setSize(host.clientWidth, host.clientHeight, false);
        camera.aspect = host.clientWidth / host.clientHeight;
        camera.updateProjectionMatrix();
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      observer = new IntersectionObserver((entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !frame && !contextLost) frame = requestAnimationFrame(animate);
        else if (!visible && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      });
      observer.observe(host);

      const scrollState = { progress: 0 };
      scrollTween = gsap.to(scrollState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });

      const animate = () => {
        if (disposed || !visible) {
          frame = 0;
          return;
        }
        frame = requestAnimationFrame(animate);
        qualityFrameCount += 1;
        const qualityNow = performance.now();
        if (qualityNow - qualityWindowStart >= 2200) {
          const fps = qualityFrameCount * 1000 / (qualityNow - qualityWindowStart);
          if (fps < 38) {
            geometryUpdateEvery = 4;
            const targetRatio = Math.min(window.devicePixelRatio || 1, 0.82);
            if (webglRenderer.getPixelRatio() > targetRatio) {
              webglRenderer.setPixelRatio(targetRatio);
              webglRenderer.setSize(host.clientWidth, host.clientHeight, false);
            }
          } else if (fps < 52) {
            geometryUpdateEvery = 3;
            const targetRatio = Math.min(window.devicePixelRatio || 1, 1);
            if (webglRenderer.getPixelRatio() > targetRatio) {
              webglRenderer.setPixelRatio(targetRatio);
              webglRenderer.setSize(host.clientWidth, host.clientHeight, false);
            }
          }
          qualityFrameCount = 0;
          qualityWindowStart = qualityNow;
        }

        const time = (performance.now() - startedAt) / 1000;
        pointer.x += (pointer.targetX - pointer.x) * 0.055;
        pointer.y += (pointer.targetY - pointer.y) * 0.055;
        const progress = scrollState.progress;
        const morph = THREE.MathUtils.smoothstep(progress, 0, 0.94);

        // Raycast against the actual glass surface. The interaction point is kept
        // in sculpture-local coordinates, so the deformation follows its rotation.
        group.updateMatrixWorld(true);
        let hasSurfaceHit = false;
        if (pointer.active && morph < 0.72 && (qualityFrameCount & 1) === 0) {
          raycaster.setFromCamera(pointerNdc, camera);
          const hit = raycaster.intersectObject(sculpture!, false)[0];
          if (hit) {
            targetInteractionPoint.copy(group.worldToLocal(hit.point.clone()));
            hasSurfaceHit = true;
          }
        }
        interactionStrength += ((hasSurfaceHit ? 1 : 0) - interactionStrength) * 0.12;
        if (hasSurfaceHit) interactionPoint.lerp(targetInteractionPoint, 0.18);
        else interactionStrength *= 0.94;

        // Rebuild from immutable sculpted positions. A local pressure field pushes
        // along the surface normal, with a soft raised rim and a delayed micro-ripple.
        // This reads as a fingertip gently pressing a thick glass droplet.
        if (geometryFrame++ % geometryUpdateEvery === 0) {
          const vertex = geometry.attributes.position as THREE.BufferAttribute;
          const touch = interactionStrength * (1 - morph);
          for (let i = 0; i < vertex.count; i += 1) {
            const offset = i * 3;
            const baseX = THREE.MathUtils.lerp(sculptedPositions[offset], transitionPositions[offset], morph);
            const baseY = THREE.MathUtils.lerp(sculptedPositions[offset + 1], transitionPositions[offset + 1], morph);
            const baseZ = THREE.MathUtils.lerp(sculptedPositions[offset + 2], transitionPositions[offset + 2], morph);
            const dx = baseX - interactionPoint.x;
            const dy = baseY - interactionPoint.y;
            const dz = baseZ - interactionPoint.z;
            const distanceSq = dx * dx + dy * dy + dz * dz;
            const distance = Math.sqrt(distanceSq);
            const pressure = Math.exp(-distanceSq * 10.5) * touch;
            const raisedRim = Math.exp(-((distance - 0.24) ** 2) * 34) * touch;
            const ripple = Math.sin(time * 2.35 - distance * 10.5) * 0.0065 * pressure;
            const ambient = Math.sin(time * 0.31 + baseY * 2.1 + baseZ * 1.25) * 0.006;
            const secondary = Math.cos(time * 0.23 + baseX * 1.6) * 0.0035;
            const displacement = -0.052 * pressure + 0.019 * raisedRim + ripple + ambient;
            const nx = sculptedNormals[offset];
            const ny = sculptedNormals[offset + 1];
            const nz = sculptedNormals[offset + 2];

            vertex.setXYZ(
              i,
              baseX + nx * displacement,
              baseY + ny * displacement + secondary,
              baseZ + nz * displacement,
            );
          }
          vertex.needsUpdate = true;
          geometry.computeVertexNormals();
        }

        group.rotation.y = Math.sin(time * 0.2) * 0.085 + pointer.x * 0.075 + progress * 0.12;
        group.rotation.x = Math.cos(time * 0.17) * 0.045 + pointer.y * 0.055;
        group.rotation.z = Math.sin(time * 0.11) * 0.022 - pointer.x * 0.014;
        group.position.x = progress * 0.82 + pointer.x * 0.035;
        group.position.y = Math.sin(time * 0.24) * 0.03 - progress * 0.08;
        group.position.z = -progress * 0.42;
        group.scale.setScalar(1 - progress * 0.18 + Math.sin(time * 0.43) * 0.007);

        keyLight.position.x = -3.2 + pointer.x * 0.52;
        keyLight.position.y = 3.1 + pointer.y * 0.42;
        fillLight.position.x = 3.2 + pointer.x * 0.24;
        fillLight.position.y = -0.8 + pointer.y * 0.2;

        material.roughness = 0.072 + progress * 0.29;
        material.transmission = 0.94 - progress * 0.48;
        material.thickness = 2.65 - progress * 0.62;
        material.ior = 1.52 - progress * 0.06;
        material.envMapIntensity = 1.38 - progress * 0.46;
        material.opacity = 1 - progress * 0.66;
        material.transparent = progress > 0.02;
        material.depthWrite = progress < 0.02;
        webglRenderer.render(scene, camera);
      };

      frame = requestAnimationFrame(animate);
    } catch (error) {
      console.warn('Crimson Core WebGL initialization failed; rendering CSS fallback.', error);
      setFallback(true);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizeObserver?.disconnect();
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      cleanups.forEach((cleanup) => cleanup());
      sculpture?.geometry.dispose();
      sculpture?.material.dispose();
      environmentTexture?.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      className={`crimson-core ${fallback ? 'crimson-core--fallback' : ''}`}
      ref={hostRef}
      aria-label={fallback ? 'Static crimson glass sculpture illustration' : 'Asymmetric crimson glass sculpture that subtly responds to pointer movement'}
      role="img"
    >
      <div className="core-aura" aria-hidden="true" />
      <div className="core-static" aria-hidden="true" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="core-caption mono" aria-hidden="true">
        <span>FORM STUDY / 436</span>
        <span>{fallback ? 'STATIC STUDY' : 'MOVE TO SHAPE'}</span>
      </div>
    </div>
  );
}
