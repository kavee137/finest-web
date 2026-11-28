import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  hasFinePointer: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        webglSupported: true,
        prefersReducedMotion: false,
        isMobile: false,
        hasFinePointer: true,
      };
    }

    return {
      webglSupported: detectWebGL(),
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isMobile: window.innerWidth < 768,
      hasFinePointer: window.matchMedia('(pointer: fine)').matches,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    const update = () => {
      setCapabilities((prev) => ({
        ...prev,
        prefersReducedMotion: motionQuery.matches,
        isMobile: window.innerWidth < 768,
        hasFinePointer: pointerQuery.matches,
      }));
    };

    window.addEventListener('resize', update, { passive: true });
    motionQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
