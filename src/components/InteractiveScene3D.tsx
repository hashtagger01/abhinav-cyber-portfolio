"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type * as THREE_NS from "three";
import type { Scene3DConfig } from "@/lib/models3d";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type InteractiveScene3DProps = {
  config: Scene3DConfig;
  className?: string;
  heightClass?: string;
  /** Render the 3D scene immediately on mount (Hero / Modal / Case Study) vs lazy on viewport entry */
  eager?: boolean;
  /** Show interactive layer/subsystem buttons below viewport */
  showInspector?: boolean;
  /** Allow opening a larger interactive modal view */
  allowExpand?: boolean;
  /** Compact mode for cards */
  compact?: boolean;
};

type Vec3 = [number, number, number];

function isWebGLSupported(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function InteractiveScene3D({
  config,
  className,
  heightClass = "aspect-[16/10]",
  eager = false,
  showInspector = true,
  allowExpand = true,
  compact = false,
}: InteractiveScene3DProps) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const expandDialogRef = useRef<HTMLDialogElement>(null);

  const [inViewport, setInViewport] = useState(eager);
  const [sceneReady, setSceneReady] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const explodedRef = useRef(exploded);
  const selectedRef = useRef(selectedPart);
  const resetTickRef = useRef(resetTick);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);
  useEffect(() => {
    selectedRef.current = selectedPart;
  }, [selectedPart]);
  useEffect(() => {
    resetTickRef.current = resetTick;
  }, [resetTick]);

  // Lazy-mount WebGL when card nears viewport, and track visibility for pause/resume
  useEffect(() => {
    if (eager) return;
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInViewport(true);
          }
        }
      },
      { rootMargin: "260px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  // Handle native <dialog> expand modal
  useEffect(() => {
    const dlg = expandDialogRef.current;
    if (!dlg) return;
    if (expanded && !dlg.open) {
      dlg.showModal();
    } else if (!expanded && dlg.open) {
      dlg.close();
    }
  }, [expanded]);

  useEffect(() => {
    const dlg = expandDialogRef.current;
    if (!dlg) return;
    const onClose = () => setExpanded(false);
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  // Core Three.js WebGL lifecycle
  useEffect(() => {
    if (!inViewport) return;
    const host = canvasHostRef.current;
    if (!host) return;

    let cancelled = false;
    let rafId = 0;
    const cleanupFns: Array<() => void> = [];
    let renderer: THREE_NS.WebGLRenderer | null = null;
    let isVisibleInDom = true;

    async function init() {
      if (!isWebGLSupported()) {
        if (!cancelled) setFallbackActive(true);
        return;
      }

      const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
        import("three/examples/jsm/controls/OrbitControls.js"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);

      if (cancelled || !host) return;

      const scene = new THREE.Scene();

      const getIsLight = () =>
        typeof document !== "undefined" && document.documentElement.dataset.theme === "light";

      const updateThemeBackground = () => {
        const light = getIsLight();
        scene.background = new THREE.Color(light ? 0x0b1117 : 0x05070a);
        scene.fog = new THREE.FogExp2(light ? 0x0b1117 : 0x05070a, 0.048);
      };
      updateThemeBackground();

      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(...config.initialCamera);

      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "default",
          preserveDrawingBuffer: false,
        });
      } catch {
        setFallbackActive(true);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "pan-y";
      canvas.setAttribute("aria-label", config.posterAlt);
      canvas.setAttribute("role", "img");

      host.innerHTML = "";
      host.appendChild(canvas);

      // Handle WebGL context loss gracefully
      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFallbackActive(true);
      };
      canvas.addEventListener("webglcontextlost", onContextLost, false);
      cleanupFns.push(() => canvas.removeEventListener("webglcontextlost", onContextLost, false));

      // Procedural HDR environment (100% CSP-safe, zero external network fetches)
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      cleanupFns.push(() => {
        envRT.dispose();
        roomEnv.dispose();
        pmrem.dispose();
      });

      // Studio cybersecurity 3-point lighting matching the Blender renders
      const hemi = new THREE.HemisphereLight(0x88c8ff, 0x0a1418, 0.65);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xbbe8ff, 1.9);
      keyLight.position.set(5, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38d9a9, 1.65);
      rimLight.position.set(-5, 3, -4);
      scene.add(rimLight);

      const warmFill = new THREE.PointLight(0xff9b4a, 2.6, 14);
      warmFill.position.set(-3.4, 0.6, 2.8);
      scene.add(warmFill);

      // Subtle architectural grid floor below model
      const grid = new THREE.GridHelper(10, 20, 0x1e3b4a, 0x101c24);
      grid.position.y = -1.32;
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.45;
        });
      } else {
        grid.material.transparent = true;
        grid.material.opacity = 0.45;
      }
      scene.add(grid);

      // Controls
      const controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.dampingFactor = 0.065;
      controls.enablePan = false;
      controls.minDistance = 2.6;
      controls.maxDistance = 9.5;
      controls.maxPolarAngle = Math.PI * 0.56;
      controls.minPolarAngle = Math.PI * 0.14;
      controls.autoRotate = !reducedMotion;
      controls.autoRotateSpeed = config.autoRotateSpeed;

      const onControlStart = () => {
        setIsDragging(true);
        controls.autoRotate = false;
      };
      const onControlEnd = () => {
        setIsDragging(false);
      };
      controls.addEventListener("start", onControlStart);
      controls.addEventListener("end", onControlEnd);
      cleanupFns.push(() => {
        controls.removeEventListener("start", onControlStart);
        controls.removeEventListener("end", onControlEnd);
        controls.dispose();
      });

      // Load real Blender-exported .glb
      const loader = new GLTFLoader();
      let gltfRoot: THREE_NS.Object3D;
      try {
        const gltf = await loader.loadAsync(config.glbUrl);
        if (cancelled) return;
        gltfRoot = gltf.scene;
      } catch {
        if (!cancelled) setFallbackActive(true);
        return;
      }

      // Auto-center & scale nicely inside viewport
      const box = new THREE.Box3().setFromObject(gltfRoot);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const targetScale = 3.25 / maxDim;
      gltfRoot.scale.setScalar(targetScale);
      gltfRoot.position.set(
        -center.x * targetScale,
        -center.y * targetScale + 0.06,
        -center.z * targetScale,
      );
      scene.add(gltfRoot);

      // Align grid directly under scaled model base
      const scaledBox = new THREE.Box3().setFromObject(gltfRoot);
      grid.position.y = scaledBox.min.y - 0.03;

      // Capture part roots, baseline positions, and animated sub-nodes
      const partGroups = new Map<
        string,
        {
          obj: THREE_NS.Object3D;
          basePos: THREE_NS.Vector3;
          offset: Vec3;
          meshes: THREE_NS.Mesh[];
          label: string;
        }
      >();
      const clickableMeshes: Array<{ mesh: THREE_NS.Mesh; nodeName: string; label: string }> = [];
      const materialBaseEmissive = new Map<THREE_NS.Material, number>();
      const animatedNodes: Array<{
        obj: THREE_NS.Object3D;
        kind: "ring1" | "ring2" | "laser" | "pulse1" | "pulse2" | "core";
        basePos: THREE_NS.Vector3;
      }> = [];

      // Collect base emissive intensities once
      gltfRoot.traverse((obj) => {
        if ((obj as THREE_NS.Mesh).isMesh) {
          const mesh = obj as THREE_NS.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const cloned = mats.map((m) => {
            const c = m.clone();
            const std = c as THREE_NS.MeshStandardMaterial;
            if (std.isMeshStandardMaterial && std.emissiveIntensity > 0) {
              materialBaseEmissive.set(c, std.emissiveIntensity);
            }
            // Improve glass look in real-time WebGL
            if (c.name.includes("Glass") || c.name.includes("Prism")) {
              if (std.isMeshStandardMaterial) {
                std.transparent = true;
                std.opacity = 0.56;
                std.roughness = 0.1;
                std.metalness = 0.25;
              }
            }
            return c;
          });
          mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0];
        }

        if (obj.name === "Orbit_Ring_1") {
          animatedNodes.push({ obj, kind: "ring1", basePos: obj.position.clone() });
        } else if (obj.name === "Orbit_Ring_2") {
          animatedNodes.push({ obj, kind: "ring2", basePos: obj.position.clone() });
        } else if (obj.name === "Part_Scan_Laser") {
          animatedNodes.push({ obj, kind: "laser", basePos: obj.position.clone() });
        } else if (obj.name === "Pulse_Node_1") {
          animatedNodes.push({ obj, kind: "pulse1", basePos: obj.position.clone() });
        } else if (obj.name === "Pulse_Node_2") {
          animatedNodes.push({ obj, kind: "pulse2", basePos: obj.position.clone() });
        } else if (obj.name === "Classifier_Crystal" || obj.name === "eBPF_Crystal_Core") {
          animatedNodes.push({ obj, kind: "core", basePos: obj.position.clone() });
        }
      });

      for (const spec of config.parts) {
        const node = gltfRoot.getObjectByName(spec.nodeName);
        if (!node) continue;
        const meshes: THREE_NS.Mesh[] = [];
        node.traverse((child) => {
          if ((child as THREE_NS.Mesh).isMesh) {
            const m = child as THREE_NS.Mesh;
            meshes.push(m);
            clickableMeshes.push({ mesh: m, nodeName: spec.nodeName, label: spec.label });
          }
        });
        partGroups.set(spec.nodeName, {
          obj: node,
          basePos: node.position.clone(),
          offset: spec.explodeOffset,
          meshes,
          label: spec.label,
        });
      }

      // Compute clean framing distance for camera reset
      const defaultTarget = new THREE.Vector3(0, 0, 0);
      const defaultCamPos = new THREE.Vector3(...config.initialCamera);
      controls.target.copy(defaultTarget);
      camera.position.copy(defaultCamPos);
      controls.update();

      // Pointer hover & click raycasting (minimal CPU, only fires on pointermove / click)
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let pointerDownXY = { x: 0, y: 0 };

      const findHit = (clientX: number, clientY: number) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          clickableMeshes.map((entry) => entry.mesh),
          false,
        );
        if (!hits.length) return null;
        return clickableMeshes.find((entry) => entry.mesh === hits[0].object) ?? null;
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.buttons > 0) return;
        const hit = findHit(e.clientX, e.clientY);
        canvas.style.cursor = hit ? "pointer" : "grab";
        setHoveredLabel(hit ? hit.label : null);
      };

      const onPointerLeave = () => {
        setHoveredLabel(null);
      };

      const onPointerDown = (e: PointerEvent) => {
        pointerDownXY = { x: e.clientX, y: e.clientY };
        canvas.style.cursor = "grabbing";
      };

      const onPointerUp = (e: PointerEvent) => {
        canvas.style.cursor = "grab";
        const dist = Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y);
        if (dist > 6) return; // Dragging orbit, not a click
        const hit = findHit(e.clientX, e.clientY);
        if (hit) {
          setSelectedPart((prev) => (prev === hit.nodeName ? null : hit.nodeName));
        }
      };

      const onDoubleClick = () => {
        resetTickRef.current += 1;
        setResetTick(resetTickRef.current);
      };

      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerLeave);
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("dblclick", onDoubleClick);
      cleanupFns.push(() => {
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("dblclick", onDoubleClick);
      });

      // Theme observer
      const themeObserver = new MutationObserver(updateThemeBackground);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      cleanupFns.push(() => themeObserver.disconnect());

      // ResizeObserver for responsive container sizing
      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer) return;
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(Math.round(entry.contentRect.width), 1);
        const h = Math.max(Math.round(entry.contentRect.height), 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(host);
      cleanupFns.push(() => resizeObserver.disconnect());

      // Pause rendering when scrolled offscreen or tab hidden
      const visObserver = new IntersectionObserver(
        (entries) => {
          isVisibleInDom = entries.some((e) => e.isIntersecting);
        },
        { threshold: 0.01 },
      );
      visObserver.observe(host);
      cleanupFns.push(() => visObserver.disconnect());

      let lastResetSeen = resetTickRef.current;
      const startTime = performance.now();
      let prevTime = startTime;

      // Properly release GPU geometries/materials on unmount (React StrictMode / modal close)
      cleanupFns.push(() => {
        gltfRoot.traverse((obj) => {
          const mesh = obj as THREE_NS.Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m.dispose());
        });
        grid.geometry.dispose();
        if (Array.isArray(grid.material)) {
          grid.material.forEach((m) => m.dispose());
        } else {
          grid.material.dispose();
        }
      });

      const animate = (now: number) => {
        if (cancelled || !renderer) return;
        rafId = requestAnimationFrame(animate);

        if (document.hidden || !isVisibleInDom) return;

        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;
        const t = (now - startTime) / 1000;

        // Smooth camera reset when user hits Reset or double-clicks
        if (resetTickRef.current !== lastResetSeen) {
          lastResetSeen = resetTickRef.current;
          camera.position.copy(defaultCamPos);
          controls.target.copy(defaultTarget);
          controls.autoRotate = !reducedMotion;
          setExploded(false);
          setSelectedPart(null);
        }

        // Idle subsystem animations (respects prefers-reduced-motion)
        if (!reducedMotion) {
          for (const item of animatedNodes) {
            if (item.kind === "ring1") {
              item.obj.rotation.y = t * 0.42;
              item.obj.rotation.x = Math.sin(t * 0.28) * 0.08;
            } else if (item.kind === "ring2") {
              item.obj.rotation.y = -t * 0.56;
              item.obj.rotation.z = Math.cos(t * 0.34) * 0.08;
            } else if (item.kind === "laser") {
              item.obj.position.x = item.basePos.x + Math.sin(t * 1.1) * 1.55;
            } else if (item.kind === "pulse1") {
              item.obj.position.x = -1.7 + ((t * 0.95) % 3.5);
            } else if (item.kind === "pulse2") {
              item.obj.position.x = -1.7 + (((t * 0.72) + 1.6) % 3.5);
            } else if (item.kind === "core") {
              item.obj.rotation.y = t * 0.24;
            }
          }
        }

        // Smooth explode / reassemble interpolation + selection highlight
        const isExploded = explodedRef.current;
        const selected = selectedRef.current;
        const lerpAlpha = 1 - Math.exp(-dt * 8.5);

        partGroups.forEach((group, nodeName) => {
          const tx = group.basePos.x + (isExploded ? group.offset[0] / targetScale : 0);
          const ty = group.basePos.y + (isExploded ? group.offset[1] / targetScale : 0);
          const tz = group.basePos.z + (isExploded ? group.offset[2] / targetScale : 0);
          group.obj.position.x += (tx - group.obj.position.x) * lerpAlpha;
          group.obj.position.y += (ty - group.obj.position.y) * lerpAlpha;
          group.obj.position.z += (tz - group.obj.position.z) * lerpAlpha;

          const active = !selected || selected === nodeName;
          for (const mesh of group.meshes) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const m of mats) {
              const std = m as THREE_NS.MeshStandardMaterial;
              if (!std.isMeshStandardMaterial) continue;
              const baseEm = materialBaseEmissive.get(m);
              if (baseEm !== undefined) {
                const pulse = !reducedMotion && selected === nodeName ? 1 + Math.sin(t * 5) * 0.28 : 1;
                const targetEm = active
                  ? selected === nodeName
                    ? baseEm * 1.55 * pulse
                    : baseEm
                  : baseEm * 0.22;
                std.emissiveIntensity += (targetEm - std.emissiveIntensity) * lerpAlpha;
              }
            }
          }
        });

        controls.update();
        renderer.render(scene, camera);
      };

      // Render one immediate frame before marking ready to avoid blank flash
      controls.update();
      renderer.render(scene, camera);
      if (!cancelled) {
        setSceneReady(true);
        rafId = requestAnimationFrame(animate);
      }
    }

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanupFns.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      if (host) {
        host.innerHTML = "";
      }
    };
  }, [inViewport, config, reducedMotion]);

  const handleReset = useCallback(() => {
    setResetTick((v) => v + 1);
  }, []);

  const activeSpec = config.parts.find((p) => p.nodeName === selectedPart) ?? null;

  return (
    <>
      <figure
        ref={wrapperRef}
        data-no-click-effect
        className={cn(
          "relative overflow-hidden border border-[var(--border)] bg-[#05070a]",
          className,
        )}
      >
        <div className={cn("relative w-full select-none", heightClass)}>
          {/* Progressive poster image (LCP-fast, instant WebGL fallback) */}
          <Image
            src={config.posterUrl}
            alt={config.posterAlt}
            fill
            priority={eager}
            className={cn(
              "object-cover transition-opacity duration-500",
              sceneReady && !fallbackActive ? "pointer-events-none opacity-0" : "opacity-100",
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 45vw"
          />

          {/* Live Three.js WebGL host */}
          {!fallbackActive && (
            <div
              ref={canvasHostRef}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                sceneReady ? "opacity-100" : "opacity-0",
                isDragging ? "cursor-grabbing" : "cursor-grab",
              )}
            />
          )}

          {/* Top-left subtle live status & hover pill */}
          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#e5e7eb] backdrop-blur-sm">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  sceneReady && !fallbackActive
                    ? "bg-[var(--accent-green)]"
                    : "bg-[var(--accent)]",
                )}
              />
              {hoveredLabel
                ? hoveredLabel
                : sceneReady && !fallbackActive
                  ? "Drag · Zoom"
                  : fallbackActive
                    ? "Static Preview"
                    : "Loading 3D..."}
            </span>
          </div>

          {/* Top-right interactive controls (DOM-accessible!) */}
          {sceneReady && !fallbackActive && (
            <div className="absolute right-3 top-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setExploded((v) => !v)}
                aria-pressed={exploded}
                className={cn(
                  "border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  exploded
                    ? "border-[var(--accent-green)] bg-[var(--accent-green)]/20 text-[var(--accent-green)]"
                    : "border-white/15 bg-black/65 text-[#d1d5db] hover:border-[var(--accent)] hover:text-white",
                )}
              >
                {exploded ? "Assemble" : "Explode"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label={`Reset ${config.hudTitle} 3D camera`}
                className="border border-white/15 bg-black/65 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#d1d5db] backdrop-blur-sm transition hover:border-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Reset
              </button>
              {allowExpand && (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-label={`Expand ${config.hudTitle} interactive 3D viewer`}
                  className="border border-white/15 bg-black/65 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#d1d5db] backdrop-blur-sm transition hover:border-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  Expand
                </button>
              )}
            </div>
          )}

          {/* Active subsystem spec callout */}
          {activeSpec && (
            <div className="pointer-events-none absolute inset-x-3 bottom-3 border border-[var(--accent-green)]/40 bg-black/82 px-3 py-2 text-left backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--accent-green)]">
                {activeSpec.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#e5e7eb]">{activeSpec.summary}</p>
            </div>
          )}
        </div>

        {/* Accessible subsystem selector chips */}
        {showInspector && (
          <div className="border-t border-white/10 bg-[#070a0e] px-3 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Inspect 3D subsystems">
              {config.parts.map((part) => {
                const isSelected = selectedPart === part.nodeName;
                return (
                  <button
                    key={part.nodeName}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedPart((prev) => (prev === part.nodeName ? null : part.nodeName))
                    }
                    className={cn(
                      "border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      isSelected
                        ? "border-[var(--accent-green)] bg-[var(--accent-green)]/15 text-[var(--accent-green)]"
                        : "border-white/12 text-[#9ca3af] hover:border-[var(--accent)]/60 hover:text-white",
                    )}
                  >
                    {compact ? part.shortLabel : part.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <figcaption className="flex items-center justify-between border-t border-white/10 bg-[#05070a] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9ca3af]">
          <span>{config.hudTitle}</span>
          <span className="text-[var(--accent-green)]">
            {fallbackActive ? "Blender Cycles" : config.hudTag}
          </span>
        </figcaption>
      </figure>

      {/* Fullscreen native modal 3D inspector */}
      {allowExpand && (
        <dialog
          ref={expandDialogRef}
          aria-label={`${config.hudTitle} interactive 3D inspector`}
          data-no-click-effect
          className="m-auto w-[min(calc(100%-1.5rem),64rem)] border border-[var(--border)] bg-[#05070a] p-4 text-[#f5f5f5] md:p-6"
        >
          <div className="mb-3 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
                Interactive 3D Architecture Inspector
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{config.hudTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="min-h-[36px] border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d1d5db] transition hover:border-[var(--accent)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Close
            </button>
          </div>
          {expanded && (
            <InteractiveScene3D
              config={config}
              eager
              heightClass="h-[min(64vh,34rem)]"
              showInspector
              allowExpand={false}
            />
          )}
        </dialog>
      )}
    </>
  );
}
