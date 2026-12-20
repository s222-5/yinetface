let english = (() => {
  try {
    if (localStorage.cizgiLang) return localStorage.cizgiLang === "en";
  } catch {}
  return (
    typeof navigator !== "undefined" && !/^(tr|tk)\b/i.test(navigator.language)
  );
})();
const englishLabels = {
  Yinetface: "Yinetface",
  Bileşenlerim: "My components",
  "Çizim rehberi": "Drawing guide",
  Ekranlar: "Screens",
  Önizle: "Preview",
  Vazgeç: "Cancel",
  "Bileşen adı": "Component name",
  Kaydet: "Save",
  "Şekli çiz veya eklemek için dokun.": "Draw a shape or tap to add it.",
  "Mobil tuval": "Mobile canvas",
  Katmanlar: "Layers",
  "Düzenlemek için bir katman seç.": "Select a layer to edit it.",
  "Çoklu çiz": "Multi-stroke",
  "Boş alana çiz veya düzenlemek için dokun.":
    "Draw on the canvas or tap to edit.",
  İptal: "Cancel",
  Bitir: "Finish",
  Çiz: "Draw",
  Taşı: "Move",
  "Bileşen ekle": "Add component",
  Ekle: "Add",
  "Geri al": "Undo",
  Yinele: "Redo",
  Buton: "Button",
  Avatar: "Avatar",
  Kart: "Card",
  Görsel: "Image",
  Ayırıcı: "Divider",
  Menü: "Menu",
  Onay: "Checkbox",
  Gösterge: "Page dots",
  Metin: "Text",
  Profil: "Profile",
  "Arama alanı": "Search bar",
  Anahtar: "Switch",
  "Alt menü": "Bottom bar",
  Daire: "Circle",
  Elips: "Ellipse",
  "Yarım oval": "Half oval",
  "Serbest şekil": "Freeform",
  "Kare / kutu": "Rectangle",
  "Metin alanı": "Text field",
  "Geniş, basık dikdörtgen": "Draw a wide, short rectangle",
  "Daire içine küçük bir baş dairesi": "Draw a small head inside a circle",
  "Büyük dikdörtgen": "Draw a large rectangle",
  "Kartın içine iki çizgiyle X": "Draw an X inside a card",
  "Yatay çizgi": "Draw a horizontal line",
  "Alt alta üç kısa çizgi": "Stack three short lines",
  "Küçük kare içine tik": "Draw a check inside a small square",
  "Yan yana üç küçük daire": "Draw three small circles in a row",
  "Dokunarak ekle": "Tap to add",
  "Kart içine avatar ve sağa iki çizgi":
    "Add an avatar and two lines to a card",
  "Butonun soluna küçük daire": "Draw a small circle on the left of a button",
  "Kısa butonun sağına daire": "Draw a circle on the right of a short button",
  "Tek tur, uçları birleştir": "Close the loop in one stroke",
  "Yatay veya dikey oval": "Draw a wide or tall oval",
  "Bir uçtan diğerine yay çiz": "Draw an arc from end to end",
  "Serbest modda istediğini çiz": "Sketch any shape in freehand mode",
  "Küçük kare": "Draw a small square",
  "Buton içine yatay çizgi": "Draw a line inside a button",
  "Sık kullanılanlar": "Essentials",
  "Gezinme ve içerik": "Navigation and content",
  Şekiller: "Shapes",
  Keşif: "Explore",
  "Zirveye doğru": "To the summit",
  "Kaçkar Dağları   ·   2.400 m": "Kaçkar Mountains   ·   2,400 m",
  "Rotayı keşfet": "Explore route",
  "Özel bileşen": "Custom component",
  Üçgen: "Triangle",
  Çokgen: "Polygon",
  Yıldız: "Star",
  Baklava: "Diamond",
  "Bileşik şekil": "Compound shape",
  "Üç köşeli şekil": "Three-sided shape",
  "Kenar sayısını ayarla": "Set the number of sides",
  "Uç sayısını ayarla": "Set the number of points",
  "Baklava biçimi": "Diamond shape",
  "Kaynak şekilleri düzenlemek için ayır.":
    "Separate to edit the original shapes.",
  Birleştir: "Union",
  Çıkar: "Subtract",
  Kesiştir: "Intersect",
  Dışla: "Exclude",
  Rota: "Route",
  "Rota detayları": "Route details",
  "Dağ rehberi": "Mountain guide",
  "Geri dön": "Go back",
  Tasarım: "Design",
  "Yerel kayıt kapalı. PNG ile kaydet.":
    "Local storage is unavailable. Export a PNG.",
  Geri: "Back",
  " ekran": " screens",
  "Metin girin": "Enter text",
  "Ad Soyad": "Full name",
  "Profili görüntüle": "View profile",
  "Ara…": "Search…",
  "Ana sayfa": "Home",
  Ara: "Search",
  Bileşenler: "Components",
  Kapat: "Close",
  "Şekli çiz veya eklemek için dokun. Bileşene dokunarak türünü değiştir veya kendi kütüphanene kaydet.":
    "Draw a shape or tap to add it. Tap a component on the canvas to change its type or save it to your library.",
  "Akıllı çizim": "Smart draw",
  "Serbest çizim": "Freehand",
  "Serbest mod, açık ve yarım çizimleri olduğu gibi korur.":
    "Freehand keeps open and partial strokes as drawn.",
  Serbest: "Freehand",
  "Serbest çizim · Şekiller dönüştürülmez.": "Freehand · Recognition is off.",
  "Bileşenlerim · ": "My components · ",
  "Sürükle · Köşeden boyutlandır · Dokunarak düzenle":
    "Drag to move, resize from a corner or tap to edit.",
  "Bileşeni düzenle": "Edit component",
  "Yazı boyutu": "Font size",
  "Boyut · px": "Size · px",
  Genişlik: "Width",
  Yükseklik: "Height",
  Sil: "Delete",
  Uygula: "Apply",
  Görünüm: "Style",
  Özel: "Custom",
  "Material stili": "Material style",
  Köşe: "Corner radius",
  Otomatik: "Auto",
  "Dokununca aç": "Open on tap",
  "Bağlantı yok": "No link",
  Geçiş: "Transition",
  Kaydır: "Slide",
  "Soluk geçiş": "Fade",
  Anında: "Instant",
  Büyüt: "Zoom",
  "Bu çizimi kısayol olarak öğren": "Learn this stroke as a shortcut",
  Renk: "Color",
  "HEX renk kodu": "HEX color code",
  "#F80 veya #FF8800 biçiminde gir.": "Enter a color like #F80 or #FF8800.",
  Şeffaflık: "Transparency",
  "Şeffaflık yüzdesi": "Transparency percentage",
  "Tam renkli kart": "Solid card",
  "Bileşen önizlemesi": "Component preview",
  Tetikleyici: "Trigger",
  Dokun: "Tap",
  "Uzun bas": "Long press",
  "Sola kaydır": "Swipe left",
  "Sağa kaydır": "Swipe right",
  "Hedef ekran": "Target screen",
  "İsteğe bağlı tek çizgilik kısayol. Yerleşik şekiller korunur.":
    "Draw an optional single-stroke shortcut. Built-in gestures are reserved.",
  "Kısayolu kaldır": "Remove shortcut",
  "Üst yarı": "Top half",
  "Sağ yarı": "Right half",
  "Alt yarı": "Bottom half",
  "Sol yarı": "Left half",
  Kalınlık: "Stroke",
  "İç dolgu": "Fill",
  "En alta taşı": "Send to back",
  "En üste taşı": "Bring to front",
  "Şekilleri ayır": "Separate shapes",
  "İşlemi değiştir": "Change operation",
  "Parçaları ayrı ayrı düzenleyebilirsin.":
    "You can now edit each shape separately.",
  Kopyala: "Duplicate",
  "Kenar / uç sayısı": "Sides / points",
  "Kısayol uygun.": "Shortcut available.",
  "Bileşene bir ad ver.": "Name your component.",
  "Kütüphane dolu.": "Your library is full.",
  "Bu ad kullanımda.": "This name is taken.",
  " · Kütüphaneye eklendi": " · Added to library",
  "1080 × 1800 px · Bileşenlerin şeffaflık ayarları korunur.":
    "1080 × 1800 px · Component transparency is preserved.",
  "Şeffaf arka plan": "Transparent background",
  "Beyaz arka plan": "White background",
  " · Düzenlemek için dokun.": " · Tap to edit.",
  "Görsel · Türü değiştirmek için dokun.": "Image · Tap to change type.",
  "Görsel için çapraz çizgiyi tamamla.": "Complete the X to create an image.",
  "Kişisel çizim · ": "Custom stroke · ",
  "Benzer kısayollar var · Çizim korundu.":
    "Similar shortcuts found. Kept your drawing.",
  " · Türü değiştirmek için dokun.": " · Tap to change type.",
  "% · Sıfırla": "% · Reset",
  " · Önizleme": " · Preview",
  "Seçili ekranın adı": "Screen name",
  "Adı kaydet": "Rename",
  "Yeni bileşenlerin stili": "Default style for new components",
  "+ Boş ekran": "+ Blank screen",
  "Bağlantı çiz": "Link screens",
  " kopya": " copy",
  "Ekran ": "Screen ",
  Eminim: "Confirm",
  "Ekran 1": "Screen 1",
  "Ekran boş.": "This screen is empty.",
  "Önizlemeyi kapat": "Exit preview",
  "Önizleme · Bağlantılı bir bileşene dokun.":
    "Preview · Tap a linked component.",
  "Bu alana bağlantı atanmadı.": "No link assigned here.",
  "Taşımak için sürükle": "Drag to move",
  "Uçtan devam et veya ayrı bir çizgi çiz.":
    "Continue from an endpoint or start a new line.",
  " çizgi · Devam et veya bitir": " strokes · Continue or finish",
  "Parmağını kaldırıp çizmeye devam et.": "Lift your finger between strokes.",
  "Tek şekil olarak kaydedildi. Düzenlemek için dokun.":
    "Saved as one shape. Tap to edit.",
  Escape: "Escape",
  "Çevrimdışı kayıt kullanılamıyor.": "Offline storage unavailable.",
  Bitti: "Done",
  "Soldaki bileşenden sağdaki ekrana sürükle.":
    "Drag a component on the left to a screen on the right.",
  " · Bağlandı": " · Linked",
  " · Hedefi seç": " · Choose a destination",
  "Önce bir bileşene dokun.": "Tap a component first.",
  "Araçları gizle veya göster": "Toggle focus mode",
  "Invalid component contents": "Invalid component contents",
  "Ayrı bir tuvalde çiz, parçaları birleştir ve istediğin ekranda kullan.":
    "Build on a separate canvas, combine shapes and reuse your components on any screen.",
  "＋ Yeni bileşen": "＋ New component",
  "Kaydettiğin bileşenler burada görünecek.":
    "Your saved components will appear here.",
  Düzenle: "Edit",
  "Bu kopyadaki değişiklikler kütüphaneyi etkilemez.":
    "Edits to this copy leave the original in your library unchanged.",
  "Parçaları düzenle": "Edit parts",
  "Şeffaflık %": "Transparency %",
  Bileşen: "Component",
  "Geometrik şekiller ekle, üst üste taşı ve İşlemler’e dokun.":
    "Overlap shapes, then tap Operations.",
  "Önce çiz veya + ile bir parça ekle.": "Draw or tap + to add a part first.",
  "Ad kullanımda. Başka bir ad seç.": "Name taken. Choose a different name.",
  " · Kaydedildi": " · Saved",
  "Taslak diske kaydedilemedi.": "Could not save your draft.",
  "Şekil işlemleri": "Shape operations",
  "Tabanı değiştir": "Change base",
  "En az iki kapalı şekil ekle. Serbest çizimlerde Kapat veya İç dolgu seç.":
    "Add at least two closed shapes. For freehand paths, select Close or Fill.",
  "İlk seçim tabandır. Çıkar, diğer şekilleri tabandan keser. Şekillerin içi dolu kabul edilir.":
    "The first shape is the base. Subtract cuts the other shapes out of it. All shapes are treated as filled.",
  "Taban · ": "Base · ",
  "Sonucu daha sonra ayırabilirsin.": "You can separate the result later.",
  "İki veya daha fazla şekil seç.": "Select at least two shapes.",
  "Sonuç boş. Tabanı veya konumu değiştir.":
    "Empty result. Change the base or move the shapes.",
  " · Parçaları ayırmak için şekle dokun.": " · Tap the shape to separate it.",
  Dikdörtgen: "Rectangle",
  İşlemler: "Operations",
  "Tek hareketle bir kısayol çiz.": "Draw a shortcut in a single stroke.",
  "Bu hareket yerleşik bir şekle ait. Farklı bir işaret çiz.":
    "That gesture is reserved. Try a different one.",
  "Benzer bir kısayol zaten var: ": "Similar shortcut already saved — ",
  "Kayıtlı hareket": "Saved gesture",
  "iOS stili": "iOS style",
  "Kütüphaneme kaydet": "Save to my library",
  "PNG kaydet": "Export PNG",
  "2 saniye bekle": "After 2 seconds",
  "Yinetface • Mobil tasarım": "Yinetface • Mobile design",
  "Yeni ekran": "New screen",
  "Cihaza kaydedildi": "Saved on device",
  Kaydedilemedi: "Could not save",
  "Bileşen ara": "Search components",
  "Eşleşme bulunamadı.": "No matches found.",
  Tuval: "Canvas",
  Kütüphane: "Library",
  "Önizlemeden çık": "Exit preview",
  Kılavuz: "Guide",
  "Şekil ekle": "Add shape",
  "Çizim modu": "Drawing mode",
  Düzenleyici: "Editor",
};
function tr(text) {
  return english && Object.hasOwn(englishLabels, text)
    ? englishLabels[text]
    : text;
}
// Only static interface templates pass through this function. User content is assigned via textContent.
function ui(markup) {
  if (!english) return markup;
  return markup.replace(
    /(>)([^<>]+)(?=<|$)|((?:title|aria-label|placeholder)=")([^"]+)"/g,
    (_, tag, text, attr, label) =>
      tag
        ? tag + text.replace(text.trim(), tr(text.trim()))
        : attr + tr(label) + '"',
  );
}
// Fixed arc-length samples keep slow corners from dominating a gesture.
const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function samplePath(path, n = 32) {
  const length = [0];
  for (let i = 1; i < path.length; i++)
    length.push(length[i - 1] + distance(path[i], path[i - 1]));
  let j = 1;
  return Array.from({ length: n }, (_, i) => {
    let pos = (length.at(-1) * i) / (n - 1);
    while (j < path.length - 1 && length[j] < pos) j++;
    let r = (pos - length[j - 1]) / (length[j] - length[j - 1] || 1);
    return path[j - 1].map((v, k) => v + r * (path[j][k] - v));
  });
}
// Ramer–Douglas–Peucker with distance to the finite segment.
function simplify(p, eps) {
  const [x, y] = p[0],
    dx = p.at(-1)[0] - x,
    dy = p.at(-1)[1] - y;
  let max = eps,
    split = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const u = p[i][0] - x,
      v = p[i][1] - y,
      r = Math.max(
        0,
        Math.min(1, (u * dx + v * dy) / (dx * dx + dy * dy || 1)),
      );
    const gap = Math.hypot(u - r * dx, v - r * dy);
    if (gap > max) {
      max = gap;
      split = i;
    }
  }
  return split
    ? simplify(p.slice(0, split + 1), eps)
        .slice(0, -1)
        .concat(simplify(p.slice(split), eps))
    : [p[0], p.at(-1)];
}
// $Q variant for a small personal library. Exact nearest distances replace grid lookup.
function cloud(path) {
  const pts = samplePath(path),
    mean = [0, 1].map((k) => pts.reduce((s, p) => s + p[k], 0) / 32);
  const span = Math.max(
    1,
    ...[0, 1].map(
      (k) =>
        Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k])),
    ),
  );
  return pts.map((p) => p.map((v, k) => (v - mean[k]) / span));
}
function matchQ(A, B) {
  let best = Infinity;
  for (const [a, b] of [
    [A, B],
    [B, A],
  ]) {
    const costs = a.map((p) =>
      b.map((q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2),
    );
    const floor = costs.map((row) => Math.min(...row));
    for (let start = 0; start < 32; start += 5) {
      let lower = 0;
      for (let j = 0; j < 32; j++) lower += (32 - j) * floor[(j + start) % 32];
      if (lower >= best) continue;
      let used = new Set(),
        score = 0;
      for (let j = 0; j < 32 && score < best; j++) {
        const row = costs[(j + start) % 32];
        let k = -1;
        for (let i = 0; i < 32; i++)
          if (!used.has(i) && (k < 0 || row[i] < row[k])) k = i;
        used.add(k);
        score += (32 - j) * row[k];
      }
      best = Math.min(best, score);
    }
  }
  return Math.sqrt(best / 528);
}
// Recognition and rendering share these IDs. Only the freehand fallback can
// trigger shortcuts. A trained template never overrides a built-in shape.
function basic(path) {
  const X = path.map((p) => p[0]),
    Y = path.map((p) => p[1]),
    x = Math.min(...X),
    y = Math.min(...Y);
  const w = Math.max(...X) - x,
    h = Math.max(...Y) - y,
    scale = Math.max(w, h);
  const pts = samplePath(path, 64);
  if (scale < 5) return { t: 16 };
  const line = simplify(pts, Math.max(1.7, scale * 0.038)).length === 2;
  if (line) return { t: w > 4 * h ? 4 : 16, line: true };
  if (w < 4 || h < 4) return { t: 16 };
  // Re-sample after axis normalization, so even long thin ellipses retain their ends.
  const p = samplePath(
    pts.map(([u, v]) => [(u - x) / w, (v - y) / h]),
    64,
  );
  const closed = distance(p[0], p.at(-1)) < 0.32;
  const error =
    p.reduce(
      (s, [u, v]) => s + Math.abs(Math.hypot(u - 0.5, v - 0.5) - 0.5),
      0,
    ) / 64;
  const perimeter = p.slice(1).reduce((s, v, i) => s + distance(v, p[i]), 0);
  // Measure straight sides before fitting an ellipse. The fourth harmonic
  // lets perpendicular edges reinforce each other while curved tangents cancel.
  const square = Math.abs(w - h) / scale <= 0.16;
  const box = () =>
    scale < 43 || square
      ? { t: 17, square }
      : { t: w / h > 2.35 && h < 72 ? 0 : 2 };
  let boxLike = false;
  if (closed && perimeter > 2.75 && perimeter < 4.65) {
    let straight = 0,
      edges = [0, 0, 0, 0];
    for (let i = 0; i < 63; i++) {
      const before = p[(i + 60) % 63],
        after = p[(i + 3) % 63];
      const angle = Math.atan2(after[1] - before[1], after[0] - before[0]);
      const score = Math.cos(4 * angle);
      straight += score;
      if (score > 0.28) {
        const [u, v] = p[i];
        if (Math.abs(Math.cos(angle)) > 0.7) {
          if (v < 0.13) edges[0]++;
          if (v > 0.87) edges[2]++;
        } else {
          if (u < 0.13) edges[1]++;
          if (u > 0.87) edges[3]++;
        }
      }
    }
    if (straight / 63 > 0.22 && edges.every((n) => n >= 4)) boxLike = true;
  }
  if (
    !boxLike &&
    closed &&
    error < 0.055 &&
    perimeter > 2.65 &&
    perimeter < 3.85
  )
    return { t: Math.abs(w - h) / scale <= 0.15 ? 13 : 14 };
  // Rotate normalized coordinates into the top half; allow an optional diameter.
  const turns = [
    (u, v) => [u, v],
    (u, v) => [v, 1 - u],
    (u, v) => [1 - u, 1 - v],
    (u, v) => [1 - v, u],
  ];
  for (let side = 0; side < 4; side++) {
    const arc = p.map((q) => turns[side](...q));
    const error =
      arc.reduce((s, [u, v]) => {
        let e = Math.abs(Math.hypot(2 * u - 1, 1 - v) - 1);
        return s + (closed ? Math.min(e, 1 - v) : e);
      }, 0) / 64;
    if (
      error < 0.068 &&
      arc.some(([u, v]) => u < 0.07 && v > 0.84) &&
      arc.some(([u, v]) => u > 0.93 && v > 0.84) &&
      arc.filter(([u, v]) => v < 0.6).length > 14 &&
      perimeter < 3.98
    )
      return { t: 15, side, chord: closed };
  }
  if (boxLike) return box();
  if (!closed) return { t: 16 };
  const border = p.filter(
    ([u, v]) => Math.min(u, v, 1 - u, 1 - v) < 0.11,
  ).length;
  if (border < 49 || perimeter < 3.18 || perimeter > 4.65) return { t: 16 };
  return box();
}
function classify(path, library = []) {
  const base = basic(path),
    shape = cloud(path);
  if (base.t !== 16 || base.line) return { ...base, shape };
  const hits = library
    .filter((e) => e.points)
    .map((e) => [matchQ(shape, e.points), e])
    .filter(([score]) => score < 0.087);
  if (hits.length !== 1) return { ...base, shape, ambiguous: hits.length > 1 };
  const custom = hits[0][1];
  return { t: custom.style.t, shape, custom };
}
function conflict(path, library) {
  if (path.length < 2) return tr("Tek hareketle bir kısayol çiz.");
  const base = basic(path);
  if (base.t !== 16 || base.line)
    return tr("Bu hareket yerleşik bir şekle ait. Farklı bir işaret çiz.");
  const pattern = cloud(path);
  const prior = library.find(
    (e) => e.points && matchQ(pattern, e.points) < 0.14,
  );
  return prior
    ? tr("Benzer bir kısayol zaten var: ") +
        (prior.name || tr("Kayıtlı hareket"))
    : "";
}

// Try both ends and both directions, without ever bridging a distant gap.
function stitch(first, second, radius = 12) {
  let pairs = [
    [first, second],
    [first, second.slice().reverse()],
    [second, first],
    [second.slice().reverse(), first],
  ];
  let gap = (pair) => distance(pair[0].at(-1), pair[1][0]);
  let [left, right] = pairs.sort((a, b) => gap(a) - gap(b))[0];
  if (distance(left.at(-1), right[0]) > radius) return null;
  let joint = left.at(-1).map((v, i) => (v + right[0][i]) / 2);
  return [...left.slice(0, -1), joint, ...right.slice(1)];
}
function combinePaths(paths, radius = 12) {
  let parts = paths.slice();
  for (let i = 0; i < parts.length; i++) {
    for (let j = i + 1; j < parts.length; j++) {
      const joined = stitch(parts[i], parts[j], radius);
      if (!joined) continue;
      parts[i] = joined;
      parts.splice(j, 1);
      i = -1;
      break;
    }
  }
  return parts;
}
function inkItem(paths) {
  let x = Infinity,
    y = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  for (let line of paths)
    for (let [u, v] of line) {
      x = Math.min(x, u);
      y = Math.min(y, v);
      right = Math.max(right, u);
      bottom = Math.max(bottom, v);
    }
  const w = Math.max(3, right - x),
    h = Math.max(3, bottom - y);
  const traces = paths.map((line) =>
    samplePath(line, Math.min(160, Math.max(3, line.length))).map(([u, v]) => [
      (u - x) / w,
      (v - y) / h,
    ]),
  );
  return { t: 16, x, y, w, h, s: "", k: 0, f: 0, traces };
}
