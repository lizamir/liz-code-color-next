import * as THREE from "three";
import { knit, softShadow, woolBump } from "./textures";

export type LammyMaterials = ReturnType<typeof createLammyMaterials>;

/** Lammy's surfaces, taken from her character sheet: cream wool, a pink knit sweater, dark hooves. */
export function createLammyMaterials() {
  const bump = woolBump();
  const sweater = knit();
  return {
    wool: new THREE.MeshPhysicalMaterial({
      color: 0xefcfaa,
      roughness: 0.92,
      bumpMap: bump,
      bumpScale: 2.2,
      sheen: 1,
      sheenColor: new THREE.Color(0xfff4e6),
      sheenRoughness: 0.7,
    }),
    face: new THREE.MeshPhysicalMaterial({ color: 0xf4dbbf, roughness: 0.75, sheen: 0.6, sheenColor: 0xffffff }),
    snout: new THREE.MeshPhysicalMaterial({ color: 0xf8e6d0, roughness: 0.7, sheen: 0.5, sheenColor: 0xffffff }),
    sweater: new THREE.MeshStandardMaterial({
      color: 0xf3a2bb,
      map: sweater.map,
      bumpMap: sweater.bump,
      bumpScale: 3,
      roughness: 0.95,
    }),
    hoof: new THREE.MeshPhysicalMaterial({ color: 0x4a3128, roughness: 0.45, clearcoat: 0.5 }),
    earInner: new THREE.MeshStandardMaterial({ color: 0xf2a3b6, roughness: 0.8 }),
    nose: new THREE.MeshStandardMaterial({ color: 0xe9909f, roughness: 0.5 }),
    eye: new THREE.MeshPhysicalMaterial({ color: 0x2a1610, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }),
    iris: new THREE.MeshStandardMaterial({ color: 0x6b4128, roughness: 0.3 }),
    spark: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    line: new THREE.MeshStandardMaterial({ color: 0x3a2119, roughness: 0.6 }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x7a3344, roughness: 0.6 }),
    blush: new THREE.MeshBasicMaterial({ color: 0xf59bb0, transparent: true, opacity: 0.42, depthWrite: false }),
    button: new THREE.MeshStandardMaterial({ color: 0xffc4dc, emissive: 0xff7fb0, emissiveIntensity: 1.4 }),
    shadow: new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false }),
    textures: [bump, sweater.map, sweater.bump],
  };
}

/** Soft studio light, like the sheet's "Soft Studio Light", with a pink rim from behind. */
export function addLammyLights(scene: THREE.Scene) {
  const hemi = new THREE.HemisphereLight(0xfff8f2, 0x6e3a4c, 1.5);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(2.5, 4, 6);
  const rim = new THREE.DirectionalLight(0xffb8cf, 2.6);
  rim.position.set(-4, 3, -5);
  const fill = new THREE.DirectionalLight(0xfff0e6, 0.8);
  fill.position.set(-4, 1, 3);
  scene.add(hemi, key, rim, fill);
  return { hemi, key, rim };
}
