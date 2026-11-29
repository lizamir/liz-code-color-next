import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { LammyMaterials } from "./materials";
import { seeded } from "./textures";

type Puff = [x: number, y: number, z: number, r: number];

/** One lumpy ball of wool: an icosphere pushed in and out, so it reads as a curl, not a ball. */
function curl(r: number, rand: () => number) {
  const g = new THREE.IcosahedronGeometry(r, 2);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const a = rand() * 10,
    b = rand() * 10;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize();
    const bumpy = 1 + 0.09 * Math.sin(n.x * 7 + a) * Math.sin(n.y * 6 + b) * Math.sin(n.z * 8);
    v.copy(n.multiplyScalar(r * bumpy));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** Many curls merged into one mesh, so a fluffy part costs one draw call. */
function wool(puffs: Puff[], m: THREE.Material, seed: number) {
  const rand = seeded(seed);
  const parts = puffs.map(([x, y, z, r]) => curl(r, rand).translate(x, y, z));
  const mesh = new THREE.Mesh(mergeGeometries(parts), m);
  parts.forEach((g) => g.dispose());
  return mesh;
}

/** Puffs scattered over the surface of an ellipsoid (used for the body, the legs and the tuft). */
function shell(
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
  n: number,
  r: number,
  seed: number,
) {
  const rand = seeded(seed);
  const out: Puff[] = [];
  for (let i = 0; i < n; i++) {
    const u = rand() * Math.PI * 2,
      w = Math.acos(2 * rand() - 1);
    out.push([
      cx + rx * Math.sin(w) * Math.cos(u),
      cy + ry * Math.cos(w),
      cz + rz * Math.sin(w) * Math.sin(u),
      r * (0.75 + rand() * 0.5),
    ]);
  }
  return out;
}

/** Big glossy cartoon eyes with a brown iris, two sparkles and lashes; they blink by scaling. */
function buildEyes(m: LammyMaterials) {
  const eyes = new THREE.Group();
  const open: THREE.Group[] = [];
  const happy: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * 0.25, 0.04, 0.5);
    eye.rotation.y = side * 0.32;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 24), m.eye);
    ball.scale.set(1, 1.12, 0.55);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), m.iris);
    iris.position.set(0, -0.02, 0.083);
    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.058, 32), m.eye);
    pupil.position.set(0, -0.02, 0.085);
    const big = new THREE.Mesh(new THREE.CircleGeometry(0.038, 20), m.spark);
    big.position.set(side * -0.04 + 0.03, 0.05, 0.088);
    const small = new THREE.Mesh(new THREE.CircleGeometry(0.017, 16), m.spark);
    small.position.set(-0.04, -0.06, 0.088);
    eye.add(ball, iris, pupil, big, small);
    // three lashes on the outer corner
    for (let i = 0; i < 3; i++) {
      const lash = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.06, 4, 8), m.line);
      lash.position.set(side * (0.1 + i * 0.03), 0.13 - i * 0.025, 0.02);
      lash.rotation.z = side * (-0.9 - i * 0.35);
      eye.add(lash);
    }
    eyes.add(eye);
    open.push(eye);
    // the closed, smiling eye (^) used for the happy face
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 24, Math.PI), m.line);
    arc.position.set(side * 0.25, 0.02, 0.56);
    arc.rotation.y = side * 0.32;
    arc.visible = false;
    eyes.add(arc);
    happy.push(arc);
  }
  return { eyes, open, happy };
}

/** The head: face, snout, mouth shapes, eyes, brows, long ears and the curly tuft. */
function buildHead(m: LammyMaterials) {
  const head = new THREE.Group();
  // a big head, like the character sheet: cute proportions read well at a small size
  head.position.y = 1.78;
  head.scale.setScalar(1.34);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.6, 48, 36), m.face);
  skull.scale.set(1, 0.92, 0.9);
  head.add(skull);
  head.add(
    wool(
      shell(0, -0.05, -0.08, 0.6, 0.5, 0.48, 46, 0.13, 3).filter(([, , z]) => z < 0.12),
      m.wool,
      31,
    ),
  );

  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.3, 36, 28), m.snout);
  snout.scale.set(1.15, 0.78, 0.85);
  snout.position.set(0, -0.24, 0.42);
  head.add(snout);
  for (const side of [-1, 1]) {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), m.nose);
    nostril.scale.set(1.3, 0.7, 0.6);
    nostril.position.set(side * 0.07, -0.15, 0.66);
    head.add(nostril);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 16), m.nose);
  nose.scale.set(1.4, 0.8, 0.7);
  nose.position.set(0, -0.12, 0.66);
  head.add(nose);

  // three mouths, one shown at a time: a small smile, an open laugh, a round "oh"
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 8, 24, Math.PI), m.line);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.27, 0.67);
  const laugh = new THREE.Mesh(new THREE.CircleGeometry(0.085, 32, Math.PI, Math.PI), m.mouth);
  laugh.position.set(0, -0.24, 0.675);
  const oh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 16), m.mouth);
  oh.scale.set(0.9, 1.25, 0.4);
  oh.position.set(0, -0.3, 0.66);
  laugh.visible = oh.visible = false;
  head.add(smile, laugh, oh);

  for (const side of [-1, 1]) {
    const blush = new THREE.Mesh(new THREE.CircleGeometry(0.09, 24), m.blush);
    blush.position.set(side * 0.38, -0.14, 0.45);
    blush.rotation.y = side * 0.6;
    head.add(blush);
  }

  const { eyes, open, happy } = buildEyes(m);
  head.add(eyes);

  const brows: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.1, 4, 8), m.line);
    brow.position.set(side * 0.26, 0.25, 0.54);
    brow.rotation.z = Math.PI / 2 - side * 0.12; // inner ends slightly up: a friendly look
    head.add(brow);
    brows.push(brow);
  }

  const ears: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(side * 0.36, 0.42, -0.06);
    ear.rotation.z = side * -0.32;
    const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.36, 8, 20), m.face);
    outer.scale.set(1, 1, 0.55);
    outer.position.y = 0.26;
    const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 8, 16), m.earInner);
    inner.scale.set(1, 1, 0.3);
    inner.position.set(0, 0.26, 0.05);
    ear.add(outer, inner);
    head.add(ear);
    ears.push(ear);
  }

  // the curly tuft on top of the head
  head.add(wool(shell(0, 0.48, 0.12, 0.3, 0.14, 0.26, 22, 0.12, 5), m.wool, 51));

  return { head, eyes, open, happy, brows, ears, mouths: { smile, laugh, oh } };
}

/** An arm in a knit sleeve with a cuff and a dark hoof, pivoting at the shoulder. */
function buildArm(m: LammyMaterials, side: 1 | -1) {
  const arm = new THREE.Group();
  arm.position.set(side * 0.66, 0.32, 0.04);
  const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.5, 8, 20), m.sweater);
  sleeve.position.y = -0.38;
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 10, 24), m.sweater);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.y = -0.72;
  const hoof = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 18), m.hoof);
  hoof.scale.set(0.95, 1.1, 0.85);
  hoof.position.y = -0.84;
  arm.add(sleeve, cuff, hoof);
  return arm;
}

/** Builds Lammy facing the camera, standing on y = -2. Returns the parts that move. */
export function buildLammy(scene: THREE.Scene, m: LammyMaterials) {
  const lammy = new THREE.Group();
  scene.add(lammy);

  // legs: fluffy wool with dark hooves
  for (const side of [-1, 1]) {
    const leg = wool(shell(side * 0.3, -1.38, 0, 0.2, 0.42, 0.2, 18, 0.15, 11 + side), m.wool, 61 + side);
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.16, 24), m.hoof);
    hoof.position.set(side * 0.3, -1.92, 0.04);
    lammy.add(leg, hoof);
  }
  // the wool of the belly under the sweater, and the tail
  lammy.add(wool(shell(0, -0.78, 0, 0.62, 0.32, 0.52, 40, 0.18, 21), m.wool, 71));
  lammy.add(wool(shell(0, -0.55, -0.62, 0.16, 0.16, 0.14, 10, 0.12, 23), m.wool, 73));

  // the sweater: body, ribbed hem and turtleneck
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.66, 0.55, 12, 36), m.sweater);
  body.scale.set(1, 1, 0.82);
  body.position.y = -0.08;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.09, 12, 40), m.sweater);
  hem.rotation.x = Math.PI / 2;
  hem.scale.set(1, 0.82, 1);
  hem.position.y = -0.62;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.15, 14, 40), m.sweater);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.66;
  const button = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 18), m.button);
  button.scale.set(1, 1, 0.5);
  button.position.set(0.3, 0.12, 0.55);
  lammy.add(body, hem, collar, button);

  // the long woolly neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.31, 1, 28), m.face);
  neck.position.y = 1.15;
  lammy.add(neck, wool(shell(0, 1.05, -0.04, 0.28, 0.42, 0.26, 22, 0.12, 25), m.wool, 75));

  const head = buildHead(m);
  lammy.add(head.head);

  const armOut = buildArm(m, 1); // on the screen's right
  const armIn = buildArm(m, -1); // on the screen's left
  lammy.add(armOut, armIn);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.1), m.shadow);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.01;
  scene.add(shadow);

  return { lammy, body, button, armOut, armIn, shadow, ...head };
}

export type LammyParts = ReturnType<typeof buildLammy>;
