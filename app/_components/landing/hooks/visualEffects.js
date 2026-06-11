import { useEffect } from "react";

export function useRevealObserver() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export function useVoiceWaveform(voiceRef) {
  useEffect(() => {
    const C = voiceRef.current;
    if (!C) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || coarsePointer) {
      C.style.display = "none";
      return;
    }
    const ctx = C.getContext("2d");
    let W;
    let H;
    let time = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let prevMX = 0.5;
    let prevMY = 0.5;
    let energy = 0;
    let sY = 0;
    let running = true;
    let idleHandle = null;
    let hiddenByScroll = false;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      C.width = Math.floor(W * dpr);
      C.height = Math.floor(H * dpr);
      C.style.width = W + "px";
      C.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener("resize", resize);
    resize();
    const onM = (e) => {
      mouseX = e.clientX / W;
      mouseY = e.clientY / H;
    };
    const onS = () => {
      sY = window.scrollY;
    };
    document.addEventListener("mousemove", onM);
    window.addEventListener("scroll", onS, { passive: true });
    const layers = [
      { amp: 84, freq: 0.003, speed: 1.0, alpha: 0.26, width: 2, color: [232, 87, 42] },
      { amp: 54, freq: 0.005, speed: 1.4, alpha: 0.14, width: 1.2, color: [255, 140, 80] },
      { amp: 24, freq: 0.008, speed: 2.2, alpha: 0.1, width: 0.8, color: [244, 162, 97] },
    ];
    let raf;
    function draw() {
      if (!running || document.hidden) return;
      time += 0.012;
      ctx.clearRect(0, 0, W, H);
      const dx = mouseX - prevMX;
      const dy = mouseY - prevMY;
      energy += (Math.min(Math.sqrt(dx * dx + dy * dy) * 60, 1) - energy) * 0.08;
      prevMX = mouseX;
      prevMY = mouseY;
      const scrollFade = Math.max(0, 1 - sY / (H * 1.2));
      if (scrollFade < 0.01) {
        hiddenByScroll = true;
        raf = null;
        return;
      }
      hiddenByScroll = false;
      const centerY = H * (0.48 + (mouseY - 0.5) * 0.06);
      for (const L of layers) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${L.color[0]},${L.color[1]},${L.color[2]},${L.alpha * scrollFade})`;
        ctx.lineWidth = L.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const baseAmp = L.amp * (0.15 + energy * 2.5);
        for (let x = 0; x <= W; x += 6) {
          const nx = x / W;
          const t = time * L.speed;
          const localBoost = Math.exp(-(nx - mouseX) * (nx - mouseX) * 12) * energy * 1.5;
          const amp = baseAmp * (1 + localBoost);
          let y = Math.sin(x * L.freq + t) * amp + Math.sin(x * L.freq * 2.3 + t * 1.7 + 1) * amp * 0.3;
          y += Math.sin(x * 0.05 + t * 8) * Math.sin(x * 0.02 + t * 3) * energy * 60;
          y *= Math.sin(nx * Math.PI);
          if (x === 0) ctx.moveTo(x, centerY + y);
          else ctx.lineTo(x, centerY + y);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    }
    function start() {
      if (!raf && running && !document.hidden && !hiddenByScroll) {
        raf = requestAnimationFrame(draw);
      }
    }
    function onVisibilityChange() {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = null;
      } else {
        start();
      }
    }
    function onScrollResume() {
      onS();
      if (hiddenByScroll && sY < H * 1.2) {
        hiddenByScroll = false;
        start();
      }
    }
    window.removeEventListener("scroll", onS);
    window.addEventListener("scroll", onScrollResume, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    idleHandle =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(start, { timeout: 1200 })
        : window.setTimeout(start, 900);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      if ("cancelIdleCallback" in window && typeof idleHandle === "number") {
        window.cancelIdleCallback(idleHandle);
      } else if (idleHandle) {
        window.clearTimeout(idleHandle);
      }
      document.removeEventListener("mousemove", onM);
      window.removeEventListener("scroll", onScrollResume);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [voiceRef]);
}
