import { useEffect, useState } from 'react';

/**
 * Safely checks whether WebGL rendering is available and appropriate
 * for the current device (defers gracefully on low-power devices or save-data mode).
 */
export function useWebGLSupport() {
  const [state, setState] = useState({ supported: false, checked: false, reason: null });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      setState({ supported: false, checked: true, reason: 'no-dom' });
      return;
    }

    // Respect explicit data-saving preference on constrained connections.
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && connection.saveData) {
      setState({ supported: false, checked: true, reason: 'save-data' });
      return;
    }

    // Avoid taxing ultra-low-core devices with real-time WebGL shaders.
    if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
      setState({ supported: false, checked: true, reason: 'low-power' });
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { powerPreference: 'default', failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { powerPreference: 'default', failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl');

      if (!gl) {
        setState({ supported: false, checked: true, reason: 'no-webgl' });
        return;
      }

      // Release the probe context immediately so we do not hold extra GPU slots.
      const loseCtx = gl.getExtension('WEBGL_lose_context');
      if (loseCtx) {
        loseCtx.loseContext();
      }

      setState({ supported: true, checked: true, reason: null });
    } catch {
      setState({ supported: false, checked: true, reason: 'webgl-error' });
    }
  }, []);

  return state;
}
