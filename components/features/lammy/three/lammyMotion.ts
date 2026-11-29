import type { LammyParts } from "./buildLammy";

/** The faces from Lammy's character sheet that the site uses. */
export type Mood = "neutral" | "happy" | "surprised" | "sad" | "thinking";
/** What her arms are doing. */
export type Gesture = "idle" | "wave" | "point" | "cheer";

const ease = (from: number, to: number, k: number) => from + (to - from) * k;

/** Lammy's life: breathing, bobbing, looking at the pointer, blinking, ear flicks, moods and gestures. */
export function createLammyMotion(p: LammyParts) {
  let tx = 0,
    ty = 0,
    lx = 0,
    ly = 0,
    mood: Mood = "neutral",
    gesture: Gesture = "idle",
    gestureUntil = Infinity,
    blinkAt = 2.5,
    flickAt = 4,
    hop = 0;

  const showMood = (m: Mood) => {
    mood = m;
    const happy = m === "happy";
    p.open.forEach((e) => (e.visible = !happy));
    p.happy.forEach((e) => (e.visible = happy));
    p.mouths.smile.visible = m === "neutral" || m === "sad" || m === "thinking";
    p.mouths.laugh.visible = happy;
    p.mouths.oh.visible = m === "surprised";
    p.mouths.smile.rotation.z = m === "sad" ? 0 : Math.PI;
    p.mouths.smile.position.y = m === "sad" ? -0.32 : -0.27;
  };
  showMood("neutral");

  const pose = (t: number) => {
    lx = ease(lx, tx, 0.07);
    ly = ease(ly, ty, 0.07);
    const breathe = Math.sin(t * 1.6);
    hop = Math.max(0, hop - 0.04);
    p.lammy.position.y = breathe * 0.04 + Math.sin(hop * Math.PI) * 0.35;
    p.lammy.rotation.y = lx * 0.4 + Math.sin(t * 0.5) * 0.05;
    p.body.scale.x = 1 + breathe * 0.012;
    p.shadow.scale.setScalar(1 - Math.sin(hop * Math.PI) * 0.25);

    // head: follows the pointer; tilts when thinking, droops when sad
    const tilt = mood === "thinking" ? 0.22 : mood === "sad" ? -0.05 : Math.sin(t * 0.8) * 0.04;
    p.head.rotation.y = ease(p.head.rotation.y, lx * 0.35, 0.1);
    p.head.rotation.x = ease(
      p.head.rotation.x,
      mood === "sad" ? 0.18 : ly * 0.25 - (mood === "thinking" ? 0.12 : 0),
      0.1,
    );
    p.head.rotation.z = ease(p.head.rotation.z, tilt, 0.08);
    p.eyes.position.x = ease(p.eyes.position.x, mood === "thinking" ? 0.04 : lx * 0.03, 0.1);

    // ears: up when surprised, down when sad, a flick now and then
    const earBase = mood === "surprised" ? -0.12 : mood === "sad" ? -1.15 : -0.32;
    let flick = 0;
    if (t > flickAt) {
      flick = Math.sin((t - flickAt) * 18) * 0.25;
      if (t > flickAt + 0.35) flickAt = t + 3 + Math.random() * 4;
    }
    p.ears.forEach((ear, i) => {
      const side = i === 0 ? -1 : 1;
      ear.rotation.z = ease(ear.rotation.z, side * earBase + (i === 1 ? flick : 0), 0.15);
    });

    // brows
    p.brows.forEach((b, i) => {
      const side = i === 0 ? -1 : 1;
      const lift = mood === "surprised" ? 0.05 : 0;
      b.position.y = ease(b.position.y, 0.25 + lift, 0.15);
      b.rotation.z = ease(b.rotation.z, Math.PI / 2 - side * (mood === "sad" ? 0.4 : 0.12), 0.15);
    });

    // arms
    if (t > gestureUntil) gesture = "idle";
    const sway = Math.sin(t * 1.6 + 0.5) * 0.06;
    let outZ = 0.2 + sway,
      outX = 0,
      inZ = -0.2 - sway,
      inX = 0;
    if (gesture === "wave") {
      outZ = 2.5 + Math.sin(t * 10) * 0.35;
    } else if (gesture === "point") {
      outZ = 1.95;
      outX = -0.35;
    } else if (gesture === "cheer") {
      outZ = 2.7 + Math.sin(t * 12) * 0.15;
      inZ = -2.7 - Math.sin(t * 12) * 0.15;
    } else if (mood === "thinking") {
      inZ = -0.6;
      inX = -1.9; // a hoof under the chin
    }
    p.armOut.rotation.z = ease(p.armOut.rotation.z, outZ, 0.14);
    p.armOut.rotation.x = ease(p.armOut.rotation.x, outX, 0.14);
    p.armIn.rotation.z = ease(p.armIn.rotation.z, inZ, 0.14);
    p.armIn.rotation.x = ease(p.armIn.rotation.x, inX, 0.14);

    // blink (not while the eyes are happy arcs)
    if (t > blinkAt) {
      const closed = t < blinkAt + 0.13;
      p.open.forEach((e) => (e.scale.y = closed ? 0.1 : 1));
      if (!closed) blinkAt = t + 2.2 + Math.random() * 3;
    }

    const glow = p.button.material as { emissiveIntensity: number };
    glow.emissiveIntensity = 1.1 + Math.sin(t * 2.4) * 0.4;
  };

  return {
    pose,
    /** Sets where Lammy looks, from -1 to 1 on each axis. */
    look: (x: number, y: number) => {
      tx = x;
      ty = y;
    },
    mood: showMood,
    /** Plays a gesture for `seconds` (or until the next gesture, with Infinity). */
    gesture: (g: Gesture, t: number, seconds = 2.4) => {
      gesture = g;
      gestureUntil = t + seconds;
    },
    hop: () => {
      if (hop <= 0) hop = 1;
    },
    /** A still, friendly pose for reduced motion. */
    rest: () => {
      p.armOut.rotation.z = 0.2;
      p.armIn.rotation.z = -0.2;
      p.ears.forEach((e, i) => (e.rotation.z = (i === 0 ? -1 : 1) * -0.32));
    },
  };
}
