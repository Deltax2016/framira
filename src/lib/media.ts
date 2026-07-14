import manifest from "./media-manifest.json";

export type MediaEntry = {
  src: string;
  poster: string;
  blur: string;
  duration: number; // seconds
  width: number;
  height: number;
};

const entries = manifest as Record<string, MediaEntry>;

export function media(id: string): MediaEntry | null {
  return entries[id] ?? null;
}

export function timecode(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
