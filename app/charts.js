/* NusaraStats chart helpers — plain SVG bar and line charts, no libraries.
   Each function takes an element id and an array of {label, value} points. */
(function () {
  var TEAL = "#0f4c5c";
  var CORAL = "#e76f51";
  var GOLD = "#e9c46a";
  var GRID = "#e2dccb";
  var MUTED = "#5f6f76";

  function svgOpen(w, h) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg">';
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  function niceMax(v) {
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v)));
    var n = v / p;
    var m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return m * p;
  }

  /* Horizontal bar chart. points: [{label, value}] — a "share" field is
     accepted too, since the site's data tables store shares that way. */
  function barChart(elId, points, opts) {
    var o = opts || {};
    var unit = o.unit || "";
    var dec = o.decimals === undefined ? 1 : o.decimals;
    points = points.map(function (p) {
      return { label: p.label, value: p.value !== undefined ? p.value : p.share };
    });
    var W = 640, H = 320, padL = 150, padR = 64, padT = 16, padB = 30;
    var max = niceMax(Math.max.apply(null, points.map(function (p) { return p.value; })));
    var rowH = (H - padT - padB) / points.length;
    var barH = Math.min(30, rowH * 0.58);
    var s = svgOpen(W, H);
    var i, p, y, bw;
    for (i = 1; i <= 4; i++) {
      var gx = padL + ((W - padL - padR) * i) / 4;
      s += '<line x1="' + gx + '" y1="' + padT + '" x2="' + gx + '" y2="' + (H - padB) + '" stroke="' + GRID + '" stroke-width="1"/>';
      s += '<text x="' + gx + '" y="' + (H - 10) + '" font-size="11" fill="' + MUTED + '" text-anchor="middle">' + (max * i / 4) + '</text>';
    }
    for (i = 0; i < points.length; i++) {
      p = points[i];
      y = padT + i * rowH + (rowH - barH) / 2;
      bw = (W - padL - padR) * (p.value / max);
      var color = i % 2 === 0 ? TEAL : CORAL;
      s += '<rect x="' + padL + '" y="' + y + '" width="' + Math.max(bw, 2) + '" height="' + barH + '" rx="3" fill="' + color + '"/>';
      s += '<text x="' + (padL - 8) + '" y="' + (y + barH / 2 + 4) + '" font-size="12" fill="#22333b" text-anchor="end">' + esc(p.label) + '</text>';
      s += '<text x="' + (padL + bw + 6) + '" y="' + (y + barH / 2 + 4) + '" font-size="12" font-weight="700" fill="' + TEAL + '">' + p.value.toFixed(dec) + unit + '</text>';
    }
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="' + TEAL + '" stroke-width="1.5"/>';
    s += "</svg>";
    document.getElementById(elId).innerHTML = s;
  }

  /* Line chart. years: [..], values: [..], opts: {unit, decimals, color} */
  function lineChart(elId, years, values, opts) {
    var o = opts || {};
    var unit = o.unit || "";
    var dec = o.decimals === undefined ? 1 : o.decimals;
    var color = o.color || TEAL;
    var W = 640, H = 320, padL = 56, padR = 24, padT = 18, padB = 34;
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var lo = min > 0 ? Math.max(0, min - (max - min) * 0.25) : min - (max - min) * 0.1;
    var hi = max + (max - min) * 0.15;
    var n = years.length;
    function X(i) { return padL + ((W - padL - padR) * i) / (n - 1); }
    function Y(v) { return padT + (H - padT - padB) * (1 - (v - lo) / (hi - lo)); }
    var s = svgOpen(W, H);
    var g, i;
    for (g = 0; g <= 4; g++) {
      var gv = lo + ((hi - lo) * g) / 4;
      var gy = Y(gv);
      s += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="' + GRID + '" stroke-width="1"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (gy + 4) + '" font-size="11" fill="' + MUTED + '" text-anchor="end">' + gv.toFixed(dec) + '</text>';
    }
    var pts = [];
    for (i = 0; i < n; i++) pts.push(X(i).toFixed(1) + "," + Y(values[i]).toFixed(1));
    s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    for (i = 0; i < n; i++) {
      s += '<circle cx="' + X(i) + '" cy="' + Y(values[i]) + '" r="4" fill="#fff" stroke="' + color + '" stroke-width="2"/>';
      if (i === 0 || i === n - 1 || i % 2 === 0) {
        /* First point: anchor to the right so the label clears the axis. */
        var anchor = i === 0 ? "start" : "middle";
        var lx = i === 0 ? X(i) + 8 : X(i);
        s += '<text x="' + lx + '" y="' + (Y(values[i]) - 10) + '" font-size="11" font-weight="700" fill="' + TEAL + '" text-anchor="' + anchor + '">' + values[i].toFixed(dec) + unit + '</text>';
      }
      s += '<text x="' + X(i) + '" y="' + (H - 12) + '" font-size="11" fill="' + MUTED + '" text-anchor="middle">' + years[i] + '</text>';
    }
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="' + TEAL + '" stroke-width="1.5"/>';
    s += "</svg>";
    document.getElementById(elId).innerHTML = s;
  }

  /* Two-series line chart, same scale. series: [{label, values, color}] */
  function lineChart2(elId, years, series, opts) {
    var o = opts || {};
    var unit = o.unit || "";
    var dec = o.decimals === undefined ? 1 : o.decimals;
    var W = 640, H = 320, padL = 56, padR = 24, padT = 30, padB = 34;
    var all = [];
    series.forEach(function (s) { all = all.concat(s.values); });
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    var lo = Math.max(0, min - (max - min) * 0.25);
    var hi = max + (max - min) * 0.15;
    var n = years.length;
    function X(i) { return padL + ((W - padL - padR) * i) / (n - 1); }
    function Y(v) { return padT + (H - padT - padB) * (1 - (v - lo) / (hi - lo)); }
    var s = svgOpen(W, H);
    var g, i, k;
    for (g = 0; g <= 4; g++) {
      var gv = lo + ((hi - lo) * g) / 4;
      var gy = Y(gv);
      s += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="' + GRID + '" stroke-width="1"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (gy + 4) + '" font-size="11" fill="' + MUTED + '" text-anchor="end">' + gv.toFixed(dec) + '</text>';
    }
    for (k = 0; k < series.length; k++) {
      var pts = [];
      for (i = 0; i < n; i++) pts.push(X(i).toFixed(1) + "," + Y(series[k].values[i]).toFixed(1));
      s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + series[k].color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
      for (i = 0; i < n; i++) {
        s += '<circle cx="' + X(i) + '" cy="' + Y(series[k].values[i]) + '" r="3.5" fill="#fff" stroke="' + series[k].color + '" stroke-width="2"/>';
      }
      s += '<rect x="' + (padL + k * 170) + '" y="6" width="12" height="12" fill="' + series[k].color + '"/>';
      s += '<text x="' + (padL + k * 170 + 18) + '" y="16" font-size="12" fill="#22333b">' + esc(series[k].label) + '</text>';
    }
    for (i = 0; i < n; i++) {
      s += '<text x="' + X(i) + '" y="' + (H - 12) + '" font-size="11" fill="' + MUTED + '" text-anchor="middle">' + years[i] + '</text>';
    }
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="' + TEAL + '" stroke-width="1.5"/>';
    s += "</svg>";
    document.getElementById(elId).innerHTML = s;
  }

  /* Toggle group: buttons with data-view switch the chart via callback. */
  function bindToggle(groupId, onPick) {
    var group = document.getElementById(groupId);
    if (!group) return;
    var buttons = group.querySelectorAll("button");
    function pick(btn) {
      for (var i = 0; i < buttons.length; i++) buttons[i].classList.remove("on");
      btn.classList.add("on");
      onPick(btn.getAttribute("data-view"));
    }
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].addEventListener("click", function () { pick(this); });
    }
    if (buttons.length) pick(buttons[0]);
  }

  window.NusaraCharts = { bar: barChart, line: lineChart, line2: lineChart2, toggle: bindToggle };
})();
