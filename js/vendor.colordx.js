// node_modules/@colordx/core/dist/chunk-LXVV262S.mjs
var E = (e, r, n) => e > r ? e < n ? e : n : r;
var M = (e, r = 0) => {
  let n = r > 0 ? 10 ** (r < 20 ? r : 20) : 1;
  return Math.round(n * e) / n || 0;
};
var _ = (e) => e >= 0 && e < 360 ? e : (e % 360 + 360) % 360 || 0;
var w = { deg: 1, grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) };
var v = (e) => typeof e == "number";
var P = (e) => Number.isNaN(e) ? 0 : e;
var W = (e) => typeof e == "object" && e !== null && !Array.isArray(e);
var A = (e) => e === 32 || e === 9 || e === 10 || e === 13 || e === 12;
var I = (e) => {
  let r = 0, n = e.length;
  for (;r < n && A(e.charCodeAt(r)); )
    r++;
  for (;n > r && A(e.charCodeAt(n - 1)); )
    n--;
  return r === 0 && n === e.length ? e : e.slice(r, n);
};
var L = (e, r) => r < 7 ? e : e.replace(/-?\d+(?:\.(\d+))?e-(\d+)/g, (n, t, c) => Number(n).toFixed((t?.length ?? 0) + Number(c)));
var O = (e) => e > 0 ? e < 255 ? Math.round(e) : 255 : 0;
var $ = (e) => e > 0 ? e < 1 ? Math.round(e * 1000) / 1000 : 1 : 0;
var z = (e) => {
  let r = e.a;
  return r === undefined ? 1 : r;
};
var y = (e) => typeof e?._rawRgb == "function";
var H = (e, r, n = false) => {
  if (n)
    return new RangeError(`${e}: this color is invalid`);
  if (y(r))
    return new RangeError(`${e}: the Colordx passed in is invalid`);
  let t;
  try {
    t = typeof r == "string" ? JSON.stringify(r) : JSON.stringify(r) ?? String(r);
  } catch {
    t = String(r);
  }
  return new RangeError(`${e}: ${t} is not a valid color`);
};
var S = new Set(["lab", "lch", "xyz-d65", "okhsl", "okhsv", "display-p3", "rec2020", "a98-rgb", "prophoto-rgb", "srgb-linear"]);
var T = (e) => {
  let r = e.colorSpace;
  return typeof r == "string" && S.has(r);
};
var d = 0;
var m = false;
var g = false;
var i = (e, r, n) => {
  for (;r < n && A(e.charCodeAt(r)); )
    r++;
  return r;
};
var R = (e, r, n) => {
  g = false;
  let t = e.charCodeAt(r);
  if ((t | 32) === 110)
    return n - r >= 4 && (e.charCodeAt(r + 1) | 32) === 111 && (e.charCodeAt(r + 2) | 32) === 110 && (e.charCodeAt(r + 3) | 32) === 101 ? (d = r + 4, g = true, 0) : NaN;
  let c = r, l = 1;
  t === 43 ? r++ : t === 45 && (l = -1, r++);
  let u = 0, a = 0, s = 1;
  for (;r < n; ) {
    let o = e.charCodeAt(r) - 48;
    if (o < 0 || o > 9)
      break;
    u = u * 10 + o, a++, r++;
  }
  let f = a;
  if (r < n && e.charCodeAt(r) === 46) {
    r++;
    let o = 0;
    for (;r < n; ) {
      let p = e.charCodeAt(r) - 48;
      if (p < 0 || p > 9)
        break;
      u = u * 10 + p, s *= 10, a++, o++, r++;
    }
    if (o === 0)
      return NaN;
  } else if (f === 0)
    return NaN;
  if (r < n && (e.charCodeAt(r) | 32) === 101) {
    let o = r + 1;
    o < n && (e.charCodeAt(o) === 43 || e.charCodeAt(o) === 45) && o++;
    let p = o;
    for (;o < n; ) {
      let b = e.charCodeAt(o) - 48;
      if (b < 0 || b > 9)
        break;
      o++;
    }
    if (o > p)
      return d = o, Number(e.slice(c, o));
  }
  return d = r, a > 15 ? Number(e.slice(c, r)) : l * (u / s);
};
var x = (e, r, n) => {
  let t = R(e, r, n);
  if (t !== t)
    return NaN;
  if (r = d, m = false, r < n && e.charCodeAt(r) === 37) {
    if (g)
      return NaN;
    m = true, r++;
  }
  return d = r, t;
};
var G = () => d;
var J = () => m;
var D = () => g;
var h = [0, 0, 0, 1, 1];
var N = 0;
var q = () => N;
var j = (e, r, n, t = 3) => {
  let c = e.length, l = i(e, 0, c);
  for (let a = 0;a < r.length; a++) {
    let s = r.charCodeAt(a), f = e.charCodeAt(l);
    if (s === 40) {
      if (f !== 40)
        return false;
      l = i(e, l + 1, c);
    } else if (s === 32) {
      let o = i(e, l, c);
      if (o === l)
        return false;
      l = o;
    } else if (f === s || s >= 97 && (f | 32) === s)
      l++;
    else
      return false;
  }
  N = 0;
  for (let a = 0;a < t; a++) {
    if (a > 0) {
      let f = i(e, l, c);
      if (f === l)
        return false;
      l = f;
    }
    let s = x(e, l, c);
    if (s !== s)
      return false;
    if (l = d, m) {
      if (a === n)
        return false;
      N |= 1 << a;
    } else if (a === n) {
      let f = l;
      for (;f < c && (e.charCodeAt(f) | 32) >= 97 && (e.charCodeAt(f) | 32) <= 122; )
        f++;
      if (f > l) {
        if (g)
          return false;
        let o = w[e.slice(l, f).toLowerCase()];
        if (typeof o != "number")
          return false;
        s *= o, l = f;
      }
    }
    h[a] = s;
  }
  let u = i(e, l, c);
  if (h[t] = 1, e.charCodeAt(u) === 47) {
    u = i(e, u + 1, c);
    let a = x(e, u, c);
    if (a !== a)
      return false;
    h[t] = m ? a / 100 : a, u = i(e, d, c);
  }
  return e.charCodeAt(u) === 41 && i(e, u + 1, c) === c;
};
var K = (e, r) => {
  if (typeof e != "string" || !j(e, r, -1))
    return false;
  for (let t = 0;t < 3; t++)
    N & 1 << t && (h[t] /= 100);
  let n = h[3];
  return h[3] = n > 0 ? n < 1 ? n : 1 : 0, true;
};
var Q = (e, r) => {
  let n = e.length, t = i(e, 0, n);
  if ((e.charCodeAt(t) | 32) !== 104 || (e.charCodeAt(t + 1) | 32) !== 115 || (e.charCodeAt(t + 2) | 32) !== r || (t += 3, (e.charCodeAt(t) | 32) === 97 && t++, e.charCodeAt(t) !== 40))
    return false;
  t = i(e, t + 1, n);
  let c = x(e, t, n);
  if (c !== c || m)
    return false;
  let l = g;
  t = d;
  let u = t;
  for (;u < n && (e.charCodeAt(u) | 32) >= 97 && (e.charCodeAt(u) | 32) <= 122; )
    u++;
  if (u > t) {
    if (l)
      return false;
    let C = w[e.slice(t, u).toLowerCase()];
    if (typeof C != "number")
      return false;
    c *= C, t = u;
  }
  let a = i(e, t, n), s = e.charCodeAt(a) === 44;
  if (s) {
    if (l)
      return false;
    a = i(e, a + 1, n);
  } else if (a === t)
    return false;
  let f = x(e, a, n);
  if (f !== f || s && (!m || g))
    return false;
  a = d;
  let o = i(e, a, n);
  if (s) {
    if (e.charCodeAt(o) !== 44)
      return false;
    o = i(e, o + 1, n);
  } else if (o === a)
    return false;
  let p = x(e, o, n);
  if (p !== p || s && (!m || g))
    return false;
  o = d;
  let b = i(e, o, n), k = 1;
  if (e.charCodeAt(b) === (s ? 44 : 47)) {
    b = i(e, b + 1, n);
    let C = x(e, b, n);
    if (C !== C || s && g)
      return false;
    k = m ? C / 100 : C, b = i(e, d, n);
  }
  return e.charCodeAt(b) !== 41 || i(e, b + 1, n) !== n ? false : (h[0] = c, h[1] = f, h[2] = p, h[3] = k, true);
};

// node_modules/@colordx/core/dist/chunk-W3SRQPCR.mjs
var T2 = (o) => ({ h: _(o.h), s: E(o.s, 0, 100), l: E(o.l, 0, 100), alpha: E(M(o.alpha, 3), 0, 1) });
var f = { h: 0, s: 0, l: 0, alpha: 0 };
var A2 = ({ r: o, g: t, b: r, alpha: e }) => {
  let n = o / 255, s = t / 255, l = r / 255, a$1 = Math.max(n, s, l), m = Math.min(n, s, l);
  (a$1 > 1 || m < 0) && (n = E(n, 0, 1), s = E(s, 0, 1), l = E(l, 0, 1), a$1 = Math.max(n, s, l), m = Math.min(n, s, l));
  let h = (a$1 + m) / 2, u = a$1 - m, x = 0, g = 0;
  if (u > 0.000001)
    switch (g = h > 0.5 ? u / (2 - a$1 - m) : u / (a$1 + m), a$1) {
      case n:
        x = ((s - l) / u + (s < l ? 6 : 0)) / 6;
        break;
      case s:
        x = ((l - n) / u + 2) / 6;
        break;
      case l:
        x = ((n - s) / u + 4) / 6;
        break;
    }
  let H = x * 360;
  return f.h = H >= 0 && H < 360 ? H : (H % 360 + 360) % 360, f.s = E(g * 100, 0, 100), f.l = E(h * 100, 0, 100), f.alpha = E(M(e, 3), 0, 1), f;
};
var b = (o, t, r, e) => {
  let n = (o + t / 30) % 12, s = n - 3 < 9 - n ? n - 3 : 9 - n;
  return r - e * (s > 1 ? 1 : s < -1 ? -1 : s);
};
var w2 = ({ h: o, s: t, l: r, alpha: e }) => {
  let n = t * (r < 100 - r ? r : 100 - r) / 100, s = _(o);
  return { r: b(0, s, r, n) * 255 / 100, g: b(8, s, r, n) * 255 / 100, b: b(4, s, r, n) * 255 / 100, alpha: e };
};
var j2 = (o) => {
  if (T(o))
    return null;
  let { h: t, s: r, l: e, alpha: n = z(o) } = o;
  return typeof t != "number" || typeof r != "number" || typeof e != "number" || typeof n != "number" ? null : w2({ h: _(t === t ? t : 0), s: r > 100 ? 100 : r > 0 ? r : 0, l: e > 100 ? 100 : e > 0 ? e : 0, alpha: n > 1 ? 1 : n > 0 ? Math.round(n * 1000) / 1000 : 0 });
};
var _2 = (o) => !W(o) || !(("h" in o) && ("s" in o) && ("l" in o)) ? null : j2(o);
var z2 = (o) => typeof o == "string" && Q(o, 108) ? w2(T2({ h: h[0], s: h[1], l: h[2], alpha: h[3] })) : null;

// node_modules/@colordx/core/dist/chunk-DJMWJBT2.mjs
var b2 = (r) => {
  let e = Math.abs(r), n = e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
  return r < 0 ? -n : n;
};
var o = (r) => {
  let e = Math.abs(r), n = e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
  return r < 0 ? -n : n;
};
var t = (r) => r >= -1e6 && r <= 1e6 ? r : r > 1e6 ? 1e6 : r < -1e6 ? -1e6 : 0;
var m2 = (r, e, n, a) => ({ r: t(o(r) * 255), g: t(o(e) * 255), b: t(o(n) * 255), alpha: a });
var s;
var u = () => {
  let r = new Float64Array(256);
  for (let e = 0;e < 256; e++)
    r[e] = b2(e / 255);
  return r;
};
var l = (r) => (r & 255) === r ? (s ??= u())[r] : b2(r / 255);

// node_modules/@colordx/core/dist/chunk-SRXRBBJ3.mjs
var q2 = (l) => ({ r: E(l.r, 0, 255), g: E(l.g, 0, 255), b: E(l.b, 0, 255), alpha: E(M(l.alpha, 3), 0, 1) });
var v2 = (l) => {
  if (T(l))
    return null;
  let { r: n, g: r, b: o, alpha: e = z(l) } = l;
  if (typeof n != "number" || typeof r != "number" || typeof o != "number" || typeof e != "number")
    return null;
  let C = e > 1 ? 1 : e > 0 ? Math.round(e * 1000) / 1000 : 0;
  return { r: n > 255 ? 255 : n > 0 ? n : 0, g: r > 255 ? 255 : r > 0 ? r : 0, b: o > 255 ? 255 : o > 0 ? o : 0, alpha: C };
};
var F = (l) => !W(l) || !(("r" in l) && ("g" in l) && ("b" in l)) ? null : v2(l);
var G2 = (l) => {
  if (typeof l != "string")
    return null;
  let n = l, r$1 = n.length, o = i(n, 0, r$1);
  if ((n.charCodeAt(o) | 32) !== 114 || (n.charCodeAt(o + 1) | 32) !== 103 || (n.charCodeAt(o + 2) | 32) !== 98 || (o += 3, (n.charCodeAt(o) | 32) === 97 && o++, n.charCodeAt(o) !== 40))
    return null;
  o = i(n, o + 1, r$1);
  let e = x(n, o, r$1);
  if (e !== e)
    return null;
  let C = J(), O = D();
  o = G();
  let u$1 = i(n, o, r$1), s$1 = n.charCodeAt(u$1) === 44;
  if (s$1) {
    if (O)
      return null;
    u$1 = i(n, u$1 + 1, r$1);
  } else if (u$1 === o)
    return null;
  let m = x(n, u$1, r$1);
  if (m !== m)
    return null;
  let A = J(), M = D();
  u$1 = G();
  let a = i(n, u$1, r$1);
  if (s$1) {
    if (n.charCodeAt(a) !== 44 || M)
      return null;
    a = i(n, a + 1, r$1);
  } else if (a === u$1)
    return null;
  let d = x(n, a, r$1);
  if (d !== d)
    return null;
  let w = J(), W = D();
  if (a = G(), s$1 && (C !== A || A !== w || W))
    return null;
  let c = i(n, a, r$1), y = 1, x2 = n.charCodeAt(c);
  if (s$1 && x2 === 44 || !s$1 && x2 === 47) {
    c = i(n, c + 1, r$1);
    let R = x(n, c, r$1);
    if (R !== R || s$1 && D())
      return null;
    y = J() ? R / 100 : R, c = i(n, G(), r$1);
  }
  return n.charCodeAt(c) !== 41 || i(n, c + 1, r$1) !== r$1 ? null : q2({ r: C ? e / 100 * 255 : e, g: A ? m / 100 * 255 : m, b: w ? d / 100 * 255 : d, alpha: y });
};
var H2 = (l) => K(l, "color(srgb ") ? { r: t(h[0] * 255), g: t(h[1] * 255), b: t(h[2] * 255), alpha: h[3] } : null;

// node_modules/@colordx/core/dist/chunk-NBPQNYY2.mjs
var g2 = 0.41222146947076305;
var O2 = 0.5363325372617348;
var f2 = 0.05144599326750221;
var B = 0.21190349581782522;
var C = 0.6806995506452344;
var h2 = 0.10739695353694056;
var w3 = 0.08830245919005643;
var A3 = 0.2817188391361215;
var T3 = 0.6299787016738222;
var y2 = 0.210454268309314;
var G3 = 0.7936177747023054;
var d2 = -0.0040720430116193;
var j3 = 1.9779985324311684;
var F2 = -2.42859224204858;
var z3 = 0.450593709617411;
var N2 = 0.0259040424655478;
var P2 = 0.7827717124575296;
var U = -0.8086757549230774;
var q3 = 0.3963377773761749;
var D2 = 0.2158037573099136;
var E2 = -0.1055613458156586;
var H3 = -0.0638541728258133;
var J2 = -0.0894841775298119;
var K2 = -1.2914855480194092;
var Q2 = 4.076741636075957;
var V = -3.307711539258061;
var W2 = 0.23096990318210464;
var X = -1.2684379732850313;
var Y = 2.609757349287688;
var Z = -0.3413193760026571;
var $2 = -0.004196076138675536;
var nn = -0.7034186179359361;
var rn = 1.7076146940746113;
var en = (n, r, o) => {
  let t = Math.cbrt(g2 * n + O2 * r + f2 * o), e = Math.cbrt(B * n + C * r + h2 * o), s = Math.cbrt(w3 * n + A3 * r + T3 * o);
  return [y2 * t + G3 * e + d2 * s, j3 * t + F2 * e + z3 * s, N2 * t + P2 * e + U * s];
};
var mn = ({ r: n, g: r, b: o, alpha: t }) => {
  let [e, s, b] = en(l(n), l(r), l(o));
  return { l: e, a: s, b, alpha: t };
};
var on = ({ l: n, a: r, b: o, alpha: t }) => {
  let [e, s, b] = tn(n, r, o);
  return m2(e, s, b, t);
};
var tn = (n, r, o) => {
  if (r === 0 && o === 0) {
    let M = n * n * n;
    return [M, M, M];
  }
  let t = n + q3 * r + D2 * o, e = n + E2 * r + H3 * o, s = n + J2 * r + K2 * o, b = t * t * t, a = e * e * e, l = s * s * s;
  return [Q2 * b + V * a + W2 * l, X * b + Y * a + Z * l, $2 * b + nn * a + rn * l];
};
var sn = (n) => {
  if (!W(n) || T(n) || !(("l" in n) && ("a" in n) && ("b" in n)) || "r" in n || "x" in n || "c" in n || "h" in n)
    return null;
  let { l: r, a: o, b: t, alpha: e$1 = 1 } = n;
  return !v(r) || !v(o) || !v(t) || !v(e$1) || P(r) > 1 + 0.000000001 ? null : { l: E(P(r), 0, 1), a: P(o), b: P(t), alpha: E(P(e$1), 0, 1) };
};
var kn = (n) => {
  let r = sn(n);
  return r && on(r);
};
var bn = (n) => {
  if (typeof n != "string" || !j(n, "oklab(", -1))
    return null;
  let r = q();
  return { l: E(r & 1 ? h[0] / 100 : h[0], 0, 1), a: r & 2 ? h[1] * 0.004 : h[1], b: r & 4 ? h[2] * 0.004 : h[2], alpha: E(h[3], 0, 1) };
};
var xn = (n) => {
  let r = bn(n);
  return r && on(r);
};

// node_modules/@colordx/core/dist/chunk-A3RX5ASQ.mjs
var b3 = ({ l: o, c: l, h: n, alpha: r }) => ({ l: o, a: l * Math.cos(n * Math.PI / 180), b: l * Math.sin(n * Math.PI / 180), alpha: r });
var M2 = 0.000004;
var A4 = (o) => {
  let { l, a: n, b: r, alpha: h } = mn(o), u = Math.sqrt(n * n + r * r), f = Math.atan2(r, n) * 180 / Math.PI;
  return { l, c: u, h: u < M2 ? 0 : _(f), alpha: h };
};
var I2 = (o) => on(b3(o));
var w4 = (o) => {
  if (!W(o) || T(o) || !(("l" in o) && ("c" in o) && ("h" in o)) || "r" in o)
    return null;
  let { l, c: n, h: r, alpha: h = z(o) } = o;
  return !v(l) || !v(n) || !v(r) || !v(h) || P(l) > 1 + 0.000000001 ? null : b3({ l: E(P(l), 0, 1), c: Math.max(0, P(n)), h: _(P(r)), alpha: E(P(h), 0, 1) });
};
var P3 = (o) => {
  let l = w4(o);
  return l && on(l);
};
var x2 = (o) => {
  if (typeof o != "string" || !j(o, "oklch(", 2))
    return null;
  let l = q();
  return b3({ l: E(l & 1 ? h[0] / 100 : h[0], 0, 1), c: Math.max(0, l & 2 ? h[1] * 0.004 : h[1]), h: _(h[2]), alpha: E(h[3], 0, 1) });
};
var d3 = (o) => {
  let l = x2(o);
  return l && on(l);
};

// node_modules/@colordx/core/dist/chunk-5XM4S7ZF.mjs
var x3 = Array.from({ length: 256 }, (t, r) => r.toString(16).padStart(2, "0"));
var c = (t) => x3[O(t)];
var e = (t) => {
  let r = t - 48;
  if (r >= 0 && r <= 9)
    return r;
  let o = (t | 32) - 87;
  return o >= 10 && o <= 15 ? o : -1;
};
var p = (t) => {
  if (typeof t != "string")
    return null;
  let r = A(t.charCodeAt(0)) || A(t.charCodeAt(t.length - 1)) ? I(t) : t, o = r.length;
  if (r.charCodeAt(0) !== 35 || o !== 4 && o !== 5 && o !== 7 && o !== 9)
    return null;
  let n = e(r.charCodeAt(1)), s = e(r.charCodeAt(2)), u = e(r.charCodeAt(3));
  if (n < 0 || s < 0 || u < 0)
    return null;
  if (o === 4 || o === 5) {
    let l = 255;
    if (o === 5) {
      let d = e(r.charCodeAt(4));
      if (d < 0)
        return null;
      l = d | d << 4;
    }
    return { r: n | n << 4, g: s | s << 4, b: u | u << 4, alpha: l === 255 ? 1 : M(l / 255, 3) };
  }
  let g = e(r.charCodeAt(4)), i$1 = e(r.charCodeAt(5)), C = e(r.charCodeAt(6));
  if (g < 0 || i$1 < 0 || C < 0)
    return null;
  let f = 1;
  if (o === 9) {
    let l = e(r.charCodeAt(7)), d = e(r.charCodeAt(8));
    if (l < 0 || d < 0)
      return null;
    f = M((l << 4 | d) / 255, 3);
  }
  return { r: n << 4 | s, g: u << 4 | g, b: i$1 << 4 | C, alpha: f };
};
var y3 = ({ r: t, g: r, b: o, alpha: n }) => {
  let s = "#" + c(t) + c(r) + c(o);
  return n < 1 ? s + c(n * 255) : s;
};
var H4 = ({ r: t, g: r, b: o, alpha: n }) => "#" + c(t) + c(r) + c(o) + c(n * 255);

// node_modules/@colordx/core/dist/chunk-4PTLZDVA.mjs
var d4 = [[p, "hex"], [G2, "rgb"], [H2, "rgb"], [z2, "hsl"], [d3, "oklch"], [xn, "oklab"]];
var k = [[F, "rgb"], [_2, "hsl"], [kn, "oklab"], [P3, "oklch"]];
var C2 = [p, G2, H2, z2, d3, xn, F, _2, kn, P3];
var x4 = [];
var F3 = -1;
var h3 = [];
var y4 = [];
var S2 = () => {
  h3 = [], y4 = [];
  for (let r = d4.length + k.length;r < C2.length; r++) {
    let o = C2[r], e = o.inputKind;
    e !== "object" && h3.push(o), e !== "string" && y4.push(o);
  }
  F3 = C2.length;
};
var O3 = (r, o) => {
  F3 !== C2.length && S2();
  let e = o ? h3 : y4;
  for (let s = 0;s < e.length; s++) {
    let l = e[s](r);
    if (l)
      return l;
  }
  return null;
};
var u2 = (r) => I(r).toLowerCase() === "transparent";
var H5 = (r) => u2(r) ? { r: 0, g: 0, b: 0, alpha: 0 } : null;
var _3 = (r) => {
  let o = r.charCodeAt(0), e$1 = o | 32, s = null;
  if (e$1 === 35)
    s = p(r);
  else if (e$1 === 114)
    s = G2(r);
  else if (e$1 === 99)
    s = H2(r);
  else if (e$1 === 104)
    s = z2(r);
  else if (e$1 === 111)
    s = (r.charCodeAt(3) | 32) === 99 ? d3(r) : xn(r);
  else if (o === 32 || o === 9 || o === 10 || o === 13 || o === 12)
    for (let [l] of d4) {
      let P = l(r);
      if (P)
        return P;
    }
  return s ?? O3(r, true) ?? H5(r);
};
var B2 = (r) => {
  let o = null;
  return "r" in r ? o = v2(r) : ("l" in r) && ("c" in r ? o = P3(r) : ("h" in r) && ("s" in r) ? o = j2(r) : ("a" in r) && (o = kn(r))), o ?? O3(r, false);
};
var q4 = (r) => typeof r == "string" ? r === "transparent" ? { r: 0, g: 0, b: 0, alpha: 0 } : _3(r) : typeof r == "object" && r !== null && !Array.isArray(r) ? B2(r) : null;

// node_modules/@colordx/core/dist/chunk-RIB2PU3F.mjs
var D3 = ({ r, g: e, b: n, alpha: t }) => {
  if (r >= 0 && r <= 255 && e >= 0 && e <= 255 && n >= 0 && n <= 255)
    return null;
  let [o, u, a] = en(l(r), l(e), l(n));
  return { l: o, a: u, b: a, alpha: t };
};
var p2 = (r, e$1) => {
  if (y(r))
    return r.isValid() ? D3(r._rawRgb()) : undefined;
  if (typeof r == "object" && r !== null) {
    let t = w4(r) ?? sn(r);
    if (t)
      return t;
  } else if (typeof r == "string") {
    let t = x2(r) ?? bn(r);
    if (t)
      return t;
  } else
    return;
  let n = e$1?.(r) ?? q4(r);
  return n === null ? undefined : D3(n);
};
var V2 = (r, e, n) => r >= 0 && r <= 1 && e >= 0 && e <= 1 && n >= 0 && n <= 1;
var O4 = 0.02;
var J3 = 0.0001;
var K3 = (r, e, n, t) => {
  let o = r[0] - e, u = r[1] - n, a = r[2] - t;
  return Math.sqrt(o * o + u * u + a * a);
};
var z4 = (r, e, n) => {
  let { l: t, a: o, b: u, alpha: a } = r;
  if (t > 1 - 0.0000001)
    return { linear: [1, 1, 1], alpha: a, inGamut: false };
  if (t < 0.0000001)
    return { linear: [0, 0, 0], alpha: a, inGamut: false };
  let [s, l, m] = e(t, o, u);
  return V2(s, l, m) ? { linear: [s, l, m], alpha: a, inGamut: true } : { linear: X2(t, o, u, s, l, m, e, n), alpha: a, inGamut: false };
};
var X2 = (r, e, n, t, o, u, a$1, s) => {
  let l = E(t, 0, 1), m = E(o, 0, 1), f = E(u, 0, 1);
  if (K3(s(l, m, f), r, e, n) <= O4)
    return [l, m, f];
  let x = Math.atan2(n, e), k = Math.hypot(e, n);
  if (!Number.isFinite(k))
    return [l, m, f];
  let C = 0, y = k, L = true, Q = Math.cos(x), W = Math.sin(x), M = l, v = m, A = f;
  for (;y - C > J3; ) {
    let c = (C + y) / 2, S = c * Q, P = c * W, [j, F, T] = a$1(r, S, P);
    if (L && V2(j, F, T)) {
      C = c;
      continue;
    }
    let G = E(j, 0, 1), R = E(F, 0, 1), w = E(T, 0, 1);
    M = G, v = R, A = w;
    let E2 = K3(s(G, R, w), r, S, P);
    if (E2 <= O4) {
      if (O4 - E2 < J3)
        return [G, R, w];
      C = c, L = false;
    } else
      y = c;
  }
  return [M, v, A];
};
var tr = (r) => {
  let e = p2(r);
  return e == null ? null : z4(e, tn, en);
};
var ar = (r, e, n, t) => {
  let o = p2(r, t);
  return o == null ? null : z4(o, e, n);
};

// node_modules/@colordx/core/dist/chunk-XUAQ6BEQ.mjs
var G4 = Symbol();
var K4 = 0.4;
var k2 = new Float64Array(3);
var m3 = class n {
  _rgb;
  _valid;
  constructor(r, t) {
    if (r === G4)
      this._valid = true, this._rgb = t;
    else if (r instanceof n) {
      this._valid = r._valid, this._rgb = r._rgb;
      return;
    } else {
      let o = q4(r);
      this._valid = o !== null, this._rgb = o ?? { r: 0, g: 0, b: 0, alpha: 1 };
    }
    this._rgb.alpha = $(this._rgb.alpha);
  }
  static _make(r) {
    return new n(G4, r);
  }
  static _makeFromStoredRgb(r) {
    return n._make(r);
  }
  static _makeFromLinearSrgb(r, t, o2, e, a = true) {
    let l = o(r) * 255, h = o(t) * 255, s = o(o2) * 255;
    return a ? n._make({ r: l >= 0 && l < 0.5 ? 0 : l > 254.5 && l <= 255 ? 255 : l, g: h >= 0 && h < 0.5 ? 0 : h > 254.5 && h <= 255 ? 255 : h, b: s >= 0 && s < 0.5 ? 0 : s > 254.5 && s <= 255 ? 255 : s, alpha: e }) : n._make({ r: l, g: h, b: s, alpha: e });
  }
  isValid() {
    return this._valid;
  }
  toRgb(r) {
    if (r === undefined) {
      let { r: l, g: h, b: s, alpha: i } = this._rgb;
      return { r: O(l), g: O(h), b: O(s), alpha: i };
    }
    let { r: t, g: o, b: e, alpha: a } = this._srgbRgb();
    return { r: M(t, r), g: M(o, r), b: M(e, r), alpha: a };
  }
  _rawRgb() {
    return this._rgb;
  }
  _srgbRgb() {
    let r = this._rgb, { r: t, g: o, b: e } = r;
    return t >= 0 && t <= 255 && o >= 0 && o <= 255 && e >= 0 && e <= 255 ? r : { r: E(t, 0, 255), g: E(o, 0, 255), b: E(e, 0, 255), alpha: r.alpha };
  }
  toRgbString(r) {
    let { r: t, g: o, b: e, alpha: a } = this._rgb, l = O(t), h = O(o), s = O(e);
    return r?.legacy ? a < 1 ? `rgba(${l}, ${h}, ${s}, ${a})` : `rgb(${l}, ${h}, ${s})` : a < 1 ? `rgb(${l} ${h} ${s} / ${a})` : `rgb(${l} ${h} ${s})`;
  }
  toHex() {
    return y3(this._rgb);
  }
  toHex8() {
    return H4(this._rgb);
  }
  toNumber() {
    let { r, g: t, b: o } = this._rgb;
    return O(r) << 16 | O(t) << 8 | O(o);
  }
  toNumber32() {
    let { r, g: t, b: o, alpha: e } = this._rgb;
    return (O(r) << 24 | O(t) << 16 | O(o) << 8 | O(e * 255)) >>> 0;
  }
  toHsl(r = 2) {
    let { h: t, s: o, l: e, alpha: a } = A2(this._rgb), l = M(t, r);
    return { h: l >= 360 ? 0 : l, s: M(o, r), l: M(e, r), alpha: a };
  }
  toHslString(r = 2) {
    let { h: t, s: o, l: e, alpha: a } = this.toHsl(r);
    return L(a < 1 ? `hsl(${t} ${o}% ${e}% / ${a})` : `hsl(${t} ${o}% ${e}%)`, r);
  }
  toOklab(r = 5) {
    let { l: t, a: o, b: e, alpha: a } = mn(this._rgb);
    return { l: M(t, r), a: M(o, r), b: M(e, r), alpha: a };
  }
  toOklabString(r = 5) {
    let { l: t, a: o, b: e, alpha: a } = this.toOklab(r);
    return L(a < 1 ? `oklab(${t} ${o} ${e} / ${a})` : `oklab(${t} ${o} ${e})`, r);
  }
  toOklch(r = 5) {
    let { l: t, c: o, h: e, alpha: a } = A4(this._rgb), l = M(e, r);
    return { l: M(t, r), c: M(o, r), h: l >= 360 ? 0 : l, alpha: a };
  }
  toOklchString(r = 5) {
    let { l: t, c: o, h: e, alpha: a } = A4(this._rgb), l = M(e, r), h = o < M2 ? "none" : l >= 360 ? 0 : l, s = M(t, r), i = M(o, r);
    return L(a < 1 ? `oklch(${s} ${i} ${h} / ${a})` : `oklch(${s} ${i} ${h})`, r);
  }
  brightness() {
    let { r, g: t, b: o } = this._srgbRgb();
    return M((r * 299 + t * 587 + o * 114) / 255000, 2);
  }
  isDark() {
    return this.brightness() < 0.5;
  }
  isLight() {
    return this.brightness() >= 0.5;
  }
  alpha(r) {
    return r === undefined ? this._rgb.alpha : n._make({ ...this._rgb, alpha: M(E(r, 0, 1), 3) });
  }
  hue(r) {
    let { h: t, s: o, l: e, alpha: a } = A2(this._rgb);
    if (r === undefined) {
      let l = M(t, 2);
      return l >= 360 ? 0 : l;
    }
    return n._make(w2({ h: r, s: o, l: e, alpha: a }));
  }
  over(r) {
    if (!this._valid)
      throw H("over", this, true);
    let t = new n(r);
    if (!t._valid)
      throw H("over", r);
    let o = this._rgb;
    if (o.alpha === 1)
      return this;
    let e = t._rgb, a = o.alpha + e.alpha * (1 - o.alpha);
    if (a === 0)
      return n._make({ r: 0, g: 0, b: 0, alpha: 0 });
    let l = o.alpha / a;
    return n._make({ r: o.r * l + e.r * (1 - l), g: o.g * l + e.g * (1 - l), b: o.b * l + e.b * (1 - l), alpha: a });
  }
  lightness(r) {
    if (r === undefined)
      return this.toOklch().l;
    let { c: t, h: o, alpha: e } = A4(this._rgb);
    return n._make(I2({ l: E(r, 0, 1), c: t, h: o, alpha: e }));
  }
  chroma(r) {
    if (r === undefined)
      return this.toOklch().c;
    let { l: t, h: o, alpha: e } = A4(this._rgb);
    return n._make(I2({ l: t, c: r > 0 ? r : 0, h: o, alpha: e }));
  }
  lighten(r = 0.1, t) {
    if (t?.space === "oklch") {
      let { l: s, c: i, h: d, alpha: u } = A4(this._rgb), p = t.relative ? s * (1 + r) : s + r;
      return n._make(I2({ l: E(p, 0, 1), c: i, h: d, alpha: u }));
    }
    let { h: o, s: e, l: a$1, alpha: l } = A2(this._rgb), h$1 = t?.relative ? a$1 * (1 + r) : a$1 + r * 100;
    return n._make(w2({ h: o, s: e, l: E(h$1, 0, 100), alpha: l }));
  }
  darken(r = 0.1, t) {
    return this.lighten(-r, t);
  }
  saturate(r = 0.1, t) {
    if (t?.space === "oklch") {
      let { l: s, c: i, h: d, alpha: u } = A4(this._rgb), p = t.relative ? i * (1 + r) : i + r * K4;
      return n._make(I2({ l: s, c: p > 0 ? p : 0, h: d, alpha: u }));
    }
    let { h: o, s: e, l: a$1, alpha: l } = A2(this._rgb), h$1 = t?.relative ? e * (1 + r) : e + r * 100;
    return n._make(w2({ h: o, s: E(h$1, 0, 100), l: a$1, alpha: l }));
  }
  desaturate(r = 0.1, t) {
    return this.saturate(-r, t);
  }
  grayscale(r) {
    return r?.space === "oklch" ? this.chroma(0) : this.desaturate(1);
  }
  invert() {
    let { r, g: t, b: o, alpha: e } = this._srgbRgb();
    return n._make({ r: 255 - r, g: 255 - t, b: 255 - o, alpha: e });
  }
  rotate(r = 15, t) {
    if (r % 360 === 0)
      return this;
    if (t?.space === "oklch") {
      let { l: h, c: s, h: i, alpha: d } = A4(this._rgb);
      return n._make(I2({ l: h, c: s, h: i + r, alpha: d }));
    }
    let { h: o, s: e, l: a, alpha: l } = A2(this._rgb);
    return n._make(w2({ h: o + r, s: e, l: a, alpha: l }));
  }
  isEqual(r) {
    let t = new n(r);
    if (!this._valid || !t._valid)
      return false;
    let o = t.toRgb(), e = this.toRgb();
    return e.r === o.r && e.g === o.g && e.b === o.b && e.alpha === o.alpha;
  }
  toString() {
    return this.toHex();
  }
  clampSrgb() {
    let { r, g: t, b: o, alpha: e } = this._rgb;
    return r >= 0 && r <= 255 && t >= 0 && t <= 255 && o >= 0 && o <= 255 ? this : n._make({ r: E(r, 0, 255), g: E(t, 0, 255), b: E(o, 0, 255), alpha: e });
  }
  mapSrgb() {
    return this._mapSrgb(true);
  }
  _mapSrgb(r) {
    let t = tr(this);
    if (t === null || t.inGamut)
      return this;
    let [o, e, a] = t.linear;
    return n._makeFromLinearSrgb(o, e, a, t.alpha, r);
  }
  static toGamutSrgb;
};
var Z2 = (n) => new m3(n);
var q5 = new WeakSet;
var tr2 = (n) => {
  n.forEach((r) => {
    q5.has(r) || (q5.add(r), r(m3, C2, x4));
  });
};
m3.toGamutSrgb = (n) => {
  let r = tr(n);
  if (r === null || r.inGamut)
    return new m3(n);
  let [t, o, e] = r.linear;
  return m3._makeFromLinearSrgb(t, o, e, r.alpha);
};
// node_modules/@colordx/core/dist/chunk-LBSEIIO7.mjs
var C3 = 0.8224619687143623;
var _4 = 0.17753803128563772;
var y5 = 0.03319419885096158;
var d7 = 0.9668058011490382;
var k4 = 0.017082630721120033;
var x5 = 0.07239744066396347;
var L2 = 0.9105199286149166;
var w5 = 1.2249401762805598;
var B3 = -0.22494017628055996;
var h5 = -0.04205695470968816;
var A5 = 1.042056954709688;
var F4 = -0.019637554590334432;
var I3 = -0.07863604555063189;
var j5 = 1.0982736001409663;
var f5 = (r, o, n) => [C3 * r + _4 * o, y5 * r + d7 * o, k4 * r + x5 * o + L2 * n];
var v4 = (r, o, n) => [w5 * r + B3 * o, h5 * r + A5 * o, F4 * r + I3 * o + j5 * n];
var M3 = (r, o, n) => f5(...tn(r, o, n));

// node_modules/@colordx/core/dist/plugins/a11y.mjs
var V3 = { srgb: [0.2126729, 0.7151522, 0.072175], p3: [0.228982959480578, 0.691749262585238, 0.0792677779341829] };
var s3 = { normBG: 0.56, normTXT: 0.57, revBG: 0.65, revTXT: 0.62, scale: 1.14, loClip: 0.1, offset: 0.027, blkThrs: 0.022, blkClmp: 1.414, deltaYmin: 0.0005 };
var B4 = Math.PI / 180;
var L3 = (n) => n < 0 ? 0 : n > 1 ? 1 : n;
var j6 = (n, e, r) => en(...v4(n, e, r));
var x6 = (n) => {
  let { r: e, g: r, b: o } = n._mapSrgb(false)._rawRgb();
  return 0.2126 * l(e) + 0.7152 * l(r) + 0.0722 * l(o);
};
var h6 = (n, e) => {
  let r = x6(n.over(e)), o = x6(e);
  return (Math.max(r, o) + 0.05) / (Math.min(r, o) + 0.05);
};
var q7 = (n, e$1) => {
  if (e$1 === "srgb") {
    let { r: i, g: p, b: m } = n._mapSrgb(false)._rawRgb();
    return [i / 255, p / 255, m / 255];
  }
  let { r, g: o2, b: t, alpha: a } = n._rawRgb(), l2 = l(r), u = l(o2), c = l(t), b = f5(l2, u, c);
  if (b.some((i) => i < 0 || i > 1)) {
    let [i, p, m] = en(l2, u, c), d = i > 1 - 0.0000001 ? 1 : i < 0.0000001 ? 0 : i;
    b = ar({ l: d, a: p, b: m, alpha: a }, M3, j6).linear;
  }
  return [o(b[0]), o(b[1]), o(b[2])];
};
var X3 = (n, e) => {
  let [r, o, t] = q7(n, e), [a, l, u] = V3[e], c = a * L3(r) ** 2.4 + l * L3(o) ** 2.4 + u * L3(t) ** 2.4;
  return c > s3.blkThrs ? c : c + (s3.blkThrs - c) ** s3.blkClmp;
};
var _5 = (n, e, r) => {
  let o = X3(n.over(e), r), t = X3(e, r);
  if (Math.abs(t - o) < s3.deltaYmin)
    return 0;
  if (t > o) {
    let l = (t ** s3.normBG - o ** s3.normTXT) * s3.scale;
    return l < s3.loClip ? 0 : (l - s3.offset) * 100;
  }
  let a = (t ** s3.revBG - o ** s3.revTXT) * s3.scale;
  return a > -0.1 ? 0 : (a + s3.offset) * 100;
};
var E3 = (n, e$1, r, o2, t, a$1) => {
  if (a$1 === "srgb") {
    let { r: i, g: p, b: m } = n.toGamutSrgb({ l: e$1, c: r, h: o2, alpha: t })._rawRgb();
    return new n({ r: O(i), g: O(p), b: O(m), alpha: t });
  }
  let l = { l: e$1, a: r * Math.cos(o2 * B4), b: r * Math.sin(o2 * B4), alpha: t }, [u, c$1, b$1] = ar(l, M3, j6).linear.map((i) => b2(M(o(i), 4)));
  return n._makeFromLinearSrgb(...v4(u, c$1, b$1), t, false);
};
var D4 = (n, e, r, o, t, a) => {
  let l = (d) => (o === undefined || h6(d, r) >= o) && (t === undefined || Math.abs(_5(d, r, a)) >= t);
  if (l(e))
    return e;
  let { l: u, c, h: b, alpha: i } = A4(e._rawRgb()), p = (d) => {
    let y = E3(n, d, c, b, i, a);
    if (!l(y))
      return null;
    let M = u, P = d;
    for (let z = 0;z < 24; z++) {
      let S = (M + P) / 2, F = E3(n, S, c, b, i, a);
      l(F) ? (P = S, y = F) : M = S;
    }
    return y;
  }, m = x6(e) <= x6(r);
  return p(m ? 0 : 1) ?? p(m ? 1 : 0);
};
var I4 = (n) => {
  n.prototype.luminance = function(r = 4) {
    return M(x6(this), r);
  };
  let e = (r, o, t) => {
    if (!o.isValid())
      throw H(r, o, true);
    let a = new n(t);
    if (!a.isValid())
      throw H(r, t);
    return a;
  };
  n.prototype.contrast = function(r = "#fff", o = 2) {
    return M(h6(this, e("contrast", this, r)), o);
  }, n.prototype.apcaContrast = function(r = "#fff", o = {}) {
    let { precision: t = 1, space: a = "srgb" } = o;
    return M(_5(this, e("apcaContrast", this, r), a), t);
  }, n.prototype.isReadableApca = function(r = "#fff", o = {}) {
    let { size: t = "normal", space: a = "srgb" } = o, l = Math.abs(_5(this, e("isReadableApca", this, r), a));
    return t === "large" ? l >= 60 : l >= 75;
  }, n.prototype.readableScore = function(r = "#fff") {
    let o = h6(this, e("readableScore", this, r));
    return o >= 7 ? "AAA" : o >= 4.5 ? "AA" : o >= 3 ? "AA large" : "fail";
  }, n.prototype.isReadable = function(r = "#fff", o = {}) {
    let { level: t = "AA", size: a = "normal" } = o, l = h6(this, e("isReadable", this, r));
    return t === "AAA" ? a === "large" ? l >= 4.5 : l >= 7 : a === "large" ? l >= 3 : l >= 4.5;
  }, n.prototype.fixContrast = function(r = "#fff", o = {}) {
    let { apca: t, space: a = "srgb" } = o, l = o.wcag ?? (t === undefined ? 4.5 : undefined);
    return D4(n, this, e("fixContrast", this, r), l, t, a);
  }, n.prototype.minReadable = function(r = "#fff") {
    return this.fixContrast(e("minReadable", this, r)) ?? this;
  };
};
var W3 = I4;

// vendor/colordx-entry.js
tr2([W3]);
globalThis.colordx = Z2;
