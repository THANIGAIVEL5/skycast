import React, { Component, memo, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WeatherIllustration from './WeatherIllustration';
import {
  getHairLockGeometry,
  getHeadGeometry,
  getLightningGeometry,
  getShoeBaseGeometry,
  getSmileGeometry,
  getSoftShadowTexture,
  getTorsoGeometry,
  resolveOrbLod,
} from './character3d/characterGeometries';

export const ORB_SIZE_PRESETS = {
  S: 136,
  M: 174,
  L: 214,
};

class OrbBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const CHARACTER_PALETTES = {
  sunny: {
    skin: '#f6c8a6',
    blush: '#e98d72',
    iris: '#2563eb',
    outfit: '#d99b38',
    outfitAlt: '#f4e1ba',
    pants: '#334155',
    sole: '#f8fafc',
    shoe: '#e2e8f0',
    hair: '#291d18',
    sparkle: '#fcd34d',
  },
  cloudy: {
    skin: '#f5c7a4',
    blush: '#df9482',
    iris: '#0284c7',
    outfit: '#6488aa',
    outfitAlt: '#cbd5e1',
    pants: '#334155',
    sole: '#f8fafc',
    shoe: '#475569',
    hair: '#291d18',
    sparkle: '#cbd5e1',
  },
  rainy: {
    skin: '#f5c7a4',
    blush: '#df9482',
    iris: '#0ea5e9',
    outfit: '#eab308',
    outfitAlt: '#fef08a',
    pants: '#1e3a5f',
    sole: '#f1f5f9',
    shoe: '#ca8a04',
    hair: '#291d18',
    sparkle: '#7dd3fc',
  },
  stormy: {
    skin: '#f2c2a0',
    blush: '#d48678',
    iris: '#6366f1',
    outfit: '#334155',
    outfitAlt: '#64748b',
    pants: '#0f172a',
    sole: '#94a3b8',
    shoe: '#1e293b',
    hair: '#211815',
    sparkle: '#facc15',
  },
  snowy: {
    skin: '#f8ceb3',
    blush: '#e57c8a',
    iris: '#0891b2',
    outfit: '#3b6e9c',
    outfitAlt: '#f1f5f9',
    pants: '#1e293b',
    sole: '#e2e8f0',
    shoe: '#7c4d3a',
    hair: '#2b1e19',
    sparkle: '#e0f2fe',
  },
  night: {
    skin: '#f2c3a2',
    blush: '#d68989',
    iris: '#818cf8',
    outfit: '#3f4975',
    outfitAlt: '#a5b4fc',
    pants: '#28304d',
    sole: '#cbd5e1',
    shoe: '#4c5680',
    hair: '#241a18',
    sparkle: '#c7d2fe',
  },
};

const InstancedSparkles = memo(function InstancedSparkles({ count, color, speed = 0.5 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        angle: (i / Math.max(1, count)) * Math.PI * 2 + i * 0.7,
        radius: 0.95 + (i % 4) * 0.24,
        yBase: -0.6 + ((i * 0.37) % 1.8),
        scale: 0.022 + (i % 3) * 0.012,
        phase: i * 1.13,
      })),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current || count === 0) return;
    const t = state.clock.elapsedTime * speed;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const a = s.angle + t * 0.35;
      dummy.position.set(
        Math.cos(a) * s.radius,
        s.yBase + Math.sin(t * 1.8 + s.phase) * 0.16,
        Math.sin(a) * s.radius * 0.55
      );
      const pulse = 0.65 + 0.55 * Math.sin(t * 3.1 + s.phase);
      dummy.scale.setScalar(s.scale * pulse);
      dummy.rotation.y = a;
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (count === 0) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={color} transparent opacity={0.78} />
    </instancedMesh>
  );
});

const InstancedRain = memo(function InstancedRain({ count }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i % 5) - 2) * 0.44 + (i % 2) * 0.11,
        z: ((i % 3) - 1) * 0.38,
        offset: (i * 0.21) % 1,
      })),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current || count === 0) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const cycle = (t * 1.55 + drops[i].offset) % 1;
      dummy.position.set(drops[i].x, 1.55 - cycle * 2.8, drops[i].z);
      const sy = Math.sin(cycle * Math.PI);
      dummy.scale.set(0.012, 0.13 * Math.max(0.2, sy), 0.012);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (count === 0) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[1, 1, 1, 5]} />
      <meshBasicMaterial color="#93c5fd" transparent opacity={0.62} />
    </instancedMesh>
  );
});

const ArticulatedLimb = memo(function ArticulatedLimb({
  upperRef,
  lowerRef,
  position,
  coatColor,
  cuffColor,
  handColor,
  isArm = true,
  pantsColor,
  soleColor,
  shoeColor,
  shoeGeo,
  seg,
}) {
  if (!isArm) {
    return (
      <group ref={upperRef} position={position}>
        {/* Upper leg / thigh */}
        <mesh position={[0, -0.04, 0]}>
          <capsuleGeometry args={[0.102, 0.16, 6, seg]} />
          <meshStandardMaterial color={pantsColor} roughness={0.72} />
        </mesh>
        {/* Lower leg + knee pivot */}
        <group ref={lowerRef} position={[0, -0.14, 0]}>
          <mesh position={[0, -0.07, 0]}>
            <capsuleGeometry args={[0.09, 0.14, 6, seg]} />
            <meshStandardMaterial color={pantsColor} roughness={0.72} />
          </mesh>
          {/* Ankle cuff */}
          <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.088, 0.022, 8, seg]} />
            <meshStandardMaterial color={cuffColor} roughness={0.65} />
          </mesh>
          {/* Two-tone sculpted sneaker/boot */}
          <group position={[0, -0.19, 0.045]}>
            <mesh geometry={shoeGeo} scale={[0.96, 0.48, 0.98]} position={[0, -0.032, 0]}>
              <meshStandardMaterial color={soleColor} roughness={0.45} />
            </mesh>
            <mesh geometry={shoeGeo} scale={[0.9, 0.62, 0.9]} position={[0, 0.015, -0.005]}>
              <meshPhysicalMaterial color={shoeColor} roughness={0.35} clearcoat={0.28} />
            </mesh>
            {/* Rounded toe cap */}
            <mesh position={[0, 0.005, 0.105]} scale={[0.92, 0.72, 0.85]}>
              <sphereGeometry args={[0.078, seg, seg]} />
              <meshPhysicalMaterial color={soleColor} roughness={0.35} clearcoat={0.25} />
            </mesh>
          </group>
        </group>
      </group>
    );
  }

  return (
    <group ref={upperRef} position={position}>
      {/* Upper arm sleeve */}
      <mesh position={[0, -0.09, 0]}>
        <capsuleGeometry args={[0.082, 0.14, 6, seg]} />
        <meshPhysicalMaterial color={coatColor} roughness={0.45} clearcoat={0.2} />
      </mesh>
      {/* Elbow cuff + forearm pivot */}
      <group ref={lowerRef} position={[0, -0.18, 0]}>
        <mesh position={[0, -0.09, 0]}>
          <capsuleGeometry args={[0.074, 0.14, 6, seg]} />
          <meshPhysicalMaterial color={coatColor} roughness={0.45} clearcoat={0.2} />
        </mesh>
        {/* Sleeve cuff trim */}
        <mesh position={[0, -0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.07, 0.02, 8, seg]} />
          <meshStandardMaterial color={cuffColor} roughness={0.65} />
        </mesh>
        {/* Sculpted hand + thumb */}
        <group position={[0, -0.215, 0]}>
          <mesh scale={[1, 0.92, 0.86]}>
            <sphereGeometry args={[0.078, seg, seg]} />
            <meshStandardMaterial color={handColor} roughness={0.44} />
          </mesh>
          <mesh position={[0.055, 0.02, 0.035]} rotation={[0.3, 0, -0.6]}>
            <capsuleGeometry args={[0.022, 0.036, 4, 8]} />
            <meshStandardMaterial color={handColor} roughness={0.44} />
          </mesh>
        </group>
      </group>
    </group>
  );
});

function SculptedWeatherCharacter({ category, seg }) {
  const rootRef = useRef();
  const torsoRef = useRef();
  const headGroupRef = useRef();
  const leftLidRef = useRef();
  const rightLidRef = useRef();
  const leftPupilRef = useRef();
  const rightPupilRef = useRef();
  const mouthRef = useRef();
  const leftArmRef = useRef();
  const leftForearmRef = useRef();
  const rightArmRef = useRef();
  const rightForearmRef = useRef();
  const leftLegRef = useRef();
  const leftKneeRef = useRef();
  const rightLegRef = useRef();
  const rightKneeRef = useRef();
  const scarfTailRef = useRef();
  const breathRef = useRef();
  const boltRef = useRef();
  const stormLightRef = useRef();
  const companionRef = useRef();

  const jumpTimerRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const pal = CHARACTER_PALETTES[category] || CHARACTER_PALETTES.sunny;

  const geos = useMemo(
    () => ({
      head: getHeadGeometry(seg),
      torso: getTorsoGeometry(category, seg),
      smile: getSmileGeometry(seg),
      fringeL: getHairLockGeometry('fringeL', seg),
      fringeR: getHairLockGeometry('fringeR', seg),
      bang: getHairLockGeometry('bang', seg),
      bolt: getLightningGeometry(),
      shoe: getShoeBaseGeometry(),
    }),
    [category, seg]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = THREE.MathUtils.clamp(state.pointer.x, -0.7, 0.7);
    const pointerY = THREE.MathUtils.clamp(state.pointer.y, -0.5, 0.5);

    let jumpY = 0;
    let jumpSpin = 0;
    if (jumpTimerRef.current > 0) {
      jumpTimerRef.current = Math.max(0, jumpTimerRef.current - delta * 1.45);
      const p = 1 - jumpTimerRef.current;
      jumpY = Math.sin(p * Math.PI) * 0.4;
      jumpSpin = p * Math.PI * 2;
    }

    if (rootRef.current) {
      const baseBounce =
        category === 'sunny'
          ? Math.abs(Math.sin(t * 2.8)) * 0.075
          : category === 'stormy'
            ? Math.sin(t * 5.2) * 0.025
            : Math.sin(t * 1.7) * 0.035;

      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.36 + baseBounce + jumpY,
        0.18
      );

      // Squash & stretch aligned with bounce
      const stretch = 1 + (baseBounce + jumpY) * 0.25;
      const squash = 1 / Math.sqrt(stretch);
      rootRef.current.scale.set(
        THREE.MathUtils.lerp(rootRef.current.scale.x, squash, 0.22),
        THREE.MathUtils.lerp(rootRef.current.scale.y, stretch, 0.22),
        THREE.MathUtils.lerp(rootRef.current.scale.z, squash, 0.22)
      );

      const targetRotY = pointerX * 0.34 + Math.sin(t * 0.65) * 0.14 + jumpSpin;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.1);

      if (category === 'stormy') {
        rootRef.current.rotation.z = -0.075 + Math.sin(t * 6.5) * 0.03;
      } else if (category === 'snowy') {
        rootRef.current.rotation.z = Math.sin(t * 10.5) * 0.018;
      } else {
        rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, 0.1);
      }
    }

    // Subtle chest breathing
    if (torsoRef.current) {
      const b = 1 + Math.sin(t * 2.3) * 0.024;
      torsoRef.current.scale.set(b, 1, b);
    }

    // Expressive head follow + tilt
    if (headGroupRef.current) {
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        pointerX * 0.34,
        0.14
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        -pointerY * 0.22 + (category === 'night' ? 0.1 : 0),
        0.14
      );
      headGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.z,
        -pointerX * 0.13 + Math.sin(t * 1.4) * 0.045,
        0.12
      );
    }

    // Natural eyelid blink (hemisphere cover rotation instead of eye squashing!)
    const blinkCycle = t % 3.3;
    const isBlinking = blinkCycle > 3.14;
    const baseLidX = category === 'night' ? -0.15 : category === 'stormy' ? -0.45 : -1.22;
    const lidTargetX = isBlinking ? 0.15 : baseLidX;
    if (leftLidRef.current && rightLidRef.current) {
      leftLidRef.current.rotation.x = THREE.MathUtils.lerp(leftLidRef.current.rotation.x, lidTargetX, 0.45);
      rightLidRef.current.rotation.x = THREE.MathUtils.lerp(rightLidRef.current.rotation.x, lidTargetX, 0.45);
    }

    // Pupils track pointer slightly
    if (leftPupilRef.current && rightPupilRef.current) {
      const px = pointerX * 0.016;
      const py = pointerY * 0.012;
      leftPupilRef.current.position.set(px, py, 0.036);
      rightPupilRef.current.position.set(px, py, 0.036);
    }

    // Smile reaction
    if (mouthRef.current) {
      const s = hovered || jumpTimerRef.current > 0 ? 1.24 : 1;
      mouthRef.current.scale.x = THREE.MathUtils.lerp(mouthRef.current.scale.x, s, 0.18);
    }

    // Articulated upper arm + bent elbow choreography per weather
    if (rightArmRef.current && rightForearmRef.current) {
      const waving = jumpTimerRef.current > 0 || category === 'sunny' || hovered;
      const armZ = waving
        ? 2.05 + Math.sin(t * 5.8) * 0.28
        : category === 'rainy'
          ? 1.55 + Math.sin(t * 1.4) * 0.04
          : 0.28 + Math.sin(t * 2) * 0.06;
      const forearmZ = waving ? 0.35 + Math.sin(t * 5.8) * 0.22 : category === 'rainy' ? 0.72 : 0.22;

      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, armZ, 0.15);
      rightForearmRef.current.rotation.z = THREE.MathUtils.lerp(rightForearmRef.current.rotation.z, forearmZ, 0.15);
    }

    if (leftArmRef.current && leftForearmRef.current) {
      const armZ =
        jumpTimerRef.current > 0
          ? -1.95 - Math.sin(t * 5.8) * 0.26
          : category === 'snowy'
            ? -0.45 + Math.sin(t * 5.5) * 0.05
            : -0.26 - Math.sin(t * 2) * 0.06;
      const forearmZ = category === 'snowy' ? -0.85 : -0.24;
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, armZ, 0.15);
      leftForearmRef.current.rotation.z = THREE.MathUtils.lerp(leftForearmRef.current.rotation.z, forearmZ, 0.15);
    }

    // Articulated leg + knee bounce
    if (leftLegRef.current && rightLegRef.current && leftKneeRef.current && rightKneeRef.current) {
      const stride = category === 'sunny' ? Math.sin(t * 3.4) * 0.14 : Math.sin(t * 1.7) * 0.04;
      const tuck = jumpTimerRef.current > 0 ? Math.sin((1 - jumpTimerRef.current) * Math.PI) * 0.35 : 0;
      leftLegRef.current.rotation.x = stride - tuck;
      rightLegRef.current.rotation.x = -stride - tuck;
      leftKneeRef.current.rotation.x = Math.max(0, -stride * 1.1) + tuck * 1.6;
      rightKneeRef.current.rotation.x = Math.max(0, stride * 1.1) + tuck * 1.6;
    }

    if (scarfTailRef.current) {
      scarfTailRef.current.rotation.z = 0.22 + Math.sin(t * 3.2) * 0.14;
    }

    if (breathRef.current) {
      const cycle = (t * 0.45) % 1;
      breathRef.current.position.set(0.06 + cycle * 0.12, 0.08 + cycle * 0.14, 0.42 + cycle * 0.16);
      breathRef.current.scale.setScalar(0.5 + cycle * 0.9);
      breathRef.current.material.opacity = Math.sin(cycle * Math.PI) * 0.36;
    }

    if (boltRef.current) {
      const flash = 0.25 + Math.pow(Math.max(0, Math.sin(t * 3.1)), 7) * 1.35;
      boltRef.current.material.emissiveIntensity = flash;
      if (stormLightRef.current) stormLightRef.current.intensity = flash * 1.4;
    }

    if (companionRef.current) {
      companionRef.current.position.y = 1.08 + Math.sin(t * 2.0) * 0.08;
      companionRef.current.rotation.z = Math.sin(t * 1.1) * 0.14;
    }
  });

  const rainMat = category === 'rainy';
  const bodyRoughness = rainMat ? 0.18 : 0.62;
  const bodyClearcoat = rainMat ? 0.85 : 0.08;

  return (
    <group
      ref={rootRef}
      position={[0, -0.36, 0]}
      onClick={() => {
        jumpTimerRef.current = 1;
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Articulated Legs */}
      <ArticulatedLimb
        upperRef={leftLegRef}
        lowerRef={leftKneeRef}
        position={[-0.16, -0.26, 0]}
        isArm={false}
        pantsColor={pal.pants}
        cuffColor={pal.outfitAlt}
        soleColor={pal.sole}
        shoeColor={pal.shoe}
        shoeGeo={geos.shoe}
        seg={seg}
      />
      <ArticulatedLimb
        upperRef={rightLegRef}
        lowerRef={rightKneeRef}
        position={[0.16, -0.26, 0]}
        isArm={false}
        pantsColor={pal.pants}
        cuffColor={pal.outfitAlt}
        soleColor={pal.sole}
        shoeColor={pal.shoe}
        shoeGeo={geos.shoe}
        seg={seg}
      />

      {/* Sculpted Torso + Layered Outfit */}
      <group ref={torsoRef} position={[0, 0.12, 0]}>
        <mesh geometry={geos.torso}>
          <meshPhysicalMaterial
            color={pal.outfit}
            roughness={bodyRoughness}
            clearcoat={bodyClearcoat}
            sheen={rainMat ? 0 : 0.4}
            sheenColor={pal.outfitAlt}
          />
        </mesh>
        {/* Front Zipper Placket */}
        <mesh position={[0, 0, 0.308]}>
          <boxGeometry args={[0.026, 0.56, 0.022]} />
          <meshStandardMaterial color={pal.outfitAlt} roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Side Pocket Flaps */}
        <mesh position={[-0.17, -0.13, 0.255]} rotation={[0, -0.45, 0.08]}>
          <boxGeometry args={[0.11, 0.11, 0.035]} />
          <meshStandardMaterial color={pal.outfitAlt} roughness={0.65} />
        </mesh>
        <mesh position={[0.17, -0.13, 0.255]} rotation={[0, 0.45, -0.08]}>
          <boxGeometry args={[0.11, 0.11, 0.035]} />
          <meshStandardMaterial color={pal.outfitAlt} roughness={0.65} />
        </mesh>
        {/* Upturned Collar / Hood Rim */}
        <mesh position={[0, 0.31, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.185, 0.056, 10, seg]} />
          <meshStandardMaterial color={pal.outfitAlt} roughness={0.58} />
        </mesh>
        {/* Night Chest Star Emblem */}
        {category === 'night' && (
          <mesh position={[0.11, 0.12, 0.295]} rotation={[0, 0.25, 0.2]}>
            <octahedronGeometry args={[0.045, 0]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.4} />
          </mesh>
        )}
      </group>

      {/* Neck & Collarbone Transition */}
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.105, 0.125, 0.12, seg]} />
        <meshStandardMaterial color={pal.skin} roughness={0.44} />
      </mesh>

      {/* Cozy Snowy Multi-Loop Scarf */}
      {category === 'snowy' && (
        <group position={[0, 0.45, 0.02]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.21, 0.072, 10, seg]} />
            <meshStandardMaterial color="#c25959" roughness={0.85} />
          </mesh>
          <group ref={scarfTailRef} position={[0.15, -0.04, 0.19]}>
            <mesh position={[0, -0.14, 0]} rotation={[0.08, 0, 0.06]}>
              <capsuleGeometry args={[0.045, 0.22, 6, 10]} />
              <meshStandardMaterial color="#c25959" roughness={0.85} />
            </mesh>
            <mesh position={[-0.04, -0.18, -0.03]} rotation={[-0.08, 0, -0.06]}>
              <capsuleGeometry args={[0.038, 0.16, 6, 10]} />
              <meshStandardMaterial color="#9e3d3d" roughness={0.85} />
            </mesh>
          </group>
        </group>
      )}

      {/* Articulated Left Arm */}
      <ArticulatedLimb
        upperRef={leftArmRef}
        lowerRef={leftForearmRef}
        position={[-0.35, 0.34, 0]}
        isArm
        coatColor={pal.outfit}
        cuffColor={pal.outfitAlt}
        handColor={category === 'snowy' ? '#c25959' : pal.skin}
        seg={seg}
      />

      {/* Articulated Right Arm (+ Sculpted 8-Rib Umbrella when Rainy) */}
      <group>
        <ArticulatedLimb
          upperRef={rightArmRef}
          lowerRef={rightForearmRef}
          position={[0.35, 0.34, 0]}
          isArm
          coatColor={pal.outfit}
          cuffColor={pal.outfitAlt}
          handColor={category === 'snowy' ? '#c25959' : pal.skin}
          seg={seg}
        />
        {category === 'rainy' && (
          <group position={[0.52, 0.46, 0.08]} rotation={[0.08, 0, -0.14]}>
            {/* Metallic shaft */}
            <mesh position={[0, 0.56, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1.18, 10]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.75} roughness={0.22} />
            </mesh>
            {/* Curved J-handle */}
            <mesh position={[0.045, -0.02, 0]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.045, 0.018, 8, 12, Math.PI]} />
              <meshStandardMaterial color="#78350f" roughness={0.45} />
            </mesh>
            {/* Umbrella dome */}
            <mesh position={[0, 1.06, 0]}>
              <sphereGeometry args={[0.88, seg, Math.max(10, Math.round(seg * 0.7)), 0, Math.PI * 2, 0, Math.PI * 0.48]} />
              <meshPhysicalMaterial color="#3b82f6" roughness={0.18} clearcoat={0.9} side={THREE.DoubleSide} />
            </mesh>
            {/* Rim ring + ferrule tip */}
            <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.87, 0.015, 6, seg]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.25} />
            </mesh>
            <mesh position={[0, 1.97, 0]}>
              <coneGeometry args={[0.035, 0.14, 10]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        )}
      </group>

      {/* Sculpted Head, Hair & Expressive Eyes/Face */}
      <group ref={headGroupRef} position={[0, 0.82, 0]}>
        <mesh geometry={geos.head}>
          <meshPhysicalMaterial
            color={pal.skin}
            roughness={0.38}
            clearcoat={0.08}
            sheen={0.25}
            sheenColor="#ffd7c4"
          />
        </mesh>

        {/* Ears with inner shell */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.36, -0.02, -0.01]}>
            <mesh scale={[0.75, 1.05, 0.7]}>
              <sphereGeometry args={[0.078, Math.max(10, Math.round(seg * 0.6)), 10]} />
              <meshStandardMaterial color={pal.skin} roughness={0.42} />
            </mesh>
            <mesh position={[side * 0.015, 0, 0.028]} scale={[0.5, 0.65, 0.4]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color={pal.blush} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Structured Hair Cap + Sculpted Swept Fringe */}
        <mesh position={[0, 0.07, -0.04]}>
          <sphereGeometry args={[0.382, seg, Math.max(10, Math.round(seg * 0.7)), 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={pal.hair} roughness={0.68} />
        </mesh>
        <mesh geometry={geos.fringeL}>
          <meshStandardMaterial color={pal.hair} roughness={0.66} />
        </mesh>
        <mesh geometry={geos.fringeR}>
          <meshStandardMaterial color={pal.hair} roughness={0.66} />
        </mesh>
        <mesh geometry={geos.bang}>
          <meshStandardMaterial color={pal.hair} roughness={0.66} />
        </mesh>

        {/* Nose + Rosy Cheeks */}
        <mesh position={[0, -0.035, 0.365]} scale={[1.1, 0.9, 1.05]}>
          <sphereGeometry args={[0.044, 12, 12]} />
          <meshStandardMaterial color={pal.blush} roughness={0.38} />
        </mesh>
        <mesh position={[-0.21, -0.085, 0.295]} scale={[1.25, 0.75, 0.55]}>
          <sphereGeometry args={[0.056, 10, 10]} />
          <meshStandardMaterial color={pal.blush} roughness={0.55} transparent opacity={0.62} />
        </mesh>
        <mesh position={[0.21, -0.085, 0.295]} scale={[1.25, 0.75, 0.55]}>
          <sphereGeometry args={[0.056, 10, 10]} />
          <meshStandardMaterial color={pal.blush} roughness={0.55} transparent opacity={0.62} />
        </mesh>

        {/* Eyes with Colored Iris, Tracking Pupils, & Moving Eyelids (or Sunglasses when Sunny) */}
        {category === 'sunny' ? (
          <group position={[0, 0.04, 0.35]}>
            {/* Left & right lenses */}
            <mesh position={[-0.125, 0, 0]} scale={[1.25, 0.85, 0.4]}>
              <sphereGeometry args={[0.088, 14, 14]} />
              <meshPhysicalMaterial color="#0f172a" roughness={0.05} metalness={0.85} clearcoat={1} />
            </mesh>
            <mesh position={[0.125, 0, 0]} scale={[1.25, 0.85, 0.4]}>
              <sphereGeometry args={[0.088, 14, 14]} />
              <meshPhysicalMaterial color="#0f172a" roughness={0.05} metalness={0.85} clearcoat={1} />
            </mesh>
            {/* Gold nose bridge & ear temple arms */}
            <mesh position={[0, 0.02, 0.01]}>
              <boxGeometry args={[0.085, 0.02, 0.025]} />
              <meshStandardMaterial color="#d4a359" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[-0.25, 0.02, -0.14]} rotation={[0, -0.2, 0]}>
              <boxGeometry args={[0.02, 0.02, 0.28]} />
              <meshStandardMaterial color="#d4a359" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0.25, 0.02, -0.14]} rotation={[0, 0.2, 0]}>
              <boxGeometry args={[0.02, 0.02, 0.28]} />
              <meshStandardMaterial color="#d4a359" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ) : (
          <group position={[0, 0.04, 0.32]}>
            {/* Left Eye */}
            <group position={[-0.125, 0, 0]}>
              <mesh scale={[1, 1.12, 0.65]}>
                <sphereGeometry args={[0.062, 14, 14]} />
                <meshStandardMaterial color="#ffffff" roughness={0.18} />
              </mesh>
              <group ref={leftPupilRef} position={[0, 0, 0.036]}>
                <mesh>
                  <sphereGeometry args={[0.041, 12, 12]} />
                  <meshStandardMaterial color={pal.iris} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0, 0.015]}>
                  <sphereGeometry args={[0.028, 10, 10]} />
                  <meshStandardMaterial color="#0b1120" roughness={0.1} />
                </mesh>
                <mesh position={[0.014, 0.014, 0.032]}>
                  <sphereGeometry args={[0.012, 8, 8]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
                <mesh position={[-0.012, -0.012, 0.03]}>
                  <sphereGeometry args={[0.006, 6, 6]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
              {/* Moving Upper Eyelid */}
              <group ref={leftLidRef} rotation={[-1.22, 0, 0]}>
                <mesh scale={[1.06, 1.16, 0.72]}>
                  <sphereGeometry args={[0.064, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                  <meshStandardMaterial color={pal.skin} roughness={0.42} />
                </mesh>
              </group>
            </group>

            {/* Right Eye */}
            <group position={[0.125, 0, 0]}>
              <mesh scale={[1, 1.12, 0.65]}>
                <sphereGeometry args={[0.062, 14, 14]} />
                <meshStandardMaterial color="#ffffff" roughness={0.18} />
              </mesh>
              <group ref={rightPupilRef} position={[0, 0, 0.036]}>
                <mesh>
                  <sphereGeometry args={[0.041, 12, 12]} />
                  <meshStandardMaterial color={pal.iris} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0, 0.015]}>
                  <sphereGeometry args={[0.028, 10, 10]} />
                  <meshStandardMaterial color="#0b1120" roughness={0.1} />
                </mesh>
                <mesh position={[0.014, 0.014, 0.032]}>
                  <sphereGeometry args={[0.012, 8, 8]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
                <mesh position={[-0.012, -0.012, 0.03]}>
                  <sphereGeometry args={[0.006, 6, 6]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
              <group ref={rightLidRef} rotation={[-1.22, 0, 0]}>
                <mesh scale={[1.06, 1.16, 0.72]}>
                  <sphereGeometry args={[0.064, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                  <meshStandardMaterial color={pal.skin} roughness={0.42} />
                </mesh>
              </group>
            </group>

            {/* Expressive Eyebrows */}
            <mesh position={[-0.125, 0.105, 0.02]} rotation={[0, 0, category === 'stormy' ? -0.24 : 0.08]}>
              <capsuleGeometry args={[0.014, 0.075, 4, 8]} />
              <meshStandardMaterial color={pal.hair} roughness={0.6} />
            </mesh>
            <mesh position={[0.125, 0.105, 0.02]} rotation={[0, 0, category === 'stormy' ? 0.24 : -0.08]}>
              <capsuleGeometry args={[0.014, 0.075, 4, 8]} />
              <meshStandardMaterial color={pal.hair} roughness={0.6} />
            </mesh>
          </group>
        )}

        {/* Curved Expressive Smile */}
        <mesh
          ref={mouthRef}
          geometry={geos.smile}
          position={[0, -0.115, 0.345]}
          rotation={[category === 'stormy' ? 0.3 : -0.1, 0, category === 'stormy' ? Math.PI : 0]}
        >
          <meshStandardMaterial color="#7c3e32" roughness={0.38} />
        </mesh>

        {/* Cold Breath Vapor Puff when Snowy */}
        {category === 'snowy' && (
          <mesh ref={breathRef} position={[0.08, -0.1, 0.44]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshBasicMaterial color="#e0f2fe" transparent opacity={0.3} />
          </mesh>
        )}

        {/* Sun Hat */}
        {category === 'sunny' && (
          <group position={[0, 0.27, -0.02]} rotation={[-0.14, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.36, 0.39, 0.16, seg]} />
              <meshStandardMaterial color="#e6cfa3" roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.045, 0]}>
              <cylinderGeometry args={[0.4, 0.4, 0.04, seg]} />
              <meshStandardMaterial color="#b45309" roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.075, 0]}>
              <cylinderGeometry args={[0.56, 0.58, 0.028, seg]} />
              <meshStandardMaterial color="#f3e3c3" roughness={0.82} />
            </mesh>
          </group>
        )}

        {/* Knit Beanie + Pom-Pom */}
        {category === 'snowy' && (
          <group position={[0, 0.19, -0.02]}>
            <mesh>
              <sphereGeometry args={[0.395, seg, Math.max(10, Math.round(seg * 0.6)), 0, Math.PI * 2, 0, Math.PI * 0.5]} />
              <meshStandardMaterial color="#3b6e9c" roughness={0.88} />
            </mesh>
            <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.38, 0.062, 10, seg]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <sphereGeometry args={[0.105, 12, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.92} />
            </mesh>
          </group>
        )}

        {/* Slouch Nightcap */}
        {category === 'night' && (
          <group position={[0, 0.24, -0.03]} rotation={[-0.22, 0, -0.26]}>
            <mesh position={[0, 0.24, 0]}>
              <coneGeometry args={[0.36, 0.56, seg]} />
              <meshStandardMaterial color="#363f66" roughness={0.72} />
            </mesh>
            <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.36, 0.055, 8, seg]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <sphereGeometry args={[0.082, 12, 12]} />
              <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.3} />
            </mesh>
          </group>
        )}
      </group>

      {/* Atmospheric Companions */}
      {category === 'sunny' && (
        <group ref={companionRef} position={[0.74, 1.08, -0.1]}>
          <mesh>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.65} roughness={0.2} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.24, 0.02, 8, 22]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.45} />
          </mesh>
        </group>
      )}

      {category === 'night' && (
        <group ref={companionRef} position={[0.72, 1.08, -0.1]}>
          <mesh>
            <sphereGeometry args={[0.145, 16, 16]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#93c5fd" emissiveIntensity={0.48} roughness={0.28} />
          </mesh>
          <mesh position={[-0.16, 0.14, 0.06]}>
            <octahedronGeometry args={[0.052, 0]} />
            <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}

      {category === 'stormy' && (
        <group ref={companionRef} position={[0.74, 1.08, 0.04]}>
          <pointLight ref={stormLightRef} color="#fde047" intensity={0.6} distance={3.5} />
          <mesh position={[0, 0.24, -0.04]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
          <mesh position={[-0.14, 0.2, -0.04]}>
            <sphereGeometry args={[0.13, 10, 10]} />
            <meshStandardMaterial color="#334155" roughness={0.8} />
          </mesh>
          <mesh ref={boltRef} geometry={geos.bolt} position={[0, -0.05, 0.06]}>
            <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={0.5} roughness={0.25} />
          </mesh>
        </group>
      )}

      {category === 'cloudy' && (
        <group ref={companionRef} position={[0.72, 1.06, -0.08]}>
          <mesh>
            <sphereGeometry args={[0.19, 14, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.72} />
          </mesh>
          <mesh position={[-0.17, -0.03, 0.02]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.72} />
          </mesh>
          <mesh position={[0.15, -0.05, 0.02]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.72} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function WeatherOrb3D({ category = 'sunny', size = 174 }) {
  const resolvedSize = typeof size === 'string' ? ORB_SIZE_PRESETS[size] || 174 : size;
  const [contextLost, setContextLost] = useState(false);
  const pal = CHARACTER_PALETTES[category] || CHARACTER_PALETTES.sunny;

  const isPhoneChip = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  }, []);

  const lod = useMemo(() => resolveOrbLod(resolvedSize, isPhoneChip), [resolvedSize, isPhoneChip]);
  const shadowTexture = useMemo(() => (lod.castShadow ? getSoftShadowTexture() : null), [lod.castShadow]);

  // Micro size (<= 64px) skips WebGL context completely to protect GPU memory
  if (contextLost || lod.tier === 'micro') {
    return (
      <div
        style={{
          width: resolvedSize,
          height: resolvedSize,
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <WeatherIllustration category={category} size={resolvedSize} />
      </div>
    );
  }

  return (
    <div
      title="Tap character for a jump!"
      style={{
        width: resolvedSize,
        height: resolvedSize,
        flexShrink: 0,
        transition: 'width 0.2s cubic-bezier(0.22, 1, 0.36, 1), height 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <OrbBoundary fallback={<WeatherIllustration category={category} size={resolvedSize} />}>
        <Canvas
          camera={{ position: [0, 0.22, 3.45], fov: 42 }}
          dpr={lod.dpr}
          frameloop="always"
          gl={{
            antialias: lod.tier !== 'compact' && !isPhoneChip,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          {/* Studio 3-point lighting */}
          <ambientLight intensity={0.82} />
          <directionalLight position={[3.5, 5, 4.5]} intensity={1.45} color="#fff7ed" />
          <directionalLight position={[-4, 2, -2]} intensity={0.8} color="#93c5fd" />
          <pointLight position={[0, -1, 3]} intensity={0.42} color="#ffffff" />

          <SculptedWeatherCharacter category={category} seg={lod.seg} />

          {category === 'rainy' && <InstancedRain count={lod.rainCount} />}
          <InstancedSparkles
            count={lod.sparkles}
            color={pal.sparkle}
            speed={category === 'stormy' ? 1.15 : 0.5}
          />

          {shadowTexture && (
            <mesh position={[0, -0.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.45, 1.45]} />
              <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} opacity={0.75} />
            </mesh>
          )}
        </Canvas>
      </OrbBoundary>
    </div>
  );
}
