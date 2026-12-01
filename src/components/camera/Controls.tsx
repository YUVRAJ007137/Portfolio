import React, { useEffect, useMemo, useState } from 'react';
import { type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeDefinition } from '../../data/themes';
import { soundEngine } from '../../audio/soundEngine';
import { createControlCapTexture, toCamX, toCamY } from './proceduralTextures';
import type { VisualMode } from './LcdScreen';

export interface ControlsProps {
  readonly themeDef: ThemeDefinition;
  readonly visualMode: VisualMode;
  readonly onChangeVisualMode: (mode: VisualMode) => void;
  readonly onCycleTheme: () => void;
  readonly onResetTheme: () => void;
  readonly onOpenPalette: () => void;
  readonly onTriggerAfLock: () => void;
  readonly onNavigateProjects: () => void;
  readonly dialHoverRef?: React.MutableRefObject<boolean>;
  readonly isTransitioning?: boolean;
  readonly compact?: boolean;
}

interface ButtonSpec {
  readonly id: string;
  readonly label: string;
  readonly pctX: number;
  readonly pctY: number;
  readonly radius?: number;
  readonly width?: number;
  readonly height?: number;
}

const ROUND_BUTTONS: readonly ButtonSpec[] = [
  { id: 'af-on', label: 'AF-ON', pctX: 70, pctY: 27, radius: 0.088 },
  { id: 'fn-top', label: 'Fn', pctX: 73, pctY: 55, radius: 0.072 },
  { id: 'playback', label: '▶', pctX: 74, pctY: 90, radius: 0.066 },
  { id: 'trash', label: '↺', pctX: 82, pctY: 90, radius: 0.066 },
];

export const Controls: React.FC<ControlsProps> = ({
  themeDef,
  visualMode,
  onChangeVisualMode,
  onCycleTheme,
  onResetTheme,
  onOpenPalette,
  onTriggerAfLock,
  onNavigateProjects,
  dialHoverRef,
  isTransitioning = false,
  compact = false,
}) => {
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);
  const [pressedBtn, setPressedBtn] = useState<string | null>(null);

  const capTextures = useMemo(() => {
    return {
      menu: createControlCapTexture('MENU', '#f8fafc', 192, 84),
      afOn: createControlCapTexture('AF-ON', '#f8fafc', 160, 160),
      fnTop: createControlCapTexture('Fn', '#f8fafc', 140, 140),
      fnCenter: createControlCapTexture('Fn', themeDef.tokens.accent2, 160, 160),
      playback: createControlCapTexture('▶', '#e2e8f0', 140, 140),
      trash: createControlCapTexture('RST', '#e2e8f0', 140, 140),
      modeSil: createControlCapTexture('SIL | MSH', visualMode === 'cinema' ? themeDef.tokens.accent2 : '#f8fafc', 220, 84),
    };
  }, [themeDef.tokens.accent2, visualMode]);

  useEffect(() => {
    return () => {
      Object.values(capTextures).forEach((t) => t.dispose());
    };
  }, [capTextures]);

  useEffect(() => {
    document.body.style.cursor = hoveredBtn ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hoveredBtn]);

  const zSurface = 0.352;

  const getTexture = (id: string): THREE.CanvasTexture => {
    switch (id) {
      case 'af-on':
        return capTextures.afOn;
      case 'fn-top':
        return capTextures.fnTop;
      case 'playback':
        return capTextures.playback;
      default:
        return capTextures.trash;
    }
  };

  const handleAction = (id: string, e: ThreeEvent<MouseEvent>): void => {
    e.stopPropagation();
    setPressedBtn(id);
    window.setTimeout(() => setPressedBtn(null), 130);

    switch (id) {
      case 'menu':
        soundEngine.playButtonClick();
        onOpenPalette();
        break;
      case 'view-toggle':
        soundEngine.playButtonClick();
        onChangeVisualMode(visualMode === 'cinema' ? 'neural' : 'cinema');
        break;
      case 'af-on':
        soundEngine.playAfLock();
        onTriggerAfLock();
        break;
      case 'fn-top':
        if (e.shiftKey) {
          soundEngine.playButtonClick();
          onOpenPalette();
        } else if (!isTransitioning) {
          onCycleTheme();
        }
        break;
      case 'fn-center':
        if (e.shiftKey) {
          soundEngine.playButtonClick();
          onOpenPalette();
        } else if (!isTransitioning) {
          onCycleTheme();
        }
        break;
      case 'playback':
        soundEngine.playButtonClick();
        onNavigateProjects();
        break;
      case 'trash':
        if (!isTransitioning) onResetTheme();
        break;
      default:
        break;
    }
  };

  const makePointerHandlers = (id: string) => ({
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredBtn(id);
      if (id === 'fn-center' && dialHoverRef) dialHoverRef.current = true;
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredBtn(null);
      if (id === 'fn-center' && dialHoverRef) dialHoverRef.current = false;
    },
    onClick: (e: ThreeEvent<MouseEvent>) => handleAction(id, e),
  });

  // Hide minor secondary buttons on mobile compact view per spec
  const visibleRoundButtons = compact
    ? ROUND_BUTTONS.filter((b) => b.id === 'af-on')
    : ROUND_BUTTONS;

  const pressOffset = (id: string): number => (pressedBtn === id ? -0.012 : 0);

  return (
    <group name="camera-rear-controls">
      {/* MENU Button (x 15, y 27) -> opens Command Palette */}
      {!compact && (
        <group position={[toCamX(15), toCamY(27), zSurface + pressOffset('menu')]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} {...makePointerHandlers('menu')}>
            <cylinderGeometry args={[0.072, 0.078, 0.036, 20]} />
            <meshStandardMaterial color="#1f232b" metalness={0.55} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.02]} {...makePointerHandlers('menu')}>
            <planeGeometry args={[0.17, 0.075]} />
            <meshStandardMaterial
              map={capTextures.menu}
              metalness={0.25}
              roughness={0.45}
              emissive={hoveredBtn === 'menu' ? themeDef.tokens.accent : '#000000'}
              emissiveIntensity={hoveredBtn === 'menu' ? 0.35 : 0}
            />
          </mesh>
        </group>
      )}

      {/* Physical View-Mode Toggle Switch near top-right of LCD (x 58, y 26) */}
      <group position={[toCamX(58), toCamY(26.5), zSurface + pressOffset('view-toggle')]}>
        <mesh position={[0, 0, -0.01]} {...makePointerHandlers('view-toggle')}>
          <boxGeometry args={[0.24, 0.1, 0.04]} />
          <meshStandardMaterial color="#1a1d24" metalness={0.6} roughness={0.38} />
        </mesh>
        <mesh position={[0, 0, 0.012]} {...makePointerHandlers('view-toggle')}>
          <planeGeometry args={[0.22, 0.085]} />
          <meshStandardMaterial
            map={capTextures.modeSil}
            metalness={0.2}
            roughness={0.4}
            emissive={hoveredBtn === 'view-toggle' ? themeDef.tokens.accent : '#000000'}
            emissiveIntensity={hoveredBtn === 'view-toggle' ? 0.4 : 0}
          />
        </mesh>
        {/* Sliding tactile toggle pip */}
        <mesh
          position={[visualMode === 'cinema' ? -0.065 : 0.065, -0.06, 0.015]}
        >
          <sphereGeometry args={[0.016, 12, 12]} />
          <meshStandardMaterial
            color={themeDef.tokens.accent2}
            emissive={themeDef.tokens.accent}
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Beveled Rear Buttons: AF-ON (70,27), Fn (73,55), Playback (74,90), Trash/Reset (82,90) */}
      {visibleRoundButtons.map((btn) => {
        const r = btn.radius ?? 0.07;
        const isHovered = hoveredBtn === btn.id;
        return (
          <group
            key={btn.id}
            position={[toCamX(btn.pctX), toCamY(btn.pctY), zSurface + pressOffset(btn.id)]}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]} {...makePointerHandlers(btn.id)}>
              <cylinderGeometry args={[r, r * 1.08, 0.04, 24]} />
              <meshStandardMaterial color="#1d2028" metalness={0.62} roughness={0.36} />
            </mesh>
            <mesh position={[0, 0, 0.022]} {...makePointerHandlers(btn.id)}>
              <circleGeometry args={[r * 0.88, 24]} />
              <meshStandardMaterial
                map={getTexture(btn.id)}
                metalness={0.25}
                roughness={0.45}
                emissive={isHovered ? themeDef.tokens.accent : '#000000'}
                emissiveIntensity={isHovered ? 0.45 : 0}
              />
            </mesh>
          </group>
        );
      })}

      {/* Center Fn Button Inside Rear Control Wheel (x 77, y 72) — cycles theme; Shift+Click -> Cmd+K */}
      <group position={[toCamX(77), toCamY(72), 0.378 + pressOffset('fn-center')]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} {...makePointerHandlers('fn-center')}>
          <cylinderGeometry args={[0.095, 0.1, 0.044, 28]} />
          <meshStandardMaterial color="#14171d" metalness={0.65} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0, 0.024]} {...makePointerHandlers('fn-center')}>
          <circleGeometry args={[0.088, 28]} />
          <meshStandardMaterial
            map={capTextures.fnCenter}
            metalness={0.3}
            roughness={0.4}
            emissive={hoveredBtn === 'fn-center' ? themeDef.tokens.accent : '#000000'}
            emissiveIntensity={hoveredBtn === 'fn-center' ? 0.5 : 0}
          />
        </mesh>
      </group>
    </group>
  );
};
