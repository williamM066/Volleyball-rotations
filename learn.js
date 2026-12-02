/* The "Learn the rules" tab: a nine-step walkthrough of a 5-1, each step with a live court. */
(function () {
"use strict";
const V = window.VB;
const M = V.M;

const $ = id => document.getElementById(id);
const svg = $("lstage");
const R1 = { 1:"S", 2:"OH1", 3:"MB1", 4:"OPP", 5:"OH2", 6:"MB2" }; // who stands where in rotation 1
const ROLE_OF = { S:"S", OH1:"OH", MB1:"MB", OPP:"OPP", OH2:"OH", MB2:"MB" };

let layer = null;      // { back, front } groups returned by drawCourt
let teardown = [];     // listeners the current chapter installed

function on(target, type, fn, opt) { target.addEventListener(type, fn, opt); teardown.push(() => target.removeEventListener(type, fn, opt)); }
function caption(text) { $("lcap").innerHTML = text || ""; $("lcap").hidden = !text; }
function controls(html) { $("lctrl").innerHTML = html || ""; }

/* ---------------------------------------------------------------- chapters */
const CHAPTERS = [

/* 1 */ {
  title: "What the “5-1” means",
  lead: "Five hitters and one setter. That single setter stays on court for all six rotations, so every ball you pass goes to the same pair of hands.",
  points: [
    "The other five all attack. Two outsides, two middles, one opposite.",
    "“Opposite” is literal: that player always stands three zones away from the setter, so exactly one of them is front row at any time.",
    "The numbers 1 and 2 just say which of the pair starts nearer the setter.",
  ],
  build() {
    const g = layer.front;
    const toks = {};
    for (const z of [1,2,3,4,5,6]) {
      const id = R1[z];
      const t = V.token(g, id, "", ROLE_OF[id]);
      t.move(V.LINEUP[z][0], V.LINEUP[z][1]);
      toks[id] = t;
    }
    const lib = V.token(g, "L", "lib");
    lib.move(-1.0, 6.5);
    V.txt("text", { x:-1.0*M, y:7.6*M, class:"ctxt", "text-anchor":"middle" }, "libero", g);

    const keys = ["S","OH","MB","OPP","L"];
    controls('<div class="chips">' + keys.map(k =>
      `<button class="chip" data-role="${k}">${V.ROLES[k].label}</button>`).join("") + "</div>");

    function pick(role) {
      $("lctrl").querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.role === role));
      for (const id in toks) toks[id].set(ROLE_OF[id] === role ? "me" : "dim");
      lib.set(role === "L" ? "lib me" : "lib dim");
      caption("<b>" + V.ROLES[role].label + "</b> — " + V.ROLES[role].blurb);
    }
    on($("lctrl"), "click", e => { const b = e.target.closest("[data-role]"); if (b) pick(b.dataset.role); });
    pick("S");
  }
},

/* 2 */ {
  title: "The six zones",
  lead: "The court is split into six numbered zones. They are not where you play — they are the spots you count from, and they are how the referee decides whether you are standing legally.",
  points: [
    "Zones 2, 3 and 4 are the front row. Zones 1, 5 and 6 are the back row.",
    "Whoever is in zone 1 serves.",
    "Back-row players may not jump and attack the ball from in front of the 3 m line, and may not block at all.",
  ],
  build() {
    const g = layer.front;
    for (const z of [1,2,3,4,5,6]) {
      const [x, y] = V.ZONE_RECT[z];
      const r = V.el("rect", { x:x*M, y:y*M, width:3*M, height:(V.isFront(z)?3:6)*M,
                               class:"zhit", "data-zone":z, tabindex:"0", role:"button",
                               "aria-label":"Zone " + z + ", " + V.ZONE_NAME[z] }, g);
      r.style.cursor = "pointer";
    }
    const hi = V.el("rect", { class:"myzone", x:0, y:0, width:0, height:0 }, layer.back);

    function pick(z) {
      const [x, y] = V.ZONE_RECT[z];
      hi.setAttribute("x", x*M); hi.setAttribute("y", y*M);
      hi.setAttribute("width", 3*M); hi.setAttribute("height", (V.isFront(z)?3:6)*M);
      g.querySelectorAll(".zhit").forEach(n => n.classList.toggle("on", +n.dataset.zone === z));
      const extra = z === 1 ? " You serve from behind the end line here."
                  : V.isFront(z) ? " Front row: you can block and attack right at the net."
                  : " Back row: stay behind the 3 m line to attack, and no blocking.";
      caption(`<b>Zone ${z} — ${V.ZONE_NAME[z]}.</b>${extra}`);
    }
    on(g, "click", e => { const r = e.target.closest(".zhit"); if (r) pick(+r.dataset.zone); });
    on(g, "keydown", e => { if (e.key === "Enter" || e.key === " ") { const r = e.target.closest(".zhit"); if (r) { e.preventDefault(); pick(+r.dataset.zone); } } });
    controls('<p class="hint">Tap any zone on the court.</p>');
    pick(1);
  }
},

/* 3 */ {
  title: "When you rotate",
  lead: "You do not rotate every point. You rotate only when you win the serve back from the other team — then all six of you move one zone clockwise.",
  points: [
    "Clockwise means 1 → 6 → 5 → 4 → 3 → 2 → 1. The player in zone 2 drops back to serve.",
    "Your job never changes, only the zone you count from. A middle blocker is still a middle blocker in zone 5.",
    "Rotation numbers on this site follow the setter: rotation 1 means the setter is in zone 1.",
  ],
  build() {
    const g = layer.front;
    let r = 1;
    const toks = {};
    V.PLAYERS.forEach(p => { toks[p.id] = V.token(g, p.id, "", p.role); });
    controls('<div class="btnrow">' +
      '<button class="btn primary" id="lrot"><svg class="i"><use href="#i-rotate"/></svg><span>We won the serve</span></button>' +
      '<button class="btn" id="lrotr">Reset</button></div>');

    function draw() {
      V.PLAYERS.forEach(p => {
        const z = V.zoneOf(p, r);
        toks[p.id].move(V.LINEUP[z][0], V.LINEUP[z][1]);
        toks[p.id].set(p.id === "S" ? "me" : "");
        toks[p.id].tag.textContent = z === 1 ? "serves" : "";
      });
      const sz = V.zoneOf(V.PLAYERS[0], r);
      caption(`<b>Rotation ${r}</b> — setter in zone ${sz}, so you have ` +
              `<b>${V.isFront(sz) ? "two" : "three"} front-row hitters</b>. ` +
              (V.isFront(sz) ? "The setter is at the net and cannot hit a normal set."
                             : "Setter is back row, so all three front-row players can attack."));
    }
    on($("lctrl"), "click", e => {
      if (e.target.id === "lrot") { r = r % 6 + 1; draw(); }
      if (e.target.id === "lrotr") { r = 1; draw(); }
    });
    draw();
  }
},

/* 4 */ {
  title: "The rules of rotation",
  lead: "Here is the rule everything else hangs off. At the instant the server strikes the ball, you must still be on the correct side of the players next to you — and nothing else about where you stand matters.",
  points: [
    "Only your neighbours constrain you. The middle-back player has three of them; a corner player has two.",
    "The green box is everywhere you are allowed to stand. It moves when your neighbours move.",
    "The moment the ball is served, the box disappears and you can go anywhere on your side.",
  ],
  drag: true,
  build() {
    const g = layer.front;
    const pos = {};
    for (const z of [1,2,3,4,5,6]) pos[z] = V.LINEUP[z].slice();
    let sel = 1, showAll = false, dragging = null;

    const nameOf = z => R1[z];
    const box = V.el("rect", { class:"legalbox" }, layer.back);
    const allBoxes = V.el("g", { class:"allboxes" }, layer.back);
    const toks = {};
    for (const z of [1,2,3,4,5,6]) {
      const t = V.token(g, R1[z], "", ROLE_OF[R1[z]]);
      t.g.style.cursor = "grab";
      t.g.dataset.zone = z;
      toks[z] = t;
    }

    controls(
      '<div class="chips" id="lsel">' + [4,3,2,5,6,1].map(z =>
        `<button class="chip" data-z="${z}">${R1[z]}</button>`).join("") + "</div>" +
      '<div class="btnrow">' +
        '<button class="btn" id="lbreak">Show me a fault</button>' +
        '<button class="btn" id="lreset">Reset</button>' +
        '<label class="toggle"><input type="checkbox" id="lall"> Every box at once</label>' +
      "</div>" +
      '<p class="hint">Drag any player around the court.</p>');

    function boxOf(z) { return V.legalBox(z, pos); }

    function draw() {
      for (const z of [1,2,3,4,5,6]) {
        toks[z].move(pos[z][0], pos[z][1]);
        const bad = V.faultsFor(z, pos).length > 0;
        toks[z].set((z === sel ? "me " : "") + (bad ? "bad" : ""));
      }
      const b = boxOf(sel);
      box.setAttribute("x", b.x0 * M); box.setAttribute("y", b.y0 * M);
      box.setAttribute("width", Math.max(0, (b.x1 - b.x0) * M));
      box.setAttribute("height", Math.max(0, (b.y1 - b.y0) * M));
      const faults = V.faultsFor(sel, pos, nameOf);
      box.classList.toggle("bad", faults.length > 0);

      V.clear(allBoxes);
      if (showAll) for (const z of [1,2,3,4,5,6]) {
        if (z === sel) continue;
        const o = boxOf(z);
        V.el("rect", { class:"legalbox ghost", x:o.x0*M, y:o.y0*M,
                       width:Math.max(0,(o.x1-o.x0)*M), height:Math.max(0,(o.y1-o.y0)*M) }, allBoxes);
      }

      $("lsel").querySelectorAll(".chip").forEach(b2 => {
        const z = +b2.dataset.z;
        b2.setAttribute("aria-pressed", z === sel);
        b2.classList.toggle("bad", V.faultsFor(z, pos).length > 0);
      });

      const n = V.NEIGHBOURS[sel];
      const rules = [];
      if (n.left)  rules.push(`stay right of <b>${R1[n.left]}</b>`);
      if (n.right) rules.push(`stay left of <b>${R1[n.right]}</b>`);
      if (n.front) rules.push(`stay behind <b>${R1[n.front]}</b>`);
      if (n.back)  rules.push(`stay in front of <b>${R1[n.back]}</b>`);
      const all = V.anyFault(pos);
      caption(
        `<span class="verdict ${all ? "bad" : "ok"}">${all ? "Out of rotation" : "Legal line-up"}</span> ` +
        (faults.length
          ? `<b>${R1[sel]}</b> ${faults.join(" and ")}.`
          : `<b>${R1[sel]}</b> must ${rules.join(", ")}.`));
    }

    /* dragging */
    function pointFromEvent(e) { return V.toCourt(svg, e); }
    on(g, "pointerdown", e => {
      const t = e.target.closest(".pl"); if (!t) return;
      e.preventDefault();
      dragging = +t.dataset.zone; sel = dragging;
      t.setPointerCapture(e.pointerId);
      t.style.cursor = "grabbing";
      draw();
    });
    on(g, "pointermove", e => {
      if (dragging == null) return;
      const p = pointFromEvent(e); if (!p) return;
      pos[dragging] = [Math.max(V.EDGE.x0, Math.min(V.EDGE.x1, p[0])),
                       Math.max(V.EDGE.y0, Math.min(V.EDGE.y1, p[1]))];
      draw();
    });
    const drop = e => { if (dragging == null) return; const t = toks[dragging].g; t.style.cursor = "grab"; dragging = null; draw(); };
    on(g, "pointerup", drop);
    on(g, "pointercancel", drop);

    on($("lctrl"), "click", e => {
      const chip = e.target.closest("[data-z]");
      if (chip) { sel = +chip.dataset.z; draw(); return; }
      if (e.target.id === "lreset") { for (const z of [1,2,3,4,5,6]) pos[z] = V.LINEUP[z].slice(); draw(); }
      if (e.target.id === "lbreak") {
        const n = V.NEIGHBOURS[sel];
        if (n.left)       pos[sel] = [pos[n.left][0] - 1.1, pos[sel][1]];
        else if (n.right) pos[sel] = [pos[n.right][0] + 1.1, pos[sel][1]];
        else if (n.front) pos[sel] = [pos[sel][0], Math.max(0.2, pos[n.front][1] - 1.1)];
        else              pos[sel] = [pos[sel][0], pos[n.back][1] + 1.1];
        draw();
      }
    });
    on($("lctrl"), "change", e => { if (e.target.id === "lall") { showAll = e.target.checked; draw(); } });
    draw();
  }
},

/* 5 */ {
  title: "The serve is the whistle",
  lead: "Every rally has the same three moments. Get this and the whole system falls out of it: stand legally, wait for contact, then sprint to the position you actually play.",
  points: [
    "Moment 1 — your rotation zone. Legal, but usually not where you want to be.",
    "Moment 2 — the serve is struck. This is the only instant the overlap rule is judged.",
    "Moment 3 — released. Everyone runs to their real job. Nobody is out of rotation any more.",
  ],
  build() {
    const g = layer.front;
    const r = 1;
    let k = 0, timer = null;
    const toks = {};
    V.PLAYERS.forEach(p => { toks[p.id] = V.token(g, p.id, "", p.role); });

    const stepsFor = p => {
      const z = V.zoneOf(p, r), pz = V.playZone(p, r);
      return [V.LINEUP[z], V.RECEIVE[r][p.id], V.BASE[pz]];
    };
    const LABEL = [
      ["Moment 1 · line up", "Everyone in their rotation zone. The referee is about to check this."],
      ["Moment 2 · the serve is struck", "Shuffled into passing spots — still legal, because nobody crossed a neighbour."],
      ["Moment 3 · released", "The rule is switched off. Setter runs to the net, hitters open up to attack."],
    ];

    controls('<div class="btnrow">' +
      '<button class="btn icon" id="lb" aria-label="Previous moment"><svg class="i"><use href="#i-prev"/></svg></button>' +
      '<button class="btn primary" id="lp"><svg class="i fill i-play"><use href="#i-play"/></svg><svg class="i fill i-stop"><use href="#i-stop"/></svg><span id="lp-label">Play</span></button>' +
      '<button class="btn icon" id="lf" aria-label="Next moment"><svg class="i"><use href="#i-next"/></svg></button></div>');

    function draw() {
      V.PLAYERS.forEach(p => {
        const s = stepsFor(p)[k];
        toks[p.id].move(s[0], s[1]);
        const passer = k === 1 && V.PASSERS[r].includes(p.id);
        toks[p.id].set(p.id === "S" ? "me" : passer ? "pass" : "");
        toks[p.id].tag.textContent = passer ? "passes" : (k === 2 && p.id === "S" ? "sets" : "");
      });
      caption(`<b>${LABEL[k][0]}.</b> ${LABEL[k][1]}`);
      $("lb").disabled = k === 0; $("lf").disabled = k === 2;
    }
    function stop() { if (timer) clearTimeout(timer); timer = null;
      const b = $("lp"); if (b) { b.classList.remove("playing"); $("lp-label").textContent = "Play"; } }
    function play() {
      stop(); k = 0; draw(); $("lp").classList.add("playing"); $("lp-label").textContent = "Stop";
      const tick = () => { k++; draw(); if (k >= 2) { stop(); return; } timer = setTimeout(tick, 1700); };
      timer = setTimeout(tick, 900);
    }
    on($("lctrl"), "click", e => {
      if (e.target.id === "lf") { stop(); k = Math.min(2, k + 1); draw(); }
      if (e.target.id === "lb") { stop(); k = Math.max(0, k - 1); draw(); }
      if (e.target.id === "lp") { timer ? stop() : play(); }
    });
    teardown.push(stop);
    draw();
  }
},

/* 6 */ {
  title: "Base positions, and the call of “switch”",
  lead: "Once the ball crosses back to the other side, everyone runs to the same six spots every single time. Coaches shout “switch!” for exactly this.",
  points: [
    "Outsides take the left, middles take the middle, the opposite takes the right, the setter takes right back.",
    "The point is specialisation: you hit from the same place and block the same opponent every rally, whatever zone you rotated into.",
    "This is why your rotation zone and your playing position are two different things.",
  ],
  build() {
    const g = layer.front;
    const r = 1;
    let atBase = false;
    const toks = {};
    V.PLAYERS.forEach(p => { toks[p.id] = V.token(g, p.id, "", p.role); });
    const labels = V.el("g", {}, layer.back);
    [[4,"outside"],[3,"middle"],[2,"opposite"],[5,"middle"],[6,"outside"],[1,"setter"]]
      .forEach(([z, s]) => {
        const [x, y] = V.BASE[z];
        V.txt("text", { x:x*M, y:y*M + 32, class:"ctxt", "text-anchor":"middle" }, s, labels);
      });
    labels.style.opacity = 0;

    controls('<div class="btnrow"><button class="btn primary" id="lsw"><svg class="i"><use href="#i-switch"/></svg><span id="lsw-label">Switch!</span></button></div>');

    function draw() {
      V.PLAYERS.forEach(p => {
        const z = V.zoneOf(p, r), pz = V.playZone(p, r);
        const s = atBase ? V.BASE[pz] : V.LINEUP[z];
        toks[p.id].move(s[0], s[1]);
        toks[p.id].set(atBase && V.isFront(pz) ? "me" : "");
      });
      labels.style.opacity = atBase ? 1 : 0;
      $("lsw-label").textContent = atBase ? "Back to the line-up" : "Switch!";
      caption(atBase
        ? "<b>Base positions.</b> Three blockers across the net, and behind them the same three diggers: the other middle, the other outside, and the setter in right back."
        : "<b>Rotation zones.</b> Legal, but the outside hitter is stuck on the right and the middle is in the corner. Press switch.");
    }
    on($("lctrl"), "click", e => { if (e.target.id === "lsw") { atBase = !atBase; draw(); } });
    draw();
  }
},

/* 7 */ {
  title: "Serve receive: hide the setter",
  lead: "If the setter passes the first ball, they cannot set the second one. So in every receiving rotation the team shuffles to keep the setter out of the passing lanes — without anyone crossing a neighbour.",
  points: [
    "Three players take the serve. The setter, the middles and the opposite tuck out of their lanes.",
    "The setter stands as close to the net and as far right as the overlap rule allows, then releases to the target on contact.",
    "If a passer is also a hitter, they pass first and open up to attack the moment they know the ball is not theirs.",
  ],
  build() {
    const g = layer.front;
    const r = 2;
    let hidden = true;
    const toks = {};
    V.PLAYERS.forEach(p => { toks[p.id] = V.token(g, p.id, "", p.role); });
    const target = V.el("g", { class:"target" }, layer.back);
    V.el("circle", { cx:6*M, cy:0.7*M, r:9 }, target);
    V.txt("text", { x:6*M + 13, y:0.7*M + 4 }, "target", target);

    // Deliberately bad version: the setter stays in the middle of the receiving pattern.
    const BAD = { S:[4.4,5.6], OH1:[7.6,6.0], MB1:[7.6,1.0], OPP:[5.4,1.0], OH2:[1.5,5.4], MB2:[2.6,2.4] };

    controls('<div class="seg" id="lhide">' +
      '<button data-h="1">Setter hidden</button><button data-h="0">Setter passes</button></div>');

    function draw() {
      const src = hidden ? V.RECEIVE[r] : BAD;
      V.PLAYERS.forEach(p => {
        toks[p.id].move(src[p.id][0], src[p.id][1]);
        const passer = hidden ? V.PASSERS[r].includes(p.id) : (p.id === "S" || p.id === "OH2" || p.id === "OH1");
        toks[p.id].set(p.id === "S" ? "me" : passer ? "pass" : "");
        toks[p.id].tag.textContent = p.id === "S" ? (hidden ? "free to set" : "stuck passing") : (passer ? "passes" : "");
      });
      $("lctrl").querySelectorAll("[data-h]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.h === "1") === hidden));
      caption(hidden
        ? "<b>Good.</b> The setter is up at the net on the right, touching nothing until the second ball. Three passers cover the court."
        : "<span class='verdict bad'>Problem</span> The setter is in a passing lane. Pass the ball and somebody else has to set — and your attack is down to two options.");
    }
    on($("lctrl"), "click", e => { const b = e.target.closest("[data-h]"); if (b) { hidden = b.dataset.h === "1"; draw(); } });
    draw();
  }
},

/* 8 */ {
  title: "The libero",
  lead: "The player in the odd shirt. A libero plays back row only, and swaps in and out freely without using a substitution — usually for whichever middle blocker has just rotated to the back.",
  points: [
    "Never front row. When the libero's turn to rotate into zone 4 comes, they leave and the middle comes back on.",
    "They cannot block, cannot attack a ball that is entirely above the net, and cannot overhand-set an attack from in front of the 3 m line.",
    "This site's line-up passes with three players and no libero. Add one and they simply take the back-middle spot.",
  ],
  build() {
    const g = layer.front;
    const r = 1;
    let on2 = true;
    const toks = {};
    V.PLAYERS.forEach(p => { toks[p.id] = V.token(g, p.id, "", p.role); });
    const lib = V.token(g, "L", "lib");
    const BENCH = [-1.1, 6.4];
    V.txt("text", { x:-1.1*M, y:7.7*M, class:"ctxt", "text-anchor":"middle" }, "off court", layer.back);

    controls('<div class="btnrow"><button class="btn primary" id="llib"><svg class="i"><use href="#i-rotate"/></svg><span id="llib-label">Rotate the middle to the front</span></button></div>' +
             '<p class="hint">Watch who walks off.</p>');

    function draw() {
      const rr = on2 ? 1 : 4;   // rotation 4 puts MB2 in the front row, where no libero may play
      V.PLAYERS.forEach(p => {
        const benched = on2 && p.id === "MB2";
        const z = V.zoneOf(p, rr);
        const s = benched ? BENCH : V.LINEUP[z];
        toks[p.id].move(s[0], s[1]);
        toks[p.id].set(benched ? "dim" : (p.id === "MB2" ? "me" : ""));
        toks[p.id].tag.textContent = p.id === "MB2" ? (benched ? "resting" : "blocks") : "";
      });
      const z2 = V.zoneOf(V.PLAYERS[5], rr);           // the zone MB2 owns in this rotation
      const lp = on2 ? V.LINEUP[z2] : BENCH;
      lib.move(lp[0], lp[1]);
      lib.set("lib" + (on2 ? " me" : " dim"));
      lib.tag.textContent = on2 ? "digs for MB2" : "waiting";
      $("llib-label").textContent = on2 ? "Rotate the middle to the front" : "Rotate back";
      caption(on2
        ? "<b>Libero on.</b> MB2 has rotated to the back row, so they step off and the libero takes zone 6 and does the digging."
        : "<b>Libero off.</b> MB2 is needed in the front row to block, so they come back on and the libero waits at the side.");
    }
    on($("lctrl"), "click", e => { if (e.target.id === "llib") { on2 = !on2; draw(); } });
    draw();
  }
},

/* 9 */ {
  title: "That is the whole system",
  lead: "Six zones, one clockwise step each time you win the serve, stay on the right side of your neighbours until contact, then switch to base. Everything in the tracker is those four ideas applied six times.",
  points: [
    "Pick your own position in the tracker and step through all six rotations.",
    "Turn on “Show the overlap boxes” there to see the same green rectangles on the real line-ups.",
    "If a rotation looks strange, look at who is next to you — that is almost always the reason.",
  ],
  build() {
    const g = layer.front;
    const r = 1;
    V.PLAYERS.forEach(p => {
      const pz = V.playZone(p, r);
      const t = V.token(g, p.id, V.isFront(pz) ? "me" : "", p.role);
      t.move(V.BASE[pz][0], V.BASE[pz][1]);
    });
    controls('<div class="btnrow"><button class="btn primary" id="lgo"><svg class="i"><use href="#i-court"/></svg><span>Open the rotation tracker</span></button></div>');
    on($("lctrl"), "click", e => { if (e.target.id === "lgo") window.VBTABS.show("tracker"); });
    caption("Nice work. The tracker answers the one question this tutorial does not: <b>where do <i>I</i> stand, right now?</b>");
  }
},
];

/* ---------------------------------------------------------------- shell */
let idx = 0;
try { const n = +localStorage.getItem("rot51-learn"); if (n >= 0 && n < CHAPTERS.length) idx = n; } catch (e) {}

function render() {
  teardown.forEach(fn => fn()); teardown = [];
  const c = CHAPTERS[idx];
  $("lkicker").textContent = `Step ${idx + 1} of ${CHAPTERS.length}`;
  $("ltitle").innerHTML = c.title;
  $("llead").innerHTML = c.lead;
  $("lpoints").innerHTML = c.points.map(p => `<li>${p}</li>`).join("");
  $("ldots").innerHTML = CHAPTERS.map((ch, i) =>
    `<button class="dot" data-i="${i}" aria-current="${i === idx}" aria-label="Step ${i + 1}: ${ch.title.replace(/"/g, "")}"></button>`).join("");
  svg.classList.toggle("draggable", !!c.drag);
  caption("");
  controls("");
  layer = V.drawCourt(svg, {});
  c.build();
  $("lback").disabled = idx === 0;
  $("lnext-label").textContent = idx === CHAPTERS.length - 1 ? "Start over" : "Next";
  try { localStorage.setItem("rot51-learn", idx); } catch (e) {}
}
function go(n) { idx = (n + CHAPTERS.length) % CHAPTERS.length; render(); $("ltitle").scrollIntoView({ block: "nearest", behavior: "smooth" }); }

$("lnext").addEventListener("click", () => go(idx === CHAPTERS.length - 1 ? 0 : idx + 1));
$("lback").addEventListener("click", () => go(idx - 1));
$("ldots").addEventListener("click", e => { const d = e.target.closest("[data-i]"); if (d) go(+d.dataset.i); });
document.addEventListener("keydown", e => {
  if (!document.getElementById("view-learn").classList.contains("on")) return;
  if (e.target.tagName === "INPUT" || e.target.closest("button")) return;
  if (e.key === "ArrowRight") { go(idx + 1); e.preventDefault(); }
  else if (e.key === "ArrowLeft") { go(idx - 1); e.preventDefault(); }
});

render();
})();
