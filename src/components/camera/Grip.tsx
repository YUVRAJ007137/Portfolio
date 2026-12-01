import React, { useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { createLeatheretteBumpTexture, toCamX, toCamY } from './proceduralTextures';

export interface GripProps {
  readonly compact?: boolean;
}

/**
 * Ergonomic right-side textured leatherette grip matching rear reference proportions (x 70-100%, y 30-100%).
 */
export const Grip: React.FC<GripProps> = ({ compact = false }) => {
  const bumpTexture = useMemo(() => createLeatheretteBumpTexture(compact ? 96 : 128), [compact]);

  useEffect(() => {
    return () => {
      bumpTexture.dispose();
    };
  }, [bumpTexture]);

  return (
    <group name="camera-right-grip">
      {/* Main Right Textured Wrap Panel (x 70-100, y 30-100 -> x=0.91, y=-0.27) */}
      <RoundedBox
        args={[0.74, 1.24, 0.64]}
        radius={0.11}
        smoothness={4}
        position={[toCamX(86), toCamY(64), 0.03]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#13151a"
          bumpMap={bumpTexture}
          bumpScale={0.024}
          metalness={0.12}
          roughness={0.86}
        />
      </RoundedBox>

      {/* Contoured Outer Far-Right Flank Bolster */}
      <RoundedBox
        args={[0.24, 1.22, 0.54]}
        radius={0.1}
        smoothness={4}
        position={[toCamX(96), toCamY(62), 0.14]}
      >
        <meshStandardMaterial
          color="#111318"
          bumpMap={bumpTexture}
          bumpScale={0.026}
          metalness={0.1}
          roughness={0.88}
        />
      </RoundedBox>

      {/* Raised Thumb Shelf Rest above Control Wheel (y ~ 34-46) */}
      <RoundedBox
        args={[0.56, 0.14, 0.24]}
        radius={0.045}
        smoothness={3}
        position={[toCamX(88), toCamY(39), 0.34]}
        rotation={[0.14, -0.06, 0]}
      >
        <meshStandardMaterial
          color="#171920"
          bumpMap={bumpTexture}
          bumpScale={0.02}
          metalness={0.16}
          roughness={0.82}
        />
      </RoundedBox>
    </group>
  );
};
