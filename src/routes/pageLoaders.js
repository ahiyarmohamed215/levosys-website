/**
 * Central dynamic import loaders for all routes and the optional 3D hero scene.
 * Preloaded in parallel during the initial BrandSplash window so subsequent
 * navigation between pages happens instantaneously.
 */

export const loadHomePage = () =>
  import('../pages/HomePage').then((m) => ({ default: m.HomePage }));
export const loadAboutPage = () =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }));
export const loadServicesPage = () =>
  import('../pages/ServicesPage').then((m) => ({ default: m.ServicesPage }));
export const loadCapabilitiesPage = () =>
  import('../pages/CapabilitiesPage').then((m) => ({ default: m.CapabilitiesPage }));
export const loadProjectsPage = () =>
  import('../pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }));
export const loadProjectDetailPage = () =>
  import('../pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }));
export const loadTeamPage = () =>
  import('../pages/TeamPage').then((m) => ({ default: m.TeamPage }));
export const loadContactPage = () =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }));
export const loadFaqPage = () =>
  import('../pages/FaqPage').then((m) => ({ default: m.FaqPage }));
export const loadPrivacyPage = () =>
  import('../pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }));
export const loadTermsPage = () =>
  import('../pages/TermsPage').then((m) => ({ default: m.TermsPage }));
export const loadNotFoundPage = () =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));

export const loadHeroScene3D = () => import('../components/hero/HeroScene3D');

let preloadPromise = null;

function shouldPreload3D() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (
    typeof window.matchMedia === 'function' &&
    (!window.matchMedia('(min-width: 60rem)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    return false;
  }
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection && connection.saveData) return false;
  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function preloadAllPages(onProgress) {
  if (preloadPromise) return preloadPromise;

  const tasks = [
    loadHomePage,
    loadAboutPage,
    loadServicesPage,
    loadCapabilitiesPage,
    loadProjectsPage,
    loadProjectDetailPage,
    loadTeamPage,
    loadContactPage,
    loadFaqPage,
    loadPrivacyPage,
    loadTermsPage,
    loadNotFoundPage,
  ];

  if (shouldPreload3D()) {
    tasks.push(loadHeroScene3D);
  }

  let completed = 0;
  const total = tasks.length + (typeof document !== 'undefined' && document.fonts ? 1 : 0);

  const report = () => {
    completed += 1;
    if (typeof onProgress === 'function') {
      onProgress(Math.min(completed / total, 1));
    }
  };

  const promises = tasks.map((loader) =>
    loader()
      .catch(() => null)
      .finally(report)
  );

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    promises.push(
      document.fonts.ready
        .catch(() => null)
        .finally(report)
    );
  }

  preloadPromise = Promise.allSettled(promises);
  return preloadPromise;
}
