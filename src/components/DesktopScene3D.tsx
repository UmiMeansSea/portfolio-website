import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { soundFx } from '../utils/soundFx';

function SubtleAtmosphere({ bassActive }: { bassActive: boolean }) {
  const icoRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((state, delta) => {
    if (!icoRef.current) return;
    const pulse = soundFx.getPulseLevel();
    icoRef.current.rotation.y += delta * (0.28 + pulse * 0.9);
    icoRef.current.rotation.x += delta * (0.16 + pulse * 0.4);
    icoRef.current.position.y = 1.15 + Math.sin(state.clock.elapsedTime * 0.6) * 0.08 + pulse * 0.08;
    const s = 1 + pulse * 0.24;
    icoRef.current.scale.set(s, s, s);
    if (matRef.current) {
      matRef.current.opacity = 0.22 + pulse * 0.35;
    }
  });

  if (!bassActive) return null;

  return (
    <mesh ref={icoRef} position={[-2.6, 1.15, -1.0]}>
      <icosahedronGeometry args={[0.65, 1]} />
      <meshStandardMaterial ref={matRef} color="#a8dadc" wireframe transparent opacity={0.22} />
    </mesh>
  );
}

export type WallpaperMode = 'auto' | 'cover' | 'contain' | 'stretch' | 'original' | 'tile';
export type WallpaperPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

export interface WallpaperConfig {
  src: string;
  mode: WallpaperMode;
  position?: WallpaperPosition;
  bgColor?: string;
}

function getCssPosition(pos?: WallpaperPosition, src?: string): string {
  if (pos === 'top') return 'center top';
  if (pos === 'bottom') return 'center bottom';
  if (pos === 'left') return 'left center';
  if (pos === 'right') return 'right center';
  if (!pos && src?.includes('wallpaper-moo')) return 'center bottom';
  return 'center center';
}

function getWallpaperStyles(wallpaper: WallpaperConfig, useContainForAuto: boolean): React.CSSProperties {
  const isGradient = wallpaper.src.startsWith('linear-gradient') || wallpaper.src.startsWith('radial-gradient');
  if (isGradient) {
    return {
      backgroundColor: wallpaper.bgColor || '#1b2b44',
      backgroundImage: wallpaper.src,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    };
  }

  const baseImage = `url(${wallpaper.src})`;
  const pos = getCssPosition(wallpaper.position, wallpaper.src);

  if (wallpaper.mode === 'auto') {
    return {
      backgroundColor: wallpaper.bgColor || '#152236',
      backgroundImage: baseImage,
      backgroundSize: useContainForAuto ? 'contain' : 'cover',
      backgroundPosition: useContainForAuto ? 'center center' : pos,
      backgroundRepeat: 'no-repeat',
    };
  }

  switch (wallpaper.mode) {
    case 'contain':
      return {
        backgroundColor: wallpaper.bgColor || '#0f1724',
        backgroundImage: baseImage,
        backgroundSize: 'contain',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      };
    case 'stretch':
      return {
        backgroundColor: wallpaper.bgColor || '#0f1724',
        backgroundImage: baseImage,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      };
    case 'original':
      return {
        backgroundColor: wallpaper.bgColor || '#0f1724',
        backgroundImage: baseImage,
        backgroundSize: 'auto',
        backgroundPosition: pos,
        backgroundRepeat: 'no-repeat',
      };
    case 'tile':
      return {
        backgroundColor: wallpaper.bgColor || '#0f1724',
        backgroundImage: baseImage,
        backgroundSize: 'auto',
        backgroundPosition: 'top left',
        backgroundRepeat: 'repeat',
      };
    case 'cover':
    default:
      return {
        backgroundColor: wallpaper.bgColor || '#213a66',
        backgroundImage: baseImage,
        backgroundSize: 'cover',
        backgroundPosition: pos,
        backgroundRepeat: 'no-repeat',
      };
  }
}

export function DesktopScene3D({
  bassActive,
  wallpaper,
}: {
  bassActive: boolean;
  wallpaper: WallpaperConfig;
}) {
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));
  const [imgRatio, setImgRatio] = useState<number | null>(null);

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const isGradient = wallpaper.src.startsWith('linear-gradient') || wallpaper.src.startsWith('radial-gradient');
    if (isGradient) {
      setImgRatio(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled && img.naturalWidth > 0 && img.naturalHeight > 0) {
        setImgRatio(img.naturalWidth / img.naturalHeight);
      }
    };
    img.src = wallpaper.src;
    return () => {
      cancelled = true;
    };
  }, [wallpaper.src]);

  const screenRatio = viewport.h > 0 ? viewport.w / viewport.h : 16 / 9;
  const aspectMismatch = imgRatio ? Math.max(screenRatio / imgRatio, imgRatio / screenRatio) : 1;
  const useAdaptiveContain = wallpaper.mode === 'auto' && aspectMismatch > 1.65;
  const isGradient = wallpaper.src.startsWith('linear-gradient') || wallpaper.src.startsWith('radial-gradient');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        backgroundColor: wallpaper.bgColor || '#152236',
      }}
    >
      {/* Ambient blurred backdrop when Auto mode adapts a mismatched aspect ratio */}
      {useAdaptiveContain && !isGradient && (
        <div
          style={{
            position: 'absolute',
            inset: '-24px',
            backgroundImage: `url(${wallpaper.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(30px) brightness(0.68) saturate(1.18)',
            transform: 'scale(1.08)',
          }}
        />
      )}

      {/* Main sharp wallpaper layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'background-color 0.25s ease',
          ...getWallpaperStyles(wallpaper, useAdaptiveContain),
        }}
      >
        {bassActive && (
          <Canvas camera={{ fov: 45, position: [0, 0, 5] }} dpr={[1, 2]} gl={{ alpha: true }}>
            <ambientLight intensity={1.0} />
            <SubtleAtmosphere bassActive={bassActive} />
          </Canvas>
        )}
      </div>
    </div>
  );
}
