/**
 * The Home hero's moving desert (owner, D299), in WebGL, loaded only in the browser after the page.
 *
 * Two canvases:
 * - the picture's (`picture`): it sits in the same box as the background photo and draws that photo
 *   with sand sliding in the glass, wind on the dunes, a glint round the glass and the pointer's depth.
 *   Being in the photo's box, it lines up with it exactly, mirrored by the same CSS in English;
 * - the grains' (`grains`, the hero's size): the stream through the neck and its splash, gold dust in
 *   the air (never behind the words), and the grains that pile into the current specialty's drawing.
 *
 * The grains are laid out on the approved board (1440×900, or 390×844 on phones, Arabic) and carried
 * onto the screen through the photo's box, so they stay on the glass at any size. The scene has no
 * timer: the hero's loop sends `draw` the shared state (src/lib/hero-clock.ts).
 *
 * It runs in a worker (hero-sand.worker.ts) on the canvases the page hands over, so none of its
 * work (contexts, shaders, the photo's upload, the frames) ever holds up the page.
 */
import type { SandState } from "@/lib/hero-clock";
import { SAND_SHAPES, SHAPE_H, SHAPE_W } from "./hero-shapes";

/** A box in hero pixels. */
export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** What the page measures for the scene: the hero's size, the photo's and the drawing's boxes in it. */
export interface SceneSizes {
  hero: [number, number];
  photo: Box;
  /** An empty box the layout places where the sand drawing stands. */
  drawing: Box;
}

export interface SandScene {
  /** Draws one frame: `time` in seconds, `eye` the eased pointer (-0.5…0.5). */
  draw(time: number, sand: SandState, eye: [number, number]): void;
  resize(sizes: SceneSizes): void;
}

/** The page's messages to the scene's worker: set up once, then a frame or a new size. */
export type ToScene =
  | { type: "start"; picture: OffscreenCanvas; grains: OffscreenCanvas; src: string; dir: 1 | -1; phone: boolean; sizes: SceneSizes }
  | { type: "draw"; time: number; sand: SandState; eye: [number, number] }
  | { type: "resize"; sizes: SceneSizes };

/** The worker's answers: the first frame is drawn, there is no usable GPU, or the GPU dropped it. */
export type FromScene = { type: "ready" | "none" | "lost" };

interface SceneOptions {
  picture: OffscreenCanvas;
  grains: OffscreenCanvas;
  /** The background photo, decoded: its pixels become the picture's texture. */
  photo: ImageBitmap;
  /** 1 in Arabic (the board's side), -1 in English, where the layout is mirrored. */
  dir: 1 | -1;
  phone: boolean;
}

/**
 * The layout on its board. `glass`: its axis, neck, heap top and slope, stream width, splash and lift
 * (fractions of the board); `photo`: where the photo's box sits on the board (px); `drawingScale`: the
 * drawing's size against its 240×220 board; `grains`: how many build the drawing, fall and float.
 */
const LAYOUTS = {
  desk: {
    board: [1440, 900],
    photo: { axis: 676.8, top: -107.9, height: 1008 },
    glass: { ax: 0.47, nk: 0.44, hp: 0.834, c: 0.85, w: 0.041, sw: 0.0045, sp: 0.09, up: 1, size: 1 },
    drawingScale: 0.94,
    grains: { form: 7000, fall: 4200, air: 260 },
    // Canvas pixels per CSS pixel: the picture's is low (it is soft anyway), the grains' sharp.
    pictureScale: 0.65,
    grainScale: 1,
  },
  phone: {
    board: [390, 844],
    photo: { axis: 241.8, top: 262.1, height: 520 },
    glass: { ax: 0.62, nk: 0.612, hp: 0.836, c: 0.247, w: 0.078, sw: 0.0085, sp: 0.17, up: 0.6, size: 0.8 },
    drawingScale: 0.52,
    grains: { form: 3000, fall: 1300, air: 40 },
    pictureScale: 0.8,
    grainScale: 2,
  },
} as const;
type Layout = (typeof LAYOUTS)[keyof typeof LAYOUTS];

/** The same random numbers on every visit, so the drawings look the same each time. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const f = (n: number) => n.toFixed(5);

/** A program and its buffers, with a tiny draw helper; `linked` says whether it built. */
function makeProgram(gl: WebGLRenderingContext, vertex: string, fragment: string, attributes: Record<string, number>) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, "precision highp float;" + source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const buffers = Object.fromEntries(Object.keys(attributes).map((name) => [name, gl.createBuffer()]));
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  return {
    linked: () => gl.getProgramParameter(program, gl.LINK_STATUS) === true,
    set(name: string, data: Float32Array) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    },
    draw(mode: number, count: number, values: Record<string, number | number[]>) {
      gl.useProgram(program);
      for (const [name, size] of Object.entries(attributes)) {
        const at = gl.getAttribLocation(program, name);
        if (at < 0) continue;
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
      }
      for (const [name, v] of Object.entries(values)) {
        if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name));
        const at = uniforms.get(name)!;
        if (typeof v === "number") gl.uniform1f(at, v);
        else if (v.length === 2) gl.uniform2fv(at, v);
        else gl.uniform4fv(at, v);
      }
      gl.drawArrays(mode, 0, count);
    },
  };
}

// ---------- the picture ----------

/** The photo, moving: the glass's sand slides, wind combs the dunes, a glint runs round the glass. */
const PICTURE_FRAGMENT = `uniform float T;uniform vec2 R,P;uniform sampler2D S;
const vec3 HL=vec3(1.,.965,.86);
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){
 vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;
 float glass=smoothstep(.235,.205,abs(uv.x-.5)),land=smoothstep(.56,.74,uv.y)*(1.-glass),depth=mix(.35,1.5,land)*(1.-glass)+glass;
 uv+=P*vec2(.020,.012)*depth+vec2(sin(T*.16)*.0045,0.)*(depth-1.);
 uv.x+=.0010*sin(uv.y*60.+T*1.6)*smoothstep(.70,.60,uv.y)*smoothstep(.52,.60,uv.y)*(1.-glass);
 vec3 c=texture2D(S,uv).rgb;float dx=uv.x-.5,L=dot(c,vec3(.33));
 float hw=mix(.155,.012,smoothstep(.20,.50,uv.y)),up=smoothstep(hw,hw*.82,abs(dx))*smoothstep(.215,.25,uv.y)*step(uv.y,.52);
 if(up>.01){vec2 fl=vec2(dx/max(hw,.01),uv.y);float g1=ns(vec2(fl.x*26.,fl.y*70.-T*2.6)),g2=ns(vec2(fl.x*60.+9.,fl.y*150.-T*5.));c*=1.+up*((g1-.5)*.20+(g2-.5)*.18);}
 float hp=.852+.95*(sqrt(dx*dx+.0011)-.033),heap=smoothstep(0.,.02,uv.y-hp)*glass;if(heap>.01)c*=1.+heap*(ns(vec2(dx*170.-sign(dx)*T*3.2,(uv.y-hp)*190.-T*1.5))-.5)*.24;
 if(land>.01){float w=ns(vec2(uv.x*9.-T*.55+uv.y*7.,uv.y*85.));c+=land*HL*.09*smoothstep(.55,1.,w);}
 float sun=ns(vec2(uv.x*2.2-T*.16,uv.y*1.6+T*.03));c*=1.+(sun-.45)*mix(.08,.30,land);
 float gl=exp(-pow((uv.y-fract(T*.075)*1.5+.25)*6.5,2.))*glass*smoothstep(.70,.95,L);c=mix(c,HL,gl*.65);
 c+=vec3(.05,.042,.026)*pow(.5+.5*sin((uv.x*.9-uv.y*.6)*7.+T*.4),2.)*(1.-land);
 c+=(hash(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(c,1.);}`;

/** A WebGL context on the GPU only (null in software), with no extra buffers the scene doesn't use. */
function gpuContext(canvas: OffscreenCanvas, alpha: boolean) {
  const options = { failIfMajorPerformanceCaveat: true, alpha, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: false };
  return canvas.getContext("webgl", options) as WebGLRenderingContext | null;
}

function makePicture(gl: WebGLRenderingContext, canvas: OffscreenCanvas, layout: Layout) {
  const program = makeProgram(gl, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", PICTURE_FRAGMENT, { a: 2 });
  program.set("a", new Float32Array([-1, -1, 3, -1, -1, 3]));
  /** Hands the photo to the GPU. */
  const upload = (image: ImageBitmap) => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  };
  /** The canvas covers the photo's box. */
  const fit = (photo: Box) => {
    canvas.width = Math.round(photo.width * layout.pictureScale);
    canvas.height = Math.round(photo.height * layout.pictureScale);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  return {
    program,
    upload,
    fit,
    draw: (time: number, eye: [number, number]) => program.draw(gl.TRIANGLES, 3, { T: time, R: [canvas.width, canvas.height], P: eye, S: 0 }),
  };
}

// ---------- the grains ----------

/**
 * Board fractions to hero pixels, through the photo's box (Q: the glass's axis, the photo's top and
 * height, and the side), mirrored round the glass in English; and hero pixels to clip space.
 */
const PLACE = `uniform vec4 B,Q;uniform vec2 R;
vec2 px(vec2 b){vec2 q=(b*B.xy-B.zw)/BPH;return vec2(Q.x+Q.w*q.x*Q.z,Q.y+q.y*Q.z);}
vec4 clip(vec2 p){return vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);}`;
const TONE = "vec3 tone(float s){return s<.34?mix(vec3(.42,.28,.15),vec3(.57,.40,.22),s*2.9):s<.8?mix(vec3(.60,.42,.22),vec3(.74,.55,.30),(s-.34)*2.2):vec3(.97,.86,.62);}";
const DOT = "varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.45,d)*c.a;gl_FragColor=vec4(c.rgb*a,a);}";

/**
 * `n` points spread evenly over the ink of a drawing, in hero pixels inside the drawing's box. The
 * box is where the layout puts the drawing; the drawing itself is never mirrored.
 */
function inkPoints(draw: (x: OffscreenCanvasRenderingContext2D) => void, n: number, box: Box) {
  const x = new OffscreenCanvas(SHAPE_W, SHAPE_H).getContext("2d", { willReadFrequently: true })!;
  x.lineWidth = 11;
  x.lineJoin = x.lineCap = "round";
  draw(x);
  const alpha = x.getImageData(0, 0, SHAPE_W, SHAPE_H).data;
  const ink: number[] = [];
  for (let i = 3, k = 0; i < alpha.length; i += 4, k++) if (alpha[i] > 110) ink.push(k);
  const random = seeded(77);
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const k = ink[Math.floor(random() * ink.length)] ?? 0;
    out[i * 2] = box.left + (((k % SHAPE_W) + random()) * box.width) / SHAPE_W;
    out[i * 2 + 1] = box.top + ((Math.floor(k / SHAPE_W) + random()) * box.height) / SHAPE_H;
  }
  return out;
}

function makeGrains(gl: WebGLRenderingContext, canvas: OffscreenCanvas, layout: Layout, dir: 1 | -1) {
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const { glass: G, grains: count } = layout;
  const head = `const float BPH=${f(layout.photo.height)};` + PLACE;

  // Grains leave the stream and pile into the drawing, lowest part first (E); in motion graphics some
  // travel on from a to b to their last place (M); at the end they drop onto the heap (O). The drawing
  // is in hero pixels; UN turns the board's units into them (DR: the drawing's bottom and height).
  const form = makeProgram(
    gl,
    head +
      `attribute vec2 a,b,to,heap;attribute vec3 s;uniform float T,E,M,O,SZ;uniform vec2 P,DR,UN;varying vec4 c;${TONE}
float ez(float v){v=clamp(v,0.,1.);return v*v*(3.-2.*v);}
void main(){float d=mix(clamp((DR.x-a.y)/DR.y,0.,1.),s.x,.4);float e=clamp(E*2.-d,0.,1.);
vec2 src=px(vec2(${f(G.ax)}+(s.z-.5)*${f(G.sw * 1.6)},${f(G.nk + 0.01)}+.06*s.y));
float m1=ez(M*1.35-s.x*.35),m2=ez((M-1.)*1.35-s.x*.35),live=min(1.,distance(a,b)/UN.x*200.);vec2 end=mix(mix(a,b,m1),to,m2);end.y-=live*${f(0.045 * G.up)}*UN.y*4.*(m1*(1.-m1)+m2*(1.-m2));
vec2 p=vec2(mix(src.x,end.x,ez(e)),mix(src.y,end.y,e*e));p.x+=e*(1.-e)*.05*UN.x*sin(s.y*6.3+T);p+=e*vec2(sin(T*1.3+s.y*40.),cos(T*1.1+s.z*40.))*.0009*UN;
float o=clamp(O*1.6-s.y*.6,0.,1.);vec2 h=px(heap);p=vec2(mix(p.x,h.x,o),mix(p.y,h.y,o*o));
gl_Position=clip(p-P*vec2(.035,.018)*UN);gl_PointSize=(1.8+1.6*s.z*s.z)*${f(G.size)}*SZ;c=vec4(tone(s.y),.97*smoothstep(0.,.05,e)*(1.-smoothstep(.75,1.,o)));}`,
    DOT,
    { a: 2, b: 2, to: 2, heap: 2, s: 3 },
  );
  // The stream through the neck, and its splash on the heap (board fractions, through the photo).
  const fall = makeProgram(
    gl,
    head +
      `attribute vec3 s;uniform float T,SZ;uniform vec2 P;varying vec4 c;${TONE}
void main(){float t=fract(s.x+T*(.62+.10*s.y)),b=step(.86,s.y);float y=${f(G.nk)}+${f(G.hp - G.nk)}*t*(.35+.65*t);float x=${f(G.ax)}+(s.z-.5)*${f(G.sw)}*(1.+.9*t);
if(b>.5){float k=fract(s.x+T*.8);float q=(s.z-.5)*${f(G.sp)}*k;x=${f(G.ax)}+q;y=${f(G.hp - 0.002)}+${f(G.c)}*(sqrt(q*q+${f(G.w * G.w)})-${f(G.w)})-${f(0.05 * G.up)}*k*(1.-k)*(1.+s.x);t=1.-k*.8;}
gl_Position=clip(px(vec2(x,y)-P*vec2(.025,.013)));gl_PointSize=(1.+1.1*fract(s.z*7.))*${f(G.size)}*SZ;c=vec4(tone(.30+.62*fract(s.y*9.)),b>.5?t*.8:.95*smoothstep(0.,.10,t));}`,
    DOT,
    { s: 3 },
  );
  // Gold dust in the air, on the hero's own fractions, and never behind the words.
  const words = layout === LAYOUTS.phone ? "step(p.y,.42)" : "step(.50,p.x)*step(.27,p.y)*step(p.y,.67)";
  const air = makeProgram(
    gl,
    `attribute vec3 s;uniform float T,SZ,DIR;uniform vec2 P;varying vec4 c;
void main(){float z=.15+.85*s.z*s.z;vec2 p=vec2(fract(s.x+T*.010*z+.02*sin(T*.4+s.y*9.)),fract(s.y-T*.016*(.3+z)))-P*.09*z;
float hide=${words};gl_Position=vec4((p.x*2.-1.)*DIR,1.-p.y*2.,0.,1.);gl_PointSize=(2.+9.*z*z)*SZ;
c=vec4(p.x>.5?vec3(.72,.54,.30):vec3(1.,.94,.78),(1.-hide)*(.35+.5*sin(T*(.8+z)+s.x*30.)*sin(T*(.8+z)+s.x*30.)));}`,
    DOT,
    { s: 3 },
  );

  const random = seeded(5);
  const triples = (n: number) => Float32Array.from({ length: n * 3 }, random);
  const heap = new Float32Array(count.form * 2);
  for (let i = 0; i < count.form; i++) {
    const q = (random() + random() - 0.9) * G.sp * 1.67;
    heap[i * 2] = G.ax + q;
    heap[i * 2 + 1] = G.hp + G.c * (Math.hypot(q, G.w) - G.w) + random() * 0.02 * G.up;
  }
  form.set("heap", heap);
  form.set("s", triples(count.form));
  fall.set("s", triples(count.fall));
  air.set("s", triples(count.air));

  // Each drawing's grain places, worked out the first time it is shown (a few ms each), and again
  // after a resize moves the drawing's box.
  let places: { a: Float32Array; b: Float32Array; to: Float32Array }[] = [];
  let loaded = -1;
  const view = {
    R: [1, 1],
    Q: [0, 0, 1, dir],
    B: [...layout.board, layout.photo.axis, layout.photo.top],
    SZ: 1,
    DR: [0, 1],
    UN: [1, 1],
    box: { left: 0, top: 0, width: 1, height: 1 } as Box,
  };
  const placesOf = (k: number) => {
    if (places[k]) return places[k];
    const shape = SAND_SHAPES[k];
    const to = inkPoints(shape.still, count.form, view.box);
    const a = to.slice();
    const b = to.slice();
    if (shape.moving) {
      const n = Math.round(count.form * 0.36);
      [a, b, to].forEach((target, i) => target.set(inkPoints(shape.moving![i], n, view.box)));
    }
    return (places[k] = { a, b, to });
  };

  return {
    programs: [form, fall, air],
    /** The canvas fills the hero; the photo's box carries the glass, the drawing's box the drawing (both in hero pixels). */
    fit({ hero: [width, height], photo, drawing }: SceneSizes) {
      canvas.width = Math.round(width * layout.grainScale);
      canvas.height = Math.round(height * layout.grainScale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // How many hero pixels one board pixel is, here: the drawing's size against the board's.
      const unit = drawing.width / (SHAPE_W * layout.drawingScale);
      view.R = [width, height];
      view.Q = [photo.left + photo.width / 2, photo.top, photo.height, dir];
      view.SZ = layout.grainScale * unit;
      view.DR = [drawing.top + drawing.height, drawing.height];
      view.UN = [layout.board[0] * unit, layout.board[1] * unit];
      view.box = drawing;
      places = [];
      loaded = -1;
    },
    draw(time: number, sand: SandState, eye: [number, number]) {
      if (sand.shown !== loaded && sand.shown >= 0) {
        const p = placesOf(sand.shown);
        form.set("a", p.a);
        form.set("b", p.b);
        form.set("to", p.to);
        loaded = sand.shown;
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const { R, Q, B, SZ } = view;
      air.draw(gl.POINTS, count.air, { T: time, P: [dir * eye[0], eye[1]], SZ, DIR: dir });
      fall.draw(gl.POINTS, count.fall, { T: time, P: [dir * eye[0], eye[1]], SZ, B, Q, R });
      if (loaded >= 0) form.draw(gl.POINTS, count.form, { T: time, P: eye, SZ, B, Q, R, DR: view.DR, UN: view.UN, E: sand.build, M: sand.move, O: sand.fall });
    },
  };
}

/**
 * Builds the scene, or returns null where WebGL is missing or would run in software (no usable GPU:
 * the scene would then cost the device its speed), and the photo stays on its own.
 */
export function createSandScene({ picture, grains, photo, dir, phone }: SceneOptions): SandScene | null {
  const layout = phone ? LAYOUTS.phone : LAYOUTS.desk;
  const pictureGl = gpuContext(picture, false);
  const grainsGl = gpuContext(grains, true);
  if (!pictureGl || !grainsGl || softwareOnly(pictureGl)) return null;
  const pic = makePicture(pictureGl, picture, layout);
  const dust = makeGrains(grainsGl, grains, layout, dir);
  if (![pic.program, ...dust.programs].every((p) => p.linked())) return null;
  pic.upload(photo);
  return {
    draw(time, sand, eye) {
      pic.draw(time, eye);
      dust.draw(time, sand, eye);
    },
    resize(sizes) {
      pic.fit(sizes.photo);
      dust.fit(sizes);
    },
  };
}

/** True where the context runs on a software renderer, which would make every frame slow. */
function softwareOnly(gl: WebGLRenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
}
