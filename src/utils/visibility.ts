import { useEffect, useState, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function usePageVisible() {
  return useSyncExternalStore(subscribe, () => !document.hidden);
}

export function useQuery(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

const { connection, deviceMemory } = navigator as Navigator & {
  connection?: EventTarget & { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

function subscribeNetwork(callback: () => void) {
  connection?.addEventListener("change", callback);
  return () => connection?.removeEventListener("change", callback);
}

export function useConstrainedDevice() {
  return useSyncExternalStore(subscribeNetwork, () =>
    Boolean(connection?.saveData || connection?.effectiveType?.includes("2g") || (deviceMemory && deviceMemory <= 2))
  );
}
