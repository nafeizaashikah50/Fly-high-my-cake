/* Globe 3D sederhana (proyeksi orthographic) dengan pin kue di atas negaranya. */
import { LAND } from "./land.js";
import { cakeArt, flagArt } from "./art.js";

const D = Math.PI / 180;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

export function createGlobe({ canvas, stage, cakes, onSelect }) {
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0;
  let H = 0;
  let R = 0;
  let cx = 0;
  let cy = 0;

  let lon = 112;
  let lat = 12;
  let zoom = 1;
  let zoomTarget = 1;
  let vLon = 0;
  let vLat = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  let target = null;
  let idleAt = 0;
  let hovering = false;
  let running = false;
  let rafId = 0;
  let prevTime = 0;
  let hintHidden = false;

  const pins = cakes.map((cake) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "pin";
    el.setAttribute("aria-label", `${cake.name} dari ${cake.country}, ${rupiah(cake.price)}`);
    el.innerHTML = `<span class="pin__body">
        <span class="pin__tag">${flagArt(cake.flag, 16)}${cake.name}</span>
        <span class="pin__cake">${cakeArt(cake, 32)}</span>
      </span>`;
    el.addEventListener("click", () => {
      setActive(cake.id);
      onSelect(cake);
    });
    stage.appendChild(el);
    return { cake, el };
  });

  function setActive(id) {
    for (const pin of pins) pin.el.classList.toggle("is-active", pin.cake.id === id);
  }

  function project(la, lo) {
    const f = la * D;
    const l = (lo - lon) * D;
    const p = lat * D;
    const c = Math.cos(f);
    const x = c * Math.sin(l);
    const y = Math.cos(p) * Math.sin(f) - Math.sin(p) * c * Math.cos(l);
    const z = Math.sin(p) * Math.sin(f) + Math.cos(p) * c * Math.cos(l);
    return { x, y, z };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2;
    cy = H / 2;
    if (!running) draw();
  }

  function drawGraticule() {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    ctx.lineWidth = 1;

    for (let la = -60; la <= 60; la += 30) {
      ctx.beginPath();
      let on = false;
      for (let lo = -180; lo <= 180; lo += 5) {
        const p = project(la, lo);
        if (p.z > 0.02) {
          const x = cx + R * p.x;
          const y = cy - R * p.y;
          if (on) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          on = true;
        } else {
          on = false;
        }
      }
      ctx.stroke();
    }

    for (let lo = -180; lo < 180; lo += 30) {
      ctx.beginPath();
      let on = false;
      for (let la = -90; la <= 90; la += 5) {
        const p = project(la, lo);
        if (p.z > 0.02) {
          const x = cx + R * p.x;
          const y = cy - R * p.y;
          if (on) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          on = true;
        } else {
          on = false;
        }
      }
      ctx.stroke();
    }
  }

  function drawLand() {
    ctx.fillStyle = "#aee3b6";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";

    for (const poly of LAND) {
      let visible = 0;
      for (const [la, lo] of poly) {
        if (project(la, lo).z > 0.02) visible++;
      }
      if (!visible) continue;

      ctx.beginPath();
      poly.forEach(([la, lo], i) => {
        const p = project(la, lo);
        let x = p.x;
        let y = p.y;
        if (p.z <= 0.02) {
          const n = Math.hypot(x, y) || 1;
          x /= n;
          y /= n;
        }
        const sx = cx + R * x;
        const sy = cy - R * y;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function draw() {
    if (!W || !H) return;
    R = Math.min(W, H) * 0.42 * zoom;
    cx = W / 2;
    cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // aura pastel di sekeliling bumi
    const aura = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.24);
    aura.addColorStop(0, "rgba(255, 198, 217, 0.55)");
    aura.addColorStop(0.5, "rgba(199, 231, 255, 0.4)");
    aura.addColorStop(1, "rgba(199, 231, 255, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
    ctx.fillStyle = aura;
    ctx.fill();

    // samudra
    const ocean = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.12, cx, cy, R * 1.02);
    ocean.addColorStop(0, "#eaf9ff");
    ocean.addColorStop(0.45, "#b4e1ff");
    ocean.addColorStop(1, "#67b2e2");
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = ocean;
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    drawGraticule();
    drawLand();

    // cahaya + bayangan supaya terasa bulat
    const shade = ctx.createRadialGradient(
      cx - R * 0.38,
      cy - R * 0.42,
      R * 0.18,
      cx + R * 0.08,
      cy + R * 0.12,
      R * 1.12
    );
    shade.addColorStop(0, "rgba(255, 255, 255, 0.4)");
    shade.addColorStop(0.42, "rgba(255, 255, 255, 0)");
    shade.addColorStop(1, "rgba(96, 62, 80, 0.3)");
    ctx.fillStyle = shade;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // posisi pin, dengan sedikit penyebaran supaya pin bertetangga tidak bertumpuk
    const placed = [];
    for (const { cake, el } of pins) {
      const p = project(cake.lat, cake.lon);
      if (p.z <= 0.14) {
        el.classList.remove("is-visible");
        el.style.visibility = "hidden";
        continue;
      }
      const x = cx + R * p.x;
      const y = cy - R * p.y;
      placed.push({ el, x, y, ox: x, oy: y, z: p.z, scale: 0.86 + Math.min(0.3, p.z * 0.3) });
    }

    const minDist = 48;
    for (let iter = 0; iter < 18; iter++) {
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i];
          const b = placed[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < minDist) {
            const push = ((minDist - dist) / dist) * 0.35;
            a.x -= dx * push;
            a.y -= dy * push;
            b.x += dx * push;
            b.y += dy * push;
          }
        }
      }
    }

    for (const pin of placed) {
      const dx = pin.x - pin.ox;
      const dy = pin.y - pin.oy;
      const dist = Math.hypot(dx, dy);
      const k = dist > 34 ? 34 / dist : 1;
      const px = clamp(pin.ox + dx * k, 26, W - 26);
      const py = clamp(pin.oy + dy * k, 46, H - 24);
      pin.el.style.transform = `translate(${px}px, ${py}px) scale(${pin.scale})`;
      pin.el.style.zIndex = String(10 + Math.round(pin.z * 10));
      pin.el.style.visibility = "visible";
      pin.el.classList.add("is-visible");
    }
  }

  function shortestDelta(from, to) {
    return ((((to - from) % 360) + 540) % 360) - 180;
  }

  function frame(now) {
    const dt = Math.min(48, now - prevTime || 16);
    prevTime = now;

    if (target) {
      const dLon = shortestDelta(lon, target.lon);
      const k = 1 - Math.exp(-dt / 260);
      lon += dLon * k;
      lat += (target.lat - lat) * k;
      zoomTarget = Math.max(zoomTarget, 1.08);
      if (Math.abs(dLon) < 0.4 && Math.abs(target.lat - lat) < 0.4) {
        lon = target.lon;
        lat = target.lat;
        target = null;
      }
    } else if (!dragging) {
      if (Math.abs(vLon) > 0.02 || Math.abs(vLat) > 0.02) {
        lon += vLon * dt * 0.055;
        lat = clamp(lat + vLat * dt * 0.045, -68, 68);
        const damp = Math.pow(0.94, dt / 16);
        vLon *= damp;
        vLat *= damp;
      } else if (!reduceMotion && !hovering && now - idleAt > 2600 && !document.hidden) {
        lon += dt * 0.0042;
      }
    }

    lon = ((lon % 360) + 360) % 360;
    zoom += (zoomTarget - zoom) * Math.min(1, dt / 170);
    draw();
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    prevTime = performance.now();
    idleAt = prevTime;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    const hint = document.getElementById("stageHint");
    if (hint) hint.classList.add("is-hidden");
  }

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".pin, .stage__zoom, .stage__spin")) return;
    dragging = true;
    stage.classList.add("is-dragging");
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = performance.now();
    vLon = 0;
    vLat = 0;
    target = null;
    idleAt = performance.now();
    hideHint();
    try {
      stage.setPointerCapture(e.pointerId);
    } catch {
      /* abaikan browser lama */
    }
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const now = performance.now();
    const k = 0.34 / zoom;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lon -= dx * k;
    lat = clamp(lat + dy * k * 0.9, -68, 68);
    const dt = Math.max(8, now - lastT);
    vLon = (-dx * k * 16) / dt;
    vLat = ((dy * k * 16) / dt) * 0.8;
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = now;
    idleAt = now;
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    idleAt = performance.now();
  }
  stage.addEventListener("pointerenter", () => {
    hovering = true;
  });
  stage.addEventListener("pointerleave", () => {
    hovering = false;
    idleAt = performance.now();
  });
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", (e) => {
    if (dragging && e.buttons === 0) endDrag();
  });

  stage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoomTarget = clamp(zoomTarget * (e.deltaY < 0 ? 1.12 : 0.9), 0.85, 2.6);
      idleAt = performance.now();
    },
    { passive: false }
  );

  document.getElementById("zoomIn")?.addEventListener("click", () => {
    zoomTarget = clamp(zoomTarget * 1.22, 0.85, 2.6);
  });
  document.getElementById("zoomOut")?.addEventListener("click", () => {
    zoomTarget = clamp(zoomTarget / 1.22, 0.85, 2.6);
  });
  document.getElementById("spinLeft")?.addEventListener("click", () => {
    target = null;
    vLon = 0;
    vLat = 0;
    lon -= 28;
    idleAt = performance.now();
    hideHint();
  });
  document.getElementById("spinRight")?.addEventListener("click", () => {
    target = null;
    vLon = 0;
    vLat = 0;
    lon += 28;
    idleAt = performance.now();
    hideHint();
  });

  function focusCake(cake) {
    setActive(cake.id);
    target = { lat: clamp(cake.lat * 0.7, -32, 46), lon: cake.lon };
    zoomTarget = Math.max(1.05, zoomTarget);
    idleAt = performance.now();
    hideHint();
  }

  function clearActive() {
    setActive(null);
  }

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(stage);
  }
  window.addEventListener("resize", resize);

  resize();
  return { start, stop, focusCake, clearActive, resize };
}
