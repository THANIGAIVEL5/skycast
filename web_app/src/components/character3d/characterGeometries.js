import * as THREE from 'three';

const geometryCache = new Map();
let cachedShadowTex = null;

/**
 * Resolve LOD tier from pixel size & hardware capabilities.
 * - micro (<= 64px): skip WebGL context entirely, use crisp SVG illustration
 * - compact (65..118px): reduced segment count + simpler props + lower DPR
 * - standard (119..185px): balanced sculpted detail
 * - showcase (> 185px): maximum smoothness & secondary motion
 */
export function resolveOrbLod(sizePx, isPhoneChip) {
  if (sizePx <= 64) {
    return { tier: 'micro', seg: 8, dpr: [1, 1], sparkles: 0, rainCount: 0, castShadow: false };
  }
  if (sizePx <= 118) {
    return {
      tier: 'compact',
      seg: 12,
      dpr: [1, 1.25],
      sparkles: 6,
      rainCount: 8,
      castShadow: false,
    };
  }
  if (sizePx <= 185 || isPhoneChip) {
    return {
      tier: 'standard',
      seg: 20,
      dpr: isPhoneChip ? [1, 1.4] : [1, 1.75],
      sparkles: 12,
      rainCount: 14,
      castShadow: true,
    };
  }
  return {
    tier: 'showcase',
    seg: 28,
    dpr: [1, 2],
    sparkles: 18,
    rainCount: 18,
    castShadow: true,
  };
}

function getCached(key, factory) {
  if (!geometryCache.has(key)) {
    geometryCache.set(key, factory());
  }
  return geometryCache.get(key);
}

/**
 * Soft radial contact shadow texture (replaces expensive FBO ContactShadows).
 */
export function getSoftShadowTexture() {
  if (cachedShadowTex) return cachedShadowTex;
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(3, 7, 18, 0.55)');
  grad.addColorStop(0.55, 'rgba(3, 7, 18, 0.22)');
  grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  cachedShadowTex = new THREE.CanvasTexture(canvas);
  cachedShadowTex.needsUpdate = true;
  return cachedShadowTex;
}

/**
 * Watertight sculpted head LatheGeometry with rounded cheeks and gentle chin taper.
 */
export function getHeadGeometry(seg) {
  return getCached(`head_${seg}`, () => {
    const pts = [
      new THREE.Vector2(0.001, -0.33),
      new THREE.Vector2(0.16, -0.305),
      new THREE.Vector2(0.285, -0.22),
      new THREE.Vector2(0.355, -0.09),
      new THREE.Vector2(0.372, 0.04),
      new THREE.Vector2(0.352, 0.17),
      new THREE.Vector2(0.285, 0.285),
      new THREE.Vector2(0.16, 0.35),
      new THREE.Vector2(0.001, 0.37),
    ];
    const geo = new THREE.LatheGeometry(pts, seg);
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Sculpted outfit-aware torso LatheGeometry (puffer / rain slicker / tailored jacket).
 */
export function getTorsoGeometry(style, seg) {
  return getCached(`torso_${style}_${seg}`, () => {
    let pts;
    if (style === 'snowy') {
      // Ribbed puffer parka baffles
      pts = [
        new THREE.Vector2(0.001, -0.34),
        new THREE.Vector2(0.285, -0.33),
        new THREE.Vector2(0.325, -0.24),
        new THREE.Vector2(0.295, -0.15),
        new THREE.Vector2(0.335, -0.04),
        new THREE.Vector2(0.30, 0.07),
        new THREE.Vector2(0.325, 0.17),
        new THREE.Vector2(0.265, 0.28),
        new THREE.Vector2(0.155, 0.34),
        new THREE.Vector2(0.001, 0.345),
      ];
    } else if (style === 'rainy') {
      // Flared hooded slicker coat
      pts = [
        new THREE.Vector2(0.001, -0.36),
        new THREE.Vector2(0.35, -0.35),
        new THREE.Vector2(0.335, -0.22),
        new THREE.Vector2(0.315, -0.04),
        new THREE.Vector2(0.295, 0.14),
        new THREE.Vector2(0.245, 0.27),
        new THREE.Vector2(0.16, 0.34),
        new THREE.Vector2(0.001, 0.345),
      ];
    } else {
      // Tailored bomber / sweater silhouette
      pts = [
        new THREE.Vector2(0.001, -0.33),
        new THREE.Vector2(0.255, -0.32),
        new THREE.Vector2(0.295, -0.22),
        new THREE.Vector2(0.32, -0.02),
        new THREE.Vector2(0.305, 0.16),
        new THREE.Vector2(0.255, 0.28),
        new THREE.Vector2(0.15, 0.34),
        new THREE.Vector2(0.001, 0.345),
      ];
    }
    const geo = new THREE.LatheGeometry(pts, seg);
    geo.computeVertexNormals();
    return geo;
  });
}

/**
 * Curved smile TubeGeometry hugging the front cheek contour.
 */
export function getSmileGeometry(seg) {
  return getCached(`smile_${seg}`, () => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.072, 0.024, -0.015),
      new THREE.Vector3(-0.036, 0.003, 0.004),
      new THREE.Vector3(0, -0.004, 0.01),
      new THREE.Vector3(0.036, 0.003, 0.004),
      new THREE.Vector3(0.072, 0.024, -0.015),
    ]);
    return new THREE.TubeGeometry(curve, Math.max(10, Math.round(seg * 0.7)), 0.014, 8, false);
  });
}

/**
 * Sculpted swept hair lock TubeGeometry (mirrorable via scale.x).
 */
export function getHairLockGeometry(variant, seg) {
  return getCached(`hairlock_${variant}_${seg}`, () => {
    const pts =
      variant === 'fringeL'
        ? [
            new THREE.Vector3(0.02, 0.31, 0.14),
            new THREE.Vector3(-0.11, 0.24, 0.32),
            new THREE.Vector3(-0.24, 0.12, 0.33),
            new THREE.Vector3(-0.31, 0.01, 0.23),
          ]
        : variant === 'fringeR'
          ? [
              new THREE.Vector3(0.04, 0.31, 0.14),
              new THREE.Vector3(0.16, 0.23, 0.31),
              new THREE.Vector3(0.27, 0.11, 0.30),
              new THREE.Vector3(0.33, -0.01, 0.20),
            ]
          : [
              new THREE.Vector3(0, 0.34, 0.05),
              new THREE.Vector3(-0.06, 0.26, 0.31),
              new THREE.Vector3(0.05, 0.17, 0.37),
            ];
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, Math.max(8, Math.round(seg * 0.6)), variant === 'bang' ? 0.068 : 0.056, 10, false);
  });
}

/**
 * Beveled 3D zigzag lightning bolt geometry for stormy weather.
 */
export function getLightningGeometry() {
  return getCached('lightning_bolt', () => {
    const shape = new THREE.Shape();
    shape.moveTo(0.03, 0.28);
    shape.lineTo(-0.09, 0.02);
    shape.lineTo(0.01, 0.02);
    shape.lineTo(-0.06, -0.26);
    shape.lineTo(0.11, -0.02);
    shape.lineTo(0.01, -0.02);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  });
}

/**
 * Sculpted rounded sole/shoe base geometry without needing drei RoundedBox.
 */
export function getShoeBaseGeometry() {
  return getCached('shoe_base', () => {
    const shape = new THREE.Shape();
    const w = 0.095;
    const h = 0.14;
    const r = 0.055;
    shape.moveTo(-w + r, -h);
    shape.lineTo(w - r, -h);
    shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.lineTo(w, h - r);
    shape.quadraticCurveTo(w, h, w - r, h);
    shape.lineTo(-w + r, h);
    shape.quadraticCurveTo(-w, h, -w, h - r);
    shape.lineTo(-w, -h + r);
    shape.quadraticCurveTo(-w, -h, -w + r, -h);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
  });
}
