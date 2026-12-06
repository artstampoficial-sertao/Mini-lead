// SPDX-License-Identifier: GPL-3.0-only
// Mini Lead Neon Violet: componente de knob do padrão aprovado (docs/KNOBS-PADRAO-WEB.md).
// Corpo escuro com profundidade, arco único #D94CFF de 270 graus proporcional a 0..100,
// ponteiro sincronizado, número grande ao centro, nome abaixo. Mouse, toque e teclado.
(function () {
  var NS = 'http://www.w3.org/2000/svg', A0 = 135, SWEEP = 270, R = 40;
  function pt(r, deg) { var a = deg * Math.PI / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; }
  function arc(r, d0, d1) {
    var p0 = pt(r, d0), p1 = pt(r, d1);
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (d1 - d0 > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  var uid = 0;
  function NeonKnob(host, opt) {
    var id = 'nk' + (uid++), value = Math.max(0, Math.min(100, opt.value || 0)), self = this;
    host.classList.add('nk'); host.textContent = '';
    var svg = el('svg', { viewBox: '0 0 100 100', role: 'slider', tabindex: 0, 'aria-label': opt.label,
      'aria-valuemin': 0, 'aria-valuemax': 100 }, host);
    var defs = el('defs', {}, svg), g = el('radialGradient', { id: id, cx: '38%', cy: '30%', r: '85%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#4b2a72' }, g); el('stop', { offset: '1', 'stop-color': '#0b0614' }, g);
    for (var i = 0; i <= 10; i++) {
      var d = A0 + SWEEP * i / 10, a = pt(44, d), b = pt(48, d);
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#7a4aa8', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, svg);
    }
    el('path', { d: arc(R, A0, A0 + SWEEP), fill: 'none', stroke: '#2a1745', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
    var val = el('path', { fill: 'none', stroke: '#D94CFF', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
    el('circle', { cx: 50, cy: 50, r: 30, fill: 'url(#' + id + ')', stroke: '#8a5bb8', 'stroke-width': 1.2 }, svg);
    var ptr = el('line', { stroke: '#F0E8FC', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    var num = el('text', { x: 50, y: 50, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#fff',
      'font-size': 25, 'font-weight': 800, 'font-family': 'system-ui,sans-serif' }, svg);
    var lab = document.createElement('div'); lab.className = 'nk-l'; lab.textContent = opt.label; host.appendChild(lab);
    function draw() {
      var d1 = A0 + SWEEP * value / 100;
      if (value > 0) { val.setAttribute('d', arc(R, A0, Math.max(d1, A0 + 0.01))); val.style.display = ''; } else val.style.display = 'none';
      var a = pt(19, d1), b = pt(26, d1);
      ptr.setAttribute('x1', a[0]); ptr.setAttribute('y1', a[1]); ptr.setAttribute('x2', b[0]); ptr.setAttribute('y2', b[1]);
      num.textContent = Math.round(value); svg.setAttribute('aria-valuenow', Math.round(value));
    }
    function set(v, fire) { v = Math.max(0, Math.min(100, v)); if (v === value) return; value = v; draw(); if (fire && opt.onChange) opt.onChange(Math.round(v)); }
    var y0, v0;
    svg.addEventListener('pointerdown', function (e) { y0 = e.clientY; v0 = value; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (y0 != null) set(v0 + (y0 - e.clientY) * 0.7, true); });
    function up() { y0 = null; } svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', function (e) { e.preventDefault(); set(value + (e.deltaY < 0 ? 1 : -1), true); }, { passive: false });
    svg.addEventListener('keydown', function (e) {
      var s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
      if (e.key === 'Home') set(0, true); else if (e.key === 'End') set(100, true); else if (s) set(value + s, true); else return;
      e.preventDefault();
    });
    self.set = function (v) { set(v, false); }; self.get = function () { return Math.round(value); };
    draw();
  }
  window.NeonKnob = NeonKnob;
})();
