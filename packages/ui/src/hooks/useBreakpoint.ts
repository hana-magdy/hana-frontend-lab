import { useSyncExternalStore } from "react";

export interface BreakpointState {
  isMobile: boolean;
  isMedium: boolean;
  isLarge: boolean;
}

const MD_QUERY = "(min-width: 768px)";
const LG_QUERY = "(min-width: 1024px)";

function subscribe(callback: () => void) {
  const mdMedia = window.matchMedia(MD_QUERY);
  const lgMedia = window.matchMedia(LG_QUERY);

  mdMedia.addEventListener("change", callback);
  lgMedia.addEventListener("change", callback);

  return () => {
    mdMedia.removeEventListener("change", callback);
    lgMedia.removeEventListener("change", callback);
  };
}

let cachedSnapshot: BreakpointState = {
  isMobile: false,
  isMedium: false,
  isLarge: true,
};

function getSnapshot(): BreakpointState {
  const isMdUp = window.matchMedia(MD_QUERY).matches;
  const isLgUp = window.matchMedia(LG_QUERY).matches;

  const isMobile = !isMdUp;
  const isMedium = isMdUp && !isLgUp;
  const isLarge = isLgUp;

  // Return the same object reference if values haven't changed (required by useSyncExternalStore)
  if (
    cachedSnapshot.isMobile === isMobile &&
    cachedSnapshot.isMedium === isMedium &&
    cachedSnapshot.isLarge === isLarge
  ) {
    return cachedSnapshot;
  }

  cachedSnapshot = { isMobile, isMedium, isLarge };
  return cachedSnapshot;
}

const serverSnapshot: BreakpointState = {
  isMobile: false,
  isMedium: false,
  isLarge: true,
};

export function useBreakpoint(): BreakpointState {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
}
