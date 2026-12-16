import { createContext, useContext } from "react";
import type { Scene } from "../data/assets";

interface Playback {
  active: Scene | null;
  paused: boolean;
  staticOnly: boolean;
  mobile: boolean;
  playing: boolean;
  toggle: () => void;
}

export const PlaybackContext = createContext<Playback | null>(null);

export function usePlayback() {
  const playback = useContext(PlaybackContext);
  if (!playback) throw new Error("PlaybackProvider is required");
  return playback;
}
