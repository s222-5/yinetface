const root = document.getElementById("app"),
  shell = root.innerHTML;
function mount(snapshot) {
  document.documentElement.lang = english ? "en" : "tr";
  document.title = tr("Yinetface • Mobil tasarım");
  root.innerHTML = ui(shell);
  const events = new AbortController();
  const $ = (id) => document.getElementById(id),
    ctx = $("c").getContext("2d"),
    names = [
      tr("Buton"),
      "Avatar",
      tr("Kart"),
      tr("Görsel"),
      tr("Ayırıcı"),
      tr("Menü"),
      tr("Onay"),
      tr("Gösterge"),
      tr("Metin"),
      tr("Profil"),
    ],
    paths = [
      "M2 6L22 5V18L2 19Z",
      "M12 3a9 9 0 1 1-1 0",
      "M2 3H22V21H2Z",
      "M2 4H22V20H2ZM2 4L22 20M22 4L2 20",
      "M2 12L22 11",
      "M3 6H21M3 12H21M3 18H21",
      "M5 5H19V19H5Z",
      "M5 10a2 2 0 1 1-.1 0M12 10a2 2 0 1 1-.1 0M19 10a2 2 0 1 1-.1 0",
      "M4 5H20M12 5V20M8 20H16",
      "M2 4H22V20H2ZM7 10a2 2 0 1 1-.1 0M12 10h6M12 14h5",
    ],
    palette = [
      "#6748eb",
      "#222039",
      "#007e76",
      "#cf3566",
      "#b55416",
      "#3767cb",
      "#8c88a3",
    ];
  names.push(tr("Arama alanı"), tr("Anahtar"), tr("Alt menü"));
  paths.push(
    "M10 3a7 7 0 1 1-.1 0M15 15l6 6",
    "M7 6H17A6 6 0 0 1 17 18H7A6 6 0 0 1 7 6M16 10v4",
    "M2 7H22V18H2ZM6 12h1m4 0h1m4 0h1",
  );
  names.push(
    tr("Daire"),
    tr("Elips"),
    tr("Yarım oval"),
    tr("Serbest şekil"),
    tr("Kare / kutu"),
    tr("Metin alanı"),
  );
  paths[1] = "M12 2a10 10 0 1 1-.01 0M12 6a3 3 0 1 1-.01 0M6 19Q12 11 18 19";
  paths.push(
    "M12 3a9 9 0 1 1-.01 0",
    "M12 6a10 6 0 1 1-.01 0",
    "M2 17a10 10 0 0 1 20 0",
    "M2 17Q9 -3 9 12T21 8",
    "M4 4H20V20H4Z",
    "M2 5H22V19H2ZM6 12H16",
  );
  const tips = [
    tr("Geniş, basık dikdörtgen"),
    tr("Daire içine küçük bir baş dairesi"),
    tr("Büyük dikdörtgen"),
    tr("Kartın içine iki çizgiyle X"),
    tr("Yatay çizgi"),
    tr("Alt alta üç kısa çizgi"),
    tr("Küçük kare içine tik"),
    tr("Yan yana üç küçük daire"),
    tr("Dokunarak ekle"),
    tr("Kart içine avatar ve sağa iki çizgi"),
    tr("Butonun soluna küçük daire"),
    tr("Kısa butonun sağına daire"),
    tr("Dokunarak ekle"),
    tr("Tek tur, uçları birleştir"),
    tr("Yatay veya dikey oval"),
    tr("Bir uçtan diğerine yay çiz"),
    tr("Serbest modda istediğini çiz"),
    tr("Küçük kare"),
    tr("Buton içine yatay çizgi"),
  ];
  const groups = [
    [tr("Sık kullanılanlar"), [0, 18, 8, 2, 3, 1, 6, 11]],
    [tr("Gezinme ve içerik"), [10, 5, 12, 9, 7, 4]],
    [tr("Şekiller"), [13, 14, 15, 17, 16]],
  ];
  let freeMode = false,
    suggestMode = false;
  const drawLabel = () =>
    freeMode
      ? tr("Serbest")
      : suggestMode
        ? english
          ? "Suggest"
          : "Öner"
        : tr("Çiz");
  try {
    freeMode = localStorage.yinInk === "raw";
    suggestMode = localStorage.yinInk === "suggest";
  } catch {}
  let draft = null,
    continuation = null;

  function item(t, x, y, w, h, s = "", f = 0, k = 0) {
    return { t, x, y, w, h, s, f, k };
  }
  function sample() {
    return [
      item(5, 24, 23, 23, 21, "", 0, 1),
      item(8, 64, 19, 190, 30, tr("Keşif"), 19, 1),
      item(1, 301, 16, 36, 36),
      item(3, 22, 78, 316, 216),
      item(7, 155, 303, 50, 16),
      item(8, 24, 333, 312, 42, tr("Zirveye doğru"), 30, 1),
      item(8, 24, 377, 312, 27, tr("Kaçkar Dağları   ·   2.400 m"), 16, 6),
      { ...item(2, 22, 423, 316, 78), corner: 16 },
      item(8, 40, 434, 88, 21, english ? "Distance" : "Mesafe", 12, 6),
      item(8, 146, 434, 75, 21, english ? "Time" : "Süre", 12, 6),
      item(8, 235, 434, 96, 21, english ? "Level" : "Seviye", 12, 6),
      item(8, 40, 456, 92, 28, english ? "8.6 km" : "8,6 km", 18, 1),
      item(8, 146, 456, 75, 28, english ? "3 h" : "3 sa", 18, 1),
      item(8, 235, 456, 90, 28, english ? "Moderate" : "Orta", 18, 1),
      item(0, 22, 522, 316, 54, tr("Rotayı keşfet"), 17),
    ];
  }
  let sprites = new WeakMap();
  let workshop = null;
  names.push(tr("Özel bileşen"));
  paths.push("M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z");
  names.push(
    tr("Üçgen"),
    tr("Çokgen"),
    tr("Yıldız"),
    tr("Baklava"),
    tr("Bileşik şekil"),
  );
  paths.push(
    "M12 3L22 21H2Z",
    "M2 12L7 3H17L22 12L17 21H7Z",
    "M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z",
    "M12 2L21 12L12 22L3 12Z",
    "M4 4H15V9H20V20H9V15H4Z",
  );
  tips[20] = tr("Üç köşeli şekil");
  tips[21] = tr("Kenar sayısını ayarla");
  tips[22] = tr("Uç sayısını ayarla");
  tips[23] = tr("Baklava biçimi");
  tips[24] = tr("Kaynak şekilleri düzenlemek için ayır.");
  const ops = [tr("Birleştir"), tr("Çıkar"), tr("Kesiştir"), tr("Dışla")];
  const reservedNames = [
    ...new Set([
      ...names,
      ...Object.entries(englishLabels)
        .filter(([a, b]) => names.includes(a) || names.includes(b))
        .flat(),
      "Dikdörtgen",
    ]),
  ];
  const foldName = (name) =>
    name.normalize("NFC").replace(/[İıI]/g, "i").toLowerCase();
  const layerName = (o) =>
    o.layerName || (o.t === 24 ? ops[o.op] : o.s || names[o.t]);
  let a = sample(),
    past = [],
    future = [],
    sel = -1,
    drag = false,
    view = false,
    stroke = null,
    prev,
    initial,
    choice = [],
    hint = tr("Boş alana çiz veya düzenlemek için dokun."),
    local = true;
  let library = [],
    screens = [
      { id: 1, title: tr("Keşif"), items: a },
      {
        id: 2,
        title: tr("Rota"),
        items: [
          item(8, 25, 30, 300, 48, tr("Rota detayları"), 30, 1),
          item(3, 24, 99, 312, 236),
          item(9, 24, 365, 312, 86, tr("Dağ rehberi")),
          { ...item(0, 24, 519, 312, 54, tr("Geri dön")), target: 1 },
        ],
      },
    ],
    current = 1,
    theme = 0;
  a.at(-1).target = 2;
  const screenNow = () => screens.find((p) => p.id === current);
  const copy = () => {
    screenNow().items = a;
    return JSON.stringify({ screens, current, theme, library });
  };
  function restore(raw) {
    let data = JSON.parse(raw);
    screens = data.screens;
    current = data.current;
    theme = data.theme;
    library = data.library;
    a = screenNow().items;
    sel = -1;
    slash = null;
  }
  let slash = null;
  try {
    if (snapshot) {
      restore(snapshot.data);
      past = snapshot.past;
      future = snapshot.future;
      freeMode = snapshot.freeMode;
      sel = snapshot.sel;
    } else if (localStorage.studio2) restore(localStorage.studio2);
    else if (
      localStorage.cizgi &&
      localStorage.cizgi !== JSON.stringify(sample())
    ) {
      a = JSON.parse(localStorage.cizgi);
      screens = [{ id: 1, title: tr("Tasarım"), items: a }];
    }
  } catch {
    local = false;
  }
  const say = (t) => ($("msg").textContent = t),
    clamp = (v, l, h) => Math.max(l, Math.min(v, h));
  function commit(before) {
    if (before !== copy()) {
      past.push(before);
      while (
        past.length > 1 &&
        (past.length > 80 ||
          past.reduce((n, data) => n + data.length, 0) > 8000000)
      )
        past.shift();
      future = [];
    }
    refresh();
  }
  function refresh() {
    if (pictures.size) {
      const inUse = new Set(
        a.flatMap((o) => o.parts || [o]).map((o) => o.photo),
      );
      for (const url of pictures.keys())
        if (!inUse.has(url)) pictures.delete(url);
    }
    try {
      if (workshop) saveDraft();
      else localStorage.studio2 = copy();
      local = true;
    } catch {
      local = false;
    }
    if (!local) say(tr("Yerel kayıt kapalı. PNG ile kaydet."));
    $("undo").disabled = !past.length;
    $("redo").disabled = !future.length;
    $("clearAll").querySelector("span").textContent = view
      ? tr("Geri")
      : screens.length +
        (english && screens.length === 1 ? " screen" : tr(" ekran"));
    $("activePage").querySelector("span").textContent = screenNow().title;
    $("count").textContent = a.length;
    $("savedState").textContent = local
      ? tr("Cihaza kaydedildi")
      : tr("Kaydedilemedi");
    $("savedState").classList.toggle("error", !local);
    $("layers").replaceChildren(
      ...a
        .map((o, i) =>
          btn(
            o.t,
            () => (o.locked || o.hidden ? layerSheet() : edit(i)),
            (o.hidden ? "◌ " : o.locked ? "▣ " : "") + layerName(o),
          ),
        )
        .reverse(),
    );
    if (!a.length) {
      const empty = document.createElement("p");
      empty.textContent = tr("Ekran boş.");
      $("layers").append(empty);
    }
    render();
  }
  // Composite the entire element once so overlapping parts keep the same opacity.
  const paintLayer = document.createElement("canvas");
  paintLayer.width = 1080;
  paintLayer.height = 1800;
  const paintContext = paintLayer.getContext("2d");
  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = 1080;
  sampleCanvas.height = 1800;
  let fitHeight = 0;
  const paintSample = sampleCanvas.getContext("2d");
  function normalizeHex(value) {
    const match = value.trim().match(/^#?([a-f0-9]{3}|[a-f0-9]{6})$/i);
    if (!match) return null;
    let code = match[1].toLowerCase();
    return (
      "#" + (code.length === 3 ? [...code].map((c) => c + c).join("") : code)
    );
  }
  function contrastText(hex) {
    const [r, g, b] = hex
      .slice(1)
      .match(/../g)
      .map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#10101b" : "#ffffff";
  }
  const pictures = new Map();
  function picture(url) {
    if (!pictures.has(url)) {
      const image = new Image();
      pictures.set(url, image);
      image.onload = () => {
        sprites = new WeakMap();
        render();
        if (d.open && $("photoZoom")) $("photoZoom").oninput();
      };
      image.src = url;
    }
    return pictures.get(url);
  }
  function render(clean = false, g = ctx, items = a, transparent = false) {
    g.setTransform(3, 0, 0, 3, 0, 0);
    if (transparent) g.clearRect(0, 0, 360, 600);
    else {
      g.fillStyle =
        screens.find((p) => p.items === items)?.background ||
        screenNow().background ||
        "#ffffff";
      g.fillRect(0, 0, 360, 600);
    }
    function box(x, y, w, h, r, col) {
      g.beginPath();
      g.roundRect(x, y, w, h, r);
      g.fillStyle = col;
      g.fill();
    }
    function dot(x, y, r, col) {
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fillStyle = col;
      g.fill();
    }
    function avatar(x, y, r, col) {
      dot(x, y, r, col + "24");
      dot(x, y - r * 0.22, r * 0.3, col);
      box(x - r * 0.55, y + r * 0.16, r * 1.1, r * 0.48, r * 0.24, col);
    }
    function label(s, x, y, w, f, col, center = false) {
      g.fillStyle = col;
      g.font = (f >= 18 ? "bold " : "500 ") + f + "px system-ui";
      g.textBaseline = "middle";
      g.textAlign = center ? "center" : "left";
      g.fillText(s, x, y, w);
    }
    items.forEach(({ t, x, y, w, h, s, f, k }, i) => {
      if (items[i].hidden) return;
      let style = items[i].style ?? theme,
        col =
          items[i].color || (style === 1 && k === 0 ? "#006ae6" : palette[k]),
        corner = items[i].corner ?? [14, 10, 26][style],
        X = x + w / 2,
        Y = y + h / 2,
        r = Math.min(w, h) / 2;
      // Render children before compositing group opacity. Children are always primitives.
      let sprite = t === 19 ? groupSprite(items[i]) : null;
      const output = g,
        alpha = 1 - (items[i].transparency ?? 0) / 100;
      if (alpha < 1 || items[i].shadow) {
        g = paintContext;
        g.setTransform(3, 0, 0, 3, 0, 0);
        g.clearRect(x - 1, y - 1, w + 2, h + 2);
      }
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      const layer = items[i];
      let paint = col;
      if (layer.blend) {
        paint = g.createLinearGradient(
          x,
          y,
          x + (layer.blend.includes("x") ? w : 0),
          y + (layer.blend.includes("y") ? h : 0),
        );
        paint.addColorStop(0, col);
        paint.addColorStop(1, layer.endColor || "#19baaa");
      }
      const hasPhoto = (t === 1 || t === 3) && layer.photo;
      if (hasPhoto) {
        const img = picture(layer.photo);
        g.beginPath();
        if (t === 1) g.arc(X, Y, r, 0, Math.PI * 2);
        else g.roundRect(x, y, w, h, corner);
        g.clip();
        if (img.naturalWidth) {
          const z =
            Math.max(w / img.width, h / img.height) * (layer.photoZoom || 1);
          g.drawImage(
            img,
            x + ((w - img.width * z) * (layer.photoX ?? 50)) / 100,
            y + ((h - img.height * z) * (layer.photoY ?? 50)) / 100,
            img.width * z,
            img.height * z,
          );
        }
      }
      if (sprite)
        g.drawImage(
          sprite,
          0,
          0,
          items[i].originalW * 3,
          items[i].originalH * 3,
          x,
          y,
          w,
          h,
        );
      if (t === 24) {
        const shape = maskCanvas(items[i], 3);
        const brush = shape.getContext("2d");
        brush.globalCompositeOperation = "source-in";
        brush.fillStyle = col;
        brush.fillRect(0, 0, shape.width, shape.height);
        g.drawImage(shape, x, y, w, h);
      }
      if (t === 18) {
        box(x, y, w, h, corner, col + "65");
        box(x + 1, y + 1, w - 2, h - 2, corner, "white");
        label(s || tr("Metin girin"), x + 10, Y, w * 0.84, f || 15, col);
      }
      if (primitive(t)) {
        let b = items[i],
          width = Math.min(b.weight || 2.5, r),
          rx = (w - width) / 2,
          ry = (h - width) / 2;
        g.strokeStyle = paint;
        g.lineWidth = width;
        g.lineCap = "round";
        g.lineJoin = "round";
        g.beginPath();
        if (t === 13 || t === 14)
          g.ellipse(
            X,
            Y,
            t === 13 ? Math.min(rx, ry) : rx,
            t === 13 ? Math.min(rx, ry) : ry,
            0,
            0,
            Math.PI * 2,
          );
        if (t === 15) {
          const side = b.side || 0,
            pi = Math.PI;
          const cx = [X, x + width / 2, X, x + w - width / 2][side],
            cy = [y + h - width / 2, Y, y + width / 2, Y][side];
          g.ellipse(
            cx,
            cy,
            side % 2 ? rx * 2 : rx,
            side % 2 ? ry : ry * 2,
            0,
            pi + (side * pi) / 2,
            2 * pi + (side * pi) / 2,
          );
        }
        if (t === 16) {
          const traces = b.traces || [
            b.trace || [
              [0, 1],
              [0.3, 0.1],
              [0.64, 0.8],
              [1, 0],
            ],
          ];
          for (const line of traces) {
            line.forEach(([u, v], idx) =>
              g[idx ? "lineTo" : "moveTo"](
                x + width / 2 + u * (w - width),
                y + width / 2 + v * (h - width),
              ),
            );
            if (b.chord) g.closePath();
          }
        }
        if (t >= 20)
          polygonPath(g, b, x + width / 2, y + width / 2, w - width, h - width);
        if (t === 17)
          g.roundRect(
            x + width / 2,
            y + width / 2,
            w - width,
            h - width,
            b.corner ?? 3,
          );
        if (b.chord) g.closePath();
        if (b.fill) {
          g.fillStyle = paint;
          g.fill();
        }
        g.stroke();
      }
      if (t === 0) {
        box(x, y, w, h, corner, paint);
        label(
          s || tr("Buton"),
          X,
          Y,
          w * 0.87,
          f || 16,
          contrastText(col),
          true,
        );
      }
      if (t === 1 && !hasPhoto) avatar(X, Y, r, col);
      if (t === 2)
        box(
          x,
          y,
          w,
          h,
          corner,
          layer.blend || layer.solid ? paint : col + "16",
        );
      if (t === 3 && !hasPhoto) {
        g.translate(x, y);
        g.scale(w / 320, h / 220);
        let grad = g.createLinearGradient(0, 0, 0, 190);
        grad.addColorStop(0, col);
        grad.addColorStop(0.78, "#ffbc9f");
        box(0, 0, 320, 220, 20, grad);
        g.clip();
        dot(226, 77, 37, "#ffedb3");
        for (let [p, c] of [
          ["M0 132L48 85L88 124L143 62L220 143L269 100L320 127V220H0Z", col],
          ["M92 120L143 62L183 105L146 86L141 102L130 92Z", "#fce1dd"],
          ["M0 101L92 159L171 144L253 166L320 106V220H0Z", "#302859"],
          ["M0 178Q121 147 208 181T320 160V220H0Z", "#161933"],
          [
            "M165 168Q271 177 195 191T213 220H118Q85 205 173 189T165 168",
            "#e4beef",
          ],
        ]) {
          g.fillStyle = c;
          g.fill(new Path2D(p));
        }
        for (let j = 0; j < 36; j++) {
          let u = j % 2 ? j * 3 : 320 - j * 2,
            v = 175 + Math.sin(j) * 6;
          g.fillStyle = "#171933";
          g.fill(
            new Path2D(
              "M" +
                u +
                " " +
                v +
                "l7 -" +
                (10 + (j % 7) * 4) +
                " 7 " +
                (10 + (j % 7) * 4) +
                "Z",
            ),
          );
        }
      }
      if (t === 4) box(x, Y - 1, w, 2, 1, col);
      if (t === 5)
        for (let j = -1; j < 2; j++)
          box(x, Y + j * h * 0.34 - 1, w, 2.5, 1, col);
      if (t === 6) {
        box(x, y, w, h, 5, col);
        if (items[i].checked === false)
          box(x + 2, y + 2, w - 4, h - 4, 4, "white");
        else label("✓", X, Y, w * 0.8, r * 1.4, contrastText(col), true);
      }
      if (t === 7)
        for (let j = -1; j < 2; j++)
          dot(
            X + j * w * 0.3,
            Y,
            Math.min(4, h / 2, w / 9),
            col + (j ? "44" : "ff"),
          );
      if (t === 8) {
        const text = items[i],
          size = f || 18,
          align = text.fontAlign || "left";
        g.font =
          (text.italic ? "italic " : "") +
          (text.fontWeight || (size >= 18 ? "700" : "500")) +
          " " +
          size +
          "px " +
          (text.face || "system-ui");
        g.textAlign = align;
        g.textBaseline = "middle";
        g.fillStyle = paint;
        const lines = [];
        for (const paragraph of (s || tr("Metin")).split("\n")) {
          let row = "";
          for (const word of paragraph.split(/(\s+)/)) {
            if (row && g.measureText(row + word).width > w) {
              lines.push(row.trimEnd());
              row = "";
            }
            if (!row && !word.trim()) continue;
            for (const ch of word) {
              if (row && g.measureText(row + ch).width > w) {
                lines.push(row);
                row = "";
              }
              row += ch;
            }
          }
          lines.push(row);
        }
        const leading = size * 1.25,
          first =
            y + Math.max(size / 2, (h - leading * (lines.length - 1)) / 2);
        if (g === paintSample)
          fitHeight = Math.ceil(leading * lines.length + 2);
        lines.forEach((v, j) =>
          g.fillText(
            v,
            align === "center" ? X : align === "right" ? x + w : x,
            first + j * leading,
          ),
        );
      }
      if (t === 9) {
        box(x, y, w, h, corner, col + "14");
        avatar(x + h * 0.48, Y, h * 0.32, col);
        label(
          s || tr("Ad Soyad"),
          x + h * 0.94,
          Y - h * 0.11,
          Math.max(1, w - h),
          f || 16,
          col,
        );
        label(
          tr("Profili görüntüle"),
          x + h * 0.94,
          Y + h * 0.16,
          Math.max(1, w - h),
          12,
          "#545469",
        );
      }
      if (t === 10) {
        box(x, y, w, h, corner, col + "18");
        g.strokeStyle = col;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x + 19, Y - 1, 6, 0, Math.PI * 2);
        g.moveTo(x + 23, Y + 3);
        g.lineTo(x + 28, Y + 8);
        g.stroke();
        label(s || tr("Ara…"), x + 36, Y, Math.max(1, w - 42), f || 16, col);
      }
      if (t === 11) {
        let on = !!items[i].checked;
        box(x, y, w, h, r, on ? col : "#bdbdcc");
        dot(on ? x + w - r : x + r, Y, r * 0.78, "white");
      }
      if (t === 12) {
        box(x, y, w, h, corner, col + "15");
        [tr("Ana sayfa"), tr("Ara"), tr("Profil")].forEach((v, j) =>
          label(
            v,
            x + (w * (2 * j + 1)) / 6,
            Y,
            w * 0.3,
            14,
            j ? "#67667c" : col,
            true,
          ),
        );
      }
      g.restore();
      if (alpha < 1 || items[i].shadow) {
        g = output;
        let left = Math.floor(x * 3),
          top = Math.floor(y * 3),
          width = Math.ceil((x + w) * 3) - left,
          height = Math.ceil((y + h) * 3) - top;
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalAlpha = alpha;
        if (items[i].shadow) {
          g.shadowColor = "rgba(13,31,42,.33)";
          g.shadowBlur = items[i].shadow * 3;
          g.shadowOffsetY = items[i].shadow * 1.4;
        }
        g.drawImage(
          paintLayer,
          left,
          top,
          width,
          height,
          left,
          top,
          width,
          height,
        );
        g.restore();
      }
      if (!clean && !view && items[i].target) {
        dot(x + w - 9, y + 10, 9, "#211d37");
        label("▶", x + w - 9, y + 10, 9, 10, "white", true);
      }
      if (i === sel && !view && !clean) {
        g.strokeStyle = "#7450fe";
        g.setLineDash([4, 3]);
        g.lineWidth = 1.4;
        g.strokeRect(x - 2, y - 2, w + 4, h + 4);
        g.setLineDash([]);
        if (drag) dot(x + w, y + h, 6, "#6748eb");
      }
    });
    if (!view && !clean && screenNow().grid) {
      const step = screenNow().grid;
      g.save();
      g.fillStyle = "rgba(57,137,172,.48)";
      for (let x = step; x < 360; x += step)
        for (let y = step; y < 600; y += step)
          g.fillRect(x - 0.55, y - 0.55, 1.1, 1.1);
      g.restore();
    }
    if (draft && !clean) {
      g.save();
      g.strokeStyle = "#6244eb";
      g.lineWidth = 2.5;
      g.lineJoin = g.lineCap = "round";
      for (const line of draft.lines) {
        g.beginPath();
        for (const p of line) g.lineTo(...p);
        g.stroke();
      }
      g.restore();
    }
    if (stroke && !drag && !clean) {
      g.beginPath();
      for (let p of stroke) g.lineTo(...p);
      g.strokeStyle = "#704cf4";
      g.lineWidth = 3;
      g.stroke();
    }
  }
  const c = $("c"),
    d = $("d");
  function fit() {
    let z = Math.min(
      ($("stage").clientHeight - 24) / 600,
      (innerWidth -
        (innerWidth > 930 && !view && !document.body.classList.contains("focus")
          ? 526
          : 24)) /
        360,
      1.23,
    );
    c.style.width = 360 * z + "px";
    c.style.height = 600 * z + "px";
  }
  const resize = new ResizeObserver(fit);
  resize.observe($("stage"));
  function btn(t, fn, s = names[t]) {
    let b = document.createElement("button");
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + paths[t] + '"/></svg>';
    b.append(s);
    b.onclick = fn;
    return b;
  }
  function insert(t) {
    d.close();
    let old = copy(),
      [w, h] = [
        [220, 50],
        [54, 54],
        [292, 144],
        [294, 168],
        [276, 14],
        [30, 28],
        [28, 28],
        [54, 18],
        [200, 34],
        [300, 78],
        [300, 50],
        [55, 32],
        [322, 56],
        [72, 72],
        [136, 68],
        [144, 72],
        [94, 75],
        [48, 48],
        [290, 54],
      ][t],
      y = 24;
    while (y + h < 590 && a.some((o) => o.y < y + h && o.y + o.h > y)) y += 12;
    a.push(item(t, 180 - w / 2, y + h > 590 ? 300 - h / 2 : y, w, h));
    sel = a.length - 1;
    a[sel].style = theme;
    mode(true);
    commit(old);
  }
  function place(entry) {
    let before = copy(),
      v = JSON.parse(JSON.stringify(entry.style));
    v.x = (360 - v.w) / 2;
    v.y = (600 - v.h) / 2;
    a.push(v);
    sel = a.length - 1;
    d.close();
    mode(true);
    commit(before);
  }
  function menu(guide) {
    d.innerHTML =
      "<section><h3>" +
      (guide ? tr("Çizim rehberi") : tr("Bileşenler")) +
      ui(
        "</h3><div class=sp></div><button id=close>Kapat</button></section><p>Şekli çiz veya eklemek için dokun. Bileşene dokunarak türünü değiştir veya kendi kütüphanene kaydet.</p><section><button id=smart>Akıllı çizim</button><button id=raw>Serbest çizim</button></section><p>Serbest mod, açık ve yarım çizimleri olduğu gibi korur.</p><article id=types></article>",
      );
    const suggest = document.createElement("button");
    suggest.textContent = english ? "Suggest" : "Öner";
    suggest.id = "suggest";
    $("smart").after(suggest);
    $("raw").parentElement.nextElementSibling.textContent = english
      ? "Suggest keeps your strokes until you choose a shape. Freehand turns off suggestions."
      : "Öner modunda şekli sen seçene kadar çizgin korunur. Serbest modda öneriler kapanır.";
    for (let key of ["smart", "suggest", "raw"]) {
      $(key).classList.toggle(
        "on",
        key === (freeMode ? "raw" : suggestMode ? "suggest" : "smart"),
      );
      $(key).onclick = () => {
        freeMode = key === "raw";
        suggestMode = key === "suggest";
        try {
          localStorage.yinInk = key;
        } catch {}
        continuation = null;
        d.close();
        mode(false);
        $("draw").lastChild.textContent = drawLabel();
        say(freeMode ? tr("Serbest çizim · Şekiller dönüştürülmez.") : hint);
      };
    }
    if (!workshop) {
      const mine = action(
        $("types"),
        tr("Bileşenlerim · ") + library.length,
        () => {
          d.close();
          openCollection();
        },
        "collectionLink",
      );
      mine.insertAdjacentHTML(
        "afterbegin",
        '<svg viewBox="0 0 24 24"><path d="' + paths[19] + '"/></svg>',
      );
    }
    for (const [title, ids] of groups) {
      let h = document.createElement("h3");
      h.textContent = title;
      $("types").append(h);
      ids.forEach((t) => {
        let b = btn(t, () => insert(t));
        let tip = document.createElement("small");
        tip.textContent = tips[t];
        b.append(tip);
        $("types").append(b);
      });
    }
    $("types").insertAdjacentHTML(
      "beforebegin",
      ui(
        '<input type="search" id="searchBox" aria-label="Bileşen ara" placeholder="Bileşen ara"><p hidden id="noMatch">Eşleşme bulunamadı.</p>',
      ),
    );
    $("searchBox").oninput = () => {
      const norm = (t) =>
        t
          .toLocaleLowerCase(document.documentElement.lang)
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replaceAll("ı", "i");
      const q = norm($("searchBox").value.trim());
      let count = 0,
        heading;
      for (const el of $("types").children) {
        if (el.tagName === "H3") {
          heading = el;
          el.hidden = true;
          continue;
        }
        el.hidden = !norm(el.textContent).includes(q);
        if (!el.hidden) {
          count++;
          if (heading) heading.hidden = false;
        }
      }
      $("noMatch").hidden = !!count;
    };
    $("close").onclick = () => d.close();
    d.showModal();
    d.scrollTop = 0;
  }
  for (const [title, ids] of groups) {
    const label = document.createElement("h4");
    label.textContent = title;
    $("guide").append(label);
    ids.forEach((t) => {
      let b = btn(t, () => insert(t));
      b.title = tips[t];
      $("guide").append(b);
    });
  }
  $("help").onclick = () => menu(true);
  $("add").onclick = () => menu(false);
  function mode(m) {
    continuation = null;
    drag = m;
    $("move").classList.toggle("on", m);
    $("draw").classList.toggle("on", !m);
    say(m ? tr("Sürükle · Köşeden boyutlandır · Dokunarak düzenle") : hint);
    render();
  }
  $("draw").onclick = () => (drag ? mode(false) : menu(true));
  $("move").onclick = () => mode(true);
  function labelDimensions(w, h) {
    for (const id of [w, h]) {
      const input = $(id),
        label = document.createElement("label");
      label.textContent = input.getAttribute("aria-label");
      input.before(label);
      label.append(input);
    }
  }
  function addLayerName(o, after) {
    const field = document.createElement("input");
    field.id = "layerName";
    field.maxLength = 42;
    field.setAttribute("aria-label", english ? "Layer name" : "Katman adı");
    field.placeholder = field.getAttribute("aria-label");
    field.value = o.layerName || "";
    after.after(field);
  }
  function edit(i) {
    continuation = null;
    sel = i;
    render();
    let o = a[i];
    if (o.t === 19) return instanceDialog(i);
    d.innerHTML =
      ui("<h3>Bileşeni düzenle</h3><select id=kind>") +
      names
        .slice(0, o.t === 24 ? 25 : 24)
        .map((s, j) =>
          j === 19 ? "" : '<option value="' + j + '">' + s + "</option>",
        )
        .join("") +
      ui(
        '</select><section id=words><textarea id=txt maxlength=500 placeholder="Metin" rows=2></textarea><input aria-label="Yazı boyutu" type=number id=size min=8 max=72 style="width:74px"></section><div id=colors></div><p>Boyut · px</p><section><input aria-label="Genişlik" type=number id=width min=12 max=360><input aria-label="Yükseklik" type=number id=height min=8 max=600></section><section><button id=remove style="color:#b31d45">Sil</button><div class=sp></div><button id=no>İptal</button><button id=yes class=on>Uygula</button></section>',
      );
    const extra = document.createElement("div");
    extra.innerHTML = ui(
      '<label>Görünüm<select id="look"><option>Özel</option><option>iOS stili</option><option>Material stili</option></select></label><section><label>Köşe <input type=number min=0 max=180 id=radius placeholder="Otomatik"></label></section><label>Dokununca aç<select id=target><option value=0>Bağlantı yok</option></select></label><select aria-label="Geçiş" id=anim><option>Kaydır</option><option>Soluk geçiş</option><option>Anında</option><option>Büyüt</option></select><label id=remember><input style="width:20px;vertical-align:middle;margin:0" type=checkbox id=learn> Bu çizimi kısayol olarak öğren</label>',
    );
    $("colors").after(extra);
    $("colors").insertAdjacentHTML(
      "beforebegin",
      ui(`
    <div class="paintPanel">
      <div class="paintRow"><label for="ink">Renk</label><input type="color" id="ink">
      <input id="hex" maxlength="7" spellcheck="false" aria-label="HEX renk kodu" autocapitalize="characters"></div>
      <small id="hexError" role="alert" hidden>#F80 veya #FF8800 biçiminde gir.</small>
      <div class="paintRow"><label for="fade">Şeffaflık</label><input id="percent" type="number" min="0" max="100" step="1" aria-label="Şeffaflık yüzdesi"><span>%</span></div>
      <input id="fade" type="range" min="0" max="100" step="1">
      <label id="cardPaint"><input id="solid" type="checkbox"> Tam renkli kart</label>
      <canvas id="paintPreview" width="510" height="132" aria-label="Bileşen önizlemesi"></canvas>
    </div>`),
    );
    $("solid").checked = !!o.solid;

    $("target").parentElement.insertAdjacentHTML(
      "afterend",
      ui(
        '<select id="when" aria-label="Tetikleyici"><option>Dokun</option><option>Uzun bas</option><option>Sola kaydır</option><option>Sağa kaydır</option><option>2 saniye bekle</option></select>',
      ),
    );
    $("when").selectedIndex = o.when || 0;
    $("target").parentElement.firstChild.textContent = tr("Hedef ekran");
    $("target").onchange = () => {
      $("when").hidden = $("anim").hidden = !+$("target").value;
    };
    $("look").selectedIndex = o.style ?? theme;
    $("radius").value = o.corner ?? "";
    let customColor = o.color;
    $("percent").value = $("fade").value = o.transparency ?? 0;
    for (let page of screens)
      if (page.id !== current) $("target").add(new Option(page.title, page.id));
    $("target").value = o.target || 0;
    $("target").onchange();
    $("anim").selectedIndex = o.animation || 0;
    $("remember").innerHTML = ui(
      '<input style="width:20px;vertical-align:middle;margin:0" type=checkbox id=learn> Kütüphaneme kaydet',
    );
    $("remember").insertAdjacentHTML(
      "afterend",
      ui(
        '<div id=personal hidden><input id=nick maxlength=32 placeholder="Bileşen adı"><p>İsteğe bağlı tek çizgilik kısayol. Yerleşik şekiller korunur.</p><canvas id=pad width=500 height=200></canvas><button id=erase>Kısayolu kaldır</button><p id=warning role=alert></p></div>',
      ),
    );
    $("kind").insertAdjacentHTML(
      "afterend",
      ui(
        "<p id=tip></p><div id=shapeTools><select id=side><option>Üst yarı</option><option>Sağ yarı</option><option>Alt yarı</option><option>Sol yarı</option></select><section><label>Kalınlık<input type=number min=1 max=16 id=weight></label><label>İç dolgu<input type=checkbox id=fill></label><label id=closeLine>Kapat<input type=checkbox id=chord></label></section></div>",
      ),
    );
    {
      $("remember").hidden = !!workshop;
      $("target").parentElement.hidden = !!workshop;
      $("kind").insertAdjacentHTML(
        "afterend",
        ui(
          "<section id=order><button id=backward>En alta taşı</button><button id=forward>En üste taşı</button></section>",
        ),
      );
      function reorder(top) {
        const old = copy();
        a.splice(i, 1);
        if (top) a.push(o);
        else a.unshift(o);
        sel = top ? a.length - 1 : 0;
        d.close();
        commit(old);
      }
      $("backward").onclick = () => reorder(false);
      $("forward").onclick = () => reorder(true);
    }
    if (o.t === 24) {
      $("kind").disabled = true;
      $("kind").insertAdjacentHTML(
        "afterend",
        ui(
          "<section><button id=splitShape>Şekilleri ayır</button><button id=changeOp>İşlemi değiştir</button></section>",
        ),
      );
      $("splitShape").onclick = () => {
        let before = copy();
        a.splice(i, 1, ...unpack(o));
        d.close();
        sel = -1;
        commit(before);
        say(tr("Parçaları ayrı ayrı düzenleyebilirsin."));
      };
      $("changeOp").onclick = () => {
        d.close();
        combineDialog(i);
      };
    }
    $("kind").insertAdjacentHTML(
      "afterend",
      ui(
        "<section id=coordinates><label>X<input type=number id=leftVal min=0 max=360></label><label>Y<input type=number id=topVal min=0 max=600></label><button id=duplicateShape>Kopyala</button></section><label id=vertices>Kenar / uç sayısı<input type=number id=sides min=3 max=20></label>",
      ),
    );
    $("sides").value = o.sides || (o.t === 22 ? 5 : 6);
    $("leftVal").value = Math.round(o.x);
    $("topVal").value = Math.round(o.y);
    $("coordinates").hidden = false;
    addLayerName(o, $("kind"));
    $("duplicateShape").onclick = () => {
      let before = copy(),
        v = cloneValue(o);
      v.x += 18;
      v.y += 18;
      bound(v);
      a.push(v);
      sel = a.length - 1;
      d.close();
      mode(true);
      commit(before);
    };
    $("side").selectedIndex = o.side || 0;
    $("weight").value = o.weight || 2.5;
    $("fill").checked = !!o.fill;
    $("chord").checked = !!o.chord;
    let gesturePath = [],
      pad = $("pad"),
      pen = pad.getContext("2d");
    $("learn").onchange = () => {
      $("personal").hidden = !$("learn").checked;
      if ($("learn").checked)
        $("personal").scrollIntoView({ block: "nearest" });
    };
    const padPoint = (e) => {
      let b = pad.getBoundingClientRect();
      return [
        ((e.clientX - b.left) * 500) / b.width,
        ((e.clientY - b.top) * 200) / b.height,
      ];
    };
    $("erase").onclick = () => {
      gesturePath = [];
      pen.clearRect(0, 0, 500, 200);
      $("warning").textContent = "";
    };
    pad.onpointerdown = (e) => {
      pad.setPointerCapture(e.pointerId);
      $("erase").click();
      gesturePath = [padPoint(e)];
      pen.beginPath();
      pen.moveTo(...gesturePath[0]);
      pen.lineWidth = 5;
      pen.strokeStyle = "#6547ed";
    };
    pad.onpointermove = (e) => {
      if (pad.hasPointerCapture(e.pointerId)) {
        gesturePath.push(padPoint(e));
        pen.lineTo(...gesturePath.at(-1));
        pen.stroke();
      }
    };
    pad.onpointerup = () => {
      $("warning").textContent =
        conflict(gesturePath, library) || tr("Kısayol uygun.");
    };
    pad.onpointercancel = () => $("erase").click();

    let k = o.k;
    $("kind").value = o.t;
    $("words").insertAdjacentHTML(
      "afterend",
      english
        ? '<section id="typography"><select id="fontWeight" aria-label="Weight"><option value="">Auto</option><option value="400">Regular</option><option value="500">Medium</option><option value="700">Bold</option></select><select id="fontAlign" aria-label="Alignment"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select><button id="italic">Italic</button></section>'
        : '<section id="typography"><select id="fontWeight" aria-label="Kalınlık"><option value="">Otomatik</option><option value="400">Normal</option><option value="500">Orta</option><option value="700">Kalın</option></select><select id="fontAlign" aria-label="Hizalama"><option value="left">Sol</option><option value="center">Orta</option><option value="right">Sağ</option></select><button id="italic">İtalik</button></section>',
    );
    const fit = document.createElement("button");
    fit.id = "fitText";
    fit.type = "button";
    $("typography").after(fit);
    fit.onclick = () => {
      previewPaint();
      $("height").value = Math.min(600, fitHeight);
      previewPaint();
    };
    $("fontWeight").value = o.fontWeight || "";
    $("fontAlign").value = o.fontAlign || "left";
    $("italic").classList.toggle("on", !!o.italic);
    $("italic").onclick = () => {
      $("italic").classList.toggle("on");
      previewPaint();
    };
    const L = (tr, en) => (english ? en : tr);
    let photo = o.photo,
      strokes = o.traces || (o.trace ? [o.trace] : null);
    const original = strokes;
    $("paintPreview").insertAdjacentHTML(
      "beforebegin",
      `
    <div id="photoTools">
      <input type="file" id="photoFile" accept="image/png,image/jpeg,image/webp" hidden>
      <section><button id="pickPhoto">${L("Fotoğraf seç", "Choose photo")}</button><button id="clearPhoto">${L("Kaldır", "Remove")}</button></section>
      <small id="photoNotice" role="status"></small>
      <div id="crop">
      <label>${L("Yakınlaştır", "Zoom")}<input type="range" id="photoZoom" min="1" max="4" step=".05"></label>
      <label>${L("Yatay konum", "Horizontal position")}<input type="range" id="photoX"></label>
      <label>${L("Dikey konum", "Vertical position")}<input type="range" id="photoY"></label></div>
    </div>
    <div id="pointTools"><p>${L("Çizgiyi düzenlemek için noktaları sürükle.", "Drag a point to reshape the stroke.")}</p>
    <canvas id="nodes" width="600" height="360"></canvas>
    <button id="resetNodes">${L("Çizgiyi sıfırla", "Reset stroke")}</button></div>
    <section id="gradientTools"><label>${L("Renk geçişi", "Gradient")}<select id="blend"><option value="">${L("Kapalı", "Off")}</option><option value="x">${L("Yatay", "Horizontal")}</option><option value="y">${L("Dikey", "Vertical")}</option><option value="xy">${L("Çapraz", "Diagonal")}</option></select></label>
    <label>${L("Bitiş rengi", "End color")}<input type="color" id="endColor"></label></section>
    <label>${L("Gölge", "Shadow")}<input id="shadow" type="range" min="0" max="24"></label>`,
    );
    $("typography").insertAdjacentHTML(
      "afterend",
      `<select aria-label="${L("Yazı tipi", "Typeface")}" id="face"><option value="system-ui">${L("Sistem", "System")}</option><option value="serif">Serif</option><option value="monospace">Monospace</option></select>`,
    );
    const effects = {
      photoX: 50,
      photoY: 50,
      photoZoom: 1,
      shadow: 0,
      blend: "",
      endColor: "#19baaa",
      face: "system-ui",
    };
    for (const [key, value] of Object.entries(effects)) {
      $(key).value = o[key] ?? value;
      $(key).oninput = () => previewPaint();
    }
    function effectsStyle() {
      const type = +$("kind").value,
        style = {};
      for (const [key, value] of Object.entries(effects)) {
        let v = typeof value === "number" ? +$(key).value : $(key).value;
        style[key] = v === value ? undefined : v;
      }
      if (style.blend) style.endColor = $("endColor").value;
      style.photo = [1, 3].includes(type) ? photo : undefined;
      if (type === 16 && strokes) style.traces = strokes;
      return style;
    }
    const picker = $("photoFile");
    $("pickPhoto").onclick = () => picker.click();
    $("clearPhoto").onclick = () => {
      photo = undefined;
      picker.value = "";
      $("photoNotice").textContent = "";
      previewPaint();
    };
    picker.onchange = async () => {
      const file = picker.files[0];
      if (!file) return;
      const notice = $("photoNotice");
      try {
        if (
          file.size > 16000000 ||
          !["image/png", "image/jpeg", "image/webp"].includes(file.type)
        )
          throw Error();
        notice.textContent = L("Yükleniyor…", "Loading…");
        const src = await new Promise((ok, fail) => {
          const reader = new FileReader();
          reader.onload = () => ok(reader.result);
          reader.onerror = fail;
          reader.readAsDataURL(file);
        });
        const img = new Image();
        img.src = src;
        await img.decode();
        if (picker !== $("photoFile") || !d.open || picker.files[0] !== file)
          return;
        const tile = document.createElement("canvas"),
          ratio = Math.min(1, 900 / Math.max(img.width, img.height));
        tile.width = Math.max(1, Math.round(img.width * ratio));
        tile.height = Math.max(1, Math.round(img.height * ratio));
        const brush = tile.getContext("2d");
        brush.drawImage(img, 0, 0, tile.width, tile.height);
        let url =
          file.type === "image/png"
            ? tile.toDataURL()
            : tile.toDataURL("image/jpeg", 0.82);
        if (url.length > 380000) {
          brush.globalCompositeOperation = "destination-over";
          brush.fillStyle = "#fff";
          brush.fillRect(0, 0, tile.width, tile.height);
          url = tile.toDataURL("image/jpeg", 0.7);
        }
        if (url.length > 480000) throw Error();
        photo = url;
        $("photoX").value = $("photoY").value = 50;
        $("photoZoom").value = 1;
        notice.textContent = "";
        previewPaint();
      } catch {
        notice.textContent = L(
          "Daha küçük bir PNG, JPG veya WebP seç.",
          "Choose a smaller PNG, JPG or WebP.",
        );
      }
    };
    const padNodes = $("nodes"),
      nodePen = padNodes.getContext("2d");
    let handles = [],
      moving = null;
    function drawNodes() {
      if (!strokes) return;
      handles = [];
      nodePen.clearRect(0, 0, 600, 360);
      nodePen.lineWidth = 4;
      nodePen.strokeStyle = "#087562";
      for (const line of strokes) {
        nodePen.beginPath();
        let last = null;
        line.forEach(([x, y], j) => {
          x = 24 + x * 552;
          y = 24 + y * 312;
          nodePen[j ? "lineTo" : "moveTo"](x, y);
          if (
            !last ||
            Math.hypot(last.x - x, last.y - y) > 44 ||
            j === line.length - 1
          ) {
            last = { line, j, x, y };
            handles.push(last);
          }
        });
        nodePen.stroke();
      }
      nodePen.fillStyle = "white";
      for (const { x, y } of handles) {
        nodePen.beginPath();
        nodePen.arc(x, y, 10, 0, Math.PI * 2);
        nodePen.fill();
        nodePen.stroke();
      }
    }
    const cursor = (e) => {
      const r = padNodes.getBoundingClientRect();
      return [
        ((e.clientX - r.left) * 600) / r.width,
        ((e.clientY - r.top) * 360) / r.height,
      ];
    };
    padNodes.onpointerdown = (e) => {
      const [x, y] = cursor(e);
      let best = 52;
      for (const v of handles) {
        const dist = Math.hypot(v.x - x, v.y - y);
        if (dist < best) {
          best = dist;
          moving = { ...v, index: strokes.indexOf(v.line) };
        }
      }
      if (moving) padNodes.setPointerCapture(e.pointerId);
    };
    padNodes.onpointermove = (e) => {
      if (!moving) return;
      const [x, y] = cursor(e),
        { line, index, j } = moving;
      strokes = strokes.slice();
      strokes[index] = line.map(([u, v], k) => {
        const weight = Math.max(
          0,
          1 - Math.abs(k - j) / Math.max(1, line.length * 0.1),
        );
        return [
          clamp(u + (weight * (x - moving.x)) / 552, 0, 1),
          clamp(v + (weight * (y - moving.y)) / 312, 0, 1),
        ];
      });
      drawNodes();
      previewPaint();
    };
    padNodes.onlostpointercapture =
      padNodes.onpointercancel =
      padNodes.onpointerup =
        () => (moving = null);
    $("resetNodes").onclick = () => {
      strokes = original;
      drawNodes();
      previewPaint();
    };

    function textStyle() {
      return {
        ...effectsStyle(),
        fontWeight: $("fontWeight").value,
        fontAlign: $("fontAlign").value,
        italic: $("italic").classList.contains("on"),
      };
    }
    $("txt").value = o.s;
    $("size").value = o.f || 16;
    labelDimensions("width", "height");
    $("width").value = Math.round(o.w);
    $("height").value = Math.round(o.h);
    let update = () => {
      let type = +$("kind").value;
      $("typography").hidden = $("face").hidden = type !== 8;
      $("pointTools").hidden = type !== 16 || !strokes;
      if (type === 16) drawNodes();
      $("photoTools").hidden = ![1, 3].includes(type);
      $("gradientTools").hidden = ![
        0, 2, 8, 13, 14, 15, 16, 17, 20, 21, 22, 23,
      ].includes(type);
      $("tip").textContent = tips[type];
      $("shapeTools").hidden = !primitive(type);
      $("vertices").hidden = ![21, 22].includes(type);
      $("side").hidden = type !== 15;
      $("closeLine").hidden = ![15, 16].includes(type);
      $("words").style.display = [0, 8, 9, 10, 18].includes(+$("kind").value)
        ? "flex"
        : "none";
    };
    $("kind").onchange = () => {
      update();
      previewPaint();
    };

    update();
    const defaultPaint = () =>
      k === 0 && $("look").selectedIndex === 1 ? "#006ae6" : palette[k];
    function previewPaint() {
      $("crop").hidden = $("clearPhoto").hidden = !photo;
      $("endColor").disabled = !$("blend").value;
      let trial = {
        ...o,
        ...textStyle(),
        w: clamp(+$("width").value, 12, 360),
        h: clamp(+$("height").value, 8, 600),
        corner:
          $("radius").value === "" ? null : clamp(+$("radius").value, 0, 180),
        x: +$("leftVal").value,
        y: +$("topVal").value,
        t: +$("kind").value,
        style: $("look").selectedIndex,
        k,
        color: customColor,
        transparency: +$("fade").value,
        solid: $("solid").checked,
        sides: clamp(Math.round(+$("sides").value), 3, 20),
        fill: $("fill").checked,
        side: $("side").selectedIndex,
        chord: $("chord").checked,
        weight: clamp(+$("weight").value, 1, 16),
        s: $("txt").value,
        f: clamp(+$("size").value, 8, 72),
      };
      if (trial.t === 13) trial.w = trial.h = Math.min(trial.w, trial.h);
      bound(trial);
      $("cardPaint").hidden = trial.t !== 2;
      render(
        false,
        ctx,
        a.map((v, j) => (j === i ? trial : v)),
      );
      const chip = $("paintPreview").getContext("2d");
      chip.clearRect(0, 0, 510, 132);
      const z = Math.min(480 / trial.w, 112 / trial.h, 4);
      render(true, paintSample, [trial], true);
      fit.hidden = trial.t !== 8;
      fit.disabled = fitHeight > 600;
      fit.textContent = fit.disabled
        ? english
          ? "Text exceeds screen height"
          : "Metin ekranı aşıyor"
        : (english ? "Fit text" : "Metne sığdır") + " · " + fitHeight + " px";
      chip.drawImage(
        paintSample.canvas,
        3 * trial.x,
        3 * trial.y,
        3 * trial.w,
        3 * trial.h,
        (510 - z * trial.w) / 2,
        (132 - z * trial.h) / 2,
        z * trial.w,
        z * trial.h,
      );
    }
    function showColor(color, fromText = false) {
      $("hexError").hidden = !!color;
      $("hex").setAttribute("aria-invalid", String(!color));
      $("yes").disabled = !color;
      if (!color) return;
      $("ink").value = color;
      if (!fromText) $("hex").value = color.toUpperCase();
      for (const el of $("colors").children)
        el.classList.toggle("chosen", el.title === color);
      previewPaint();
    }
    $("ink").oninput = () => showColor((customColor = $("ink").value));
    $("hex").oninput = () => {
      let value = normalizeHex($("hex").value);
      if (value) customColor = value;
      showColor(value, true);
    };
    $("hex").onblur = () => {
      let value = normalizeHex($("hex").value);
      if (value) $("hex").value = value.toUpperCase();
    };
    $("fade").oninput = () => {
      $("percent").value = $("fade").value;
      previewPaint();
    };
    $("percent").oninput = () => {
      if ($("percent").value !== "") {
        $("fade").value = Math.round(clamp(+$("percent").value, 0, 100));
        previewPaint();
      }
    };
    $("percent").onblur = () => ($("percent").value = $("fade").value);
    for (const name of [
      "side",
      "sides",
      "fill",
      "chord",
      "solid",
      "weight",
      "size",
      "fontWeight",
      "fontAlign",
      "width",
      "height",
      "radius",
      "leftVal",
      "topVal",
      "txt",
    ])
      $(name).addEventListener("input", previewPaint);
    $("look").onchange = () => showColor(customColor || defaultPaint());
    for (const [j, color] of [
      ...palette,
      "#ffffff",
      "#000000",
      "#ffca42",
      "#ff8054",
      "#5cdab1",
    ].entries()) {
      const b = document.createElement("button");
      b.style.background = color;
      b.title = color;
      b.setAttribute("aria-label", color);
      b.onclick = () => {
        if (j < palette.length) k = j;
        customColor = color;
        showColor(color);
      };
      $("colors").append(b);
    }
    showColor(customColor || defaultPaint());
    d.addEventListener("close", () => render(), { once: true });
    $("no").onclick = () => d.close();
    $("remove").onclick = () => {
      let old = copy();
      a.splice(i, 1);
      sel = -1;
      d.close();
      commit(old);
    };
    $("yes").onclick = () => {
      let old = copy();
      let name = $("nick").value.trim(),
        learn = $("learn").checked;
      if (learn) {
        let warning = !name
          ? tr("Bileşene bir ad ver.")
          : library.length >= 32
            ? tr("Kütüphane dolu.")
            : reservedNames
                  .concat(library.map((x) => x.name || ""))
                  .some((n) => foldName(n) === foldName(name))
              ? tr("Bu ad kullanımda.")
              : gesturePath.length
                ? conflict(gesturePath, library)
                : "";
        if (warning) {
          $("warning").textContent = warning;
          $("warning").scrollIntoView({ block: "nearest" });
          return;
        }
      }
      const previousLayer = { ...o };
      Object.assign(o, {
        ...textStyle(),
        layerName: $("layerName").value.trim(),
        sides: clamp(Math.round(+$("sides").value), 3, 20),
        fill: $("fill").checked,
        chord: $("chord").checked,
        weight: clamp(+$("weight").value, 1, 16),
        side: $("side").selectedIndex,
        style: $("look").selectedIndex,
        corner:
          $("radius").value === "" ? null : clamp(+$("radius").value, 0, 180),
        color: customColor,
        transparency: +$("fade").value,
        solid: $("solid").checked,
        target: +$("target").value,
        when: $("when").selectedIndex,
        animation: $("anim").selectedIndex,
        t: +$("kind").value,
        k,
        s: $("txt").value,
        f: clamp(+$("size").value, 8, 72),
        w: clamp(+$("width").value, 12, 360),
        h: clamp(+$("height").value, 8, 600),
      });
      {
        o.x = +$("leftVal").value;
        o.y = +$("topVal").value;
      }
      if (o.t === 13) o.w = o.h = Math.min(o.w, o.h);
      bound(o);
      if (learn) {
        let { shape, x, y, time, target, when, animation, ...style } = o;
        library.unshift({
          name,
          points: gesturePath.length ? cloud(gesturePath) : null,
          style,
        });
        say(name + tr(" · Kütüphaneye eklendi"));
      }
      if (o.photo && !workshop) {
        try {
          localStorage.studio2 = copy();
        } catch {
          if (learn) library.shift();
          for (const key of Object.keys(o)) delete o[key];
          Object.assign(o, previousLayer);
          window.alert(
            L(
              "Depolama dolu. Daha küçük bir fotoğraf seç.",
              "Storage full. Choose a smaller image.",
            ),
          );
          return;
        }
      }
      d.close();
      commit(old);
    };
    d.showModal();
    d.scrollTop = 0;
  }
  function bound(o) {
    o.x = clamp(o.x, 0, 360 - o.w);
    o.y = clamp(o.y, 0, 600 - o.h);
  }
  function historyStep(from, to) {
    dismissChoices();
    if (draft) {
      let [back, forward] =
        from === past ? [draft.lines, draft.redo] : [draft.redo, draft.lines];
      if (back.length) forward.push(back.pop());
      showDraft();
      return;
    }
    continuation = null;
    if (!from.length) return;
    to.push(copy());
    restore(from.pop());
    sel = -1;
    refresh();
    say(hint);
  }
  $("undo").onclick = () => historyStep(past, future);
  $("redo").onclick = () => historyStep(future, past);
  $("png").onclick = () => {
    d.innerHTML = ui(
      "<h3>PNG kaydet</h3><p>1080 × 1800 px · Bileşenlerin şeffaflık ayarları korunur.</p><div id=exportChoices></div>",
    );
    async function savePng(transparent) {
      const images = a
        .flatMap((o) => o.parts || [o])
        .filter((o) => !o.hidden && o.photo);
      try {
        await Promise.all(images.map((o) => picture(o.photo).decode()));
      } catch {
        window.alert(
          english ? "Cannot load the photo." : "Fotoğraf yüklenemedi.",
        );
        return;
      }
      if (!d.open || !$("exportChoices")) return;
      render(true, paintSample, a, transparent);
      let link = document.createElement("a");
      link.href = sampleCanvas.toDataURL();
      link.download = transparent
        ? "yinetface-transparent.png"
        : "yinetface.png";
      if (window.YinetfaceAndroid) {
        window.YinetfaceAndroid.save(link.href, transparent, english);
      } else link.click();
      d.close();
    }
    action(
      $("exportChoices"),
      tr("Şeffaf arka plan"),
      () => savePng(true),
      "on",
    );
    action(
      $("exportChoices"),
      screenNow().background
        ? english
          ? "Canvas background"
          : "Tuval arka planı"
        : tr("Beyaz arka plan"),
      () => savePng(false),
    );
    action($("exportChoices"), tr("İptal"), () => d.close());
    d.showModal();
    d.scrollTop = 0;
  };
  function inside(o, x, y, m = 0) {
    return (
      !o.hidden &&
      !o.locked &&
      x >= o.x - m &&
      x <= o.x + o.w + m &&
      y >= o.y - m &&
      y <= o.y + o.h + m
    );
  }
  function snap(o) {
    for (let axis of ["x", "y"]) {
      let dim = axis === "x" ? "w" : "h",
        p = o[axis],
        max = axis === "x" ? 360 : 600;
      const unit = typeof screenNow === "function" && screenNow().grid;
      if (unit) {
        o[axis] = Math.round(p / unit) * unit;
        continue;
      }
      let targets = [
        (max - o[dim]) / 2,
        ...a
          .filter((b) => b !== o && !b.hidden)
          .flatMap((b) => [b[axis], b[axis] + b[dim] - o[dim]]),
      ];
      o[axis] = targets.find((t) => Math.abs(t - p) < 5) ?? p;
    }
    bound(o);
  }
  function recognize(pts) {
    let xs = pts.map((p) => p[0]),
      ys = pts.map((p) => p[1]),
      x = Math.min(...xs),
      y = Math.min(...ys),
      w = Math.max(...xs) - x,
      h = Math.max(...ys) - y,
      X = x + w / 2,
      Y = y + h / 2,
      now = Date.now(),
      ratio = w / h;
    let info = freeMode ? { t: 16 } : classify(pts, library);
    const parent = freeMode
      ? null
      : a.findLast(
          (b) =>
            [0, 13, 17].includes(b.t) &&
            inside(b, X, Y) &&
            w < b.w * 0.85 &&
            h < b.h * 0.88,
        );
    function change(b, t) {
      b.t = t;
      delete b.shape;
      sel = a.indexOf(b);
      say(names[t] + tr(" · Düzenlemek için dokun."));
    }
    if (parent && !info.custom) {
      if (
        parent.t === 13 &&
        info.t === 13 &&
        w < parent.w * 0.62 &&
        w > parent.w * 0.13 &&
        Math.abs(X - parent.x - parent.w / 2) < parent.w * 0.21 &&
        Y < parent.y + parent.h * 0.62
      )
        return change(parent, 1);
      if (parent.t === 0 && info.t === 4 && w > parent.w * 0.3)
        return change(parent, 18);
      if (parent.t === 0 && info.t === 13) {
        if (X < parent.x + parent.w * 0.32) return change(parent, 10);
        if (X > parent.x + parent.w * 0.62 && parent.w / parent.h < 4)
          return change(parent, 11);
      }
      if (
        parent.t === 17 &&
        info.t === 16 &&
        !info.line &&
        w > parent.w * 0.3 &&
        h > parent.h * 0.22 &&
        ys[0] < y + 0.86 * h &&
        ys.at(-1) < y + 0.45 * h &&
        xs[0] < xs.at(-1)
      )
        return change(parent, 6);
    }
    let card = !freeMode && a.findLast((b) => b.t === 2 && inside(b, X, Y)),
      dx = xs.at(-1) - xs[0],
      dy = ys.at(-1) - ys[0];
    if (
      card &&
      info.line &&
      Math.abs(dx) > w * 0.75 &&
      Math.abs(dy) > h * 0.75 &&
      Math.min(w, h) > 14
    ) {
      if (
        slash?.card === card &&
        slash.sign * dx * dy < 0 &&
        a.at(-1) === slash.mark &&
        now - slash.mark.time < 8000 &&
        Math.abs(X - slash.cx) < w * 0.4 &&
        Math.abs(Y - slash.cy) < h * 0.4
      ) {
        a.pop();
        delete card.shape;
        card.t = 3;
        sel = a.indexOf(card);
        slash = null;
        say(tr("Görsel · Türü değiştirmek için dokun."));
        return;
      }
      let mark = item(16, x, y, w, h);
      mark.time = now;
      mark.trace =
        dx * dy > 0
          ? [
              [0, 0],
              [1, 1],
            ]
          : [
              [1, 0],
              [0, 1],
            ];
      a.push(mark);
      sel = a.length - 1;
      slash = { card, mark, cx: X, cy: Y, sign: dx * dy };
      say(tr("Görsel için çapraz çizgiyi tamamla."));
      return;
    }
    slash = null;

    let { t, custom } = info;
    let o = item(
      t,
      x,
      y,
      Math.max(w, t === 16 ? 3 : 12),
      Math.max(h, t === 16 ? 3 : 10),
    );
    o.style = theme;
    o.side = info.side;
    o.chord = info.chord;
    o.trace = samplePath(pts, 80).map(([u, v]) => [
      w ? Math.round(((u - x) / w) * 1000) / 1000 : 0.5,
      h ? Math.round(((v - y) / h) * 1000) / 1000 : 0.5,
    ]);
    if (t === 13 || info.square) {
      if (info.square) o.corner = 0;
      o.w = o.h = Math.min(360, (o.w + o.h) / 2);
      o.x = X - o.w / 2;
      o.y = Y - o.h / 2;
    }
    if (custom) {
      Object.assign(o, custom.style);
      snap(o);
      a.push(o);
      sel = a.length - 1;
      say(tr("Kişisel çizim · ") + names[o.t]);
      return;
    }
    o.time = now;
    if (t === 16) bound(o);
    else snap(o);
    a.push(o);
    let group = a.slice(-3);
    if (card) {
      let kids = a.filter(
          (b) =>
            !b.locked &&
            !b.hidden &&
            b !== card &&
            inside(card, b.x + b.w / 2, b.y + b.h / 2) &&
            b.time,
        ),
        lines = kids.filter((b) => b.t === 4),
        face = kids.find((b) => b.t === 1);
      if (
        face &&
        lines.length === 2 &&
        card.w > card.h * 1.45 &&
        lines.every((l) => l.x > face.x)
      ) {
        a = a.filter((b) => b !== face && !lines.includes(b));
        delete card.shape;
        card.t = 9;
        o = card;
      }
    }
    if (
      o !== card &&
      group.length === 3 &&
      [13, 4].includes(t) &&
      group.every(
        (b) =>
          !b.locked &&
          !b.hidden &&
          b.t === t &&
          now - b.time < 6000 &&
          (t === 4
            ? Math.abs(b.x - x) < 18 && Math.abs(b.y - y) < 80
            : Math.abs(b.y - y) < 14 && b.w < 35 && Math.abs(b.x - x) < 105),
      )
    ) {
      let L = Math.min(...group.map((b) => b.x)),
        T = Math.min(...group.map((b) => b.y));
      o = item(
        t === 4 ? 5 : 7,
        L,
        T,
        Math.max(...group.map((b) => b.x + b.w)) - L,
        Math.max(...group.map((b) => b.y + b.h)) - T,
      );
      a.splice(-3, 3, o);
    }
    sel = a.indexOf(o);
    say(
      info.ambiguous
        ? tr("Benzer kısayollar var · Çizim korundu.")
        : names[o.t] + tr(" · Türü değiştirmek için dokun."),
    );
  }
  function point(e) {
    let r = c.getBoundingClientRect();
    return [
      clamp(((e.clientX - r.left) * 360) / r.width, 0, 360),
      clamp(((e.clientY - r.top) * 600) / r.height, 0, 600),
    ];
  }
  let zoom = 1,
    tx = 0,
    ty = 0,
    returnPage,
    route = [];
  function transform(reset = false) {
    if (reset) {
      zoom = 1;
      tx = ty = 0;
    }
    const limitX = (c.clientWidth * (zoom - 1)) / 2,
      limitY = (c.clientHeight * (zoom - 1)) / 2;
    tx = clamp(tx, -limitX, limitX);
    ty = clamp(ty, -limitY, limitY);
    c.style.transform =
      "translate(" + tx + "px," + ty + "px) scale(" + zoom + ")";
    $("board").hidden = zoom === 1;
    $("board").textContent = Math.round(zoom * 100) + tr("% · Sıfırla");
  }
  $("board").onclick = () => transform(true);
  function go(id, effect = 2) {
    continuation = null;
    clearTimeout(autoTimer);
    if (!screens.some((s) => s.id === id)) return;
    screenNow().items = a;
    current = id;
    a = screenNow().items;
    sel = -1;
    slash = null;
    transform(true);
    if (view) {
      const next = a.find((v) => !v.hidden && v.target && v.when === 4);
      if (next && route.length < 30)
        autoTimer = setTimeout(() => {
          if (view) activate(next, 4);
        }, 2000);
      say(screenNow().title + tr(" · Önizleme"));
      render();
    } else {
      say(screenNow().title + " · " + hint);
      refresh();
    }
    if (effect !== 2)
      c.animate(
        [
          {
            opacity: 0,
            transform:
              effect === 0
                ? "translateX(42px)"
                : effect === 3
                  ? "scale(.85)"
                  : "none",
          },
          { opacity: 1, transform: "none" },
        ],
        210,
      );
  }
  function action(parent, label, fn, cls = "") {
    let b = document.createElement("button");
    b.textContent = label;
    b.className = cls;
    b.onclick = fn;
    parent.append(b);
    return b;
  }
  function pageMenu() {
    d.innerHTML = ui(
      "<section><h3>Ekranlar</h3><div class=sp></div><button id=done>Kapat</button></section><article id=pages></article><p>Seçili ekranın adı</p><input id=titleText maxlength=32><section><button id=rename>Adı kaydet</button><button id=duplicate>Kopyala</button><button id=del>Sil</button></section><p>Yeni bileşenlerin stili</p><select id=theme><option>Özel</option><option>iOS stili</option><option>Material stili</option></select><button id=create class=on>+ Boş ekran</button><article id=saved></article>",
    );
    const L = (tr, en) => (english ? en : tr);
    const settings = document.createElement("section");
    settings.className = "canvasControls";
    const bg = document.createElement("input");
    bg.type = "color";
    bg.value = screenNow().background || "#ffffff";
    const bgLabel = document.createElement("label");
    bgLabel.textContent = L("Arka plan", "Background");
    bgLabel.append(bg);
    settings.append(bgLabel);
    bg.onchange = () => {
      const old = copy();
      screenNow().background = bg.value;
      commit(old);
    };
    const grid = document.createElement("select");
    for (const n of [0, 4, 8, 16, 24])
      grid.add(new Option(n ? n + " px" : L("Kapalı", "Off"), n));
    grid.value = screenNow().grid || 0;
    const gl = document.createElement("label");
    gl.textContent = L("Izgaraya tuttur", "Snap to grid");
    gl.append(grid);
    settings.append(gl);
    grid.onchange = () => {
      const old = copy();
      screenNow().grid = +grid.value;
      commit(old);
    };
    $("theme").after(settings);
    const shelf = $("saved");
    function revisions() {
      shelf.replaceChildren();
      const h = document.createElement("h3");
      h.textContent = L("Kayıt noktaları", "Checkpoints");
      shelf.append(h);
      const note = document.createElement("p");
      note.textContent = L(
        "Tüm ekranları ve bileşenleri bu cihazda saklar. Geri yüklemeyi geri alabilirsin.",
        "Save all screens and components on this device. Restoring is undoable.",
      );
      shelf.append(note);
      const title = document.createElement("input");
      title.maxLength = 40;
      title.placeholder = L("Sürüm adı", "Version name");
      title.setAttribute("aria-label", title.placeholder);
      shelf.append(title);
      let entries = [];
      try {
        entries = JSON.parse(localStorage.getItem("yinVersions") || "[]");
        if (!Array.isArray(entries)) throw Error();
      } catch {
        note.textContent = tr("Kaydedilemedi");
        return;
      }
      function persist(next) {
        try {
          localStorage.setItem("yinVersions", JSON.stringify(next));
          revisions();
        } catch {
          note.textContent = L(
            "Depolama alanı dolu. Kayıt oluşturulamadı.",
            "Storage full. Checkpoint was not saved.",
          );
        }
      }
      action(
        shelf,
        L("Sürümü kaydet", "Save checkpoint"),
        () => {
          const name = title.value.trim() || screenNow().title;
          persist([{ name, time: Date.now(), data: copy() }, ...entries]);
        },
        "on",
      );
      entries.forEach((v, i) => {
        const row = document.createElement("section");
        shelf.append(row);
        const info = document.createElement("div");
        info.textContent = v.name;
        const stamp = document.createElement("small");
        stamp.textContent = new Date(v.time).toLocaleString(
          english ? "en-GB" : "tr-TR",
        );
        info.append(stamp);
        row.append(info);
        action(row, L("Yükle", "Restore"), () => {
          const old = copy();
          try {
            restore(v.data);
            transform(true);
            continuation = null;
            commit(old);
            d.close();
            say("✓ " + v.name);
          } catch {
            restore(old);
            refresh();
            note.textContent = L("Kayıt açılamadı.", "Cannot open checkpoint.");
          }
        });
        const del = action(
          row,
          tr("Sil"),
          () => {
            if (del.dataset.confirm) persist(entries.filter((_, j) => i !== j));
            else {
              del.dataset.confirm = "1";
              del.textContent = tr("Eminim");
            }
          },
          "danger",
        );
      });
    }
    revisions();
    $("done").onclick = () => d.close();
    for (let p of screens)
      action(
        $("pages"),
        p.title,
        () => {
          d.close();
          go(p.id);
        },
        p.id === current ? "on" : "",
      );
    action($("pages"), tr("Bağlantı çiz"), flow, "flowButton").disabled =
      screens.length < 2;
    $("theme").selectedIndex = theme;
    $("theme").onchange = () => {
      let old = copy();
      theme = $("theme").selectedIndex;
      commit(old);
    };
    $("titleText").value = screenNow().title;
    $("rename").onclick = () => {
      let old = copy();
      screenNow().title = $("titleText").value.trim() || screenNow().title;
      d.close();
      commit(old);
      say(screenNow().title);
    };
    function create(duplicate) {
      let old = copy(),
        id = Math.max(...screens.map((p) => p.id)) + 1;
      screens.push({
        id,
        background: duplicate ? screenNow().background : undefined,
        grid: screenNow().grid,
        title: duplicate ? screenNow().title + tr(" kopya") : tr("Ekran ") + id,
        items: duplicate ? JSON.parse(JSON.stringify(a)) : [],
      });
      d.close();
      go(id);
      mode(false);
      commit(old);
    }
    $("create").onclick = () => create(false);
    $("duplicate").onclick = () => create(true);
    $("del").onclick = () => {
      if ($("del").textContent === tr("Sil")) {
        $("del").textContent = tr("Eminim");
        return;
      }
      let old = copy();
      screens = screens.filter((p) => p.id !== current);
      if (!screens.length)
        screens.push({ id: 1, title: tr("Ekran 1"), items: [] });
      for (let p of screens)
        for (let o of p.items) if (o.target === current) o.target = 0;
      current = screens[0].id;
      a = screenNow().items;
      d.close();
      go(current);
      commit(old);
    };
    d.showModal();
    d.scrollTop = 0;
  }
  // Layer actions share one undo snapshot for the entire selection.
  function arrangeLayers(list, axis, factor) {
    const size = axis === "x" ? "w" : "h",
      limit = axis === "x" ? 360 : 600;
    if (!list.length) return false;
    const min = Math.min(...list.map((o) => o[axis])),
      max = Math.max(...list.map((o) => o[axis] + o[size]));
    if (factor === "gap") {
      if (list.length < 3) return false;
      const ordered = [...list].sort((a, b) => a[axis] - b[axis]);
      const space =
        (max - min - ordered.reduce((total, o) => total + o[size], 0)) /
        (list.length - 1);
      if (space < 0) return false;
      let pos = min;
      for (const o of ordered) {
        o[axis] = pos;
        pos += o[size] + space;
      }
    } else {
      const start = list.length === 1 ? 0 : min,
        end = list.length === 1 ? limit : max;
      for (const o of list) o[axis] = start + (end - start - o[size]) * factor;
    }
    return true;
  }
  function layerSheet() {
    const L = (tr, en) => (english ? en : tr);
    let selected = new Set();
    d.innerHTML =
      '<section><h3></h3><div class="sp"></div><button id="closeLayers"></button></section><p id="layerHelp"></p><div id="layerRows"></div><div id="selectionTools"></div>';
    d.querySelector("h3").textContent = tr("Katmanlar");
    $("closeLayers").textContent = tr("Kapat");
    $("closeLayers").onclick = () => d.close();
    const rows = $("layerRows"),
      tools = $("selectionTools");
    function refreshRows() {
      const pos = rows.scrollTop;
      rows.replaceChildren();
      for (const o of [...a].reverse()) {
        const row = document.createElement("section");
        row.className = "layerRow";
        const mark = document.createElement("input");
        mark.type = "checkbox";
        mark.setAttribute("aria-label", L("Seç ", "Select ") + layerName(o));
        mark.disabled = !!(o.locked || o.hidden);
        mark.checked = selected.has(o);
        mark.onchange = () => {
          if (mark.checked) selected.add(o);
          else selected.delete(o);
          row.classList.toggle("marked", mark.checked);
          updateTools();
        };
        const name = btn(
          o.t,
          () => {
            d.close();
            edit(a.indexOf(o));
          },
          layerName(o),
        );
        name.className = "rowName";
        const label = document.createElement("span");
        label.textContent = layerName(o);
        name.lastChild.replaceWith(label);
        name.disabled = mark.disabled;
        row.append(mark, name);
        for (const [key, title, icon] of [
          [
            "hidden",
            o.hidden ? L("Göster", "Show") : L("Gizle", "Hide"),
            "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0" +
              (o.hidden ? "M3 3L21 21" : ""),
          ],
          [
            "locked",
            o.locked ? L("Kilidi aç", "Unlock") : L("Kilitle", "Lock"),
            "M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0" +
              (o.locked ? "v3" : "") +
              "M12 14v3",
          ],
        ]) {
          const toggle = action(
            row,
            "",
            () => {
              const old = copy();
              o[key] = !o[key];
              selected.delete(o);
              sel = -1;
              commit(old);
              refreshRows();
            },
            o[key] ? "flag activeFlag" : "flag",
          );
          toggle.innerHTML =
            '<svg viewBox="0 0 24 24"><path d="' + icon + '"/></svg>';
          toggle.title = title;
          toggle.setAttribute("aria-label", title + " · " + layerName(o));
        }
        row.classList.toggle("marked", mark.checked);
        rows.append(row);
      }
      rows.scrollTop = pos;
      updateTools();
    }
    function updateTools() {
      const list = a.filter((o) => selected.has(o)),
        n = list.length;
      tools.replaceChildren();
      $("layerHelp").textContent = !a.length
        ? tr("Ekran boş.")
        : !n
          ? L(
              "Düzenlemek için ada dokun. Hizalamak için katmanları işaretle.",
              "Tap a name to edit. Check layers to align them.",
            )
          : n === 1
            ? L("Tuvale göre hizala", "Align to canvas")
            : n +
              L(" katman · Seçime göre hizala", " layers · Align to selection");
      if (!n) return;
      const align = document.createElement("div");
      align.className = "alignRow";
      tools.append(align);
      function apply(fn) {
        const old = copy();
        if (fn() === false) {
          $("layerHelp").textContent = L(
            "Eşit boşluk için daha fazla alan gerekiyor.",
            "Leave more room for equal gaps.",
          );
          return;
        }
        d.close();
        sel = -1;
        continuation = null;
        commit(old);
      }
      const labels = english
        ? [
            "Left",
            "Center horizontally",
            "Right",
            "Top",
            "Center vertically",
            "Bottom",
          ]
        : ["Sol", "Yatay ortala", "Sağ", "Üst", "Dikey ortala", "Alt"];
      labels.forEach((v, j) => {
        const k = j % 3,
          b = action(align, "", () =>
            apply(() => arrangeLayers(list, j < 3 ? "x" : "y", k / 2)),
          );
        b.title = v;
        b.setAttribute("aria-label", v);
        b.innerHTML =
          '<svg viewBox="0 0 24 24"><g transform="rotate(' +
          (j < 3 ? 0 : 90) +
          ' 12 12)"><path d="M' +
          [3, 12, 21][k] +
          ' 2v20"/><rect x="' +
          [5, 5, 5][k] +
          '" y="5" width="14" height="5" rx="1" fill="currentColor" stroke="none"/><rect x="' +
          [5, 8, 11][k] +
          '" y="14" width="8" height="5" rx="1" fill="currentColor" stroke="none"/></g></svg>';
      });
      const more = document.createElement("div");
      more.className = "layerActions";
      tools.append(more);
      if (n > 2)
        for (const axis of ["x", "y"])
          action(
            more,
            axis === "x"
              ? L("Yatay dağıt", "Space horizontally")
              : L("Dikey dağıt", "Space vertically"),
            () => apply(() => arrangeLayers(list, axis, "gap")),
          );
      const rest = a.filter((o) => !selected.has(o));
      action(more, L("Alta taşı", "Send to back"), () =>
        apply(() => {
          a = [...list, ...rest];
        }),
      );
      action(more, L("Üste taşı", "Bring to front"), () =>
        apply(() => {
          a = [...rest, ...list];
        }),
      );
      action(more, tr("Kopyala"), () =>
        apply(() => {
          const copies = cloneValue(list);
          for (const key of ["x", "y"]) {
            const extent = key === "x" ? "w" : "h",
              max = key === "x" ? 360 : 600;
            const room = max - Math.max(...list.map((o) => o[key] + o[extent]));
            const step =
              room >= 12 ? 12 : -Math.min(12, ...list.map((o) => o[key]));
            copies.forEach((o) => {
              o[key] += step;
              delete o.time;
            });
          }
          a.push(...copies);
        }),
      );
      action(
        more,
        tr("Sil"),
        () =>
          apply(() => {
            a = rest;
          }),
        "danger",
      );
      if (!workshop && n > 1 && list.every((o) => o.t !== 19 && !o.target)) {
        action(more, L("Grupla", "Group"), () =>
          apply(() => {
            const group = makeMaster(list, L("Grup", "Group"));
            group.x = Math.min(...list.map((o) => o.x));
            group.y = Math.min(...list.map((o) => o.y));
            const last = list.at(-1);
            a = a.flatMap((o) =>
              o === last ? [group] : selected.has(o) ? [] : [o],
            );
          }),
        );
      }
      if (
        !workshop &&
        n === 1 &&
        list[0].t === 19 &&
        !list[0].target &&
        !list[0].transparency
      ) {
        action(more, L("Grubu çöz", "Ungroup"), () =>
          apply(() => {
            const b = list[0],
              sx = b.w / b.originalW,
              sy = b.h / b.originalH;
            a.splice(
              a.indexOf(b),
              1,
              ...cloneValue(b.parts).map((o) => ({
                ...o,
                x: b.x + o.x * sx,
                y: b.y + o.y * sy,
                w: o.w * sx,
                h: o.h * sy,
                f: o.f ? o.f * sy : o.f,
                t: o.t === 13 && Math.abs(sx - sy) > 0.001 ? 14 : o.t,
              })),
            );
          }),
        );
      }
      if (!workshop && screens.length > 1) {
        const dest = document.createElement("select"),
          title = L("Ekrana kopyala…", "Copy to screen…");
        dest.setAttribute("aria-label", title);
        dest.add(new Option(title, ""));
        for (const p of screens)
          if (p.id !== current) dest.add(new Option(p.title, p.id));
        dest.onchange = () => {
          const p = screens.find((t) => t.id === +dest.value);
          if (!p) return;
          apply(() => {
            const copies = cloneValue(list);
            copies.forEach((o) => {
              if (o.target === p.id) o.target = 0;
              delete o.time;
            });
            p.items.push(...copies);
          });
          say("✓ " + p.title);
        };
        tools.append(dest);
      }
    }
    refreshRows();
    d.showModal();
    d.scrollTop = 0;
  }
  $("stack").onclick = layerSheet;
  $("clearAll").onclick = () => {
    if (!view) pageMenu();
    else if (route.length) go(route.pop(), 1);
    else $("eye").click();
  };
  let previewBackup;
  $("eye").onclick = () => {
    if (!view) {
      previewBackup = copy();
      returnPage = current;
      route = [];
    } else restore(previewBackup);
    view = !view;
    document.body.classList.toggle("view", view);
    $("eye").classList.toggle("on", view);
    $("eye").title = view ? tr("Önizlemeyi kapat") : tr("Önizle");
    $("clearAll").querySelector("span").textContent = tr("Geri");
    $("eye").querySelector("span").textContent = view
      ? tr("Düzenle")
      : tr("Önizle");
    $("eye").setAttribute("aria-label", $("eye").title);
    go(view ? current : returnPage);
    fit();
    if (view) say(tr("Önizleme · Bağlantılı bir bileşene dokun."));
  };
  let autoTimer, started;
  function activate(o, event = 0) {
    if (o?.target && (o.when || 0) !== event) {
      say(
        [
          tr("Dokun"),
          tr("Uzun bas"),
          tr("Sola kaydır"),
          tr("Sağa kaydır"),
          tr("2 saniye bekle"),
        ][o.when || 0],
      );
      return;
    }
    if (o?.target) {
      route.push(current);
      go(o.target, o.animation ?? 0);
    } else if (o?.t === 6) {
      o.checked = o.checked === false;
      render();
    } else if (o?.t === 11) {
      o.checked = !o.checked;
      render();
    } else say(tr("Bu alana bağlantı atanmadı."));
  }
  let touches = new Map(),
    gesture = null,
    timer,
    id,
    resizing,
    tempMove = false;
  const mid = ([a, b]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  function cancelStroke() {
    clearTimeout(timer);
    if (stroke) {
      restore(prev);
      stroke = null;
    }
    if (tempMove) {
      drag = false;
      tempMove = false;
    }
    render();
  }
  c.onpointerdown = (e) => {
    if (e.button !== 0) return;
    started = Date.now();
    c.setPointerCapture(e.pointerId);
    let loc = [e.clientX, e.clientY];
    touches.set(e.pointerId, loc);
    if (touches.size >= 2 || gesture) {
      cancelStroke();
      let pair = [...touches.values()];
      if (!gesture)
        gesture = {
          z: zoom,
          x: tx,
          y: ty,
          mid: mid(pair),
          dist: distance(...pair) || 1,
          time: Date.now(),
          moved: false,
          count: 2,
        };
      gesture.count = Math.max(gesture.count, touches.size);
      return;
    }
    let p = point(e);
    prev = copy();
    stroke = [p];
    id = e.pointerId;
    let hit = a.findLastIndex((o) =>
        view
          ? !o.hidden && inside({ ...o, locked: false }, ...p, 3)
          : inside(o, ...p, 3),
      ),
      o = a[sel];
    resizing =
      drag &&
      o &&
      !o.locked &&
      !o.hidden &&
      Math.hypot(o.x + o.w - p[0], o.y + o.h - p[1]) < 17 / zoom;
    if (!resizing) sel = hit;
    if (draft) sel = -1;
    initial = { ...a[sel] };
    if (!view && !draft && !drag && sel >= 0)
      timer = setTimeout(() => {
        if (stroke) {
          drag = tempMove = true;
          say(tr("Taşımak için sürükle"));
          render();
        }
      }, 450);
    render();
  };
  c.onpointermove = (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (gesture) {
      if (touches.size === 2 && !view) {
        let pair = [...touches.values()],
          m = mid(pair),
          dist = distance(...pair);
        if (Math.abs(dist - gesture.dist) > 4 || distance(m, gesture.mid) > 4)
          gesture.moved = true;
        if (gesture.moved) {
          zoom = clamp((gesture.z * dist) / gesture.dist, 1, 4);
          tx = gesture.x + m[0] - gesture.mid[0];
          ty = gesture.y + m[1] - gesture.mid[1];
          transform();
        }
      }
      return;
    }
    if (!stroke || e.pointerId !== id || view) return;
    if (!drag && e.getCoalescedEvents)
      for (const sample of e.getCoalescedEvents()) {
        let v = point(sample);
        if (distance(stroke.at(-1), v) > 0.25) stroke.push(v);
      }
    let p = point(e);
    stroke.push(p);
    if (distance(p, stroke[0]) > 4) clearTimeout(timer);
    if (drag && sel >= 0) {
      let o = a[sel],
        dx = p[0] - stroke[0][0],
        dy = p[1] - stroke[0][1];
      if (resizing) {
        o.w = clamp(initial.w + dx, 12, 360 - o.x);
        o.h = clamp(initial.h + dy, 8, 600 - o.y);
        if (screenNow().grid) {
          const step = screenNow().grid;
          o.w = clamp(Math.round(o.w / step) * step, 12, 360 - o.x);
          o.h = clamp(Math.round(o.h / step) * step, 8, 600 - o.y);
        }
        if (o.t === 13 && Math.abs(o.w - o.h) > 4) o.t = 14;
      } else {
        o.x = initial.x + dx;
        o.y = initial.y + dy;
        snap(o);
      }
    }
    render();
  };
  c.onpointerup = (e) => {
    clearTimeout(timer);
    touches.delete(e.pointerId);
    if (gesture) {
      if (!touches.size) {
        if (!view && !gesture.moved && Date.now() - gesture.time < 360)
          $(gesture.count === 2 ? "undo" : "redo").click();
        gesture = null;
      }
      return;
    }
    if (!stroke || e.pointerId !== id) return;
    let pts = stroke;
    const end = point(e);
    if (distance(pts.at(-1), end) > 0.1) pts.push(end);
    stroke = null;
    if (draft) {
      if (pts.some((p) => distance(p, pts[0]) >= 2 / zoom)) {
        draft.lines.push(pts.length > 320 ? samplePath(pts, 320) : pts);
        draft.redo = [];
      }
      showDraft();
      return;
    }
    if (view) {
      let dx = point(e)[0] - pts[0][0];
      activate(
        a[sel],
        Math.abs(dx) > 40
          ? dx < 0
            ? 2
            : 3
          : Date.now() - started > 500
            ? 1
            : 0,
      );
      return;
    }
    let moved = drag;
    if (tempMove) drag = tempMove = false;
    if (pts.every((p) => distance(p, pts[0]) < 5 / zoom)) {
      let i = sel;
      restore(prev);
      if (i >= 0) edit(i);
      else render();
      return;
    }
    if (!moved) drawPart(pts);
    else continuation = null;
    commit(prev);
  };
  c.onpointercancel = () => {
    touches.clear();
    gesture = null;
    cancelStroke();
  };
  // A regular stroke can resume at an endpoint until another action selects a different item.
  // Keep the source stroke available while the designer compares alternatives.
  const choices = document.createElement("div");
  choices.id = "shapeChoices";
  $("statusbar").prepend(choices);
  function dismissChoices() {
    choices.replaceChildren();
    $("statusbar").classList.remove("choosing");
  }
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!choices.contains(e.target)) dismissChoices();
    },
    { capture: true, signal: events.signal },
  );
  function offerShapes(points, lines = [points]) {
    let currentItem = a[sel];
    if (
      freeMode ||
      !currentItem ||
      currentItem !== a.at(-1) ||
      !currentItem.time ||
      ![0, 2, 13, 14, 16, 17].includes(currentItem.t)
    )
      return;
    const raw = inkItem(lines);
    if (
      Math.min(raw.w, raw.h) < 6 ||
      distance(points[0], points.at(-1)) > 0.35 * Math.min(raw.w, raw.h)
    )
      return;
    const near = Math.min(raw.w, raw.h) / Math.max(raw.w, raw.h) > 0.75;
    const L = (tr, en) => (english ? en : tr);
    const types = near
      ? ["square", 13, 16, 17, 14, 2, 0]
      : [17, 14, 16, 0, 2, "square"];
    if (suggestMode) {
      const shape = basic(points);
      const recommended = shape.square ? "square" : shape.t;
      if (types.includes(recommended) && recommended !== 16) {
        types.splice(types.indexOf(recommended), 1);
        types.unshift(recommended);
      }
    }
    const labels = {
      square: L("Kare", "Square"),
      13: L("Daire", "Circle"),
      14: L("Oval", "Oval"),
      17: L("Dikdörtgen", "Rectangle"),
      16: L("Elle çizim", "Original"),
      0: tr("Buton"),
      2: tr("Kart"),
    };
    const selected =
      currentItem.t === 17 && currentItem.w === currentItem.h
        ? "square"
        : currentItem.t;
    dismissChoices();
    $("statusbar").classList.add("choosing");
    for (const key of [selected, ...types.filter((t) => t !== selected)]) {
      const button = action(
        choices,
        labels[key],
        () => {
          if (a[sel] !== currentItem) {
            dismissChoices();
            return;
          }
          if (button.classList.contains("on")) {
            dismissChoices();
            return;
          }
          const before = copy();
          const next =
            key === 16
              ? { ...raw }
              : item(key === "square" ? 17 : key, raw.x, raw.y, raw.w, raw.h);
          next.style = theme;
          if (key === "square" || key === 13) {
            const side = Math.min(360, Math.round((raw.w + raw.h) / 2));
            next.x += (raw.w - side) / 2;
            next.y += (raw.h - side) / 2;
            next.w = next.h = side;
            if (key === "square") next.corner = 0;
          }
          if (key === 16) bound(next);
          else snap(next);
          currentItem = a[sel] = next;
          continuation = null;
          commit(before);
          for (const b of choices.children) {
            b.classList.toggle("on", b === button);
            b.setAttribute("aria-pressed", String(b === button));
          }
          say(labels[key]);
        },
        key === selected ? "on" : "",
      );
      button.setAttribute("aria-pressed", String(key === selected));
    }
    choices.scrollLeft = 0;
  }
  function preserveInk(lines) {
    const o = inkItem(lines);
    o.style = theme;
    o.time = Date.now();
    bound(o);
    a.push(o);
    sel = a.length - 1;
    slash = null;
  }
  function drawPart(points) {
    const last = continuation;
    let combined;
    if (
      last &&
      last.page === current &&
      last.free === freeMode &&
      a.at(-1) === last.item
    ) {
      combined = stitch(
        last.points,
        points,
        Math.min(16 / zoom, last.span * 0.4),
      );
    }
    if (combined) {
      a.pop();
      sel = -1;
      points = combined;
    }
    continuation = null;
    if (suggestMode) preserveInk([points]);
    else recognize(points);
    offerShapes(points);
    const o = a[sel];
    if (
      o &&
      o === a.at(-1) &&
      [4, 15, 16].includes(o.t) &&
      o.time &&
      !o.chord &&
      o !== slash?.mark &&
      distance(points[0], points.at(-1)) > 8
    ) {
      continuation = {
        item: o,
        free: freeMode,
        page: current,
        span: Math.max(o.w, o.h),
        points: points.length > 512 ? samplePath(points, 512) : points,
      };
      say(tr("Uçtan devam et veya ayrı bir çizgi çiz."));
    }
  }
  function showDraft() {
    let n = draft.lines.length;
    $("finishInk").disabled = $("undo").disabled = !n;
    $("redo").disabled = !draft.redo.length;
    say(
      n
        ? english && n === 1
          ? "1 stroke · Continue or finish"
          : n + tr(" çizgi · Devam et veya bitir")
        : tr("Parmağını kaldırıp çizmeye devam et."),
    );
    render();
  }
  function toggleDraft(on) {
    document.body.classList.toggle("drawingParts", on);
    $("multi").hidden = on;
    $("finishInk").hidden = $("cancelInk").hidden = !on;
    for (let el of document.querySelectorAll(
      "header, #context, #workbar, #geo, aside, footer button:not(#undo):not(#redo), #focusMode",
    ))
      el.inert = on;
  }
  $("multi").onclick = () => {
    if (stroke || view) return;
    mode(false);
    sel = -1;
    slash = null;
    draft = { lines: [], redo: [] };
    toggleDraft(true);
    showDraft();
  };
  function endDraft(keep) {
    if (stroke || !draft) return;
    const before = copy(),
      lines = draft.lines;
    draft = null;
    toggleDraft(false);
    if (!keep || !lines.length) {
      refresh();
      say(hint);
      return;
    }
    const merged = freeMode ? lines : combinePaths(lines, 12 / zoom);
    if (suggestMode) {
      preserveInk(lines);
      if (merged.length === 1) offerShapes(merged[0], lines);
    } else if (
      merged.length === 1 &&
      !freeMode &&
      classify(merged[0], library).t !== 16
    ) {
      recognize(merged[0]);
      offerShapes(merged[0], lines);
    } else {
      const o = inkItem(merged);
      o.style = theme;
      bound(o);
      a.push(o);
      sel = a.length - 1;
      say(tr("Tek şekil olarak kaydedildi. Düzenlemek için dokun."));
    }
    commit(before);
  }
  $("finishInk").onclick = () => endDraft(true);
  $("cancelInk").onclick = () => endDraft(false);
  document.addEventListener(
    "keydown",
    (e) => {
      if (d.open || e.target.matches("input,select,textarea")) return;
      if (e.key === "Escape") {
        if (draft) endDraft(false);
        else if (view) $("eye").click();
        else document.body.classList.remove("focus");
      }
      if (
        !view &&
        !stroke &&
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "z"
      ) {
        e.preventDefault();
        $(e.shiftKey ? "redo" : "undo").click();
      }
    },
    { signal: events.signal },
  );
  window.yinetfaceBack = () => {
    if (d.open) d.close();
    else if (view) $("clearAll").click();
    else if (document.body.classList.contains("focus"))
      document.body.classList.remove("focus");
    else if (draft) {
      if (
        !draft.lines.length ||
        window.confirm(english ? "Discard strokes?" : "Çizimler silinsin mi?")
      )
        endDraft(false);
    } else if (zoom !== 1) transform(true);
    else if (workshop) {
      if (
        window.confirm(
          english
            ? "Discard changes to this component?"
            : "Bileşendeki değişiklikler silinsin mi?",
        )
      )
        leaveWorkshop(false);
    } else return false;
    return true;
  };
  refresh();
  transform(true);
  if (
    !window.YinetfaceAndroid &&
    !snapshot &&
    document.querySelector('link[rel="manifest"]') &&
    location.protocol !== "file:" &&
    "serviceWorker" in navigator
  )
    Promise.resolve()
      .then(() => navigator.serviceWorker.register("./sw.js"))
      .catch(() => say(tr("Çevrimdışı kayıt kullanılamıyor.")));

  // A miniature of the current screen is the source. Drag onto a target or tap twice.
  function flow() {
    d.innerHTML = ui(
      '<section><h3>Bağlantı çiz</h3><div class=sp></div><button id=finish>Bitti</button></section><p id=instructions>Soldaki bileşenden sağdaki ekrana sürükle.</p><div id=map><div id=source></div><div id=dest></div></div><svg id=wire><line stroke="#684bee" stroke-width="4" stroke-linecap="round"/></svg>',
    );
    $("finish").onclick = () => d.close();
    let picked,
      wire = $("wire").firstElementChild;
    function thumb(page, parent) {
      let frame = document.createElement("canvas");
      frame.width = 540;
      frame.height = 900;
      frame.title = page.title;
      const tmp = document.createElement("canvas");
      tmp.width = 1080;
      tmp.height = 1800;
      render(true, tmp.getContext("2d"), page.items);
      frame.getContext("2d").drawImage(tmp, 0, 0, 540, 900);
      let title = document.createElement("p");
      title.textContent = page.title;
      parent.append(frame, title);
      return frame;
    }
    function connect(page) {
      if (!picked) return;
      let before = copy();
      picked.target = page.id;
      picked.when = 0;
      commit(before);
      $("instructions").textContent =
        layerName(picked) + " → " + page.title + tr(" · Bağlandı");
      picked = null;
    }
    let src = thumb(screenNow(), $("source"));
    for (let page of screens)
      if (page.id !== current) {
        let dest = thumb(page, $("dest"));
        dest.dataset.dest = page.id;
        dest.onclick = () => connect(page);
      }
    const setPoint = (i, e) => {
      let r = $("wire").getBoundingClientRect();
      wire.setAttribute("x" + i, e.clientX - r.left);
      wire.setAttribute("y" + i, e.clientY - r.top);
    };
    src.onpointerdown = (e) => {
      let r = src.getBoundingClientRect();
      picked = a.findLast((o) =>
        inside(
          o,
          ((e.clientX - r.left) * 360) / r.width,
          ((e.clientY - r.top) * 600) / r.height,
          4,
        ),
      );
      $("instructions").textContent = picked
        ? layerName(picked) + tr(" · Hedefi seç")
        : tr("Önce bir bileşene dokun.");
      if (picked) {
        src.setPointerCapture(e.pointerId);
        setPoint(1, e);
        setPoint(2, e);
        wire.style.visibility = "visible";
      }
    };
    src.onpointermove = (e) => {
      if (src.hasPointerCapture(e.pointerId)) setPoint(2, e);
    };
    src.onpointercancel = () => (wire.style.visibility = "hidden");
    src.onpointerup = (e) => {
      wire.style.visibility = "hidden";
      let target = document.elementFromPoint(e.clientX, e.clientY)?.dataset
        .dest;
      if (target) connect(screens.find((p) => p.id === +target));
    };
  }
  let focusButton = document.createElement("button");
  focusButton.id = "focusMode";
  focusButton.title = tr("Araçları gizle veya göster");
  focusButton.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg>';
  focusButton.onclick = () => {
    document.body.classList.toggle("focus");
    fit();
  };
  $("statusbar").append(focusButton);

  // A component owns a copy of its child vectors, so changing a master cannot
  // silently modify a published screen. Never store another group as a child.
  const cloneValue = (v) => JSON.parse(JSON.stringify(v));
  function makeMaster(objects, name) {
    if (!objects.length || objects.some((o) => o.t === 19))
      throw Error("Invalid component contents");
    const left = Math.min(...objects.map((o) => o.x)),
      top = Math.min(...objects.map((o) => o.y));
    const w = Math.max(...objects.map((o) => o.x + o.w)) - left,
      h = Math.max(...objects.map((o) => o.y + o.h)) - top;
    const parts = cloneValue(objects).map(
      ({ time, target, animation, when, ...o }) => ({
        ...o,
        x: o.x - left,
        y: o.y - top,
        style: o.style ?? theme,
      }),
    );
    return { ...item(19, 0, 0, w, h, name), originalW: w, originalH: h, parts };
  }
  function masterParts(style) {
    let parts =
      style.t === 19
        ? cloneValue(style.parts)
        : [{ ...cloneValue(style), x: 0, y: 0 }];
    const ox = (360 - (style.originalW ?? style.w)) / 2,
      oy = (600 - (style.originalH ?? style.h)) / 2;
    return parts.map((o) => ({ ...o, x: o.x + ox, y: o.y + oy }));
  }
  function groupSprite(group) {
    if (sprites.has(group.parts)) return sprites.get(group.parts);
    const tile = document.createElement("canvas");
    tile.width = Math.ceil(group.originalW * 3);
    tile.height = Math.ceil(group.originalH * 3);
    render(true, tile.getContext("2d"), group.parts, true);
    sprites.set(group.parts, tile);
    return tile;
  }
  function libraryName(entry) {
    return entry.name || names[entry.style.t];
  }
  function thumbnail(entry) {
    const thumb = document.createElement("canvas");
    thumb.width = 350;
    thumb.height = 210;
    const style = entry.style,
      ratio = Math.min(305 / style.w, 165 / style.h, 4);
    render(true, paintSample, [{ ...style, x: 0, y: 0 }], true);
    thumb
      .getContext("2d")
      .drawImage(
        sampleCanvas,
        0,
        0,
        style.w * 3,
        style.h * 3,
        (350 - style.w * ratio) / 2,
        (210 - style.h * ratio) / 2,
        style.w * ratio,
        style.h * ratio,
      );
    return thumb;
  }
  function openCollection() {
    d.classList.add("collection");
    d.innerHTML = ui(
      "<section><h3>Bileşenlerim</h3><div class=sp></div><button id=closeMine>Kapat</button></section><p>Ayrı bir tuvalde çiz, parçaları birleştir ve istediğin ekranda kullan.</p><button id=build class=on>＋ Yeni bileşen</button><div id=gallery></div>",
    );
    $("closeMine").onclick = () => d.close();
    $("build").onclick = () => {
      d.close();
      beginWorkshop();
    };
    $("build").disabled = library.length >= 32;
    if (!library.length)
      $("gallery").innerHTML = ui(
        "<p>Kaydettiğin bileşenler burada görünecek.</p>",
      );
    library.forEach((v, i) => {
      let tile = document.createElement("div");
      tile.className = "tile";
      let open = action(tile, libraryName(v), () => place(v), "thumb");
      open.prepend(thumbnail(v));
      let actions = document.createElement("section");
      action(actions, tr("Ekle"), () => place(v), "on");
      action(actions, tr("Düzenle"), () => {
        d.close();
        beginWorkshop(i);
      });
      action(
        actions,
        tr("Sil"),
        () => {
          const before = copy();
          library.splice(i, 1);
          commit(before);
          openCollection();
        },
        "forget",
      );
      tile.append(actions);
      $("gallery").append(tile);
    });
    if (!d.open) {
      d.addEventListener(
        "close",
        () => {
          if (!d.open || !$("gallery")) d.classList.remove("collection");
        },
        { once: true },
      );
      d.showModal();
    }
    d.scrollTop = 0;
  }
  $("mine").onclick = openCollection;
  function instanceDialog(i) {
    const o = a[i];
    d.innerHTML = ui(
      '<h3></h3><p>Bu kopyadaki değişiklikler kütüphaneyi etkilemez.</p><button class=on id=insideGroup>Parçaları düzenle</button><p>Boyut · px</p><section><input aria-label="Genişlik" id=gw type=number min=3 max=360><input aria-label="Yükseklik" id=gh type=number min=3 max=600></section><label>Şeffaflık %<input id=gf type=number min=0 max=100></label><label>Dokununca aç<select id=gt><option value=0>Bağlantı yok</option></select></label><section id=groupButtons></section>',
    );
    d.querySelector("h3").textContent = o.s;
    addLayerName(o, d.querySelector("h3"));
    $("gw").parentElement.insertAdjacentHTML(
      "beforebegin",
      '<section><label>X<input type="number" id="gx"></label><label>Y<input type="number" id="gy"></label></section>',
    );
    $("gx").value = o.x;
    $("gy").value = o.y;
    labelDimensions("gw", "gh");
    $("gw").value = Math.round(o.w);
    $("gh").value = Math.round(o.h);
    $("gf").value = o.transparency ?? 0;
    for (let page of screens)
      if (page.id !== current) $("gt").add(new Option(page.title, page.id));
    $("gt").value = o.target || 0;
    $("insideGroup").onclick = () => {
      d.close();
      beginWorkshop(-1, i);
    };
    action($("groupButtons"), tr("Sil"), () => {
      let before = copy();
      a.splice(i, 1);
      sel = -1;
      d.close();
      commit(before);
    });
    action($("groupButtons"), tr("İptal"), () => d.close());
    action(
      $("groupButtons"),
      tr("Uygula"),
      () => {
        let before = copy();
        o.layerName = $("layerName").value.trim();
        o.x = +$("gx").value;
        o.y = +$("gy").value;
        o.w = clamp(+$("gw").value, 3, 360);
        o.h = clamp(+$("gh").value, 3, 600);
        o.transparency = clamp(+$("gf").value, 0, 100);
        o.target = +$("gt").value;
        bound(o);
        d.close();
        commit(before);
      },
      "on",
    );
    d.showModal();
    d.scrollTop = 0;
  }
  function saveDraft() {
    if (workshop)
      localStorage.cizgiDraft = JSON.stringify({
        name: $("workname").value,
        parts: a,
        index: workshop.index,
        instance: workshop.instance,
        page: workshop.page,
      });
  }
  function beginWorkshop(index = -1, instance = -1, recovered = null) {
    const source = instance >= 0 ? a[instance] : library[index]?.style;
    workshop = {
      before: copy(),
      past,
      future,
      index,
      instance,
      page: current,
      freeMode,
    };
    $("workname").value =
      recovered?.name ??
      (instance >= 0
        ? source.s
        : index >= 0
          ? libraryName(library[index])
          : "");
    a = recovered?.parts ?? (source ? masterParts(source) : []);
    screens = [{ id: 0, title: tr("Bileşen"), items: a }];
    current = 0;
    library = [];
    past = [];
    future = [];
    sel = -1;
    slash = null;
    document.body.classList.remove("focus");
    document.body.classList.add("workshop");
    $("workbar").hidden = false;
    transform(true);
    mode(false);
    refresh();
    say(tr("Geometrik şekiller ekle, üst üste taşı ve İşlemler’e dokun."));
  }
  function leaveWorkshop(save) {
    if (!workshop || stroke || draft) return;
    const {
      before,
      past: oldPast,
      future: oldFuture,
      index,
      instance,
      freeMode: wasFree,
    } = workshop;
    const name = $("workname").value.trim();
    if (save) {
      if (!a.length) return say(tr("Önce çiz veya + ile bir parça ekle."));
      if (!name) {
        $("workname").focus();
        return say(tr("Bileşene bir ad ver."));
      }
      const original = JSON.parse(before).library;
      const same = (n) => foldName(n) === foldName(name);
      if (
        instance < 0 &&
        (reservedNames.some(same) ||
          original.some((v, i) => i !== index && same(libraryName(v))))
      )
        return say(tr("Ad kullanımda. Başka bir ad seç."));
    }
    const style = save ? makeMaster(a, name) : null;
    workshop = null;
    restore(before);
    past = oldPast;
    future = oldFuture;
    freeMode = wasFree;
    $("draw").lastChild.textContent = drawLabel();
    document.body.classList.remove("focus", "workshop");
    $("workbar").hidden = true;
    try {
      localStorage.removeItem("cizgiDraft");
    } catch {}
    if (save) {
      if (instance >= 0) {
        let old = a[instance];
        a[instance] = {
          ...old,
          ...style,
          x: old.x,
          y: old.y,
          w: old.w,
          h: old.h,
        };
        sel = instance;
      } else if (index >= 0)
        library[index] = { ...library[index], name, style };
      else library.unshift({ name, points: null, style });
    }
    transform(true);
    mode(false);
    commit(before);
    if (instance < 0) openCollection();
    if (save) say(name + tr(" · Kaydedildi"));
  }
  $("saveWork").onclick = () => leaveWorkshop(true);
  $("leaveWork").onclick = () => leaveWorkshop(false);
  $("workname").oninput = () => {
    try {
      saveDraft();
    } catch {
      say(tr("Taslak diske kaydedilemedi."));
    }
  };
  try {
    const saved = JSON.parse(localStorage.cizgiDraft || "null");
    if (
      saved &&
      saved.page === current &&
      Array.isArray(saved.parts) &&
      saved.index < library.length &&
      saved.instance < a.length
    )
      beginWorkshop(saved.index, saved.instance, saved);
  } catch {}

  function primitive(t) {
    return (t >= 13 && t <= 17) || (t >= 20 && t <= 23);
  }
  function polygonPath(g, b, x, y, w, h) {
    const star = b.t === 22;
    const n = b.t === 20 ? 3 : b.t === 23 ? 4 : b.sides || (star ? 5 : 6);
    const points = Array.from({ length: star ? n * 2 : n }, (_, i, arr) => {
      const theta = (i * Math.PI * 2) / (star ? n * 2 : n) - Math.PI / 2;
      const radius = star && i % 2 ? 0.46 : 1;
      return [Math.cos(theta) * radius, Math.sin(theta) * radius];
    });
    const xs = points.map((p) => p[0]),
      ys = points.map((p) => p[1]);
    const l = Math.min(...xs),
      u = Math.min(...ys);
    for (let [px, py] of points)
      g.lineTo(
        x + ((px - l) * w) / (Math.max(...xs) - l),
        y + ((py - u) * h) / (Math.max(...ys) - u),
      );
    g.closePath();
  }
  function canCombine(b) {
    return (
      b.t === 24 || (primitive(b.t) && (b.t !== 16 || b.chord || !!b.fill))
    );
  }
  function compound(inputs, op) {
    const x = Math.min(...inputs.map((b) => b.x)),
      y = Math.min(...inputs.map((b) => b.y));
    const w = Math.max(...inputs.map((b) => b.x + b.w)) - x,
      h = Math.max(...inputs.map((b) => b.y + b.h)) - y;
    const layers = inputs.map((b) => ({ ...b, x: b.x - x, y: b.y - y }));
    let first = inputs[0];
    return {
      ...item(24, x, y, w, h, ops[op], 0, first.k),
      color: first.color,
      style: first.style,
      transparency: first.transparency,
      op,
      layers,
      baseW: w,
      baseH: h,
    };
  }
  function unpack(b) {
    const sx = b.w / b.baseW,
      sy = b.h / b.baseH;
    return b.layers.map((o) => ({
      ...o,
      t: o.t === 13 && Math.abs(sx - sy) > 0.001 ? 14 : o.t,
      x: b.x + o.x * sx,
      y: b.y + o.y * sy,
      w: o.w * sx,
      h: o.h * sy,
    }));
  }
  // Each operation keeps its original paths. Rebuild a mask at output resolution
  // so a subtraction can punch a transparent hole without erasing other layers.
  function maskCanvas(b, scale) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.ceil(b.w * scale));
    canvas.height = Math.max(1, Math.ceil(b.h * scale));
    const g = canvas.getContext("2d");
    const operands = unpack({ ...b, x: 0, y: 0 });
    for (let i = 0; i < operands.length; i++) {
      const p = operands[i];
      g.globalCompositeOperation = i
        ? ["source-over", "destination-out", "destination-in", "xor"][b.op]
        : "source-over";
      g.setTransform(scale, 0, 0, scale, 0, 0);
      const { x, y, w, h, t } = p;
      if (t === 24) {
        g.drawImage(maskCanvas(p, scale), x, y, w, h);
        continue;
      }
      g.beginPath();
      if (t === 13 || t === 14)
        g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      if (t === 17) g.roundRect(x, y, w, h, p.corner ?? 3);
      if (t === 15) {
        const j = p.side || 0,
          start = Math.PI + (j * Math.PI) / 2;
        g.ellipse(
          [x + w / 2, x, x + w / 2, x + w][j],
          [y + h, y + h / 2, y, y + h / 2][j],
          j % 2 ? w : w / 2,
          j % 2 ? h / 2 : h,
          0,
          start,
          start + Math.PI,
        );
      }
      if (t === 16)
        for (const trace of p.traces || [p.trace || []]) {
          trace.forEach(([u, v], k) =>
            g[k ? "lineTo" : "moveTo"](x + u * w, y + v * h),
          );
          g.closePath();
        }
      if (t >= 20) polygonPath(g, p, x, y, w, h);
      g.fill();
    }
    return canvas;
  }
  function addGeometry(t) {
    const before = copy(),
      n = a.filter(canCombine).length;
    const [w, h] = {
      17: [160, 108],
      13: [110, 110],
      14: [152, 86],
      15: [142, 71],
    }[t] || [112, 112];
    const shift = ((n % 4) - 1) * 26;
    let o = item(
      t,
      180 - w / 2 + shift,
      278 - h / 2 + shift,
      w,
      h,
      "",
      0,
      [0, 3, 2, 5][n % 4],
    );
    Object.assign(o, { fill: true, corner: 0, style: theme });
    a.push(o);
    sel = a.length - 1;
    mode(true);
    commit(before);
  }
  function combineDialog(replace = -1) {
    const original = a[replace];
    const inputs = original ? unpack(original) : a;
    const ids = inputs
      .map((o, i) => i)
      .filter(
        (i) => !inputs[i].hidden && !inputs[i].locked && canCombine(inputs[i]),
      );
    let selected = ids.slice(-2),
      op = original?.op ?? 0;
    if (original) selected = ids.slice();
    d.innerHTML = ui(
      "<section><h3>Şekil işlemleri</h3><div class=sp></div><button id=cx>Kapat</button></section><p id=combineHelp></p><canvas id=opResult width=540 height=270></canvas><section id=opBar></section><div id=opsList></div><p id=opState role=status></p><section><button id=reverse>Tabanı değiştir</button><button class=on id=applyOp>Uygula</button></section>",
    );
    const cv = $("opResult"),
      g = cv.getContext("2d");
    $("cx").onclick = () => d.close();
    $("combineHelp").textContent =
      ids.length < 2
        ? tr(
            "En az iki kapalı şekil ekle. Serbest çizimlerde Kapat veya İç dolgu seç.",
          )
        : tr(
            "İlk seçim tabandır. Çıkar, diğer şekilleri tabandan keser. Şekillerin içi dolu kabul edilir.",
          );
    function refreshOp() {
      $("opBar").replaceChildren();
      ops.forEach((v, i) =>
        action(
          $("opBar"),
          v,
          () => {
            op = i;
            refreshOp();
          },
          i === op ? "on" : "",
        ),
      );
      $("opsList").replaceChildren();
      for (let i of ids) {
        let o = inputs[i],
          slot = selected.indexOf(i);
        let b = btn(
          o.t,
          () => {
            if (original) return;
            if (slot >= 0) selected.splice(slot, 1);
            else selected.push(i);
            refreshOp();
          },
          (slot === 0 ? tr("Taban · ") : slot > 0 ? "✓ " : "") +
            layerName(o) +
            " " +
            (i + 1),
        );
        b.style.borderLeft = "6px solid " + (o.color || palette[o.k]);
        b.classList.toggle("picked", slot >= 0);
        b.disabled = !!original;
        $("opsList").append(b);
      }
      g.clearRect(0, 0, cv.width, cv.height);
      let valid = selected.length >= 2;
      $("reverse").disabled = !valid;
      if (valid) {
        const shape = compound(
            selected.map((i) => inputs[i]),
            op,
          ),
          z = Math.min(480 / shape.w, 230 / shape.h, 3);
        const mask = maskCanvas(shape, 3);
        const brush = mask.getContext("2d");
        brush.globalCompositeOperation = "source-in";
        brush.fillStyle =
          original?.color || shape.color || palette[original?.k ?? shape.k];
        brush.fillRect(0, 0, mask.width, mask.height);
        g.drawImage(
          mask,
          (540 - shape.w * z) / 2,
          (270 - shape.h * z) / 2,
          shape.w * z,
          shape.h * z,
        );
        valid = g
          .getImageData(0, 0, 540, 270)
          .data.some((v, i) => i % 4 === 3 && v > 12);
      }
      $("opState").textContent = valid
        ? tr("Sonucu daha sonra ayırabilirsin.")
        : selected.length < 2
          ? tr("İki veya daha fazla şekil seç.")
          : tr("Sonuç boş. Tabanı veya konumu değiştir.");
      $("applyOp").disabled = !valid;
    }
    $("reverse").onclick = () => {
      selected.push(selected.shift());
      refreshOp();
    };
    $("applyOp").onclick = () => {
      const before = copy(),
        result = compound(
          selected.map((i) => inputs[i]),
          op,
        );
      if (original) {
        a[replace] = {
          ...original,
          ...result,
          color: original.color,
          k: original.k,
          style: original.style,
          transparency: original.transparency,
        };
        sel = replace;
      } else {
        const top = Math.max(...selected);
        a = a.flatMap((o, i) =>
          i === top ? [result] : selected.includes(i) ? [] : [o],
        );
        sel = a.indexOf(result);
      }
      d.close();
      mode(true);
      commit(before);
      say(ops[op] + tr(" · Parçaları ayırmak için şekle dokun."));
    };
    refreshOp();
    d.showModal();
    d.scrollTop = 0;
  }
  const geo = document.createElement("section");
  geo.id = "geo";
  $("workbar").after(geo);
  for (let t of [17, 13, 14, 20, 23, 21, 22, 15]) {
    const b = btn(t, () => addGeometry(t), "");
    b.title = t === 17 ? tr("Dikdörtgen") : names[t];
    b.setAttribute("aria-label", b.title);
    geo.append(b);
  }
  action(geo, tr("İşlemler"), () => combineDialog(), "on");

  $("activePage").onclick = pageMenu;
  $("newPage").onclick = () => {
    pageMenu();
    $("create").click();
  };
  const language = $("language");
  language.textContent = english ? "TR" : "EN";
  language.title = english ? "Türkçe" : "English";
  language.onclick = () => {
    if (stroke || draft || view || workshop) return;
    const state = {
      data: copy(),
      past,
      future,
      freeMode,
      sel,
      drag,
      zoom,
      tx,
      ty,
    };
    english = !english;
    try {
      localStorage.cizgiLang = english ? "en" : "tr";
    } catch {}
    events.abort();
    resize.disconnect();
    clearTimeout(autoTimer);
    clearTimeout(timer);
    mount(state);
  };
  $("draw").lastChild.textContent = drawLabel();
  if (snapshot) {
    mode(snapshot.drag);
    zoom = snapshot.zoom;
    tx = snapshot.tx;
    ty = snapshot.ty;
    fit();
    transform();
  }
  for (const button of root.querySelectorAll("button[title]"))
    if (!button.textContent.trim())
      button.setAttribute("aria-label", button.title);
  d.addEventListener("click", (event) => {
    if (event.target !== d) return;
    const r = d.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      d.close();
  });
}
mount();
