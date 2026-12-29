import { prefersReducedMotion } from "./asset";

/** Runs `frame` on RAF only while the tab is visible and the canvas is on screen. */
function animationLoop(canvas: HTMLCanvasElement, frame: () => void): () => void {
  let id = 0;
  let onScreen = true;
  const tick = () => {
    frame();
    id = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(id);
    if (onScreen && !document.hidden) id = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  sync();
  return () => {
    cancelAnimationFrame(id);
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}

/** Mouse-reactive magnetic vector lattice. */
export function startLattice(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx || prefersReducedMotion()) return () => {};

  const spacing = 64;
  const radius = 155;
  const mouse = { x: -9999, y: -9999 };
  let points: { ox: number; oy: number; x: number; y: number; vx: number; vy: number }[] = [];
  let w = 0;
  let h = 0;

  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = [];
    for (let x = spacing / 2; x < w; x += spacing)
      for (let y = spacing / 2; y < h; y += spacing) points.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
  };
  const move = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  };
  const leave = () => {
    mouse.x = mouse.y = -9999;
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", move, { passive: true });
  document.addEventListener("mouseleave", leave);

  const stop = animationLoop(canvas, () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      const dx = mouse.x - p.ox;
      const dy = mouse.y - p.oy;
      const dist = Math.hypot(dx, dy);
      const active = dist < radius;
      const force = active && dist > 0.1 ? (1 - dist / radius) * 22 : 0;
      const tx = force ? p.ox - (dx / dist) * force : p.ox;
      const ty = force ? p.oy - (dy / dist) * force : p.oy;
      p.vx = (p.vx + (tx - p.x) * 0.14) * 0.78;
      p.vy = (p.vy + (ty - p.y) * 0.14) * 0.78;
      p.x += p.vx;
      p.y += p.vy;
      if (active) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(201, 74, 41, ${((1 - dist / radius) * 0.42).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, active ? 2.1 : 1.15, 0, Math.PI * 2);
      ctx.fillStyle = active ? "rgba(15, 42, 74, 0.72)" : "rgba(15, 42, 74, 0.18)";
      ctx.fill();
    }
  });

  return () => {
    stop();
    window.removeEventListener("resize", resize);
    window.removeEventListener("mousemove", move);
    document.removeEventListener("mouseleave", leave);
  };
}

/** Wireframe icosahedron + orbital torus. Three.js is loaded on demand to keep first paint light. */
export function startSculpture(canvas: HTMLCanvasElement): () => void {
  let cancelled = false;
  let cleanup = () => {};

  // Probe first: Three.js logs a console error when WebGL is unavailable.
  const probe = document.createElement("canvas");
  if (!probe.getContext("webgl2")) return () => {};

  void import("three")
    .then((THREE) => {
      if (cancelled) return;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 8.2;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const group = new THREE.Group();
      scene.add(group);
      const geo = new THREE.IcosahedronGeometry(2.25, 1);
      const wireMat = new THREE.MeshBasicMaterial({ color: 0x0f2a4a, wireframe: true, transparent: true, opacity: 0.15 });
      const nodeMat = new THREE.PointsMaterial({ color: 0xc94a29, size: 0.08, transparent: true, opacity: 0.75 });
      const ringGeo = new THREE.TorusGeometry(3.15, 0.013, 12, 96);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x1a6b5c, transparent: true, opacity: 0.24 });
      const wire = new THREE.Mesh(geo, wireMat);
      const nodes = new THREE.Points(geo, nodeMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.8;
      group.add(wire, nodes, ring);

      let tx = 0;
      let ty = 0;
      let lost = false;
      const reduced = prefersReducedMotion();
      const draw = () => {
        if (!lost) renderer.render(scene, camera);
      };
      const resize = () => {
        const w = canvas.clientWidth;
        const h = Math.max(1, canvas.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        group.position.x = w < 1024 ? 0 : 0.75;
        draw();
      };
      const move = (e: MouseEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 0.55;
        ty = (e.clientY / window.innerHeight - 0.5) * 0.55;
      };
      const onLost = (e: Event) => {
        e.preventDefault();
        lost = true;
      };
      const onRestored = () => {
        lost = false;
        draw();
      };
      canvas.addEventListener("webglcontextlost", onLost);
      canvas.addEventListener("webglcontextrestored", onRestored);
      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", move, { passive: true });
      resize();

      const stop = reduced
        ? () => {}
        : animationLoop(canvas, () => {
            wire.rotation.y += 0.0022;
            wire.rotation.x += 0.001;
            nodes.rotation.copy(wire.rotation);
            ring.rotation.z -= 0.0015;
            group.rotation.y += (tx - group.rotation.y) * 0.035;
            group.rotation.x += (ty - group.rotation.x) * 0.035;
            draw();
          });

      cleanup = () => {
        stop();
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", move);
        [geo, wireMat, nodeMat, ringGeo, ringMat, renderer].forEach((r) => r.dispose());
      };
    })
    .catch(() => {
      // Decorative only: the page is complete without the sculpture.
    });

  return () => {
    cancelled = true;
    cleanup();
  };
}
