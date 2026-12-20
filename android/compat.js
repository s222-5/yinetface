// Some Android devices still ship an older WebView. Only provide missing methods.
(() => {
  const arrays = Array.prototype;
  if (!arrays.at) arrays.at = function (i) { return this[i < 0 ? this.length + i : i]; };
  if (!arrays.findLastIndex) arrays.findLastIndex = function (predicate) {
    for (let i = this.length - 1; i >= 0; i--) if (predicate(this[i], i, this)) return i;
    return -1;
  };
  if (!arrays.findLast) arrays.findLast = function (predicate) {
    return this[this.findLastIndex(predicate)];
  };
  if (!Object.hasOwn) Object.hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  if (!String.prototype.replaceAll) String.prototype.replaceAll = function (s, r) { return this.split(s).join(r); };
  const ctx = CanvasRenderingContext2D.prototype;
  if (!ctx.roundRect) ctx.roundRect = function (x, y, w, h, radius) {
    const r = Math.max(0, Math.min(radius, w / 2, h / 2));
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
  };
})();
