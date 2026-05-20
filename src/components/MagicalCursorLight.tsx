import { useEffect, useRef } from "react";

export function MagicalCursorLight() {
  const lightRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const scrollFrameRef = useRef<number>();
  const positionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const light = lightRef.current;
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (!light || reduceMotion || coarsePointer) {
      return;
    }

    const moveLight = () => {
      const { x, y } = positionRef.current;
      const xRatio = Math.min(Math.max(x / window.innerWidth, 0), 1);
      const yRatio = Math.min(Math.max(y / window.innerHeight, 0), 1);

      light.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      light.style.setProperty("--cursor-light-x", `${Math.round(xRatio * 100)}%`);
      light.style.setProperty("--cursor-light-y", `${Math.round(yRatio * 100)}%`);
      light.style.setProperty("--cursor-light-cream", (0.12 + (1 - yRatio) * 0.08).toFixed(3));
      light.style.setProperty("--cursor-light-rose", (0.11 + xRatio * 0.08).toFixed(3));
      light.style.setProperty("--cursor-light-amber", (0.16 + yRatio * 0.1).toFixed(3));
      root.style.setProperty("--cursor-page-x", `${Math.round(x)}px`);
      root.style.setProperty("--cursor-page-y", `${Math.round(y)}px`);
      frameRef.current = undefined;
    };

    const moveBotanicals = () => {
      const scrollY = window.scrollY;
      const sway = Math.sin(scrollY / 380) * 14;

      root.style.setProperty("--botanical-scroll-near", `${Math.round(scrollY * -0.075)}px`);
      root.style.setProperty("--botanical-scroll-mid", `${Math.round(scrollY * -0.058)}px`);
      root.style.setProperty("--botanical-scroll-far", `${Math.round(scrollY * -0.04)}px`);
      root.style.setProperty("--botanical-scroll-bloom", `${Math.round(scrollY * -0.095)}px`);
      root.style.setProperty("--botanical-scroll-sway", `${sway.toFixed(2)}px`);
      root.style.setProperty("--botanical-scroll-counter-sway", `${(sway * -0.9).toFixed(2)}px`);
      scrollFrameRef.current = undefined;
    };

    const scheduleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      positionRef.current = { x: event.clientX, y: event.clientY };
      light.dataset.visible = "true";
      root.dataset.cursorVisible = "true";

      if (frameRef.current === undefined) {
        frameRef.current = window.requestAnimationFrame(moveLight);
      }
    };

    const showLight = () => {
      light.dataset.visible = "true";
      root.dataset.cursorVisible = "true";
    };

    const hideLight = () => {
      light.dataset.visible = "false";
      root.dataset.cursorVisible = "false";
    };

    const scheduleBotanicalMove = () => {
      if (scrollFrameRef.current === undefined) {
        scrollFrameRef.current = window.requestAnimationFrame(moveBotanicals);
      }
    };

    scheduleBotanicalMove();
    window.addEventListener("pointermove", scheduleMove, { passive: true });
    window.addEventListener("pointerenter", showLight);
    window.addEventListener("pointerleave", hideLight);
    window.addEventListener("scroll", scheduleBotanicalMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", scheduleMove);
      window.removeEventListener("pointerenter", showLight);
      window.removeEventListener("pointerleave", hideLight);
      window.removeEventListener("scroll", scheduleBotanicalMove);

      if (frameRef.current !== undefined) {
        window.cancelAnimationFrame(frameRef.current);
      }

      if (scrollFrameRef.current !== undefined) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }

      delete root.dataset.cursorVisible;
      root.style.removeProperty("--cursor-page-x");
      root.style.removeProperty("--cursor-page-y");
      root.style.removeProperty("--botanical-scroll-near");
      root.style.removeProperty("--botanical-scroll-mid");
      root.style.removeProperty("--botanical-scroll-far");
      root.style.removeProperty("--botanical-scroll-bloom");
      root.style.removeProperty("--botanical-scroll-sway");
      root.style.removeProperty("--botanical-scroll-counter-sway");
    };
  }, []);

  return (
    <>
      <div className="botanical-imprint-field" aria-hidden="true" />
      <div ref={lightRef} className="magical-cursor-light" aria-hidden="true" />
    </>
  );
}
