import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { DcnHeatControllerPage } from './pages/DcnHeatControllerPage';
import { WirelessDataGatewayPage } from './pages/WirelessDataGatewayPage';
import { HardwareSpecPage } from './pages/HardwareSpecPage';
import { DemoPage } from './pages/DemoPage';
import { SoftwarePage } from './pages/SoftwarePage';
import { SoftwareDetailPage } from './pages/SoftwareDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getSoftwareBySlug } from './data/software';

type ScrollSnapshot = {
  x: number;
  y: number;
};

type NavCommand = {
  id: number;
  kind: 'initial' | 'push' | 'pop';
  entryKey: string;
  snapshot?: ScrollSnapshot;
  hash?: string;
};

const ENTRY_KEY = '__emertechNavKey';
const SCROLL_STATE_KEY = '__emertechScroll';
const SESSION_STORAGE_KEY = '__emertechScrollSnapshots_v1';
const MAX_STORED_ENTRIES = 60;

function createEntryKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `nav-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readRoutePathFromLocation(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1);
  }
  return window.location.pathname || '/';
}

function readNonRouteHashFromLocation(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const hash = window.location.hash;
  if (!hash || hash.startsWith('#/')) return undefined;
  return hash.slice(1) || undefined;
}

function isCentralServerPath(path: string): boolean {
  const clean = path.replace(/\/$/, '') || '/';
  return clean === '/hardware/central-server' || clean === '/products/central-server';
}

function isHomeRoutePath(path: string): boolean {
  return (path.replace(/\/$/, '') || '/') === '/';
}

function getCanonicalProductPath(path: string): string {
  const clean = path.replace(/\/$/, '') || '/';
  if (
    clean === '/hardware/dcn-heat-controller' ||
    clean === '/products/dcn-heat-controller' ||
    clean === '/solutions/dcn-heat-controller'
  ) {
    return '/hardware/dcn-process-controller/';
  }
  return path;
}

function normalizeNavigationTarget(newPath: string): {
  normalizedPath: string;
  search: string;
  hash?: string;
} {
  const [withoutHash, rawHash] = newPath.split('#');
  const [pathOnly, rawSearch] = withoutHash.split('?');
  const basePath = pathOnly || '/';
  const normalizedPath =
    basePath.endsWith('/') || basePath.includes('.') ? basePath : `${basePath}/`;
  return {
    normalizedPath,
    search: rawSearch ? `?${rawSearch}` : '',
    hash: rawHash || undefined,
  };
}

function isValidSnapshot(value: unknown): value is ScrollSnapshot {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.x === 'number' && typeof candidate.y === 'number';
}

function loadSnapshotsFromSession(): Map<string, ScrollSnapshot> {
  const map = new Map<string, ScrollSnapshot>();
  if (typeof window === 'undefined') return map;
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return map;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return map;
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (isValidSnapshot(value)) {
        map.set(key, value);
      }
    }
  } catch {
    // Ignore restricted sessionStorage environments.
  }
  return map;
}

function persistSnapshotsToSession(map: Map<string, ScrollSnapshot>): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized: Record<string, ScrollSnapshot> = {};
    for (const [key, value] of map.entries()) {
      serialized[key] = value;
    }
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Ignore restricted sessionStorage environments.
  }
}

function saveSnapshotInMap(
  map: Map<string, ScrollSnapshot>,
  key: string,
  snapshot: ScrollSnapshot,
): void {
  if (map.has(key)) {
    map.delete(key);
  }
  map.set(key, snapshot);
  while (map.size > MAX_STORED_ENTRIES) {
    const oldestKey = map.keys().next().value;
    if (oldestKey === undefined) break;
    map.delete(oldestKey);
  }
}

function readScrollSnapshot(): ScrollSnapshot {
  return {
    x: window.scrollX,
    y: window.scrollY,
  };
}

function writeHistoryEntryState(entryKey: string, snapshot?: ScrollSnapshot): void {
  if (typeof window === 'undefined') return;
  const prevState =
    window.history.state && typeof window.history.state === 'object'
      ? (window.history.state as Record<string, unknown>)
      : {};
  const nextState: Record<string, unknown> = {
    ...prevState,
    [ENTRY_KEY]: entryKey,
  };
  if (snapshot !== undefined) {
    nextState[SCROLL_STATE_KEY] = snapshot;
  }
  window.history.replaceState(nextState, '');
}

export default function App() {
  const snapshotsMapRef = useRef<Map<string, ScrollSnapshot> | null>(null);
  const getSnapshotsMap = useCallback((): Map<string, ScrollSnapshot> => {
    if (!snapshotsMapRef.current) {
      snapshotsMapRef.current = loadSnapshotsFromSession();
    }
    return snapshotsMapRef.current;
  }, []);

  const initialHistoryInfo = useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        path: '/',
        entryKey: 'ssr',
        hadExistingKey: false,
        snapshot: undefined as ScrollSnapshot | undefined,
        hash: undefined as string | undefined,
      };
    }

    const rawState =
      window.history.state && typeof window.history.state === 'object'
        ? (window.history.state as Record<string, unknown>)
        : null;
    const existingKey =
      rawState && typeof rawState[ENTRY_KEY] === 'string'
        ? (rawState[ENTRY_KEY] as string)
        : null;
    const entryKey = existingKey ?? createEntryKey();
    const stateSnapshot =
      rawState && isValidSnapshot(rawState[SCROLL_STATE_KEY])
        ? rawState[SCROLL_STATE_KEY]
        : undefined;
    const snapshot = existingKey
      ? (getSnapshotsMap().get(existingKey) ?? stateSnapshot)
      : stateSnapshot;

    return {
      path: readRoutePathFromLocation(),
      entryKey,
      hadExistingKey: existingKey !== null,
      snapshot,
      hash: readNonRouteHashFromLocation(),
    };
  }, [getSnapshotsMap]);

  const [currentPath, setCurrentPath] = useState<string>(initialHistoryInfo.path);
  const [navCommand, setNavCommand] = useState<NavCommand>(() => ({
    id: 1,
    kind: 'initial',
    entryKey: initialHistoryInfo.entryKey,
    snapshot: initialHistoryInfo.snapshot,
    hash: initialHistoryInfo.hash,
  }));

  const activeEntryKeyRef = useRef<string>(initialHistoryInfo.entryKey);
  const currentPathRef = useRef<string>(initialHistoryInfo.path);
  const navIdRef = useRef<number>(1);
  const isRestoringRef = useRef<boolean>(initialHistoryInfo.snapshot !== undefined);
  const hasAppliedRestoreRef = useRef<boolean>(false);
  const appliedTargetRef = useRef<{
    id: number;
    x: number;
    y: number;
    appliedX: number;
    appliedY: number;
  } | null>(null);
  const persistTimerRef = useRef<number | null>(null);
  const activeRestoreCleanupRef = useRef<(() => void) | null>(null);

  // Replace legacy product URLs so the address bar uses the current product name.
  useEffect(() => {
    const canonicalPath = getCanonicalProductPath(currentPath);
    if (canonicalPath === currentPath) return;

    const nextUrl = `${canonicalPath}${window.location.search}${window.location.hash}`;
    const previousState =
      window.history.state && typeof window.history.state === 'object'
        ? (window.history.state as Record<string, unknown>)
        : {};
    window.history.replaceState(
      { ...previousState, [ENTRY_KEY]: activeEntryKeyRef.current },
      '',
      nextUrl,
    );
    currentPathRef.current = canonicalPath;
    setCurrentPath(canonicalPath);
  }, [currentPath]);

  const cancelPendingRestore = useCallback(() => {
    if (activeRestoreCleanupRef.current) {
      activeRestoreCleanupRef.current();
      activeRestoreCleanupRef.current = null;
    }
  }, []);

  const scheduleSessionPersist = useCallback(() => {
    if (typeof window === 'undefined' || persistTimerRef.current !== null) return;
    persistTimerRef.current = window.setTimeout(() => {
      persistTimerRef.current = null;
      persistSnapshotsToSession(getSnapshotsMap());
    }, 120);
  }, [getSnapshotsMap]);

  const flushSessionPersist = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (persistTimerRef.current !== null) {
      window.clearTimeout(persistTimerRef.current);
      persistTimerRef.current = null;
    }
    persistSnapshotsToSession(getSnapshotsMap());
  }, [getSnapshotsMap]);

  // Manage browser scroll restoration, live scroll tracking, native hash changes, and pagehide flush.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!initialHistoryInfo.hadExistingKey) {
      writeHistoryEntryState(activeEntryKeyRef.current);
    }

    const handleScroll = (event: Event) => {
      if (isRestoringRef.current) return;
      const target = event.target;
      const isDocumentScroll =
        target === document || target === document.documentElement || target === document.body;
      if (!isDocumentScroll) return;

      const key = activeEntryKeyRef.current;
      const snapshot = readScrollSnapshot();
      saveSnapshotInMap(getSnapshotsMap(), key, snapshot);
      scheduleSessionPersist();

      if (window.history.state?.[ENTRY_KEY] !== key) {
        writeHistoryEntryState(key);
      }
    };

    const handleHashChange = () => {
      const routePath = readRoutePathFromLocation();
      if (routePath !== currentPathRef.current) {
        currentPathRef.current = routePath;
        setCurrentPath(routePath);
      }

      // If browser pushed a native hash entry (e.g. in-page <a href="#section">), assign a fresh key.
      const stateKey =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>)[ENTRY_KEY]
          : undefined;
      if (typeof stateKey !== 'string') {
        const nextKey = createEntryKey();
        activeEntryKeyRef.current = nextKey;
        const snapshot = readScrollSnapshot();
        writeHistoryEntryState(nextKey, snapshot);
        saveSnapshotInMap(getSnapshotsMap(), nextKey, snapshot);
        flushSessionPersist();
      }
    };

    const handlePageHide = () => {
      const key = activeEntryKeyRef.current;
      if (!isRestoringRef.current || hasAppliedRestoreRef.current) {
        const snapshot = readScrollSnapshot();
        saveSnapshotInMap(getSnapshotsMap(), key, snapshot);
        writeHistoryEntryState(key, snapshot);
      }
      flushSessionPersist();
    };

    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('pagehide', handlePageHide);
      if (persistTimerRef.current !== null) {
        window.clearTimeout(persistTimerRef.current);
        persistTimerRef.current = null;
      }
    };
  }, [initialHistoryInfo.hadExistingKey, getSnapshotsMap, scheduleSessionPersist, flushSessionPersist]);

  // Sync with browser Back/Forward popstate.
  useEffect(() => {
    const handlePopState = () => {
      const leavingKey = activeEntryKeyRef.current;
      const nextPath = readRoutePathFromLocation();
      const nextHash = readNonRouteHashFromLocation();

      // Save the leaving entry's final position before switching to the destination entry.
      if (!isRestoringRef.current || hasAppliedRestoreRef.current) {
        if (currentPathRef.current !== nextPath || isHomeRoutePath(nextPath)) {
          saveSnapshotInMap(getSnapshotsMap(), leavingKey, readScrollSnapshot());
        }
      }
      flushSessionPersist();
      cancelPendingRestore();

      const historyState =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>)
          : null;
      let targetKey =
        historyState && typeof historyState[ENTRY_KEY] === 'string'
          ? (historyState[ENTRY_KEY] as string)
          : null;

      const stateSnapshot =
        historyState && isValidSnapshot(historyState[SCROLL_STATE_KEY])
          ? historyState[SCROLL_STATE_KEY]
          : undefined;
      const snapshot = targetKey
        ? (getSnapshotsMap().get(targetKey) ?? stateSnapshot)
        : stateSnapshot;

      if (!targetKey) {
        targetKey = createEntryKey();
        writeHistoryEntryState(targetKey, snapshot);
      }

      activeEntryKeyRef.current = targetKey;
      currentPathRef.current = nextPath;
      isRestoringRef.current = true;
      hasAppliedRestoreRef.current = false;
      appliedTargetRef.current = null;

      navIdRef.current += 1;
      setCurrentPath(nextPath);
      setNavCommand({
        id: navIdRef.current,
        kind: 'pop',
        entryKey: targetKey,
        snapshot,
        hash: nextHash,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [getSnapshotsMap, flushSessionPersist, cancelPendingRestore]);

  // Update the document title when the active route changes.
  useEffect(() => {
    const clean = currentPath.replace(/\/$/, '') || '/';
    let pageTitle = 'Emertech Electronics Systems — Industrial Hardware & Software Solutions';

    if (
      clean === '/hardware' ||
      clean === '/hardware/specification' ||
      clean === '/hardware/specifications' ||
      clean === '/products/hardware' ||
      clean === '/products/hardware-specification'
    ) {
      pageTitle = 'Industrial Edge Hardware Specifications | Emertech Electronics Systems, Vadodara';
    } else if (clean === '/products' || clean === '/hardware/catalogue') {
      pageTitle = 'Industrial Hardware Catalogue — Emertech Electronics Systems';
    } else if (
      clean === '/hardware/dcn-process-controller' ||
      clean === '/products/dcn-process-controller' ||
      clean === '/hardware/dcn-heat-controller' ||
      clean === '/products/dcn-heat-controller'
    ) {
      pageTitle = 'DCN & Process Controller — Emertech Electronics Systems';
    } else if (clean === '/hardware/central-server' || clean === '/products/central-server') {
      pageTitle = 'Central Server — Emertech Electronics Systems';
    } else if (
      clean === '/hardware/wireless-data-gateway' ||
      clean === '/products/wireless-data-gateway' ||
      clean === '/hardware/dcn-wireless-data-gateway' ||
      clean === '/products/dcn-wireless-data-gateway'
    ) {
      pageTitle = 'Wireless Data Gateway (DCN Series) — Emertech Electronics Systems';
    } else if (clean === '/software') {
      pageTitle = 'Software That Connects Industrial Operations — Emertech Electronics Systems';
    } else if (clean.startsWith('/software/')) {
      const softwareSlug = clean.replace('/software/', '');
      const software = getSoftwareBySlug(softwareSlug);
      if (software) {
        pageTitle = `${software.name} (${software.purpose}) — Emertech Electronics Systems`;
      }
    } else if (clean === '/solutions') {
      pageTitle = 'Industrial Solutions & Applications — Emertech Electronics Systems';
    } else if (clean.startsWith('/solutions/')) {
      const solutionSlug = clean.replace('/solutions/', '');
      const software = getSoftwareBySlug(solutionSlug);
      if (software) {
        pageTitle = `${software.name} Solution — Emertech Electronics Systems`;
      } else {
        pageTitle = 'Industrial Solution Detail — Emertech Electronics Systems';
      }
    } else if (clean === '/demo') {
      pageTitle = 'Software Demo — See Industrial Monitoring in Action | Emertech Electronics Systems';
    } else if (clean === '/services') {
      pageTitle = 'Industrial Engineering & Deployment Services — Emertech Electronics Systems';
    } else if (clean === '/industries') {
      pageTitle = 'Supported Industries — Emertech Electronics Systems';
    } else if (clean === '/about') {
      pageTitle = 'About Us — Emertech Electronics Systems';
    } else if (clean === '/contact') {
      pageTitle = 'Contact & Engineering Enquiries — Emertech Electronics Systems';
    } else if (clean === '/404') {
      pageTitle = '404 Page Not Found — Emertech Electronics Systems';
    }

    document.title = pageTitle;

  }, [currentPath]);

  // Apply synchronous scroll/restoration immediately after React commits the destination route DOM.
  useLayoutEffect(() => {
    const isRestore =
      navCommand.kind === 'pop' ||
      (navCommand.kind === 'initial' && navCommand.snapshot !== undefined);

    if (isRestore) {
      const target = navCommand.snapshot ?? { x: 0, y: 0 };
      window.scrollTo({ left: target.x, top: target.y, behavior: 'instant' });
      appliedTargetRef.current = {
        id: navCommand.id,
        x: target.x,
        y: target.y,
        appliedX: window.scrollX,
        appliedY: window.scrollY,
      };
      hasAppliedRestoreRef.current = true;
      return;
    }

    if (navCommand.kind === 'push') {
      if (navCommand.hash) {
        let decodedHash = navCommand.hash;
        try {
          decodedHash = decodeURIComponent(navCommand.hash);
        } catch {
          // Keep raw hash if malformed URI sequence.
        }
        document.getElementById(decodedHash)?.scrollIntoView({ behavior: 'instant' });
      } else if (isCentralServerPath(currentPathRef.current)) {
        document.getElementById('central-server')?.scrollIntoView({ behavior: 'instant' });
      } else {
        window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
      }
    }
  }, [navCommand]);

  // Verify scroll restoration or anchor navigation after layout settles, preventing race conditions.
  useEffect(() => {
    cancelPendingRestore();

    const isRestore =
      navCommand.kind === 'pop' ||
      (navCommand.kind === 'initial' && navCommand.snapshot !== undefined);

    if (isRestore) {
      const target = navCommand.snapshot ?? { x: 0, y: 0 };
      let cancelled = false;
      let raf1 = 0;
      let timeoutId = 0;
      let observer: ResizeObserver | null = null;

      const removeInteractionListeners = () => {
        window.removeEventListener('wheel', onUserInteraction);
        window.removeEventListener('touchstart', onUserInteraction);
        window.removeEventListener('pointerdown', onUserInteraction);
        window.removeEventListener('keydown', onUserInteraction);
      };

      const cleanup = () => {
        cancelled = true;
        if (raf1) window.cancelAnimationFrame(raf1);
        if (timeoutId) window.clearTimeout(timeoutId);
        if (observer) observer.disconnect();
        removeInteractionListeners();
      };

      const finishRestore = () => {
        if (cancelled) return;
        cleanup();
        if (activeRestoreCleanupRef.current === cleanup) {
          activeRestoreCleanupRef.current = null;
        }
        isRestoringRef.current = false;
      };

      const onUserInteraction = () => {
        finishRestore();
      };

      activeRestoreCleanupRef.current = cleanup;

      raf1 = window.requestAnimationFrame(() => {
        raf1 = 0;
        if (cancelled) return;

        const applied = appliedTargetRef.current;
        const userMovedSinceLayout =
          applied !== null &&
          applied.id === navCommand.id &&
          ((Math.abs(applied.appliedY - target.y) <= 2 &&
            Math.abs(window.scrollY - applied.appliedY) > 2) ||
            (Math.abs(applied.appliedX - target.x) <= 2 &&
              Math.abs(window.scrollX - applied.appliedX) > 2));

        if (userMovedSinceLayout) {
          finishRestore();
          return;
        }

        const maxScrollY = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const maxScrollX = Math.max(
          0,
          document.documentElement.scrollWidth - window.innerWidth,
        );
        const clampedTargetY = Math.min(target.y, maxScrollY);
        const clampedTargetX = Math.min(target.x, maxScrollX);

        if (
          Math.abs(window.scrollY - clampedTargetY) > 2 ||
          Math.abs(window.scrollX - clampedTargetX) > 2
        ) {
          window.scrollTo({ left: target.x, top: target.y, behavior: 'instant' });
          if (applied && applied.id === navCommand.id) {
            applied.appliedX = window.scrollX;
            applied.appliedY = window.scrollY;
          }
        }

        if (
          Math.abs(window.scrollY - target.y) <= 2 &&
          Math.abs(window.scrollX - target.x) <= 2
        ) {
          finishRestore();
          return;
        }

        window.addEventListener('wheel', onUserInteraction, { passive: true });
        window.addEventListener('touchstart', onUserInteraction, { passive: true });
        window.addEventListener('pointerdown', onUserInteraction, { passive: true });
        window.addEventListener('keydown', onUserInteraction, { passive: true });

        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(() => {
            if (cancelled) return;
            window.scrollTo({ left: target.x, top: target.y, behavior: 'instant' });
            if (
              Math.abs(window.scrollY - target.y) <= 2 &&
              Math.abs(window.scrollX - target.x) <= 2
            ) {
              finishRestore();
            }
          });
          observer.observe(document.documentElement);
        }

        timeoutId = window.setTimeout(finishRestore, 350);
      });

      return cleanup;
    }

    // Initial direct URL load or normal forward push navigation: honor anchors after layout settles.
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    const cleanup = () => {
      cancelled = true;
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };

    activeRestoreCleanupRef.current = cleanup;

    raf1 = window.requestAnimationFrame(() => {
      raf1 = 0;
      raf2 = window.requestAnimationFrame(() => {
        raf2 = 0;
        if (cancelled) return;
        if (activeRestoreCleanupRef.current === cleanup) {
          activeRestoreCleanupRef.current = null;
        }

        let anchorElem: HTMLElement | null = null;
        if (navCommand.hash) {
          try {
            anchorElem = document.getElementById(decodeURIComponent(navCommand.hash));
          } catch {
            anchorElem = document.getElementById(navCommand.hash);
          }
        }
        const centralServerElem = isCentralServerPath(currentPathRef.current)
          ? document.getElementById('central-server')
          : null;
        const targetElem = anchorElem ?? centralServerElem;
        if (targetElem) {
          targetElem.scrollIntoView({ behavior: 'instant' });
        }

        const snapshot = readScrollSnapshot();
        const map = getSnapshotsMap();
        saveSnapshotInMap(map, navCommand.entryKey, snapshot);
        persistSnapshotsToSession(map);
      });
    });

    return cleanup;
  }, [navCommand, cancelPendingRestore, getSnapshotsMap]);

  const handleNavigate = useCallback(
    (newPath: string) => {
      const target = normalizeNavigationTarget(newPath);
      const normalizedPath = getCanonicalProductPath(target.normalizedPath);
      const { search, hash } = target;
      const targetUrl = `${normalizedPath}${search}${hash ? `#${hash}` : ''}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      cancelPendingRestore();

      const leavingKey = activeEntryKeyRef.current;
      if (!isRestoringRef.current || hasAppliedRestoreRef.current) {
        const leavingSnapshot = readScrollSnapshot();
        const map = getSnapshotsMap();
        saveSnapshotInMap(map, leavingKey, leavingSnapshot);
        writeHistoryEntryState(leavingKey, leavingSnapshot);
        flushSessionPersist();
      }

      isRestoringRef.current = false;
      hasAppliedRestoreRef.current = false;
      appliedTargetRef.current = null;

      if (currentUrl !== targetUrl) {
        const nextKey = createEntryKey();
        window.history.pushState({ [ENTRY_KEY]: nextKey }, '', targetUrl);
        activeEntryKeyRef.current = nextKey;
        currentPathRef.current = normalizedPath;
        navIdRef.current += 1;
        setCurrentPath(normalizedPath);
        setNavCommand({
          id: navIdRef.current,
          kind: 'push',
          entryKey: nextKey,
          hash,
        });
        return;
      }

      // Clicking a link to the exact same URL: scroll to anchor or top on non-Home pages without duplicating history.
      if (hash) {
        if (isHomeRoutePath(normalizedPath) && hash === 'products') {
          navIdRef.current += 1;
          setNavCommand({
            id: navIdRef.current,
            kind: 'push',
            entryKey: leavingKey,
            hash,
          });
        } else {
          let decoded = hash;
          try {
            decoded = decodeURIComponent(hash);
          } catch {
            // Keep raw hash.
          }
          document.getElementById(decoded)?.scrollIntoView({ behavior: 'instant' });
        }
      } else if (!isHomeRoutePath(normalizedPath)) {
        window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
      }
    },
    [cancelPendingRestore, getSnapshotsMap, flushSessionPersist],
  );

  // Route matching
  const renderCurrentPage = () => {
    const normalized = currentPath.replace(/\/$/, '') || '/';

    // Home
    if (normalized === '/' || normalized === '') {
      return (
        <HomePage
          onNavigate={handleNavigate}
        />
      );
    }

    // Hardware Specification Page (Full engineering datasheet & interactive tools)
    if (
      normalized === '/hardware' ||
      normalized === '/hardware/specification' ||
      normalized === '/hardware/specifications' ||
      normalized === '/products/hardware' ||
      normalized === '/products/hardware-specification'
    ) {
      return <HardwareSpecPage onNavigate={handleNavigate} />;
    }

    // Hardware Catalogue
    if (normalized === '/products' || normalized === '/hardware/catalogue') {
      return <ProductsPage onNavigate={handleNavigate} />;
    }

    // Wireless Data Gateway – DCN Series Detail
    if (
      normalized === '/hardware/wireless-data-gateway' ||
      normalized === '/products/wireless-data-gateway' ||
      normalized === '/hardware/dcn-wireless-data-gateway' ||
      normalized === '/products/dcn-wireless-data-gateway'
    ) {
      return <WirelessDataGatewayPage onNavigate={handleNavigate} />;
    }

    // DCN & Process Controller Detail & Central Server (also alias /products/...)
    if (
      normalized === '/hardware/dcn-process-controller' ||
      normalized === '/products/dcn-process-controller' ||
      normalized === '/hardware/dcn-heat-controller' ||
      normalized === '/products/dcn-heat-controller' ||
      normalized === '/hardware/central-server' ||
      normalized === '/products/central-server'
    ) {
      return <DcnHeatControllerPage onNavigate={handleNavigate} />;
    }

    // Software Catalogue
    if (normalized === '/software') {
      return <SoftwarePage onNavigate={handleNavigate} />;
    }

    // Individual Software Detail Pages: /software/[slug]
    if (normalized.startsWith('/software/')) {
      const softwareSlug = normalized.replace('/software/', '');
      const software = getSoftwareBySlug(softwareSlug);
      if (software) {
        return <SoftwareDetailPage software={software} onNavigate={handleNavigate} />;
      }
      return <NotFoundPage onNavigate={handleNavigate} />;
    }

    // Solutions Route & Solution Detail Pages: /solutions or /solutions/[slug]
    if (normalized === '/solutions') {
      return <SolutionsPage onNavigate={handleNavigate} />;
    }

    if (normalized.startsWith('/solutions/')) {
      const solutionSlug = normalized.replace('/solutions/', '');
      if (
        solutionSlug === 'dcn-process-controller' ||
        solutionSlug === 'dcn-heat-controller' ||
        solutionSlug === 'pid-relay-control'
      ) {
        return <DcnHeatControllerPage onNavigate={handleNavigate} />;
      }
      const solutionAliasMap: Record<string, string> = {
        'blade-heating': 'fluxora',
        'blade-balancing': 'equipoise',
        'fire-siren': 'smolder',
        'emergency-doors': 'postern',
        'energy-monitoring': 'clime',
        'asset-tracking': 'manifest',
        'production-management': 'foundry',
        'long-range-communication': 'herald',
        'video-analytics': 'census',
      };
      const targetSlug = solutionAliasMap[solutionSlug] || solutionSlug;
      const software = getSoftwareBySlug(targetSlug);
      if (software) {
        return <SoftwareDetailPage software={software} onNavigate={handleNavigate} />;
      }
      return <SolutionsPage onNavigate={handleNavigate} />;
    }

    // Demo Route
    if (normalized === '/demo') {
      return <DemoPage onNavigate={handleNavigate} />;
    }

    // Services Route
    if (normalized === '/services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }

    // Industries Route
    if (normalized === '/industries') {
      return <IndustriesPage onNavigate={handleNavigate} />;
    }

    // About Route
    if (normalized === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }

    // Contact Route
    if (normalized === '/contact') {
      return <ContactPage onNavigate={handleNavigate} />;
    }

    // Fallback 404
    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  const isHomePage = isHomeRoutePath(currentPath);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F5F5F7] font-sans selection:bg-[#00E5E5] selection:text-black">
      {/* Redesigned Clean Header */}
      <SiteHeader currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className={isHomePage ? 'relative' : 'flex-1'}>
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      {!isHomePage && <SiteFooter onNavigate={handleNavigate} />}
    </div>
  );
}
