import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { coreFallback, createManifest } from "../src/data/manifest.ts";

test("absent optional media never creates a request", () => {
  for (const scene of Object.values(createManifest([]))) {
    assert.equal(scene.poster, undefined);
    assert.deepEqual(scene.sources, []);
  }
  for (const path of [coreFallback.desktop, coreFallback.mobile]) {
    assert.ok(existsSync(new URL("../public" + path, import.meta.url)), path);
  }
});

test("a still is the default poster and a dedicated first frame takes priority", () => {
  const image = "/assets/images/hero-neural-core.webp";
  const frame = "/assets/posters/hero-neural-core.webp";
  assert.equal(createManifest([image]).hero.poster, image);
  assert.equal(createManifest([image, frame]).hero.poster, frame);
});

test("prefer WebM, preserve MP4 fallback and isolate unrelated scenes", () => {
  const mp4 = "/assets/videos/hero-neural-core.mp4";
  const webm = "/assets/videos/hero-neural-core.webm";
  const scenes = createManifest([mp4, webm, "/assets/videos/primevoice.mp4"]);
  assert.deepEqual(scenes.hero.sources, [
    { src: webm, type: "video/webm" },
    { src: mp4, type: "video/mp4" },
  ]);
  assert.equal(scenes.primevoice.sources.length, 1);
  assert.equal(scenes.primetalk.sources.length, 0);
  for (const scene of [scenes.transition, scenes.primetalk, scenes.primevoice, scenes.scribe4me, scenes.voiceehr]) {
    assert.equal(scene.loop, true, scene.id);
  }
  assert.equal(scenes.hero.loop, true);
});

test("nine unique scenes resolve both formats, poster and independent image", () => {
  const names = ["hero-neural-core", "engineer-workspace", "liquid-transition", "primetalk-ai",
    "primevoice", "scribe4me", "voiceehr", "engineering-architecture", "contact-portal"];
  const scenes = Object.values(createManifest(names.flatMap(name => [
    `/assets/videos/${name}.mp4`, `/assets/videos/${name}.webm`,
    `/assets/posters/${name}.webp`, `/assets/images/${name}.webp`,
  ])));
  assert.deepEqual(scenes.map(scene => scene.id), names);
  for (const scene of scenes) {
    assert.equal(scene.sources.length, 2);
    assert.notEqual(scene.poster, scene.image);
    assert.ok(scene.desktop && scene.mobile && scene.sectionId && scene.overlay && scene.fallback);
  }
});
