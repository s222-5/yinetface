const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
let engine = {};
vm.runInNewContext(fs.readFileSync("dist/geometry.js", "utf8"), engine);
const { classify, cloud } = engine;
const rect = (w, h) => [
  [0, 0],
  [w, 0],
  [w, h],
  [0, h],
  [0, 0],
];
const circle = (p) =>
  Array.from({ length: 65 }, (_, i) => [
    65 + 25 * Math.sin(2 * Math.PI * (i / 64) ** p),
    70 + 25 * Math.cos(2 * Math.PI * (i / 64) ** p),
  ]);
for (let [path, expected] of [
  [circle(1), 13],
  [circle(8), 13],
  [circle(0.8), 13],
  [rect(30, 30), 17],
  [rect(270, 60), 0],
  [rect(300, 70), 0],
  [rect(290, 122), 2],
  [
    [
      [5, 5],
      [90, 90],
    ],
    16,
  ],
  [
    [
      [5, 5],
      [90, 6],
    ],
    4,
  ],
])
  assert.equal(classify(path).t, expected);
let z = [
    [0, 0],
    [100, 0],
    [0, 100],
    [100, 100],
  ],
  library = [{ points: cloud(z), style: { t: 9 } }];
assert.equal(
  classify(
    z.map(([x, y]) => [x * 2 + 10, y * 2 + 11]),
    library,
  ).t,
  9,
);
assert.equal(classify(rect(120, 50), library).t, 0);
console.log("11 geometry checks passed");
// Exercise the same contextual recognition functions used by the canvas.
const studio = fs.readFileSync("dist/studio.js", "utf8");
const part = (first, last) =>
  studio.slice(
    studio.indexOf(first),
    studio.indexOf(last, studio.indexOf(first) + 1),
  );
vm.runInNewContext(
  `
let freeMode=false,a=[], sel=-1, slash=null, theme=0, library=[], names=[], say=()=>{}, clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
` +
    part("function item(", "function sample(") +
    part("function bound(", "function historyStep(") +
    part("function inside(", "function point(") +
    `
function run(paths){a=[];slash=null;paths.forEach(recognize);return a.map(o=>o.t).join(",")}`,
  engine,
);
const line = (x, y) => [
  [x, y],
  [x + 112, y],
];
assert.equal(
  engine.run([
    rect(290, 130),
    circle(1),
    circle(1).map(([x, y]) => [65 + (x - 65) * 0.32, 64 + (y - 70) * 0.32]),
    line(113, 44),
    line(113, 83),
  ]),
  "9",
);
assert.equal(
  engine.run([
    rect(290, 180),
    [
      [10, 10],
      [210, 160],
    ],
    [
      [210, 10],
      [10, 160],
    ],
  ]),
  "3",
);
assert.equal(engine.run([line(50, 60), line(50, 78), line(50, 96)]), "5");
assert.equal(engine.run([line(50, 60), line(50, 178), line(50, 296)]), "4,4,4");
assert.equal(
  engine.run(
    [0, 24, 48].map((dx) => circle(1).map(([x, y]) => [x * 0.3 + dx, y * 0.3])),
  ),
  "7",
);
console.log("5 multi-stroke checks passed");
let count = 0;
function check(actual, expected) {
  assert.equal(actual, expected);
  count++;
}
function oval(cx, cy, rx, ry, start = 0, len = 2 * Math.PI) {
  return Array.from({ length: 65 }, (_, i) => [
    cx + rx * Math.cos(start + (len * i) / 64),
    cy + ry * Math.sin(start + (len * i) / 64),
  ]);
}
for (let [rx, ry] of [
  [80, 30],
  [25, 90],
  [125, 12],
  [25, 25],
]) {
  check(engine.basic(oval(150, 160, rx, ry)).t, rx === ry ? 13 : 14);
  for (let side = 0; side < 4; side++) {
    const arc = oval(150, 160, rx, ry, Math.PI + (side * Math.PI) / 2, Math.PI);
    for (let path of [arc, [...arc].reverse(), [...arc, arc[0]]]) {
      const result = engine.basic(path);
      check(result.t, 15);
      check(result.side, side);
    }
  }
}
check(engine.run([circle(1)]), "13");
check(engine.run([circle(1), oval(65, 64, 8, 8)]), "1");
check(engine.run([circle(1), oval(100, 50, 8, 8)]), "13,13");
check(
  engine.run([rect(290, 130), circle(1), line(113, 44), line(113, 83)]),
  "2,13,4,4",
);
check(engine.run([rect(240, 55), line(40, 26)]), "18");
check(engine.run([rect(240, 55), oval(26, 26, 10, 10)]), "10");
check(engine.run([rect(90, 35), oval(70, 18, 11, 11)]), "11");
check(
  engine.run([
    rect(30, 30),
    [
      [6, 16],
      [13, 22],
      [24, 7],
    ],
  ]),
  "6",
);
check(engine.run([z]), "16");
check(engine.conflict(z, []), "");
check(Boolean(engine.conflict(z, library)), true);
check(Boolean(engine.conflict(circle(1), [])), true);
check(Boolean(engine.conflict(oval(55, 40, 44, 12), [])), true);
check(
  engine.classify(circle(1), [{ points: cloud(circle(1)), style: { t: 1 } }]).t,
  13,
);
check(engine.classify(z, [...library, ...library]).ambiguous, true);
console.log(count, "additional geometry, context and collision checks passed");
const edges = [
  [
    [10, 10],
    [210, 10],
  ],
  [
    [210, 98],
    [210, 11],
  ],
  [
    [10, 98],
    [210, 98],
  ],
  [
    [10, 96],
    [10, 10],
  ],
];
let joined = engine.combinePaths(edges);
assert.equal(joined.length, 1);
assert.equal(engine.basic(joined[0]).t, 2);
assert.equal(engine.combinePaths([edges[0], edges[2]]).length, 2);
assert.equal(engine.inkItem([edges[0], edges[2]]).traces.length, 2);
const arch = oval(100, 100, 50, 50);
assert.equal(
  engine.basic(engine.stitch(arch.slice(0, 33), arch.slice(32))).t,
  13,
);
assert.equal(
  engine.basic(engine.stitch(arch.slice(32).reverse(), arch.slice(0, 33))).t,
  13,
);
console.log("6 continuation checks passed");
const work = {};
vm.runInNewContext(
  "const theme=0;" +
    part("function item(", "function sample(") +
    part("const cloneValue =", "function groupSprite("),
  work,
);
const sourceParts = [
  { x: 20, y: 80, w: 210, h: 100, t: 2, target: 3, time: 500 },
  { x: 60, y: 120, w: 80, h: 20, t: 8, s: "Text" },
];
const master = work.makeMaster(sourceParts, "Card");
assert.equal(master.originalW, 210);
assert.equal(master.originalH, 100);
assert.equal(master.parts[1].x, 40);
assert.equal(master.parts[1].y, 40);
assert.equal(master.parts[0].target, undefined);
assert.equal(master.parts[0].time, undefined);
const editable = work.masterParts(master);
assert.equal(editable[1].x - editable[0].x, 40);
assert.equal(editable[1].y - editable[0].y, 40);
editable[1].s = "Edited";
assert.equal(master.parts[1].s, "Text");
assert.throws(() => work.makeMaster([], "Empty"));
assert.throws(() => work.makeMaster([master], "Nested"));
console.log("11 component checks passed");
vm.runInNewContext(
  "const ops=['Birleştir','Çıkar','Kesiştir','Dışla'];" +
    part("function primitive(", "function maskCanvas("),
  work,
);
const boxLayer = work.item(17, 10, 10, 100, 100),
  discLayer = work.item(13, 60, 10, 100, 100);
const cut = work.compound([boxLayer, discLayer], 1);
assert.equal(cut.w, 150);
assert.equal(cut.h, 100);
assert.equal(cut.layers[1].x, 50);
assert.equal(work.unpack(cut)[1].x, 60);
cut.w = 300;
assert.equal(work.unpack(cut)[1].x, 110);
assert.equal(work.unpack(cut)[1].t, 14);
assert.equal(discLayer.t, 13);
assert.equal(work.canCombine(cut), true);
assert.equal(work.canCombine({ t: 16 }), false);
console.log("9 shape composition checks passed");
const i18n = { navigator: { language: "en-GB" } };
vm.runInNewContext(fs.readFileSync("dist/geometry.js", "utf8"), i18n);
assert.equal(i18n.tr("Şekil işlemleri"), "Shape operations");
assert.equal(i18n.tr("Deneme Kartı"), "Deneme Kartı");
assert.equal(
  i18n.ui(
    '<label>Şeffaflık<input aria-label="Genişlik" placeholder="Metin"></label>',
  ),
  '<label>Transparency<input aria-label="Width" placeholder="Text"></label>',
);
assert.equal(i18n.ui("<button>Sil</button>"), "<button>Delete</button>");
assert.equal(i18n.conflict([], []), "Draw a shortcut in a single stroke.");
vm.runInNewContext("english=false", i18n);
assert.equal(i18n.tr("Gösterge"), "Gösterge");
assert.equal(i18n.ui("<button>Sil</button>"), "<button>Sil</button>");
console.log("7 localization checks passed");
const layout = {};
vm.runInNewContext(
  part("function arrangeLayers(", "function layerSheet("),
  layout,
);
const blocks = [
  { x: 0, y: 0, w: 40, h: 10 },
  { x: 45, y: 40, w: 20, h: 50 },
  { x: 120, y: 80, w: 30, h: 20 },
];
const align = layout.arrangeLayers;
assert.equal(align(blocks, "x", "gap"), true);
assert.equal(blocks[1].x, 70);
align(blocks, "y", 1);
assert.deepEqual(
  blocks.map((o) => o.y),
  [90, 50, 80],
);
align(blocks, "x", 0);
assert.deepEqual(
  blocks.map((o) => o.x),
  [0, 0, 0],
);
assert.equal(align(blocks, "x", "gap"), false);
assert.deepEqual(
  blocks.map((o) => o.x),
  [0, 0, 0],
);
align([blocks[0]], "x", 0.5);
assert.equal(blocks[0].x, 160);
align([blocks[0]], "y", 0.5);
assert.equal(blocks[0].y, 295);
console.log("8 layout checks passed");
// Sweep start angle, aspect ratio, rounded corners and mild hand jitter.
function loop(power, ratio, phase, tilt) {
  const bend = (n) => Math.sign(n) * Math.abs(n) ** (2 / power);
  return Array.from({ length: 97 }, (_, i) => {
    const t = phase + (i * Math.PI) / 48,
      x = ratio * bend(Math.cos(t)),
      y = bend(Math.sin(t));
    return [
      150 +
        60 *
          (x * Math.cos(tilt) - y * Math.sin(tilt) + 0.018 * Math.cos(7 * t)),
      210 +
        60 *
          (x * Math.sin(tilt) + y * Math.cos(tilt) + 0.019 * Math.sin(9 * t)),
    ];
  });
}
let misses = [];
for (const exponent of [2, 3.2, 4, 7])
  for (const ratio of [1, 0.93, 1.36])
    for (const phase of [0, 0.38, 1.1])
      for (const tilt of [-0.08, 0, 0.08]) {
        const result = engine.basic(loop(exponent, ratio, phase, tilt));
        const expected =
          exponent === 2 ? (ratio > 1.2 ? 14 : 13) : ratio > 1.2 ? 2 : 17;
        if (result.t !== expected)
          misses.push([exponent, ratio, phase, tilt, result.t]);
      }
console.log("108 loop checks, mismatches", misses.length, misses.slice(0, 4));
assert.equal(misses.length, 0);
