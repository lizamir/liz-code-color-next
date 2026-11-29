import * as THREE from "three";
import { buildLammy } from "./buildLammy";
import { createLammyMotion, type Gesture, type Mood } from "./lammyMotion";
import { addLammyLights, createLammyMaterials } from "./materials";

export type LammyHandle = {
  look: (x: number, y: number) => void;
  mood: (m: Mood) => void;
  gesture: (g: Gesture, seconds?: number) => void;
  hop: () => void;
  dispose: () => void;
};

/**
 * Puts Lammy on a canvas inside `host` and runs her: rendering, sizing, and pausing when the tab is hidden.
 * With `still`, every change renders one frame and nothing animates.
 */
export function mountLammy(host: HTMLElement, opts: { still: boolean }): LammyHandle {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  // the canvas sits under the avatar button and never takes clicks
  Object.assign(renderer.domElement.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  });
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, 1.1, 12.5);
  camera.lookAt(0, 0.62, 0);

  const materials = createLammyMaterials();
  addLammyLights(scene);
  const parts = buildLammy(scene, materials);
  const motion = createLammyMotion(parts);

  const clock = new THREE.Clock();
  const render = () => renderer.render(scene, camera);

  const resize = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (opts.still) render();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // she is always on screen, so she draws at most 30 frames a second to spare the battery
  let raf = 0,
    last = -1;
  const frame = () => {
    raf = 0;
    if (document.hidden) return;
    const t = clock.getElapsedTime();
    if (t - last >= 1 / 30) {
      last = t;
      motion.pose(t);
      render();
    }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!document.hidden && !opts.still && !raf) raf = requestAnimationFrame(frame);
  };
  if (opts.still) {
    motion.rest();
    render();
  } else {
    document.addEventListener("visibilitychange", wake);
    wake();
  }

  return {
    look: motion.look,
    mood: (m) => {
      motion.mood(m);
      if (opts.still) render();
    },
    gesture: (g, seconds) => {
      if (!opts.still) motion.gesture(g, clock.getElapsedTime(), seconds);
    },
    hop: () => {
      if (!opts.still) motion.hop();
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", wake);
      ro.disconnect();
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      materials.textures.forEach((t) => t.dispose());
      Object.values(materials).forEach((m) => {
        if (m instanceof THREE.Material) m.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
