export function detectWebGL2Support() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
      antialias: true,
    });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return { supported: Boolean(gl) };
  } catch {
    return { supported: false };
  }
}
