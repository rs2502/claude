import transitions from "gl-transitions/gl-transitions.json";
import { useCallback, useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Freeze, Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type ParamValue = number | boolean | number[];
type Shader = {
  name: string;
  glsl: string;
  params: Record<string, { type: string; default?: ParamValue }>;
  textures: string[];
};

/** Everything that needs only the two pictures. "displacement" and "luma" need a third one. */
export const SHADERS = (transitions as unknown as Shader[]).filter((t) => t.textures.length === 0);

export const findShader = (name: string): Shader => {
  const shader = SHADERS.find((t) => t.name === name);
  if (!shader) throw new Error(`Unknown GL transition "${name}". Available: ${SHADERS.map((t) => t.name).join(", ")}`);
  return shader;
};

const VERTEX = `
attribute vec2 _p;
varying vec2 _uv;
void main() {
  gl_Position = vec4(_p, 0.0, 1.0);
  _uv = _p * 0.5 + 0.5;
}`;

// getFromColor / getToColor crop like CSS object-fit: cover, so the hand-over to the plain clip is seamless.
const fragment = (glsl: string) => `
precision highp float;
varying vec2 _uv;
uniform sampler2D from, to;
uniform float progress, ratio, _fromR, _toR;
vec4 getFromColor(vec2 uv) {
  return texture2D(from, 0.5 + (uv - 0.5) * vec2(min(ratio / _fromR, 1.0), min(_fromR / ratio, 1.0)));
}
vec4 getToColor(vec2 uv) {
  return texture2D(to, 0.5 + (uv - 0.5) * vec2(min(ratio / _toR, 1.0), min(_toR / ratio, 1.0)));
}
${glsl}
void main() { gl_FragColor = transition(_uv); }`;

type Side = "from" | "to";
type Renderer = {
  upload: (side: Side, source: TexImageSource) => void;
  draw: (progress: number) => void;
};

const createRenderer = (canvas: HTMLCanvasElement, shader: Shader, params: Record<string, ParamValue>): Renderer => {
  // preserveDrawingBuffer: Remotion takes the screenshot after the draw call has returned.
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, alpha: false });
  if (!gl) throw new Error("WebGL is not available. Render with --gl=swangle (cloud, no GPU) or --gl=angle.");

  const compile = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`${shader.name}: ${gl.getShaderInfoLog(s)}`);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment(shader.glsl)));
  gl.bindAttribLocation(program, 0, "_p");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`${shader.name}: ${gl.getProgramInfoLog(program)}`);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const loc = (name: string) => gl.getUniformLocation(program, name);
  for (const name of Object.keys(params)) {
    if (!shader.params[name]) throw new Error(`${shader.name} has no parameter "${name}". Available: ${Object.keys(shader.params).join(", ") || "none"}`);
  }
  for (const [name, p] of Object.entries(shader.params)) {
    const v = ([] as (number | boolean)[]).concat(params[name] ?? p.default ?? 0).map(Number);
    const n = v.length as 1 | 2 | 3 | 4;
    if (/^(int|bool|ivec|bvec)/.test(p.type)) gl[`uniform${n}iv`](loc(name), v);
    else if (p.type.startsWith("mat")) gl[`uniformMatrix${Math.sqrt(n) as 2 | 3 | 4}fv`](loc(name), false, v);
    else gl[`uniform${n}fv`](loc(name), v);
  }

  const units: Record<Side, number> = { from: 0, to: 1 };
  const loaded = new Set<Side>();
  (["from", "to"] as const).forEach((side) => {
    gl.activeTexture(gl.TEXTURE0 + units[side]);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(loc(side), units[side]);
  });
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform1f(loc("ratio"), canvas.width / canvas.height);

  return {
    upload: (side, source) => {
      const s = source as { naturalWidth?: number; naturalHeight?: number; videoWidth?: number; videoHeight?: number; width: number; height: number };
      gl.activeTexture(gl.TEXTURE0 + units[side]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      const width = s.naturalWidth || s.videoWidth || s.width;
      const height = s.naturalHeight || s.videoHeight || s.height;
      gl.uniform1f(loc(side === "from" ? "_fromR" : "_toR"), width / height);
      loaded.add(side);
    },
    draw: (progress) => {
      if (loaded.size < 2) return;
      gl.uniform1f(loc("progress"), progress);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
};

export type Media = {
  /** File in public/ (image or video). */
  src: string;
  /** Second of the source file shown at the first frame of this component. Videos only. */
  startAt?: number;
  /** Show exactly this frame of the source instead of playing it. Videos only. */
  atFrame?: number;
};

export const isImage = (src: string) => /\.(png|jpe?g|webp|avif|gif)$/i.test(src);

const Source: React.FC<{ media: Media; onPicture: (source: TexImageSource) => void }> = ({ media, onPicture }) => {
  const { fps } = useVideoConfig();
  const style = { position: "absolute", opacity: 0, width: "100%", height: "100%" } as const;
  if (isImage(media.src)) {
    return <Img src={staticFile(media.src)} style={style} onLoad={(e) => onPicture(e.currentTarget)} />;
  }
  const video = (
    <OffthreadVideo
      muted
      src={staticFile(media.src)}
      trimBefore={Math.round((media.startAt ?? 0) * fps)}
      style={style}
      onVideoFrame={(picture) => onPicture(picture as TexImageSource)}
    />
  );
  return media.atFrame === undefined ? video : <Freeze frame={media.atFrame}>{video}</Freeze>;
};

/** Draws one GL transition full-screen. `progress` runs from 0 (only `from`) to 1 (only `to`). */
export const GlTransition: React.FC<{
  name: string;
  from: Media;
  to: Media;
  progress: number;
  params?: Record<string, ParamValue>;
}> = ({ name, from, to, progress, params }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<Renderer | null>(null);
  const progressNow = useRef(progress);
  progressNow.current = progress;
  const paramsKey = JSON.stringify(params ?? {});

  const getRenderer = useCallback(() => {
    if (!renderer.current && canvas.current) {
      renderer.current = createRenderer(canvas.current, findShader(name), JSON.parse(paramsKey));
    }
    return renderer.current;
  }, [name, paramsKey]);

  // Remotion holds the screenshot until each source has delivered its picture for this frame; the
  // last delivery therefore draws the finished frame.
  const receive = useCallback(
    (side: Side) => (source: TexImageSource) => {
      const r = getRenderer();
      r?.upload(side, source);
      r?.draw(progressNow.current);
    },
    [getRenderer],
  );

  // Still images load once, so later frames have to be redrawn here.
  useLayoutEffect(() => {
    getRenderer()?.draw(progress);
  }, [frame, progress, getRenderer]);

  return (
    <AbsoluteFill>
      <Source media={from} onPicture={receive("from")} />
      <Source media={to} onPicture={receive("to")} />
      <canvas ref={canvas} width={width} height={height} style={{ position: "absolute", width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};
