import { useState } from 'react';

let cachedSupport = null;

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, checked: false, reason: 'no-dom' };
  }

  if (cachedSupport) {
    return cachedSupport;
  }

  // Respect explicit data-saving preference on constrained connections.
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection && connection.saveData) {
    cachedSupport = { supported: false, checked: true, reason: 'save-data' };
    return cachedSupport;
  }

  // Avoid taxing ultra-low-core devices with real-time WebGL shaders.
  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
    cachedSupport = { supported: false, checked: true, reason: 'low-power' };
    return cachedSupport;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'default', failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { powerPreference: 'default', failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      cachedSupport = { supported: false, checked: true, reason: 'no-webgl' };
      return cachedSupport;
    }

    // Release the probe context immediately so we do not hold extra GPU slots.
    const loseCtx = gl.getExtension('WEBGL_lose_context');
    if (loseCtx) {
      loseCtx.loseContext();
    }

    cachedSupport = { supported: true, checked: true, reason: null };
    return cachedSupport;
  } catch {
    cachedSupport = { supported: false, checked: true, reason: 'webgl-error' };
    return cachedSupport;
  }
}

/**
 * Safely checks whether WebGL rendering is available and appropriate
 * for the current device (defers gracefully on low-power devices or save-data mode).
 * Runs synchronously once per session and caches the result to prevent first-frame flicker.
 */
export function useWebGLSupport() {
  const [state] = useState(detectWebGLSupport);
  return state;
}
