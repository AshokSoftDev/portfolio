export const coreFallback = {
  desktop: "/assets/images/filaments.webp",
  mobile: "/assets/images/filaments-small.webp",
  media: "(max-width: 760px)",
};

type Overlay = "opening" | "editorial" | "project" | "interlude" | "closing";
type Fallback = "filaments" | "ambient" | "illustration" | "portal";

export function createManifest(files: string[]) {
  const available = new Set(files);
  const resolve = (path: string) => available.has(path) ? path : undefined;

  function scene(id: string, sectionId: string, desktop: string, mobile: string,
    overlay: Overlay, fallback: Fallback, loop = true) {
    const image = resolve(`/assets/images/${id}.webp`);
    const poster = resolve(`/assets/posters/${id}.webp`) ?? image;
    const sources = (["webm", "mp4"] as const).flatMap(format => {
      const src = resolve(`/assets/videos/${id}.${format}`);
      return src ? [{ src, type: `video/${format}` }] : [];
    });
    return { id, sectionId, poster, image, sources, desktop, mobile, overlay, fallback, loop };
  }

  return {
    hero: scene("hero-neural-core", "hero", "75% 50%", "97% 50%", "opening", "filaments"),
    workspace: scene("engineer-workspace", "about", "76% 50%", "79% 50%", "editorial", "ambient"),
    transition: scene("liquid-transition", "projects", "50% 50%", "50% 50%", "interlude", "ambient"),
    primetalk: scene("primetalk-ai", "primetalk", "77% 50%", "94% 50%", "project", "illustration"),
    primevoice: scene("primevoice", "primevoice", "73% 50%", "93% 50%", "project", "illustration"),
    scribe4me: scene("scribe4me", "scribe4me", "76% 50%", "95% 50%", "project", "illustration"),
    voiceehr: scene("voiceehr", "voiceehr", "78% 50%", "98% 50%", "project", "illustration"),
    systems: scene("engineering-architecture", "systems", "78% 50%", "97% 50%", "editorial", "ambient"),
    contact: scene("contact-portal", "contact", "75% 50%", "95% 50%", "closing", "portal"),
  };
}
