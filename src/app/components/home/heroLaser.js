import gsap from "gsap";

// Hero intro: a laser beam fires from the last "e" of the wordmark, traces the
// outline of the big X (which then fills in), and the finished X shoots short
// beams at the orbit, where each client logo pops into place. Drawn on a
// canvas laid over the hero; returns a cleanup function.
export function runLaserIntro({ section, canvas, origin, outline, fill, logos }) {
  const g = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let box = section.getBoundingClientRect();
  const fit = () => {
    box = section.getBoundingClientRect();
    canvas.width = box.width * dpr;
    canvas.height = box.height * dpr;
    canvas.style.width = `${box.width}px`;
    canvas.style.height = `${box.height}px`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  fit();

  const total = outline.getTotalLength();
  outline.style.strokeDasharray = `${total}`;
  outline.style.strokeDashoffset = `${total}`;
  gsap.set(fill, { opacity: 0 });
  gsap.set(logos, { opacity: 0, scale: 0.2 });

  // Page coordinates (relative to the hero) of things on screen.
  const rel = (x, y) => ({ x: x - box.left, y: y - box.top });
  const originPt = () => {
    const r = origin.getBoundingClientRect();
    return rel(r.right - r.width * 0.15, r.top + r.height * 0.52);
  };
  const svgPt = (len) => {
    const p = outline.getPointAtLength(len);
    const m = outline.getScreenCTM();
    return rel(m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f);
  };
  const centerOf = (el) => {
    const r = el.getBoundingClientRect();
    return rel(r.left + r.width / 2, r.top + r.height / 2);
  };

  const state = { head: 0, trace: 0, beam: 0, flash: 0 };
  const shots = logos.map(() => ({ t: 0, alpha: 0 }));
  const sparks = [];

  function spark(at, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.4 + Math.random());
      sparks.push({ x: at.x, y: at.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, decay: 0.03 + Math.random() * 0.04 });
    }
  }

  function line(a, b, width, color, blur) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.shadowColor = color;
    g.shadowBlur = blur;
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
  }

  function draw() {
    box = section.getBoundingClientRect();
    g.clearRect(0, 0, box.width, box.height);
    g.lineCap = "round";
    const O = originPt();

    if (state.beam > 0) {
      const start = svgPt(0);
      const T =
        state.head < 1
          ? { x: O.x + (start.x - O.x) * state.head, y: O.y + (start.y - O.y) * state.head }
          : svgPt(total * state.trace);
      g.globalAlpha = state.beam;
      // faint flickering flare beams around the main one
      for (let i = 0; i < 4; i++) {
        const j = (Math.random() - 0.5) * 18;
        const mid = { x: (O.x + T.x) / 2 + j, y: (O.y + T.y) / 2 - j };
        g.globalAlpha = state.beam * (0.12 + Math.random() * 0.12);
        g.strokeStyle = "#ff6b5e";
        g.lineWidth = 1 + Math.random() * 2;
        g.shadowBlur = 12;
        g.shadowColor = "#ff4d3d";
        g.beginPath();
        g.moveTo(O.x, O.y);
        g.quadraticCurveTo(mid.x, mid.y, T.x, T.y);
        g.stroke();
      }
      g.globalAlpha = state.beam;
      line(O, T, 16, "rgba(214,40,40,.25)", 40); // outer glow
      line(O, T, 5, "#ff4d3d", 22); // red beam
      line(O, T, 1.8, "#ffffff", 10); // white-hot core
      // glow at the muzzle and at the hit point
      for (const [p, r] of [
        [O, 16],
        [T, 26],
      ]) {
        const grad = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, "rgba(255,255,255,.95)");
        grad.addColorStop(0.35, "rgba(255,77,61,.6)");
        grad.addColorStop(1, "rgba(255,77,61,0)");
        g.shadowBlur = 0;
        g.fillStyle = grad;
        g.beginPath();
        g.arc(p.x, p.y, r, 0, Math.PI * 2);
        g.fill();
      }
      if (state.head >= 1 && state.trace < 1) spark(T, 3, 3.2);
    }

    // shots from the finished X to the logos
    const Xc = centerOf(fill);
    shots.forEach((s, i) => {
      if (s.alpha <= 0) return;
      const L = centerOf(logos[i]);
      const head = { x: Xc.x + (L.x - Xc.x) * s.t, y: Xc.y + (L.y - Xc.y) * s.t };
      const tail = { x: Xc.x + (L.x - Xc.x) * Math.max(0, s.t - 0.45), y: Xc.y + (L.y - Xc.y) * Math.max(0, s.t - 0.45) };
      g.globalAlpha = s.alpha;
      line(tail, head, 6, "rgba(214,40,40,.3)", 24);
      line(tail, head, 2.2, "#ff4d3d", 14);
      line(tail, head, 1, "#fff", 6);
    });

    // big white flash when the X completes
    if (state.flash > 0) {
      const grad = g.createRadialGradient(Xc.x, Xc.y, 0, Xc.x, Xc.y, 260);
      grad.addColorStop(0, `rgba(255,255,255,${0.85 * state.flash})`);
      grad.addColorStop(0.4, `rgba(255,77,61,${0.25 * state.flash})`);
      grad.addColorStop(1, "rgba(255,77,61,0)");
      g.globalAlpha = 1;
      g.shadowBlur = 0;
      g.fillStyle = grad;
      g.beginPath();
      g.arc(Xc.x, Xc.y, 260, 0, Math.PI * 2);
      g.fill();
    }

    // sparks
    g.shadowBlur = 8;
    g.shadowColor = "#ff4d3d";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.12;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      g.globalAlpha = s.life;
      g.strokeStyle = s.life > 0.6 ? "#fff" : "#ff6b5e";
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(s.x, s.y);
      g.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2);
      g.stroke();
    }
    g.globalAlpha = 1;
    g.shadowBlur = 0;
  }

  gsap.ticker.add(draw);
  window.addEventListener("resize", fit);

  const tl = gsap.timeline({ delay: 0.9 });
  tl.set(state, { beam: 1 })
    .to(state, { head: 1, duration: 0.28, ease: "power2.in" })
    .call(() => spark(svgPt(0), 26, 5))
    .to(state, {
      trace: 1,
      duration: 1.9,
      ease: "power1.inOut",
      onUpdate: () => {
        outline.style.strokeDashoffset = `${total * (1 - state.trace)}`;
      },
    })
    .to(state, { beam: 0, duration: 0.25 })
    .to(fill, { opacity: 1, duration: 0.35, ease: "power2.out" }, "<")
    .fromTo(state, { flash: 1 }, { flash: 0, duration: 0.7, ease: "power2.out" }, "<")
    .addLabel("shoot");
  logos.forEach((logo, i) => {
    const at = `shoot+=${i * 0.09}`;
    tl.set(shots[i], { alpha: 1, t: 0 }, at)
      .to(shots[i], { t: 1, duration: 0.24, ease: "power2.in" }, at)
      .call(() => spark(centerOf(logo), 14, 3), null, `${at}+0.24`)
      .to(logo, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.2)" }, `${at}+0.22`)
      .to(shots[i], { alpha: 0, duration: 0.25 }, `${at}+0.24`);
  });
  tl.call(() => {
    // let the last sparks fall, then stop drawing
    gsap.delayedCall(1, () => {
      gsap.ticker.remove(draw);
      g.clearRect(0, 0, box.width, box.height);
    });
  });

  return () => {
    tl.kill();
    gsap.ticker.remove(draw);
    window.removeEventListener("resize", fit);
    outline.style.strokeDashoffset = "0";
    gsap.set(fill, { opacity: 1 });
    gsap.set(logos, { opacity: 1, scale: 1 });
  };
}
