/* Shared volleyball data, rotation maths and court drawing.
   Used by learn.js (the tutorial) and tracker.js (the rotation tool). */
window.VB = (function () {
"use strict";

const M = 40;                                   // px per metre on every court drawing
const NS = "http://www.w3.org/2000/svg";

/* ---------- the squad ---------- */
// start = the zone this player stands in during rotation 1
const PLAYERS = [
  { id: "S",   name: "Setter",    role: "S",   start: 1 },
  { id: "OH1", name: "Outside 1", role: "OH",  start: 2 },
  { id: "MB1", name: "Middle 1",  role: "MB",  start: 3 },
  { id: "OPP", name: "Opposite",  role: "OPP", start: 4 },
  { id: "OH2", name: "Outside 2", role: "OH",  start: 5 },
  { id: "MB2", name: "Middle 2",  role: "MB",  start: 6 },
];

const ROLES = {
  S:   { label: "Setter",          blurb: "Touches the second ball almost every rally and decides who hits. In a 5-1 there is only one, and they play all six rotations." },
  OH:  { label: "Outside hitter",  blurb: "Hits from the left antenna and passes serve. You have two of them, opposite each other in the lineup." },
  MB:  { label: "Middle blocker",  blurb: "Blocks everything in the middle and hits fast sets. Two of them, opposite each other." },
  OPP: { label: "Opposite",        blurb: "Hits from the right. Called the opposite because they stand opposite the setter — always three zones away." },
  L:   { label: "Libero",          blurb: "Back-row defensive specialist in a different shirt. Swaps in and out freely, never plays front row." },
};

/* ---------- the court ---------- */
// x: 0 = left sideline → 9 = right sideline.  y: 0 = net → 9 = end line.
// Seen from behind your own end line, so zone 4 is top-left and zone 1 is bottom-right.
// Each playing role owns a colour. Two middles are both red, two outsides both
// green: they are the same job, and that is the point.
const ROLE_CLASS = { S:"role-s", OH:"role-oh", MB:"role-mb", OPP:"role-opp" };
const roleClass = r => ROLE_CLASS[(r && r.role) || r] || "";

const ZONE_NAME  = { 1:"right back", 2:"right front", 3:"middle front", 4:"left front", 5:"left back", 6:"middle back" };
const ZONE_RECT  = { 4:[0,0], 3:[3,0], 2:[6,0], 5:[0,3], 6:[3,3], 1:[6,3] }; // top-left corner, 3 wide, 3 (front) or 6 (back) tall
// Where each zone prints its number: bottom-left of the zone, inset off the line.
const ZONE_LABEL = [[4,0.3,2.72],[3,3.3,2.72],[2,6.3,2.72],[5,0.3,8.74],[6,3.3,8.74],[1,6.3,8.74]];
const LINEUP     = { 4:[1.5,1.6], 3:[4.5,1.6], 2:[7.5,1.6], 5:[1.5,6.5], 6:[4.5,6.5], 1:[7.5,6.5] };
const BASE       = { 4:[1.2,1.0], 3:[4.5,1.0], 2:[7.8,1.0], 5:[1.4,6.6], 6:[4.5,8.0], 1:[7.6,6.6] };
const SERVE_SPOT = [7.6, 9.9];

// Serve-receive spots per rotation. This lineup passes with three players and no libero.
const RECEIVE = {
  1: { S:[8.5,8.0], OH1:[7.2,5.5], MB1:[3.5,1.2], OPP:[1.5,1.5], OH2:[1.5,6.0], MB2:[4.5,6.0] },
  2: { S:[6.2,2.5], OH1:[7.5,6.0], MB1:[7.6,1.0], OPP:[5.4,1.0], OH2:[1.5,5.0], MB2:[4.5,6.5] },
  3: { S:[1.8,2.5], OH1:[5.0,6.5], MB1:[7.5,6.0], OPP:[8.0,1.2], OH2:[2.6,5.0], MB2:[1.0,0.9] },
  4: { S:[2.5,0.9], OH1:[1.5,6.0], MB1:[4.5,6.5], OPP:[8.5,8.0], OH2:[7.0,5.5], MB2:[4.0,0.9] },
  5: { S:[5.6,0.9], OH1:[1.5,5.0], MB1:[3.5,6.5], OPP:[5.0,2.5], OH2:[7.0,6.0], MB2:[7.8,1.0] },
  6: { S:[7.5,0.9], OH1:[2.6,5.0], MB1:[1.0,0.9], OPP:[1.0,2.6], OH2:[4.8,6.5], MB2:[7.5,6.0] },
};
const PASSERS = { 1:["OH1","OH2","MB2"], 2:["OH2","MB2","OH1"], 3:["OH2","OH1","MB1"],
                  4:["OH1","MB1","OH2"], 5:["OH1","MB1","OH2"], 6:["OH1","OH2","MB2"] };

/* ---------- rotation maths ---------- */
// Rotation number follows the setter: rotation 1 = setter in zone 1.
// Winning the serve back moves everyone one zone clockwise: 1 → 6 → 5 → 4 → 3 → 2 → 1.
const zoneOf    = (p, r) => ((p.start - 1 - (r - 1)) % 6 + 6) % 6 + 1;
const isFront   = z => z >= 2 && z <= 4;
const nextZone  = z => (z === 1 ? 6 : z - 1);   // where you stand after winning the serve back

// Where this player actually plays once the ball is live, regardless of rotation zone.
function playZone(p, r) {
  const f = isFront(zoneOf(p, r));
  if (p.role === "OH") return f ? 4 : 6;
  if (p.role === "MB") return f ? 3 : 5;
  return f ? 2 : 1;                              // setter and opposite share the right side
}

/* ---------- the overlap rule ----------
   At the instant the server contacts the ball every player must still be on the
   correct side of the players next to them. Nothing else about their position matters,
   and the rule stops applying the moment the ball is struck. */
const NEIGHBOURS = {
  4: {            right: 3, back: 5 },
  3: { left: 4,   right: 2, back: 6 },
  2: { left: 3,             back: 1 },
  5: {            right: 6, front: 4 },
  6: { left: 5,   right: 1, front: 3 },
  1: { left: 6,             front: 2 },
};
// At the moment of service every player except the server must be inside their own court,
// so a legal box never reaches past the lines.
const EDGE = { x0: 0, x1: 9, y0: 0, y1: 9 };

// The rectangle this player is legally allowed to stand in, given where everyone else is.
function legalBox(z, pos) {
  const n = NEIGHBOURS[z];
  return {
    x0: n.left  ? pos[n.left][0]  : EDGE.x0,
    x1: n.right ? pos[n.right][0] : EDGE.x1,
    y0: n.front ? pos[n.front][1] : EDGE.y0,
    y1: n.back  ? pos[n.back][1]  : EDGE.y1,
  };
}

// Plain-English list of every rule this player is currently breaking.
function faultsFor(z, pos, nameOf) {
  const n = NEIGHBOURS[z], me = pos[z], out = [];
  const who = zz => (nameOf ? nameOf(zz) : "zone " + zz);
  if (n.left  && me[0] < pos[n.left][0])  out.push(`crossed to the left of ${who(n.left)}`);
  if (n.right && me[0] > pos[n.right][0]) out.push(`crossed to the right of ${who(n.right)}`);
  if (n.front && me[1] < pos[n.front][1]) out.push(`crossed in front of ${who(n.front)}`);
  if (n.back  && me[1] > pos[n.back][1])  out.push(`crossed behind ${who(n.back)}`);
  return out;
}

const anyFault = pos => [1,2,3,4,5,6].some(z => faultsFor(z, pos).length > 0);

/* ---------- svg helpers ---------- */
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function txt(tag, attrs, s, parent) { const e = el(tag, attrs, parent); e.textContent = s; return e; }
function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

// Arrowhead markers, defined once per svg that needs them.
function arrowDefs(svg, id, cls) {
  const defs = el("defs", {}, svg);
  const mk = el("marker", { id, viewBox:"0 0 10 10", refX:"6", refY:"5",
                            markerWidth:"5", markerHeight:"5", orient:"auto-start-reverse" }, defs);
  el("path", { d:"M0,0 L10,5 L0,10 z", class: cls }, mk);
  return defs;
}

/* Draws the court floor, zone numbers, 3 m line and net into an empty svg.
   Returns the group that chapter content should be appended to. */
function drawCourt(svg, opt) {
  opt = opt || {};
  clear(svg);
  el("rect", { x:-76, y:-60, width:512, height:462, rx:16, class:"free" }, svg);
  if (opt.oppSide !== false) el("rect", { x:0, y:-60, width:360, height:60, class:"oppside" }, svg);
  el("rect", { x:0, y:0, width:360, height:360, class:"inner" }, svg);

  const back = el("g", {}, svg);                 // highlights sit under the court lines

  if (opt.zoneNumbers !== false) {
    // Zone numerals sit in each zone's bottom-left corner, clear of the players.
    ZONE_LABEL.forEach(([z,x,y]) => txt("text", { x:x*M, y:y*M, class:"ztxt" }, z, svg));
  }
  el("rect", { x:0, y:0, width:360, height:360, class:"cl", "stroke-width":3 }, svg);
  el("line", { x1:0, y1:120, x2:360, y2:120, class:"cl", "stroke-width":2 }, svg);
  el("line", { x1:-40, y1:0, x2:400, y2:0, class:"netline" }, svg);
  txt("text", { x:180, y:-14, "text-anchor":"middle", class:"ctxt", "letter-spacing":"2" },
      opt.netLabel || "NET · OPPONENT", svg);
  if (opt.lines !== false) {
    txt("text", { x:354, y:114, "text-anchor":"end", class:"ctxt" }, "3 m line", svg);
    txt("text", { x:4, y:376, class:"ctxt" }, "end line", svg);
  }
  const front = el("g", {}, svg);                // everything else sits on top
  return { back, front };
}

// A player disc. Returns handles so callers can move and relabel it cheaply.
function token(parent, label, cls, role) {
  const base = roleClass(role);
  const classes = c => ("pl " + base + " " + (c || "")).replace(/\s+/g, " ").trim();
  const g = el("g", { class: classes(cls) }, parent);
  el("circle", { r: 17 }, g);
  const t = txt("text", {}, label, g);
  const tag = el("text", { class:"tag", y:-24, "text-anchor":"middle" }, g);
  return {
    g, tag,
    label: t,
    move(x, y) { g.style.transform = `translate(${x * M}px,${y * M}px)`; },
    set(cls2) { g.setAttribute("class", classes(cls2)); },
  };
}

/* Converts a pointer event into court metres, for dragging. */
function toCourt(svg, ev) {
  const ctm = svg.getScreenCTM();
  if (!ctm) return null;
  const p = svg.createSVGPoint();
  p.x = ev.clientX; p.y = ev.clientY;
  const q = p.matrixTransform(ctm.inverse());
  return [q.x / M, q.y / M];
}

return { M, NS, PLAYERS, ROLES, ROLE_CLASS, roleClass, ZONE_NAME, ZONE_RECT, ZONE_LABEL, LINEUP, BASE, SERVE_SPOT, RECEIVE, PASSERS,
         zoneOf, isFront, nextZone, playZone, NEIGHBOURS, EDGE, legalBox, faultsFor, anyFault,
         el, txt, clear, arrowDefs, drawCourt, token, toCourt };
})();
