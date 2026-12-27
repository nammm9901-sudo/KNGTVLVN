import { useEffect, useState } from 'react';

export const VALID_ROUTES = [
  '/',
  '/check-in',
  '/masks',
  '/backpack',
  '/blindbox',
  '/promise',
  '/dass-21',
  '/handbook',
  '/stats',
] as const;

export type RoutePath = (typeof VALID_ROUTES)[number];

export interface ParsedRoute {
  path: RoutePath;
  anchor: string | null;
}

const VALID_SET = new Set<string>(VALID_ROUTES);

export function parseHashRoute(hash: string): ParsedRoute {
  const withoutHash = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!withoutHash || withoutHash === '/') {
    return { path: '/', anchor: null };
  }

  const [rawPath, rawAnchor] = withoutHash.split('#');
  const trimmed = rawPath.replace(/\/+$/, '') || '/';
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;

  if (!VALID_SET.has(normalized)) {
    return { path: '/', anchor: null };
  }

  return {
    path: normalized as RoutePath,
    anchor: rawAnchor?.trim() || null,
  };
}

export function buildHashHref(path: RoutePath, anchor?: string): string {
  if (!anchor) return `#${path}`;
  return `#${path}#${anchor}`;
}

export function useHashRoute(): ParsedRoute {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute(window.location.hash));

  useEffect(() => {
    if (route.anchor) {
      requestAnimationFrame(() => {
        document.getElementById(route.anchor!)?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, [route.path, route.anchor]);

  useEffect(() => {
    function sync() {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      if (!next.anchor) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }

    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return route;
}
