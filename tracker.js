/* The "Rotation tracker" tab: follow one player through all six rotations. */
(function () {
"use strict";
const V = window.VB;
const M = V.M;
const $ = id => document.getElementById(id);

const { PLAYERS, ZONE_NAME, LINEUP, BASE, RECEIVE, PASSERS, SERVE_SPOT, ZONE_RECT } = V;
const { zoneOf, isFront, playZone } = V;

const lane = x => (x < 3.2 ? "left" : x > 5.8 ? "right" : "middle");

/* ---------- what each player is doing ---------- */
function receiveJob(p, r) {
  const f = isFront(zoneOf(p, r)), x = RECEIVE[r][p.id][0];
  if (PASSERS[r].includes(p.id))
    return { short: `Pass, ${lane(x)} lane`, long: `You're one of the three passers. Take the ${lane(x)} lane and call the ball early.` };
  if (p.role === "S") return f
    ? { short: "At the net, set from there", long: "You're front row, so you're already near the target. Stay at the net and wait for the pass." }
    : { short: "Hide, then run to the target", long: "Stand out of the passers' way. The moment the serve is hit, run to the target (right of centre at the net)." };
  if (p.role === "OPP") return f
    ? { short: "Hide at the net", long: "You don't pass. Stand close to the net so you can open up and hit from the right." }
    : { short: "Hide, don't pass", long: "You don't pass here. Stay out of the passers' lanes, then get ready for a back-row attack." };
  if (p.role === "MB")
    return { short: "Hide at the net", long: "You don't pass. Stand near the net, then open up off it to approach for the quick." };
  return { short: "Hide", long: "Stay out of the passers' way." };
}
function playJob(p, r) {
  const f = isFront(zoneOf(p, r));
  if (p.role === "MB")  return f ? "Attack the quick or slide, then block every hitter you can reach."
                                 : "No libero, so you stay on: dig left back and cover tips behind the block.";
  if (p.role === "OH")  return f ? "Swing out wide left for the high ball. Block their right side."
                                 : "Defend middle back, cover deep balls, and call for the pipe.";
  if (p.role === "OPP") return f ? "Hit from the right and block their best outside."
                                 : "Defend right back and be the setter's back-row option.";
  if (p.role === "S")   return f ? "Set from the net, block right side, use the dump on a tight pass."
                                 : "Set every second ball. On defense, dig right back.";
  return "";
}

/* The three moments of the rally, for one player in one rotation. */
function stepsFor(p, r, sc) {
  const z = zoneOf(p, r), pz = playZone(p, r), f = isFront(z);
  const zoneStep = { pos: LINEUP[z], title: "Base rotation",
    text: `Zone ${z}, ${ZONE_NAME[z]}. ${f ? "Front row" : "Back row"}. This is the zone you count from for overlap — the highlighted area on the court.` };
  const moveWord = z === pz ? "Stay in" : "Move to";
  if (sc === "receive") {
    const job = receiveJob(p, r);
    return [
      zoneStep,
      { pos: RECEIVE[r][p.id], title: "Getting ready for the serve", text: job.long, tag: PASSERS[r].includes(p.id) ? "pass" : "" },
      { pos: BASE[pz], title: "After the serve", text: `${moveWord} ${ZONE_NAME[pz]}. ${playJob(p, r)}` },
    ];
  }
  const serving = z === 1;
  return [
    zoneStep,
    serving ? { pos: SERVE_SPOT, title: "Getting ready for the serve", text: "You serve. Go behind the end line, then step straight into the court once you have hit it.", tag: "serve" }
            : { pos: LINEUP[z], title: "Getting ready for the serve",
                text: `Wait in zone ${z}. ` + (f ? "Front row: stand close to the net, hands up, ready to switch." : "Back row: stay in your zone until the server contacts the ball.") },
    { pos: BASE[pz], title: "After the serve", text: `${moveWord} ${ZONE_NAME[pz]}. ${playJob(p, r)}` },
  ];
}

/* ---------- state ---------- */
const state = { pid: "MB1", r: 1, sc: "receive", step: 0, all: false, boxes: false, auto: false };
try {
  const s = JSON.parse(localStorage.getItem("rot51-site") || "null");
  if (s && PLAYERS.some(p => p.id === s.pid))
    Object.assign(state, { pid: s.pid, r: s.r || 1, sc: s.sc === "serve" ? "serve" : "receive", all: !!s.all, boxes: !!s.boxes, auto: !!s.auto });
} catch (e) {}
function save() { try { localStorage.setItem("rot51-site", JSON.stringify({ pid: state.pid, r: state.r, sc: state.sc, all: state.all, boxes: state.boxes, auto: state.auto })); } catch (e) {} }

/* ---------- static UI ---------- */
$("players").innerHTML = PLAYERS.map(p => `<button class="pchip ${V.roleClass(p)}" id="pc-${p.id}" data-p="${p.id}"><b>${p.id}</b><small>${p.name}</small></button>`).join("");
$("rots").innerHTML = [1,2,3,4,5,6].map(r => `<button class="r" id="r-${r}" data-r="${r}" aria-label="Rotation ${r}">${r}</button>`).join("");
$("allmoves").checked = state.all;
$("showboxes").checked = state.boxes;
$("autoplay").checked = state.auto;

const svg = $("court");
V.arrowDefs(svg, "ah", "ah-action");
V.arrowDefs(svg, "ahg", "ah-ghost");

V.el("rect", { x:-40, y:-52, width:440, height:474, rx:16, class:"free" }, svg);
V.el("rect", { x:0, y:-52, width:360, height:52, class:"oppside" }, svg);
V.el("rect", { x:0, y:0, width:360, height:360, class:"inner" }, svg);
const myzone = V.el("rect", { x:0, y:0, width:120, height:120, class:"myzone" }, svg);
const boxLayer = V.el("g", {}, svg);
V.el("rect", { x:0, y:0, width:360, height:360, class:"cl", "stroke-width":3 }, svg);
V.el("line", { x1:0, y1:120, x2:360, y2:120, class:"cl", "stroke-width":2 }, svg);
V.ZONE_LABEL.forEach(([z,x,y]) => V.txt("text", { x:x*M, y:y*M, class:"ztxt" }, z, svg));
V.el("line", { x1:-30, y1:0, x2:390, y2:0, class:"netline" }, svg);
V.txt("text", { x:180, y:-16, "text-anchor":"middle", class:"ctxt", "letter-spacing":"2" }, "NET · OPPONENT", svg);
V.txt("text", { x:354, y:114, "text-anchor":"end", class:"ctxt" }, "3 m line", svg);
V.txt("text", { x:4, y:376, class:"ctxt" }, "end line", svg);
const target = V.el("g", { class:"target" }, svg);
V.el("circle", { cx:6*M, cy:0.7*M, r:9 }, target);
V.txt("text", { x:6*M+13, y:0.7*M+4 }, "target", target);
const ghosts = V.el("g", {}, svg);
const paths  = V.el("g", {}, svg);
const wps    = V.el("g", {}, svg);
const tokens = {};
PLAYERS.forEach(p => { tokens[p.id] = V.token(svg, p.id, "", p.role); });

// Trim a line between two points so the arrowhead doesn't hide under a token.
function seg(a, b, trimA, trimB) {
  const ax=a[0]*M, ay=a[1]*M, bx=b[0]*M, by=b[1]*M, dx=bx-ax, dy=by-ay, L=Math.hypot(dx,dy);
  if (L < trimA + trimB + 6) return null;
  const ux=dx/L, uy=dy/L;
  return { x1:ax+ux*trimA, y1:ay+uy*trimA, x2:bx-ux*trimB, y2:by-uy*trimB, len:L-trimA-trimB };
}

/* ---------- render ---------- */
function render(animateStep) {
  const P = PLAYERS.find(p => p.id === state.pid), r = state.r, sc = state.sc;
  const S = stepsFor(P, r, sc), k = state.step;

  PLAYERS.forEach(p => $("pc-" + p.id).setAttribute("aria-pressed", p.id === state.pid));
  [1,2,3,4,5,6].forEach(i => $("r-" + i).setAttribute("aria-pressed", i === r));
  $("sc-receive").setAttribute("aria-pressed", sc === "receive");
  $("sc-serve").setAttribute("aria-pressed", sc === "serve");
  $("allmoves").checked = state.all;
  $("showboxes").checked = state.boxes;
  $("autoplay").checked = state.auto;

  const sz = zoneOf(PLAYERS[0], r), z = zoneOf(P, r);
  $("who").textContent = `${P.name} · zone ${z}`;
  $("ctitle").textContent = `Rotation ${r} · ${sc === "receive" ? "We receive" : "We serve"}`;
  $("cctx").textContent = `Setter in zone ${sz} · ${isFront(sz) ? "2" : "3"} front-row hitters`;

  const [zx, zy] = ZONE_RECT[z];
  myzone.setAttribute("x", zx*M); myzone.setAttribute("y", zy*M);
  myzone.setAttribute("height", (isFront(z) ? 3 : 6) * M);
  myzone.style.opacity = k === 2 ? 0 : "";

  target.style.opacity = (k >= 1 && sc === "receive") || k === 2 ? 1 : 0;

  // Everyone's position at this same moment.
  const pos = {};
  PLAYERS.forEach(p => {
    const st = stepsFor(p, r, sc)[k], t = tokens[p.id], me = p.id === state.pid;
    t.move(st.pos[0], st.pos[1]);
    t.g.classList.toggle("me", me);
    t.g.classList.toggle("dim", !me);
    t.tag.textContent = st.tag || "";
    pos[zoneOf(p, r)] = st.pos;
  });

  // Overlap boxes: the area each player is still allowed to stand in, while the rule applies.
  V.clear(boxLayer);
  const ruleOn = k < 2;
  if (state.boxes && ruleOn) {
    // Your own box, plus only the neighbours that actually constrain you.
    const n = V.NEIGHBOURS[z];
    const shown = [z].concat([n.left, n.right, n.front, n.back].filter(Boolean));
    for (const zz of shown) {
      const b = V.legalBox(zz, pos), mine = zz === z;
      V.el("rect", { class: "legalbox" + (mine ? "" : " ghost"), x:b.x0*M, y:b.y0*M,
                     width:Math.max(0,(b.x1-b.x0)*M), height:Math.max(0,(b.y1-b.y0)*M) }, boxLayer);
    }
  }
  $("boxnote").textContent = !state.boxes ? ""
    : ruleOn ? "Green box = everywhere you may legally stand right now, set by the players next to you."
             : "The ball has been struck, so the overlap rule is off — no boxes, go anywhere.";

  // Everyone else's next move.
  V.clear(ghosts);
  if (state.all && k < S.length - 1) {
    PLAYERS.forEach(p => {
      if (p.id === state.pid) return;
      const st = stepsFor(p, r, sc), s2 = seg(st[k].pos, st[k+1].pos, 19, 21);
      if (s2) V.el("line", { ...s2, class:"ghost-line", "marker-end":"url(#ahg)" }, ghosts);
    });
  }

  // The selected player's whole path.
  V.clear(paths); V.clear(wps);
  for (let i = 0; i < S.length - 1; i++) {
    const s2 = seg(S[i].pos, S[i+1].pos, 12, 21);
    if (!s2) continue;
    const done = i < k;
    const line = V.el("line", { x1:s2.x1, y1:s2.y1, x2:s2.x2, y2:s2.y2,
                                class: "seg-line " + (done ? "done" : "todo"), "marker-end":"url(#ah)" }, paths);
    if (done && animateStep && i === k - 1) { line.classList.add("draw"); line.style.setProperty("--len", s2.len.toFixed(1)); }
  }
  S.forEach((s, i) => {
    if (i === k) return;
    const g = V.el("g", { class:"wp" }, wps);
    V.el("circle", { cx:s.pos[0]*M, cy:s.pos[1]*M, r:10 }, g);
    V.txt("text", { x:s.pos[0]*M, y:s.pos[1]*M }, String(i + 1), g);
  });

  $("steps").innerHTML = S.map((s, i) =>
    `<li><button class="step${i < k ? " past" : ""}" data-step="${i}" ${i === k ? 'aria-current="step"' : ""}>` +
    `<span class="n">${i+1}</span><span><h3>${s.title}</h3><p>${s.text}</p></span>` +
    `<svg class="i chev" aria-hidden="true"><use href="#i-next"/></svg></button></li>`).join("");
  const nz = zoneOf(P, r % 6 + 1);
  $("next").innerHTML = `Next rotation: you move to <b>zone ${nz} (${ZONE_NAME[nz]})</b>${nz === 1 ? " and serve" : ""}.`;
  $("back").disabled = k === 0; $("fwd").disabled = k === S.length - 1;

  // Mini map of your zone in each rotation.
  const layout = [[4,0,0],[3,1,0],[2,2,0],[5,0,1],[6,1,1],[1,2,1]];
  let mh = "";
  for (let i = 1; i <= 6; i++) {
    const zi = zoneOf(P, i);
    mh += `<button class="mini" data-r="${i}" aria-pressed="${i === r}" aria-label="Rotation ${i}, zone ${zi}"><span>R${i}</span><svg viewBox="0 0 34 26">` +
      layout.map(([zz, cx, cy]) => `<rect class="mz${zz === zi ? " on" : ""}" x="${1+cx*11}" y="${3+cy*11}" width="10" height="10" rx="1.5"/>`).join("") +
      `<line class="mnet" x1="0" y1="1" x2="34" y2="1"/></svg></button>`;
  }
  $("map").innerHTML = mh;

  let h = `<thead><tr><th>Rot</th><th>Zone</th><th>${sc === "receive" ? "Their serve" : "Our serve"}</th><th>Then play</th></tr></thead><tbody>`;
  for (let i = 1; i <= 6; i++) {
    const zi = zoneOf(P, i), pzi = playZone(P, i);
    const mid = sc === "receive" ? receiveJob(P, i).short : (zi === 1 ? '<span class="pill s">Serve</span>' : `Wait in zone ${zi}`);
    h += `<tr class="${i === r ? "cur" : ""}"><td><b>${i}</b></td><td>${zi} <span class="pill${isFront(zi) ? " f" : ""}">${isFront(zi) ? "front" : "back"}</span></td><td>${mid}</td><td>${ZONE_NAME[pzi]}</td></tr>`;
  }
  $("table").innerHTML = h + "</tbody>";
  save();
}

/* ---------- playback ---------- */
let timer = null;
const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function stop() {
  if (timer) { clearTimeout(timer); timer = null; }
  $("play").classList.remove("playing"); $("play-label").textContent = "Play";
}
function play() {
  stop();
  state.step = 0; render(false);
  $("play").classList.add("playing"); $("play-label").textContent = "Stop";
  const last = stepsFor(PLAYERS.find(p => p.id === state.pid), state.r, state.sc).length - 1;
  const tick = () => { state.step++; render(true); if (state.step >= last) { stop(); return; } timer = setTimeout(tick, 1500); };
  timer = setTimeout(tick, 900);
}
function changed() { stop(); state.step = 0; render(false); if (state.auto && !reduced) play(); }

$("view-tracker").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.p) { state.pid = b.dataset.p; changed(); }
  else if (b.dataset.r) { state.r = +b.dataset.r; changed(); }
  else if (b.dataset.sc) { state.sc = b.dataset.sc; changed(); }
  else if (b.dataset.step) { stop(); const n = +b.dataset.step; const anim = n === state.step + 1; state.step = n; render(anim); }
  else if (b.id === "play") { timer ? stop() : play(); }
  else if (b.id === "fwd") { stop(); state.step = Math.min(state.step + 1, 2); render(true); }
  else if (b.id === "back") { stop(); state.step = Math.max(state.step - 1, 0); render(false); }
});
$("allmoves").addEventListener("change", e => { state.all = e.target.checked; render(false); });
$("showboxes").addEventListener("change", e => { state.boxes = e.target.checked; render(false); });
$("autoplay").addEventListener("change", e => { state.auto = e.target.checked; save(); });

document.addEventListener("keydown", e => {
  if (!$("view-tracker").classList.contains("on")) return;
  if (e.target.tagName === "INPUT") return;
  if (e.key === "ArrowRight") { state.r = state.r % 6 + 1; changed(); }
  else if (e.key === "ArrowLeft") { state.r = state.r === 1 ? 6 : state.r - 1; changed(); }
  else if (e.key === "ArrowDown") { stop(); state.step = Math.min(state.step + 1, 2); render(true); }
  else if (e.key === "ArrowUp") { stop(); state.step = Math.max(state.step - 1, 0); render(false); }
  else if (e.key === " " && !e.target.closest("button")) { timer ? stop() : play(); }
  else return;
  e.preventDefault();
});

// Swipe left/right on the court to change rotation.
let sx = null, sy = null;
svg.addEventListener("touchstart", e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
svg.addEventListener("touchend", e => {
  if (sx === null) return;
  const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { state.r = dx < 0 ? state.r % 6 + 1 : (state.r === 1 ? 6 : state.r - 1); changed(); }
}, { passive: true });

render(false);
// Deliberately silent on load and on returning to this tab: playback is opt-in.
window.VBTRACKER = { start() {}, stop };
})();
