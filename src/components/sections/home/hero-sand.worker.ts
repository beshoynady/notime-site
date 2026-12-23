/**
 * The Home hero's sand scene, off the page's thread (D299). The page hands over its two canvases and
 * the photo's address once, then sends the shared state each frame; this worker fetches and decodes
 * the photo, builds the scene and draws. It answers "ready" after the first frame, "none" where there
 * is no usable GPU, and "lost" if the GPU drops a context: the page then keeps the photo on its own.
 */
import { createSandScene, type FromScene, type SandScene, type SceneSizes, type ToScene } from "./hero-sand";

const reply = (type: FromScene["type"]) => self.postMessage({ type } satisfies FromScene);

let scene: SandScene | null = null;
// The last frame asked for, kept so the first frame after the setup shows the current state.
let latest: Extract<ToScene, { type: "draw" }> | null = null;
let sizes: SceneSizes | null = null;

/** Builds the scene from the canvases and the photo; says "none" if any part is missing. */
async function start({ picture, grains, src, dir, phone }: Extract<ToScene, { type: "start" }>) {
  const photo = await fetch(src)
    .then((response) => response.blob())
    .then((blob) => createImageBitmap(blob))
    .catch(() => null);
  const made = photo && createSandScene({ picture, grains, photo, dir, phone });
  photo?.close();
  if (!made) return reply("none");
  const lost = (event: Event) => {
    event.preventDefault();
    scene = null;
    reply("lost");
  };
  picture.addEventListener("webglcontextlost", lost);
  grains.addEventListener("webglcontextlost", lost);
  scene = made;
  if (sizes) scene.resize(sizes);
  if (latest) scene.draw(latest.time, latest.sand, latest.eye);
  reply("ready");
}

self.addEventListener("message", (event: MessageEvent<ToScene>) => {
  const message = event.data;
  if (message.type === "start") {
    sizes = message.sizes;
    void start(message);
  } else if (message.type === "resize") {
    sizes = message.sizes;
    scene?.resize(sizes);
  } else {
    latest = message;
    scene?.draw(message.time, message.sand, message.eye);
  }
});
