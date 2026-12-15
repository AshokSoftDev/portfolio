import type { createManifest } from "./manifest";

declare const __MEDIA_MANIFEST__: ReturnType<typeof createManifest>;

export const assets = __MEDIA_MANIFEST__;
export type Scene = keyof typeof assets;
