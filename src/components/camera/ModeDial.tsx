import React, { useEffect, useMemo, useRef, useState } from 'react';
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getThemeById, themes, type ThemeId } from '../../data/themes';
import { soundEngine } from '../../audio/soundEngine';
import { createRearWheelTexture, toCamX, toCamY } from './proceduralTextures';

export interface ModeDialProps {
  readonly value: ThemeId;
  readonly onChange: (nextTheme: ThemeId) => void;
  readonly disabled?: boolean;
  readonly compact?: boolean;
  readonly dialHoverRef?: React.MutableRefObject<boolean>;
}

const STEP_RAD = (Math.PI * 2) / themes.length; // 60deg per detent (D, E, J, M, C, U)

const shortestAngleDelta = (current: number, target: number): number => {
  const twoPi = Math.PI * 2;
  let diff = ((target - current) % twoPi + twoPi) % twoPi;
  if (diff > Math.PI) diff -= twoPi;
  return diff;
};

export const ModeDial: React.FC<ModeDialProps> = ({
  value,
  onChange,
  disabled = false,
  compact = false,
  dialHoverRef,
}) => {
  const { invalidate } = useThree();
  const rearRotorRef = useRef<THREE.Group>(null);
  const topMirrorRotorRef = useRef<THREE.Group>(null);
  const rearTeethRef = useRef<THREE.InstancedMesh>(null);
  const topTeethRef = useRef<THREE.InstancedMesh>(null);
  const hoverRingMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const draggingRef = useRef(false);
  const didDragMoveRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const pointerStartYRef = useRef(0);
  const angleStartRef = useRef(0);
  const lastDragDetentRef = useRef(0);

  const activeTheme = useMemo(() => getThemeById(value), [value]);
  const targetDetentRad = useMemo(() => (activeTheme.detentDeg * Math.PI) / 180, [activeTheme.detentDeg]);
  const accentColor = useMemo(() => new THREE.Color(activeTheme.tokens.accent), [activeTheme.tokens.accent]);

  // Physics overshoot spring state
  const currentAngleRef = useRef(targetDetentRad);
  const targetAngleRef = useRef(targetDetentRad);
  const velocityRef = useRef(0);

  const rearTeethCount = compact ? 18 : 36;
  const topTeethCount = compact ? 14 : 28;

  // Rear wheel dimensions: x 77, y 72, radius ~9% of 2.60 body width = ~0.245
  const wheelX = toCamX(77);
  const wheelY = toCamY(72);
  const wheelZ = 0.355;
  const wheelRadius = 0.248;

  // Top-right mirrored knurled dial at x 69, y 16 (protruding clearly above right deck)
  const topDialX = toCamX(69);
  const topDialY = toCamY(13.5);
  const topDialZ = 0.08;
  const topDialRadius = 0.205;

  const rearFaceTex = useMemo(
    () => createRearWheelTexture(themes, activeTheme.tokens.accent),
    [activeTheme.tokens.accent]
  );

  useEffect(() => {
    return () => {
      rearFaceTex.dispose();
    };
  }, [rearFaceTex]);

  // Populate rear control wheel outer knurling (XY plane) via single InstancedMesh
  useEffect(() => {
    const mesh = rearTeethRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const r = wheelRadius;

    for (let i = 0; i < rearTeethCount; i += 1) {
      const a = (i / rearTeethCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    invalidate();
  }, [rearTeethCount, wheelRadius, invalidate]);

  // Populate decorative top-right knurled dial (XZ plane) via single InstancedMesh
  useEffect(() => {
    const mesh = topTeethRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const r = topDialRadius;

    for (let i = 0; i < topTeethCount; i += 1) {
      const a = (i / topTeethCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      dummy.rotation.set(0, -a, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    invalidate();
  }, [topTeethCount, topDialRadius, invalidate]);

  // Sync external theme switches via shortest rotational path
  useEffect(() => {
    if (!draggingRef.current) {
      targetAngleRef.current =
        currentAngleRef.current + shortestAngleDelta(currentAngleRef.current, targetDetentRad);
      invalidate();
    }
  }, [targetDetentRad, invalidate]);

  // Pointer drag capture & release detent snap
  useEffect(() => {
    if (!dragging) return undefined;

    const handleMove = (e: PointerEvent): void => {
      const dx = e.clientX - pointerStartXRef.current;
      const dy = e.clientY - pointerStartYRef.current;
      if (Math.hypot(dx, dy) > 4) didDragMoveRef.current = true;

      const nextAngle = angleStartRef.current + (dx - dy) * 0.018;
      const nextDetent = Math.round(nextAngle / STEP_RAD);
      if (nextDetent !== lastDragDetentRef.current) {
        lastDragDetentRef.current = nextDetent;
        soundEngine.playDialClick();
      }
      currentAngleRef.current = nextAngle;
      targetAngleRef.current = nextAngle;
      velocityRef.current = 0;
      if (rearRotorRef.current) rearRotorRef.current.rotation.z = nextAngle;
      if (topMirrorRotorRef.current) topMirrorRotorRef.current.rotation.y = nextAngle;
      invalidate();
    };

    const handleUp = (): void => {
      draggingRef.current = false;
      setDragging(false);
      document.body.style.cursor = hovered ? 'grab' : '';

      const rawSteps = Math.round(currentAngleRef.current / STEP_RAD);
      const count = themes.length;
      const idx = ((rawSteps % count) + count) % count;
      const snappedDef = themes[idx];
      const snapRad = rawSteps * STEP_RAD;

      targetAngleRef.current = snapRad;
      velocityRef.current += (snapRad - currentAngleRef.current) * 6.5;

      if (snappedDef && snappedDef.id !== value && !disabled) {
        onChange(snappedDef.id);
      }
      invalidate();
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
      document.body.style.cursor = '';
    };
  }, [disabled, dragging, hovered, invalidate, onChange, value]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
      if (dialHoverRef) dialHoverRef.current = false;
    };
  }, [dialHoverRef]);

  useFrame((_, delta) => {
    let active = false;
    const dt = Math.min(0.05, delta);

    // Lerp rim glow intensity & color on hover/drag
    if (hoverRingMatRef.current) {
      accentColor.set(activeTheme.tokens.accent);
      const targetGlow = hovered || dragging ? 2.1 : 0.65;
      const nextGlow = THREE.MathUtils.lerp(
        hoverRingMatRef.current.emissiveIntensity,
        targetGlow,
        Math.min(1, dt * 10)
      );
      if (Math.abs(nextGlow - hoverRingMatRef.current.emissiveIntensity) > 0.008) {
        hoverRingMatRef.current.emissiveIntensity = nextGlow;
        hoverRingMatRef.current.emissive.lerp(accentColor, Math.min(1, dt * 8));
        active = true;
      }
    }

    // Slight overshoot click spring for rear wheel & mirrored top-right dial
    if (!draggingRef.current && rearRotorRef.current) {
      const stiffness = 220;
      const damping = 13.5;
      const force = (targetAngleRef.current - currentAngleRef.current) * stiffness;
      velocityRef.current = (velocityRef.current + force * dt) * Math.exp(-damping * dt);
      currentAngleRef.current += velocityRef.current * dt;

      rearRotorRef.current.rotation.z = currentAngleRef.current;
      if (topMirrorRotorRef.current) {
        topMirrorRotorRef.current.rotation.y = currentAngleRef.current;
      }

      if (
        Math.abs(targetAngleRef.current - currentAngleRef.current) > 0.001 ||
        Math.abs(velocityRef.current) > 0.002
      ) {
        active = true;
      } else {
        currentAngleRef.current = targetAngleRef.current;
        velocityRef.current = 0;
        rearRotorRef.current.rotation.z = targetAngleRef.current;
        if (topMirrorRotorRef.current) topMirrorRotorRef.current.rotation.y = targetAngleRef.current;
      }
    }

    if (active) invalidate();
  });

  const handleWheelPointerDown = (e: ThreeEvent<PointerEvent>): void => {
    e.stopPropagation();
    if (disabled) return;
    draggingRef.current = true;
    didDragMoveRef.current = false;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
    angleStartRef.current = currentAngleRef.current;
    lastDragDetentRef.current = Math.round(currentAngleRef.current / STEP_RAD);
    setDragging(true);
    document.body.style.cursor = 'grabbing';
    invalidate();
  };

  const handleWheelFaceClick = (e: ThreeEvent<MouseEvent>): void => {
    e.stopPropagation();
    if (disabled || didDragMoveRef.current || !rearRotorRef.current) return;

    const localPt = rearRotorRef.current.worldToLocal(e.point.clone());
    const radiusHit = Math.hypot(localPt.x, localPt.y);

    // Center Fn region is handled by Controls button; ring letters jump directly by polar angle
    if (radiusHit < 0.115) return;

    const clickedDeg = ((Math.atan2(localPt.x, localPt.y) * 180) / Math.PI + 360) % 360;
    const slotIdx = Math.round(clickedDeg / 60) % themes.length;
    const chosen = themes[slotIdx];
    if (chosen && chosen.id !== value) {
      onChange(chosen.id);
    } else if (chosen) {
      soundEngine.playDialClick();
    }
  };

  return (
    <group name="camera-mode-dials">
      {/* 1. Primary Rear Control Wheel (x 77, y 72) */}
      <group position={[wheelX, wheelY, wheelZ]}>
        {/* Recessed Housing Well */}
        <mesh position={[0, 0, -0.015]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[wheelRadius + 0.032, wheelRadius + 0.036, 0.03, 36]} />
          <meshStandardMaterial color="#090a0d" metalness={0.45} roughness={0.65} />
        </mesh>

        {/* Emissive Hover / Active Rim Collar */}
        <mesh position={[0, 0, 0.012]}>
          <torusGeometry args={[wheelRadius + 0.016, 0.01, 10, 48]} />
          <meshStandardMaterial
            ref={hoverRingMatRef}
            color={activeTheme.tokens.accent2}
            emissive={activeTheme.tokens.accent}
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>

        {/* Fixed Top Index Notch Marking Active Mode */}
        <mesh position={[0, wheelRadius + 0.035, 0.025]}>
          <boxGeometry args={[0.032, 0.055, 0.028]} />
          <meshStandardMaterial
            color={activeTheme.tokens.accent2}
            emissive={activeTheme.tokens.accent}
            emissiveIntensity={1.35}
            roughness={0.2}
          />
        </mesh>

        {/* Rotating Rear Wheel Ring + Engraved Detents */}
        <group
          ref={rearRotorRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            if (dialHoverRef) dialHoverRef.current = true;
            if (!draggingRef.current) document.body.style.cursor = disabled ? 'wait' : 'grab';
            invalidate();
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHovered(false);
            if (dialHoverRef) dialHoverRef.current = false;
            if (!draggingRef.current) document.body.style.cursor = '';
            invalidate();
          }}
          onPointerDown={handleWheelPointerDown}
          onClick={handleWheelFaceClick}
        >
          {/* Main Knurled Ring Cylinder */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[wheelRadius - 0.004, wheelRadius, 0.044, 36]} />
            <meshStandardMaterial color="#1f2229" metalness={0.78} roughness={0.28} />
          </mesh>

          {/* Outer Knurling Teeth (InstancedMesh) */}
          <instancedMesh ref={rearTeethRef} args={[undefined, undefined, rearTeethCount]}>
            <boxGeometry args={[0.018, 0.018, 0.046]} />
            <meshStandardMaterial color="#383e49" metalness={0.84} roughness={0.22} />
          </instancedMesh>

          {/* Engraved Smooth Inner Dial Ring (D, E, J, M, C, U + Colored Dots) */}
          <mesh position={[0, 0, 0.024]}>
            <ringGeometry args={[0.105, wheelRadius - 0.01, 48]} />
            <meshStandardMaterial
              map={rearFaceTex}
              metalness={0.55}
              roughness={0.34}
            />
          </mesh>
        </group>
      </group>

      {/* 2. Top-Right Decorative Knurled Dial (x 69, y 16) — mirrors rotation in exact sync */}
      <group position={[topDialX, topDialY, topDialZ]}>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[topDialRadius + 0.02, topDialRadius + 0.025, 0.06, 28]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.5} roughness={0.55} />
        </mesh>

        <group ref={topMirrorRotorRef} position={[0, 0.02, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[topDialRadius - 0.005, topDialRadius, 0.11, 28]} />
            <meshStandardMaterial color="#232730" metalness={0.8} roughness={0.26} />
          </mesh>
          <instancedMesh ref={topTeethRef} args={[undefined, undefined, topTeethCount]}>
            <boxGeometry args={[0.018, 0.095, 0.022]} />
            <meshStandardMaterial color="#3c424e" metalness={0.85} roughness={0.22} />
          </instancedMesh>
          <mesh position={[0, 0.056, 0]}>
            <cylinderGeometry args={[topDialRadius - 0.025, topDialRadius - 0.02, 0.008, 28]} />
            <meshStandardMaterial color="#16181f" metalness={0.65} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.062, topDialRadius - 0.04]}>
            <sphereGeometry args={[0.014, 12, 12]} />
            <meshStandardMaterial
              color={activeTheme.tokens.accent2}
              emissive={activeTheme.tokens.accent}
              emissiveIntensity={1.1}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};
