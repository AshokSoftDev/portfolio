export interface WebGLSupportResult {
  supported: boolean;
  antialias: boolean;
}

function tryWebGL2Context(
  canvas: HTMLCanvasElement,
  attributes: WebGLContextAttributes
): boolean {
  try {
    const gl = canvas.getContext("webgl2", attributes) as WebGL2RenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function detectWebGL2Support(): WebGLSupportResult {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { supported: false, antialias: false };
  }

  if (typeof window.WebGL2RenderingContext === "undefined") {
    return { supported: false, antialias: false };
  }

  const canvas = document.createElement("canvas");

  if (
    tryWebGL2Context(canvas, {
      alpha: true,
      antialias: true,
      powerPreference: "default",
    })
  ) {
    return { supported: true, antialias: true };
  }

  if (
    tryWebGL2Context(canvas, {
      alpha: true,
      antialias: false,
      powerPreference: "default",
    })
  ) {
    return { supported: true, antialias: false };
  }

  return { supported: false, antialias: false };
}
