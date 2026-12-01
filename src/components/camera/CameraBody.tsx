import React, { useEffect, useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeTokens } from '../../data/themes';
import { BODY_DEPTH, BODY_HEIGHT, BODY_WIDTH, colorDistanceSq, toCamX, toCamY } from './proceduralTextures';

export interface CameraBodyProps {
  readonly tokens: ThemeTokens;
  readonly compact?: boolean;
  readonly reducedMotion?: boolean;
}

const ALLOY_BASE = new THREE.Color('#181a20');

export const CameraBody: React.FC<CameraBodyProps> = ({
  tokens,
  compact = false,
  reducedMotion = false,
}) => {
  const { invalidate } = useThree();
  const shellMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const eyecupMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const targetAccent = useMemo(() => new THREE.Color(tokens.accent), [tokens.accent]);
  const blendedShell = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    invalidate();
  }, [tokens.accent, invalidate]);

  useFrame((_, delta) => {
    targetAccent.set(tokens.accent);
    blendedShell.copy(ALLOY_BASE).lerp(targetAccent, 0.045);

    if (shellMatRef.current) {
      const step = reducedMotion ? 1 : Math.min(1, delta * 6);
      if (colorDistanceSq(shellMatRef.current.color, blendedShell) > 0.00004) {
        shellMatRef.current.color.lerp(blendedShell, step);
        invalidate();
      }
    }
  });

  // Reference: EVF x 20-50, y -5-20 -> center x=35%, y=8%
  const evfX = toCamX(35);
  const evfY = toCamY(7.5);

  return (
    <group name="camera-rear-body">
      {/* Main Rear Magnesium-Alloy Shell (facing +Z, beveled edges) */}
      <RoundedBox
        args={[BODY_WIDTH, BODY_HEIGHT * 0.84, BODY_DEPTH]}
        radius={0.085}
        smoothness={5}
        position={[0, toCamY(57), 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={shellMatRef}
          color="#181a20"
          metalness={0.6}
          roughness={0.45}
        />
      </RoundedBox>

      {/* Top Left Shoulder Step */}
      <RoundedBox
        args={[0.85, 0.24, 0.56]}
        radius={0.045}
        smoothness={4}
        position={[toCamX(17), toCamY(18), -0.02]}
      >
        <meshStandardMaterial color="#1e2128" metalness={0.64} roughness={0.4} />
      </RoundedBox>

      {/* Top Right Shoulder Deck (houses mirrored knurled dial at x=69, y=16) */}
      <RoundedBox
        args={[1.05, 0.26, 0.58]}
        radius={0.05}
        smoothness={4}
        position={[toCamX(76), toCamY(18), -0.02]}
      >
        <meshStandardMaterial color="#1e2128" metalness={0.64} roughness={0.4} />
      </RoundedBox>

      {/* Subtle Far-Left Top Exposure Collar Hint */}
      <mesh position={[toCamX(12), toCamY(13), -0.04]}>
        <cylinderGeometry args={[0.16, 0.17, 0.14, 24]} />
        <meshStandardMaterial color="#252932" metalness={0.76} roughness={0.28} />
      </mesh>

      {/* Subtle Far-Right Front Shutter/Grip Crown Hint */}
      <mesh position={[toCamX(89), toCamY(14), 0.04]}>
        <cylinderGeometry args={[0.18, 0.19, 0.12, 24]} />
        <meshStandardMaterial color="#252932" metalness={0.76} roughness={0.28} />
      </mesh>

      {/* EVF Electronic Viewfinder Hump (x 20-50, y -5-20) */}
      <group position={[evfX, evfY, 0.02]}>
        {/* Sculpted Prism Bridge */}
        <RoundedBox args={[0.78, 0.48, 0.62]} radius={0.07} smoothness={4} castShadow>
          <meshStandardMaterial color="#1a1d24" metalness={0.62} roughness={0.42} />
        </RoundedBox>

        {/* Small Top Hot-Shoe Hint */}
        <group position={[0, 0.255, -0.05]}>
          <RoundedBox args={[0.38, 0.045, 0.34]} radius={0.012} smoothness={2}>
            <meshStandardMaterial color="#8f96a3" metalness={0.86} roughness={0.24} />
          </RoundedBox>
          <mesh position={[-0.17, 0.02, 0]}>
            <boxGeometry args={[0.04, 0.03, 0.32]} />
            <meshStandardMaterial color="#b9c0cc" metalness={0.9} roughness={0.18} />
          </mesh>
          <mesh position={[0.17, 0.02, 0]}>
            <boxGeometry args={[0.04, 0.03, 0.32]} />
            <meshStandardMaterial color="#b9c0cc" metalness={0.9} roughness={0.18} />
          </mesh>
        </group>

        {/* Rubber Eyecup (RoundedBox surround + oval rubber Torus lip + glowing multi-coated optic) */}
        <group position={[0, -0.02, 0.34]}>
          <RoundedBox args={[0.56, 0.42, 0.14]} radius={0.08} smoothness={4}>
            <meshStandardMaterial
              ref={eyecupMatRef}
              color="#0e1013"
              metalness={0.08}
              roughness={0.9}
            />
          </RoundedBox>

          <mesh scale={[1.15, 0.9, 0.85]} position={[0, 0, 0.075]}>
            <torusGeometry args={[0.20, 0.048, 14, 32]} />
            <meshStandardMaterial color="#0b0d10" metalness={0.05} roughness={0.92} />
          </mesh>

          {/* Deep Dark Eyepiece Recess */}
          <mesh position={[0, 0, 0.068]}>
            <planeGeometry args={[0.31, 0.23]} />
            <meshStandardMaterial color="#040507" roughness={0.95} />
          </mesh>

          {/* Subtle Dark Smoked Coated Viewfinder Optic Glass */}
          <mesh position={[0, 0, 0.074]}>
            <circleGeometry args={[0.105, 24]} />
            <meshPhysicalMaterial
              color="#0b0e14"
              emissive={tokens.accent}
              emissiveIntensity={0.07}
              metalness={0.35}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.65}
            />
          </mesh>
        </group>
      </group>

      {/* Left-Side Ear / Vari-Angle Monitor Hinge Nubs (x 0-9, y 55-80) */}
      <group position={[toCamX(4.2), toCamY(67), 0.16]}>
        <RoundedBox args={[0.16, 0.44, 0.26]} radius={0.035} smoothness={3} position={[0, 0.14, 0]}>
          <meshStandardMaterial color="#1f232b" metalness={0.62} roughness={0.42} />
        </RoundedBox>
        <RoundedBox args={[0.16, 0.24, 0.26]} radius={0.035} smoothness={3} position={[0, -0.24, 0]}>
          <meshStandardMaterial color="#1a1d24" metalness={0.62} roughness={0.44} />
        </RoundedBox>
        {!compact && (
          <mesh position={[-0.1, 0.45, -0.14]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.065, 0.015, 10, 24]} />
            <meshStandardMaterial color="#b4bac4" metalness={0.9} roughness={0.2} />
          </mesh>
        )}
      </group>

      {/* Subtle Forward Lens Silhouette Behind Body (visible along edges at 3/4 tilt) */}
      <mesh position={[toCamX(35), toCamY(56), -0.58]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.64, 0.68, 0.56, compact ? 24 : 36]} />
        <meshStandardMaterial color="#111318" metalness={0.7} roughness={0.34} />
      </mesh>
    </group>
  );
};
