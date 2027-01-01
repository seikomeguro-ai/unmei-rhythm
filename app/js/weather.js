/*
 * 運の流れ予報 — 空もようの表示（言葉は content/weather.js）
 * 絵は金の細線＋淡いピンクの差し色（VISUAL_RULES.md §5.5 の筆致に合わせる）
 */
'use strict';
var UR_WEATHER_UI = (function () {
  var SUN = '<circle cx="32" cy="32" r="10"/>';
  function rays(cx, cy, r1, r2, from, to, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = (from + (to - from) * i / (n - 1)) * Math.PI / 180;
      s += '<path d="M' + (cx + r1 * Math.cos(a)).toFixed(1) + ' ' + (cy + r1 * Math.sin(a)).toFixed(1) +
        'L' + (cx + r2 * Math.cos(a)).toFixed(1) + ' ' + (cy + r2 * Math.sin(a)).toFixed(1) + '"/>';
    }
    return s;
  }
  function cloud(dy) {
    return '<path transform="translate(0 ' + dy + ')" d="M20 40h25a8 8 0 0 0 1.2-15.9A13 13 0 0 0 21.4 22 9.2 9.2 0 0 0 20 40z"/>';
  }
  var ART = {
    rain: cloud(-4) + '<g class="wx-p"><path d="M24 43l-2.5 7"/><path d="M33 43l-2.5 7"/><path d="M42 43l-2.5 7"/></g>',
    cloud: '<g class="wx-p"><path d="M36.5 15.5a9 9 0 0 1 14 9.5"/></g>' + cloud(4),
    sunrise: '<path d="M10 46h44"/><path d="M20 46a12 12 0 0 1 24 0"/><path d="M24 53h16"/><g class="wx-p">' + rays(32, 46, 17, 23, 200, 340, 5) + '</g>',
    breeze: '<circle cx="24" cy="22" r="8"/>' + rays(24, 22, 12, 16, 135, 315, 5) +
      '<g class="wx-p"><path d="M12 40h28a5.5 5.5 0 1 0-5-8"/><path d="M18 48h28a4.5 4.5 0 1 1-4 6.6"/></g>',
    mist: '<path d="M21 34a11.5 11.5 0 1 1 22 0"/>' + rays(32, 30, 16, 21, 205, 335, 4) +
      '<g class="wx-p"><path d="M12 40h40"/><path d="M18 46.5h34"/><path d="M12 53h28"/></g>',
    clear: '<circle cx="42" cy="21" r="7.5"/><path d="M8 48c8-9 15-9 22-2 6-6 14-6 26 2"/>' +
      '<g class="wx-p"><path d="M14 27c2.5-3 5-3 6.500 0 1.500-3 4-3 6.500 0"/></g>',
    sunset: '<path d="M10 42h44"/><path d="M21 42a11 11 0 0 1 22 0"/><path d="M14 20h12"/><path d="M34 15h16"/>' +
      '<g class="wx-p"><path d="M20 48h24"/><path d="M25 54h14"/></g>',
    rainbow: '<path d="M10 46a22 22 0 0 1 44 0"/><path d="M22 46a10 10 0 0 1 20 0"/>' +
      '<g class="wx-p"><path d="M16 46a16 16 0 0 1 32 0"/></g><path d="M6 52h12"/><path d="M46 52h12"/>',
    sun: SUN + '<g class="wx-p">' + rays(32, 32, 15, 22, 0, 315, 8) + '</g>'
  };
  function svg(icon) {
    return '<svg class="wx-svg" viewBox="0 0 64 64" aria-hidden="true">' + (ART[icon] || '') + '</svg>';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // day=今日のゾーン、cells=[[見出し, ゾーン], …]（ゾーンがわからないものは出さない）
  function html(day, cells) {
    var W = window.UR_WEATHER, d = W && W[day];
    if (!d) return '';
    var rows = cells.filter(function (x) { return W[x[1]]; });
    return '<div class="wx-lab">今日の空もよう</div>' +
      '<div class="wx-main">' + svg(d.icon) + '<div class="wx-name">' + esc(d.name) + '</div></div>' +
      '<div class="wx-line">' + d.line.split('\n').map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>' +
      (rows.length ? '<div class="wx-row">' + rows.map(function (x) {
        var w = W[x[1]];
        return '<div class="wx-cell"><div class="wx-when">' + x[0] + '</div>' + svg(w.icon) + '<div class="wx-short">' + esc(w.short) + '</div></div>';
      }).join('') + '</div>' : '');
  }
  return { html: html };
})();
