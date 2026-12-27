import { useEffect, useLayoutEffect } from "react";
import { keepPlace, restorePlace } from "@/lib/scroll-fx/keepPlace";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Keeps the visitor where they were when a scene is pinned or released (`flat` changes). */
export function useKeepPlace(flat: boolean) {
  useEffect(() => keepPlace(), []);
  useBrowserLayoutEffect(() => {
    restorePlace();
  }, [flat]);
}
