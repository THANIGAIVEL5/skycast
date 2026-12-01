import React, { Component, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import WeatherIllustration from './WeatherIllustration';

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
    skin: '#f5c7a3',
    blush: '#e8957a',
    outfit: '#d4a359',
    trim: '#f0d8a8',
    pants: '#3b4a61',
    shoes: '#f1f5f9',
    hair: '#2b201b',
    sparkle: '#e6cfa3',
  },
  cloudy: {
    skin: '#f5c7a3',
    blush: '#e39b86',
    outfit: '#7395b5',
    trim: '#cbd5e1',
    pants: '#334155',
    shoes: '#e2e8f0',
    hair: '#2b201b',
    sparkle: '#cbd5e1',
  },
  rainy: {
    skin: '#f5c7a3',
    blush: '#e39b86',
    outfit: '#c9933b',
    trim: '#e6be73',
    pants: '#283d52',
    shoes: '#c9933b',
    hair: '#2b201b',
    sparkle: '#8fb3d4',
  },
  stormy: {
    skin: '#f5c7a3',
    blush: '#d99382',
    outfit: '#475569',
    trim: '#94a3b8',
    pants: '#1e293b',
    shoes: '#64748b',
    hair: '#2b201b',
    sparkle: '#d4b46a',
  },
  snowy: {
    skin: '#f7cdb0',
    blush: '#df8c96',
    outfit: '#5a7d9c',
    trim: '#f1f5f9',
    pants: '#334155',
    shoes: '#6e5240',
    hair: '#2b201b',
    sparkle: '#e2ebf2',
  },
  night: {
    skin: '#f3c5a2',
    blush: '#d6908c',
    outfit: '#475278',
    trim: '#9aa4c2',
    pants: '#323a57',
    shoes: '#cbd5e1',
    hair: '#2b201b',
    sparkle: '#cbd2eb',
  },
};

function RainStreaks() {
  const groupRef = useRef();
  const drops = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: ((i % 5) - 2) * 0.45 + (i % 2) * 0.12,
        z: ((i % 3) - 1) * 0.38,
        offset: (i * 0.23) % 1,
      })),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((mesh, i) => {
      const cycle = (t * 1.45 + drops[i].offset) % 1;
      mesh.position.y = 1.5 - cycle * 2.7;
      mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.65;
    });
  });

  return (
    <group ref={groupRef}>
      {drops.map((d, i) => (
        <mesh key={i} position={[d.x, 0.8, d.z]}>
          <capsuleGeometry args={[0.014, 0.14, 4, 6]} />
          <meshBasicMaterial color="#9bbcd9" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function SculptedWeatherCharacter({ category }) {
  const rootRef = useRef();
  const torsoRef = useRef();
  const headGroupRef = useRef();
  const mouthRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const scarfTailRef = useRef();
  const boltRef = useRef();
  const companionRef = useRef();

  const jumpTimerRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const pal = CHARACTER_PALETTES[category] || CHARACTER_PALETTES.sunny;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = THREE.MathUtils.clamp(state.pointer.x, -0.7, 0.7);
    const pointerY = THREE.MathUtils.clamp(state.pointer.y, -0.5, 0.5);

    // Trigger celebratory jump/spin decay
    let jumpY = 0;
    let jumpSpin = 0;
    if (jumpTimerRef.current > 0) {
      jumpTimerRef.current = Math.max(0, jumpTimerRef.current - delta * 1.4);
      const p = 1 - jumpTimerRef.current;
      jumpY = Math.sin(p * Math.PI) * 0.38;
      jumpSpin = p * Math.PI * 2;
    }

    if (rootRef.current) {
      const baseBounce =
        category === 'sunny'
          ? Math.abs(Math.sin(t * 2.8)) * 0.08
          : category === 'stormy'
            ? Math.sin(t * 5.2) * 0.03
            : Math.sin(t * 1.8) * 0.04;

      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.42 + baseBounce + jumpY,
        0.18
      );

      // Elastic squash & stretch synced with bounce/jump
      const stretch = 1 + (baseBounce + jumpY) * 0.28;
      const squash = 1 / Math.sqrt(stretch);
      rootRef.current.scale.set(
        THREE.MathUtils.lerp(rootRef.current.scale.x, squash, 0.2),
        THREE.MathUtils.lerp(rootRef.current.scale.y, stretch, 0.2),
        THREE.MathUtils.lerp(rootRef.current.scale.z, squash, 0.2)
      );

      const targetRotY = pointerX * 0.35 + Math.sin(t * 0.7) * 0.14 + jumpSpin;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.1
      );

      if (category === 'stormy') {
        rootRef.current.rotation.z = -0.07 + Math.sin(t * 6.5) * 0.03;
      } else if (category === 'snowy') {
        rootRef.current.rotation.z = Math.sin(t * 11) * 0.02;
      } else {
        rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, 0, 0.1);
      }
    }

    // Subtle breathing torso pulse
    if (torsoRef.current) {
      const breath = 1 + Math.sin(t * 2.4) * 0.025;
      torsoRef.current.scale.set(1.05 * breath, 1, 0.92 * breath);
    }

    // Head tracks pointer subtly with playful tilt
    if (headGroupRef.current) {
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        pointerX * 0.34,
        0.12
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        -pointerY * 0.22 + (category === 'night' ? 0.12 : 0),
        0.12
      );
      headGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.z,
        -pointerX * 0.14 + Math.sin(t * 1.4) * 0.05,
        0.12
      );
    }

    // Expressive mouth widens on hover or jump
    if (mouthRef.current) {
      const smileTarget = hovered || jumpTimerRef.current > 0 ? 1.28 : 1;
      mouthRef.current.scale.x = THREE.MathUtils.lerp(mouthRef.current.scale.x, smileTarget, 0.18);
    }

    // Natural eye blink every ~3.4 seconds
    const blinkCycle = t % 3.4;
    const isBlinking = blinkCycle > 3.24;
    const targetEyeScaleY = category === 'night' ? 0.28 : isBlinking ? 0.08 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetEyeScaleY, 0.45);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetEyeScaleY, 0.45);
    }

    // Arm choreography per weather
    if (rightArmRef.current) {
      const targetRightZ =
        jumpTimerRef.current > 0 || category === 'sunny' || hovered
          ? 2.25 + Math.sin(t * 6.5) * 0.35
          : category === 'rainy'
            ? 2.28 + Math.sin(t * 1.4) * 0.04
            : 0.32 + Math.sin(t * 2) * 0.08;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        targetRightZ,
        0.14
      );
    }

    if (leftArmRef.current) {
      const targetLeftZ =
        jumpTimerRef.current > 0
          ? -2.2 - Math.sin(t * 6.5) * 0.3
          : category === 'snowy'
            ? -0.62 + Math.sin(t * 5.5) * 0.06
            : -0.32 - Math.sin(t * 2) * 0.08;
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        targetLeftZ,
        0.14
      );
    }

    // Subtle stepping / leg bounce
    if (leftLegRef.current && rightLegRef.current) {
      const stride = category === 'sunny' ? Math.sin(t * 3.5) * 0.12 : Math.sin(t * 1.8) * 0.04;
      leftLegRef.current.rotation.x = stride;
      rightLegRef.current.rotation.x = -stride;
    }

    if (scarfTailRef.current) {
      scarfTailRef.current.rotation.z = 0.25 + Math.sin(t * 3.2) * 0.14;
    }

    if (boltRef.current) {
      const flash = 0.2 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 6) * 0.9;
      boltRef.current.material.emissiveIntensity = flash;
    }

    if (companionRef.current) {
      companionRef.current.position.y = 1.12 + Math.sin(t * 2.1) * 0.09;
      companionRef.current.rotation.z = Math.sin(t * 1.2) * 0.15;
    }
  });

  const handleClick = () => {
    jumpTimerRef.current = 1;
  };

  return (
    <group
      ref={rootRef}
      position={[0, -0.42, 0]}
      onClick={handleClick}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Legs & Sculpted Rounded Boots/Shoes */}
      <group ref={leftLegRef} position={[-0.17, -0.36, 0]}>
        <mesh position={[0, -0.05, 0]}>
          <capsuleGeometry args={[0.105, 0.28, 10, 16]} />
          <meshStandardMaterial color={pal.pants} roughness={0.65} />
        </mesh>
        <RoundedBox args={[0.21, 0.14, 0.29]} radius={0.06} smoothness={4} position={[0, -0.25, 0.05]}>
          <meshPhysicalMaterial color={pal.shoes} roughness={0.35} clearcoat={0.25} />
        </RoundedBox>
      </group>

      <group ref={rightLegRef} position={[0.17, -0.36, 0]}>
        <mesh position={[0, -0.05, 0]}>
          <capsuleGeometry args={[0.105, 0.28, 10, 16]} />
          <meshStandardMaterial color={pal.pants} roughness={0.65} />
        </mesh>
        <RoundedBox args={[0.21, 0.14, 0.29]} radius={0.06} smoothness={4} position={[0, -0.25, 0.05]}>
          <meshPhysicalMaterial color={pal.shoes} roughness={0.35} clearcoat={0.25} />
        </RoundedBox>
      </group>

      {/* Sculpted Torso / Coat */}
      <mesh ref={torsoRef} position={[0, 0.16, 0]} scale={[1.05, 1, 0.92]}>
        <capsuleGeometry args={[0.31, 0.42, 14, 24]} />
        <meshPhysicalMaterial
          color={pal.outfit}
          roughness={category === 'rainy' ? 0.22 : 0.55}
          clearcoat={category === 'rainy' ? 0.65 : 0.1}
        />
      </mesh>

      {/* Coat / Sweater Collar Trim */}
      <mesh position={[0, 0.43, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.23, 0.06, 12, 28]} />
        <meshStandardMaterial color={pal.trim} roughness={0.6} />
      </mesh>

      {/* Snowy Scarf + Animated Tail */}
      {category === 'snowy' && (
        <group position={[0, 0.45, 0.04]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.25, 0.085, 14, 28]} />
            <meshStandardMaterial color="#b96d6d" roughness={0.8} />
          </mesh>
          <group ref={scarfTailRef} position={[0.17, -0.04, 0.18]}>
            <RoundedBox args={[0.12, 0.34, 0.06]} radius={0.025} smoothness={3} position={[0, -0.14, 0]}>
              <meshStandardMaterial color="#b96d6d" roughness={0.8} />
            </RoundedBox>
          </group>
        </group>
      )}

      {/* Left Arm + Hand/Mitten */}
      <group ref={leftArmRef} position={[-0.38, 0.34, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <capsuleGeometry args={[0.088, 0.28, 10, 14]} />
          <meshPhysicalMaterial
            color={pal.outfit}
            roughness={category === 'rainy' ? 0.22 : 0.55}
            clearcoat={category === 'rainy' ? 0.65 : 0.1}
          />
        </mesh>
        <mesh position={[0, -0.37, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial
            color={category === 'snowy' ? '#b96d6d' : pal.skin}
            roughness={0.45}
          />
        </mesh>
      </group>

      {/* Right Arm + Hand/Mitten (+ Umbrella if Rainy) */}
      <group ref={rightArmRef} position={[0.38, 0.34, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <capsuleGeometry args={[0.088, 0.28, 10, 14]} />
          <meshPhysicalMaterial
            color={pal.outfit}
            roughness={category === 'rainy' ? 0.22 : 0.55}
            clearcoat={category === 'rainy' ? 0.65 : 0.1}
          />
        </mesh>
        <mesh position={[0, -0.37, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial
            color={category === 'snowy' ? '#b96d6d' : pal.skin}
            roughness={0.45}
          />
        </mesh>

        {category === 'rainy' && (
          <group position={[0.02, -0.39, 0.06]} rotation={[0, 0, -2.28]}>
            <mesh position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.024, 0.024, 1.24, 12]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.25} />
            </mesh>
            {/* Umbrella dome */}
            <mesh position={[0, 1.12, 0]}>
              <sphereGeometry args={[0.92, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial
                color="#4b7499"
                roughness={0.2}
                clearcoat={0.8}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Tip */}
            <mesh position={[0, 1.24, 0]}>
              <coneGeometry args={[0.04, 0.16, 12]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.7} />
            </mesh>
          </group>
        )}
      </group>

      {/* Sculpted Head & Expressive Face */}
      <group ref={headGroupRef} position={[0, 0.80, 0]}>
        {/* Head */}
        <mesh scale={[1.05, 0.96, 0.98]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshPhysicalMaterial color={pal.skin} roughness={0.42} clearcoat={0.08} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.38, -0.02, 0]}>
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshStandardMaterial color={pal.skin} roughness={0.45} />
        </mesh>
        <mesh position={[0.38, -0.02, 0]}>
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshStandardMaterial color={pal.skin} roughness={0.45} />
        </mesh>

        {/* Sculpted Hair Cap + Bangs */}
        <mesh position={[0, 0.10, -0.04]}>
          <sphereGeometry args={[0.39, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
          <meshStandardMaterial color={pal.hair} roughness={0.72} />
        </mesh>
        <mesh position={[-0.14, 0.22, 0.25]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color={pal.hair} roughness={0.72} />
        </mesh>
        <mesh position={[0.05, 0.24, 0.26]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color={pal.hair} roughness={0.72} />
        </mesh>
        <mesh position={[0.22, 0.20, 0.22]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color={pal.hair} roughness={0.72} />
        </mesh>

        {/* Cute Button Nose */}
        <mesh position={[0, -0.03, 0.37]}>
          <sphereGeometry args={[0.045, 14, 14]} />
          <meshStandardMaterial color={pal.blush} roughness={0.4} />
        </mesh>

        {/* Rosy Cheeks */}
        <mesh position={[-0.22, -0.07, 0.31]} scale={[1.2, 0.75, 0.5]}>
          <sphereGeometry args={[0.06, 14, 14]} />
          <meshStandardMaterial color={pal.blush} roughness={0.5} transparent opacity={0.65} />
        </mesh>
        <mesh position={[0.22, -0.07, 0.31]} scale={[1.2, 0.75, 0.5]}>
          <sphereGeometry args={[0.06, 14, 14]} />
          <meshStandardMaterial color={pal.blush} roughness={0.5} transparent opacity={0.65} />
        </mesh>

        {/* Eyes + Specular Catchlights (or Aviator Sunglasses when Sunny) */}
        {category === 'sunny' ? (
          <group position={[0, 0.04, 0.36]}>
            <RoundedBox args={[0.19, 0.12, 0.05]} radius={0.04} smoothness={4} position={[-0.13, 0, 0]}>
              <meshPhysicalMaterial color="#111827" roughness={0.08} metalness={0.85} clearcoat={1} />
            </RoundedBox>
            <RoundedBox args={[0.19, 0.12, 0.05]} radius={0.04} smoothness={4} position={[0.13, 0, 0]}>
              <meshPhysicalMaterial color="#111827" roughness={0.08} metalness={0.85} clearcoat={1} />
            </RoundedBox>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[0.09, 0.025, 0.04]} />
              <meshStandardMaterial color="#d4a359" metalness={0.8} />
            </mesh>
          </group>
        ) : (
          <group position={[0, 0.04, 0.33]}>
            {/* Left Eye */}
            <group ref={leftEyeRef} position={[-0.13, 0, 0]}>
              <mesh scale={[1, 1.15, 0.7]}>
                <sphereGeometry args={[0.062, 16, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.032]}>
                <sphereGeometry args={[0.04, 14, 14]} />
                <meshStandardMaterial color="#0f172a" roughness={0.15} />
              </mesh>
              <mesh position={[0.014, 0.016, 0.064]}>
                <sphereGeometry args={[0.014, 10, 10]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>

            {/* Right Eye */}
            <group ref={rightEyeRef} position={[0.13, 0, 0]}>
              <mesh scale={[1, 1.15, 0.7]}>
                <sphereGeometry args={[0.062, 16, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.032]}>
                <sphereGeometry args={[0.04, 14, 14]} />
                <meshStandardMaterial color="#0f172a" roughness={0.15} />
              </mesh>
              <mesh position={[0.014, 0.016, 0.064]}>
                <sphereGeometry args={[0.014, 10, 10]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>

            {/* Expressive Eyebrows */}
            <RoundedBox
              args={[0.11, 0.026, 0.03]}
              radius={0.01}
              position={[-0.13, 0.10, 0.02]}
              rotation={[0, 0, category === 'stormy' ? -0.22 : 0.08]}
            >
              <meshStandardMaterial color={pal.hair} />
            </RoundedBox>
            <RoundedBox
              args={[0.11, 0.026, 0.03]}
              radius={0.01}
              position={[0.13, 0.10, 0.02]}
              rotation={[0, 0, category === 'stormy' ? 0.22 : -0.08]}
            >
              <meshStandardMaterial color={pal.hair} />
            </RoundedBox>
          </group>
        )}

        {/* Smile */}
        <mesh
          ref={mouthRef}
          position={[0, -0.10, 0.35]}
          rotation={[0, 0, category === 'stormy' ? 0 : Math.PI]}
        >
          <torusGeometry args={[0.068, 0.017, 10, 20, Math.PI]} />
          <meshStandardMaterial color="#6e3f32" roughness={0.4} />
        </mesh>

        {/* Sun Hat when Sunny */}
        {category === 'sunny' && (
          <group position={[0, 0.27, -0.01]} rotation={[-0.14, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.37, 0.40, 0.16, 28]} />
              <meshStandardMaterial color="#dec8a4" roughness={0.85} />
            </mesh>
            <mesh position={[0, -0.04, 0]}>
              <cylinderGeometry args={[0.41, 0.41, 0.04, 28]} />
              <meshStandardMaterial color="#b8864b" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.07, 0]}>
              <cylinderGeometry args={[0.58, 0.60, 0.03, 32]} />
              <meshStandardMaterial color="#e6d4b5" roughness={0.85} />
            </mesh>
          </group>
        )}

        {/* Knit Beanie + Pom-Pom when Snowy */}
        {category === 'snowy' && (
          <group position={[0, 0.19, -0.01]}>
            <mesh>
              <sphereGeometry args={[0.41, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#4b7499" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.39, 0.065, 12, 28]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.44, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#ffffff" roughness={0.9} />
            </mesh>
          </group>
        )}

        {/* Nightcap when Night */}
        {category === 'night' && (
          <group position={[0, 0.24, -0.02]} rotation={[-0.18, 0, -0.25]}>
            <mesh position={[0, 0.24, 0]}>
              <coneGeometry args={[0.37, 0.58, 24]} />
              <meshStandardMaterial color="#363f5e" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshStandardMaterial color="#d4c385" roughness={0.5} />
            </mesh>
          </group>
        )}
      </group>

      {/* Atmospheric Side Props */}
      {category === 'sunny' && (
        <group ref={companionRef} position={[0.76, 1.12, -0.1]}>
          <mesh>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.65} roughness={0.2} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.25, 0.022, 10, 28]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}

      {category === 'night' && (
        <group ref={companionRef} position={[0.74, 1.12, -0.1]}>
          <mesh>
            <sphereGeometry args={[0.15, 20, 20]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#93c5fd" emissiveIntensity={0.45} roughness={0.3} />
          </mesh>
          <mesh position={[-0.16, 0.14, 0.06]}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}

      {category === 'stormy' && (
        <group position={[0.76, 1.08, 0.05]}>
          <mesh ref={boltRef}>
            <coneGeometry args={[0.11, 0.44, 4]} />
            <meshStandardMaterial color="#d9b85f" emissive="#d4a359" emissiveIntensity={0.3} />
          </mesh>
        </group>
      )}

      {category === 'cloudy' && (
        <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
          <group position={[0.72, 1.08, -0.1]}>
            <mesh>
              <sphereGeometry args={[0.20, 16, 16]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.7} />
            </mesh>
            <mesh position={[-0.18, -0.04, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
            </mesh>
          </group>
        </Float>
      )}
    </group>
  );
}

export default function WeatherOrb3D({ category = 'sunny', size = 164 }) {
  const [contextLost, setContextLost] = useState(false);
  const pal = CHARACTER_PALETTES[category] || CHARACTER_PALETTES.sunny;
  const isPhoneChip = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  }, []);

  if (contextLost) {
    return (
      <div style={{ width: size, height: size, flexShrink: 0, display: 'grid', placeItems: 'center' }}>
        <WeatherIllustration category={category} size={size} />
      </div>
    );
  }

  return (
    <div
      title="Hover or tap 3D character"
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <OrbBoundary fallback={<WeatherIllustration category={category} size={size} />}>
        <Canvas
          camera={{ position: [0, 0.22, 3.5], fov: 42 }}
          dpr={isPhoneChip ? [1, 1.5] : [1, 2]}
          frameloop="always"
          gl={{
            antialias: !isPhoneChip,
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
          <ambientLight intensity={0.85} />
          <directionalLight position={[3.5, 5, 4.5]} intensity={1.45} color="#fff7ed" />
          <directionalLight position={[-4, 2, -2]} intensity={0.75} color="#9bbcd9" />
          <pointLight position={[0, -1, 3]} intensity={0.45} color="#ffffff" />

          <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.16}>
            <SculptedWeatherCharacter category={category} />
          </Float>

          {category === 'rainy' && <RainStreaks />}

          <Sparkles
            count={isPhoneChip ? 8 : (category === 'snowy' ? 24 : 14)}
            scale={[2.4, 2.4, 1.4]}
            size={category === 'snowy' ? 3 : 2.2}
            speed={category === 'stormy' ? 1.1 : 0.45}
            opacity={0.65}
            color={pal.sparkle}
          />

          {!isPhoneChip && (
            <ContactShadows
              position={[0, -1.08, 0]}
              opacity={0.45}
              scale={3}
              blur={2.2}
              far={2}
            />
          )}
        </Canvas>
      </OrbBoundary>
    </div>
  );
}
