/* =========================================================
   Live Neural Network Lab
   A small multi-layer perceptron written from scratch: forward pass,
   backpropagation with binary cross-entropy, and the Adam optimiser.
   It trains in the browser while every weight is drawn live, and the
   visitor can click any connection to tune its weight by hand.
   ========================================================= */
(() => {
  const root = document.getElementById("lab-root");
  if (!root) return;

  /* ---------------- Maths helpers ---------------- */
  const ACT = {
    tanh: { f: Math.tanh, d: (a) => 1 - a * a, norm: (a) => a },
    relu: { f: (z) => (z > 0 ? z : 0.01 * z), d: (a) => (a > 0 ? 1 : 0.01), norm: (a) => Math.max(-1, Math.min(1, a)) },
    sigmoid: { f: (z) => 1 / (1 + Math.exp(-z)), d: (a) => a * (1 - a), norm: (a) => 2 * a - 1 },
  };
  const sigmoid = (z) => 1 / (1 + Math.exp(-z));
  const gauss = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random());

  class MLP {
    constructor(sizes, activation) {
      this.sizes = sizes;
      this.act = ACT[activation];
      this.W = []; this.b = [];
      this.mW = []; this.vW = []; this.mb = []; this.vb = [];
      this.t = 0;
      const gain = activation === "relu" ? 1.4 : 1;
      for (let l = 0; l < sizes.length - 1; l++) {
        const nin = sizes[l], nout = sizes[l + 1], lim = gain * Math.sqrt(6 / (nin + nout));
        this.W.push(Array.from({ length: nout }, () => Array.from({ length: nin }, () => (Math.random() * 2 - 1) * lim)));
        this.b.push(new Array(nout).fill(0));
        this.mW.push(Array.from({ length: nout }, () => new Array(nin).fill(0)));
        this.vW.push(Array.from({ length: nout }, () => new Array(nin).fill(0)));
        this.mb.push(new Array(nout).fill(0));
        this.vb.push(new Array(nout).fill(0));
      }
    }

    get paramCount() {
      return this.W.reduce((s, w, l) => s + w.length * w[0].length + this.b[l].length, 0);
    }

    /** Returns the activations of every layer for one input. */
    forward(x) {
      const acts = [x];
      const L = this.W.length;
      for (let l = 0; l < L; l++) {
        const a = acts[l], W = this.W[l], b = this.b[l], out = new Array(W.length);
        for (let j = 0; j < W.length; j++) {
          let z = b[j];
          for (let i = 0; i < a.length; i++) z += W[j][i] * a[i];
          out[j] = l === L - 1 ? sigmoid(z) : this.act.f(z);
        }
        acts.push(out);
      }
      return acts;
    }

    /** One epoch of full-batch gradient descent with Adam. Returns mean loss. */
    train(data, lr) {
      const L = this.W.length;
      const gW = this.W.map((w) => w.map((r) => new Array(r.length).fill(0)));
      const gb = this.b.map((b) => new Array(b.length).fill(0));
      let loss = 0;
      for (const p of data) {
        const acts = this.forward([p.x, p.y]);
        const out = acts[L][0];
        loss += -(p.label * Math.log(out + 1e-9) + (1 - p.label) * Math.log(1 - out + 1e-9));
        let delta = [out - p.label];                       // dLoss/dz for sigmoid + BCE
        for (let l = L - 1; l >= 0; l--) {
          const a = acts[l], W = this.W[l];
          for (let j = 0; j < delta.length; j++) {
            gb[l][j] += delta[j];
            for (let i = 0; i < a.length; i++) gW[l][j][i] += delta[j] * a[i];
          }
          if (l > 0) {
            const prev = new Array(a.length).fill(0);
            for (let i = 0; i < a.length; i++) {
              let s = 0;
              for (let j = 0; j < delta.length; j++) s += W[j][i] * delta[j];
              prev[i] = s * this.act.d(a[i]);
            }
            delta = prev;
          }
        }
      }
      // Adam update
      const n = data.length, b1 = 0.9, b2 = 0.999, eps = 1e-8;
      this.t++;
      const c1 = 1 - b1 ** this.t, c2 = 1 - b2 ** this.t;
      const step = (val, g, m, v, k, idx) => {
        m[idx] = b1 * m[idx] + (1 - b1) * g;
        v[idx] = b2 * v[idx] + (1 - b2) * g * g;
        return val - (lr * (m[idx] / c1)) / (Math.sqrt(v[idx] / c2) + eps);
      };
      for (let l = 0; l < L; l++) {
        for (let j = 0; j < this.W[l].length; j++) {
          for (let i = 0; i < this.W[l][j].length; i++) this.W[l][j][i] = step(this.W[l][j][i], gW[l][j][i] / n, this.mW[l][j], this.vW[l][j], 0, i);
          this.b[l][j] = step(this.b[l][j], gb[l][j] / n, this.mb[l], this.vb[l], 0, j);
        }
      }
      return loss / n;
    }

    evaluate(data) {
      let loss = 0, correct = 0;
      for (const p of data) {
        const out = this.forward([p.x, p.y])[this.W.length][0];
        loss += -(p.label * Math.log(out + 1e-9) + (1 - p.label) * Math.log(1 - out + 1e-9));
        if ((out > 0.5 ? 1 : 0) === p.label) correct++;
      }
      return { loss: loss / data.length, acc: correct / data.length };
    }
  }

  /* ---------------- Datasets (x, y in roughly [-1, 1]) ---------------- */
  const N = 240;
  const DATASETS = {
    circles(nz) {
      return Array.from({ length: N }, (_, k) => {
        const inner = k % 2 === 0, a = Math.random() * Math.PI * 2;
        const r = inner ? Math.random() * 0.42 : 0.62 + Math.random() * 0.3;
        return { x: r * Math.cos(a) + gauss() * nz, y: r * Math.sin(a) + gauss() * nz, label: inner ? 1 : 0 };
      });
    },
    xor(nz) {
      return Array.from({ length: N }, () => {
        let x = Math.random() * 1.8 - 0.9, y = Math.random() * 1.8 - 0.9;
        x += x > 0 ? 0.06 : -0.06; y += y > 0 ? 0.06 : -0.06;
        return { x: x + gauss() * nz, y: y + gauss() * nz, label: x * y > 0 ? 1 : 0 };
      });
    },
    moons(nz) {
      return Array.from({ length: N }, (_, k) => {
        const t = Math.random() * Math.PI, upper = k % 2 === 0;
        const X = upper ? Math.cos(t) : 1 - Math.cos(t), Y = upper ? Math.sin(t) : 0.5 - Math.sin(t);
        return { x: (X - 0.5) / 1.6 + gauss() * nz, y: (Y - 0.25) / 1.6 + gauss() * nz, label: upper ? 1 : 0 };
      });
    },
    spiral(nz) {
      const half = N / 2, pts = [];
      for (let i = 0; i < half; i++) {
        const r = (i / half) * 0.9 + 0.06, t = (1.25 * i / half) * Math.PI * 2;
        for (const [sign, label] of [[1, 1], [-1, 0]])
          pts.push({ x: sign * r * Math.sin(t) + gauss() * nz * 0.5, y: sign * r * Math.cos(t) + gauss() * nz * 0.5, label });
      }
      return pts;
    },
  };

  /* ---------------- State ---------------- */
  const LRS = [0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1];
  const state = { ds: "circles", layers: 2, neurons: 6, lrIdx: 3, act: "tanh", noise: 0.1, playing: true, epoch: 0, history: [], selected: null, hover: null, visible: false };
  let data = [], net;

  const $ = (id) => document.getElementById(id);
  const boundary = $("boundary"), bctx = boundary.getContext("2d");
  const netCanvas = $("net"), nctx = netCanvas.getContext("2d");
  const lossCanvas = $("loss-chart"), lctx = lossCanvas.getContext("2d");
  // Draw at 2x for sharp lines on high-DPI screens; all maths uses the logical size.
  const SCALE = 2;
  const SIZE = new Map();
  for (const [c, ctx] of [[boundary, bctx], [netCanvas, nctx], [lossCanvas, lctx]]) {
    SIZE.set(c, { w: c.width, h: c.height });
    c.width *= SCALE; c.height *= SCALE;
    ctx.scale(SCALE, SCALE);
  }

  const DOMAIN = 1.25, G = 40;
  const grid = [];
  for (let gy = 0; gy < G; gy++)
    for (let gx = 0; gx < G; gx++)
      grid.push([((gx + 0.5) / G) * 2 * DOMAIN - DOMAIN, DOMAIN - ((gy + 0.5) / G) * 2 * DOMAIN]);

  const CYAN = [255, 106, 61], PINK = [143, 178, 201], BG = [14, 15, 19]; // orange = class 1 / positive, blue = class 0 / negative
  function colorFor(v, out, o) {            // v in [-1, 1]: positive = orange, negative = blue
    const c = v >= 0 ? CYAN : PINK, k = Math.min(1, Math.abs(v)) * 0.6;
    out[o] = BG[0] + (c[0] - BG[0]) * k; out[o + 1] = BG[1] + (c[1] - BG[1]) * k; out[o + 2] = BG[2] + (c[2] - BG[2]) * k; out[o + 3] = 255;
  }

  // Off-screen canvases: one for the big boundary plot, one per neuron thumbnail.
  const makeOff = () => { const c = document.createElement("canvas"); c.width = c.height = G; return c; };
  const bigOff = makeOff();
  let thumbs = [];

  function build() {
    const sizes = [2, ...Array(state.layers).fill(state.neurons), 1];
    net = new MLP(sizes, state.act);
    thumbs = sizes.map((n) => Array.from({ length: n }, makeOff));
    state.epoch = 0; state.history = []; state.selected = null;
    updateTuner();
    $("m-params").textContent = net.paramCount;
    render();
  }
  function newData() { data = DATASETS[state.ds](state.noise); }

  /* ---------------- Rendering ---------------- */
  function renderMaps() {
    const L = net.sizes.length;
    const images = net.sizes.map((n) => Array.from({ length: n }, () => new ImageData(G, G)));
    for (let k = 0; k < grid.length; k++) {
      const acts = net.forward(grid[k]), o = k * 4;
      for (let l = 0; l < L; l++)
        for (let j = 0; j < acts[l].length; j++) {
          const a = acts[l][j];
          const v = l === 0 ? a / DOMAIN : l === L - 1 ? 2 * a - 1 : net.act.norm(a);
          colorFor(v, images[l][j].data, o);
        }
    }
    images.forEach((layer, l) => layer.forEach((img, j) => thumbs[l][j].getContext("2d").putImageData(img, 0, 0)));
    bigOff.getContext("2d").putImageData(images[L - 1][0], 0, 0);
  }

  function renderBoundary() {
    const S = SIZE.get(boundary).w;
    bctx.imageSmoothingEnabled = true;
    bctx.drawImage(bigOff, 0, 0, S, S);
    // axes
    bctx.strokeStyle = "rgba(236,230,217,.10)"; bctx.lineWidth = 1;
    bctx.beginPath(); bctx.moveTo(S / 2, 0); bctx.lineTo(S / 2, S); bctx.moveTo(0, S / 2); bctx.lineTo(S, S / 2); bctx.stroke();
    for (const p of data) {
      const px = ((p.x + DOMAIN) / (2 * DOMAIN)) * S, py = ((DOMAIN - p.y) / (2 * DOMAIN)) * S;
      bctx.beginPath(); bctx.arc(px, py, 3.6, 0, Math.PI * 2);
      bctx.fillStyle = p.label ? "#ff6a3d" : "#8fb2c9"; bctx.fill();
      bctx.lineWidth = 1.4; bctx.strokeStyle = "#0e0f13"; bctx.stroke();
    }
  }

  let edges = [];
  function layout() {
    const { w: W, h: H } = SIZE.get(netCanvas), L = net.sizes.length;
    const box = Math.min(34, (H - 60) / Math.max(...net.sizes) - 8);
    return net.sizes.map((n, l) => {
      const x = 46 + (l * (W - 92 - box)) / (L - 1);
      const gap = Math.min(box + 12, (H - 50) / n);
      const top = 34 + (H - 34 - n * gap) / 2;
      return Array.from({ length: n }, (_, j) => ({ x, y: top + j * gap + (gap - box) / 2, s: box }));
    });
  }

  function renderNet(t) {
    const { w: W, h: H } = SIZE.get(netCanvas), pos = layout(), L = net.sizes.length;
    nctx.clearRect(0, 0, W, H);
    edges = [];
    for (let l = 0; l < L - 1; l++)
      for (let j = 0; j < net.sizes[l + 1]; j++)
        for (let i = 0; i < net.sizes[l]; i++) {
          const a = pos[l][i], b = pos[l + 1][j], w = net.W[l][j][i];
          const e = { l, j, i, x1: a.x + a.s, y1: a.y + a.s / 2, x2: b.x, y2: b.y + b.s / 2 };
          edges.push(e);
          const sel = state.selected && state.selected.l === l && state.selected.j === j && state.selected.i === i;
          const hov = state.hover && state.hover.l === l && state.hover.j === j && state.hover.i === i;
          nctx.lineWidth = sel ? 4 : Math.max(0.5, Math.min(6, Math.abs(w) * 1.6));
          nctx.strokeStyle = sel ? "#ece6d9" : w >= 0 ? `rgba(255,106,61,${0.2 + Math.min(0.7, Math.abs(w) / 2.5)})` : `rgba(143,178,201,${0.2 + Math.min(0.7, Math.abs(w) / 2.5)})`;
          if (hov && !sel) nctx.strokeStyle = "#ece6d9";
          nctx.setLineDash([]);
          nctx.beginPath(); nctx.moveTo(e.x1, e.y1); nctx.lineTo(e.x2, e.y2); nctx.stroke();
          if (state.playing && Math.abs(w) > 0.4) {   // moving "signal" dashes
            nctx.setLineDash([2, 14]); nctx.lineDashOffset = -t * 0.04;
            nctx.strokeStyle = "rgba(236,230,217,.45)"; nctx.lineWidth = 1;
            nctx.beginPath(); nctx.moveTo(e.x1, e.y1); nctx.lineTo(e.x2, e.y2); nctx.stroke();
          }
        }
    nctx.setLineDash([]);
    nctx.font = "11px IBM Plex Mono, monospace"; nctx.textAlign = "center"; nctx.fillStyle = "#9a958b";
    pos.forEach((layer, l) => {
      const label = l === 0 ? "input" : l === L - 1 ? "output" : `hidden ${l}`;
      nctx.fillText(label, layer[0].x + layer[0].s / 2, 18);
      layer.forEach((p, j) => {
        nctx.save();
        nctx.beginPath(); nctx.roundRect(p.x, p.y, p.s, p.s, 3); nctx.clip();
        nctx.imageSmoothingEnabled = true;
        nctx.drawImage(thumbs[l][j], p.x, p.y, p.s, p.s);
        nctx.restore();
        nctx.strokeStyle = l === L - 1 ? "#ece6d9" : "rgba(236,230,217,.3)"; nctx.lineWidth = 1;
        nctx.beginPath(); nctx.roundRect(p.x, p.y, p.s, p.s, 3); nctx.stroke();
      });
    });
    nctx.fillStyle = "#ece6d9"; nctx.textAlign = "right";
    nctx.fillText("x₁", pos[0][0].x - 6, pos[0][0].y + pos[0][0].s / 2 + 4);
    nctx.fillText("x₂", pos[0][1].x - 6, pos[0][1].y + pos[0][1].s / 2 + 4);
    const o = pos[L - 1][0];
    nctx.textAlign = "left"; nctx.fillText("ŷ", o.x + o.s + 6, o.y + o.s / 2 + 4);
  }

  function renderLoss() {
    const { w: W, h: H } = SIZE.get(lossCanvas), h = state.history;
    lctx.clearRect(0, 0, W, H);
    lctx.font = "10px IBM Plex Mono, monospace"; lctx.fillStyle = "#9a958b"; lctx.textAlign = "left";
    lctx.fillText("loss over time", 8, 14);
    if (h.length < 2) return;
    const max = Math.max(...h, 0.1);
    lctx.beginPath();
    h.forEach((v, k) => {
      const x = 6 + (k / (h.length - 1)) * (W - 12), y = H - 6 - (v / max) * (H - 24);
      k ? lctx.lineTo(x, y) : lctx.moveTo(x, y);
    });
    lctx.strokeStyle = "#ff6a3d"; lctx.lineWidth = 1.5; lctx.stroke();
    lctx.lineTo(W - 6, H - 6); lctx.lineTo(6, H - 6); lctx.closePath();
    const g = lctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(255,106,61,.18)"); g.addColorStop(1, "rgba(255,106,61,0)");
    lctx.fillStyle = g; lctx.fill();
  }

  function renderMetrics() {
    const { loss, acc } = net.evaluate(data);
    $("m-epoch").textContent = state.epoch.toLocaleString();
    $("m-loss").textContent = loss.toFixed(3);
    $("m-acc").textContent = (acc * 100).toFixed(1) + "%";
    return loss;
  }

  function render(t = performance.now()) {
    renderMaps(); renderBoundary(); renderNet(t); renderLoss(); renderMetrics();
  }

  /* ---------------- Training loop ---------------- */
  function trainEpoch() {
    net.train(data, LRS[state.lrIdx]);
    state.epoch++;
    if (state.epoch % 2 === 0) {
      state.history.push(net.evaluate(data).loss);
      if (state.history.length > 300) state.history.shift();
    }
  }
  function loop(t) {
    if (state.visible) {
      if (state.playing) for (let k = 0; k < 3; k++) trainEpoch();
      render(t);
    }
    requestAnimationFrame(loop);
  }

  /* ---------------- Weight tuner ---------------- */
  const tuner = $("tuner"), tRange = $("tuner-range");
  function updateTuner() {
    const s = state.selected;
    tuner.classList.toggle("on", !!s);
    tRange.disabled = !s;
    if (!s) { $("tuner-label").textContent = "👆 Click a connection to tune it"; $("tuner-val").textContent = ""; return; }
    const L = net.sizes.length;
    const name = (l, k) => (l === 0 ? `x${k + 1}` : l === L - 1 ? "output" : `h${l}.${k + 1}`);
    $("tuner-label").textContent = `Weight ${name(s.l, s.i)} → ${name(s.l + 1, s.j)}`;
    const w = net.W[s.l][s.j][s.i];
    tRange.value = Math.max(-4, Math.min(4, w));
    $("tuner-val").textContent = w.toFixed(2);
  }
  function edgeAt(evt) {
    const r = netCanvas.getBoundingClientRect();
    const x = ((evt.clientX - r.left) / r.width) * SIZE.get(netCanvas).w, y = ((evt.clientY - r.top) / r.height) * SIZE.get(netCanvas).h;
    let best = null, bestD = 7;
    for (const e of edges) {
      const dx = e.x2 - e.x1, dy = e.y2 - e.y1;
      const k = Math.max(0, Math.min(1, ((x - e.x1) * dx + (y - e.y1) * dy) / (dx * dx + dy * dy)));
      const d = Math.hypot(x - (e.x1 + k * dx), y - (e.y1 + k * dy));
      if (d < bestD) { bestD = d; best = e; }
    }
    return best;
  }
  netCanvas.addEventListener("mousemove", (e) => { state.hover = edgeAt(e); netCanvas.style.cursor = state.hover ? "pointer" : "default"; if (!state.playing) renderNet(performance.now()); });
  netCanvas.addEventListener("mouseleave", () => { state.hover = null; });
  netCanvas.addEventListener("click", (e) => {
    state.selected = edgeAt(e);
    if (state.selected) setPlaying(false);
    updateTuner(); render();
  });
  tRange.addEventListener("input", () => {
    const s = state.selected; if (!s) return;
    net.W[s.l][s.j][s.i] = +tRange.value;
    $("tuner-val").textContent = (+tRange.value).toFixed(2);
    render();
  });

  /* ---------------- Controls ---------------- */
  const playBtn = $("play");
  function setPlaying(p) { state.playing = p; playBtn.textContent = p ? "❚❚ Pause" : "▶ Train"; }
  playBtn.addEventListener("click", () => setPlaying(!state.playing));
  $("step").addEventListener("click", () => { setPlaying(false); trainEpoch(); updateTuner(); render(); });
  $("reset").addEventListener("click", () => { build(); setPlaying(true); });

  function segment(containerId, key, attr, after) {
    $(containerId).addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $(containerId).querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      state[key] = b.dataset[attr]; after();
    });
  }
  segment("ds-buttons", "ds", "ds", () => {
    // The spiral needs a deeper network to be learned reliably, so upgrade it automatically.
    if (state.ds === "spiral" && (state.layers < 3 || state.neurons < 8)) {
      state.layers = 3; state.neurons = 8;
      $("layers").value = 3; $("layers-out").textContent = 3;
      $("neurons").value = 8; $("neurons-out").textContent = 8;
    }
    newData(); build(); setPlaying(true);
  });
  segment("act-buttons", "act", "act", () => { build(); setPlaying(true); });

  const bindRange = (id, fn) => { const el = $(id); el.addEventListener("input", () => fn(+el.value)); fn(+el.value); };
  bindRange("layers", (v) => { $("layers-out").textContent = v; if (state.layers !== v) { state.layers = v; build(); } });
  bindRange("neurons", (v) => { $("neurons-out").textContent = v; if (state.neurons !== v) { state.neurons = v; build(); } });
  bindRange("lr", (v) => { state.lrIdx = v; $("lr-out").textContent = LRS[v]; });
  bindRange("noise", (v) => { $("noise-out").textContent = v + "%"; const nz = v / 100; if (state.noise !== nz) { state.noise = nz; newData(); render(); } });

  // Add your own points: click = cyan class, shift-click / right-click = pink class
  function addPoint(e, label) {
    const r = boundary.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 * DOMAIN - DOMAIN, y = DOMAIN - ((e.clientY - r.top) / r.height) * 2 * DOMAIN;
    data.push({ x, y, label });
    render();
  }
  boundary.addEventListener("click", (e) => addPoint(e, e.shiftKey ? 0 : 1));
  boundary.addEventListener("contextmenu", (e) => { e.preventDefault(); addPoint(e, 0); });

  // Only train while the lab is on screen (saves battery).
  new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; }, { threshold: 0.05 }).observe(root);

  newData();
  build();
  requestAnimationFrame(loop);

  window.NN_LAB = { state, get net() { return net; }, get data() { return data; }, get edges() { return edges; }, size: SIZE.get(netCanvas) }; // handy for debugging
})();
