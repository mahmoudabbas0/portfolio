import assert from "node:assert/strict";
import { test } from "node:test";
import { whenPreloaderDone } from "../src/lib/preloader-ready.ts";

test("starts the project ring when the preloader finished before hydration subscribed", () => {
  const events = new EventTarget();
  let called = 0;
  const stop = whenPreloaderDone(
    () => false,
    (ready) => {
      events.addEventListener("preloader:done", ready);
      return () => events.removeEventListener("preloader:done", ready);
    },
    () => called++,
  );
  assert.equal(called, 1);
  stop();
});

test("starts once when the preloader finishes after subscribing", () => {
  const events = new EventTarget();
  let preloading = true;
  let called = 0;
  const stop = whenPreloaderDone(
    () => preloading,
    (ready) => {
      events.addEventListener("preloader:done", ready);
      return () => events.removeEventListener("preloader:done", ready);
    },
    () => called++,
  );
  preloading = false;
  events.dispatchEvent(new Event("preloader:done"));
  assert.equal(called, 1);
  stop();
});
