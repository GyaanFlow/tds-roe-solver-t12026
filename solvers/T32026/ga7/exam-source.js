// Audit snapshot of https://exam.sanand.workers.dev/exam-tds-2026-09-ga7.js, fetched 2026-12-20.
// check.mjs compares the question ids and order in this file with the registry. Do not edit.
var Vt = Object.create;
var re = Object.defineProperty;
var Xt = Object.getOwnPropertyDescriptor;
var Kt = Object.getOwnPropertyNames;
var Zt = Object.getPrototypeOf,
  Qt = Object.prototype.hasOwnProperty;
var y = (t, s) => () => (t && (s = t((t = 0))), s);
var q = (t, s) => () => (s || t((s = { exports: {} }).exports, s), s.exports),
  j = (t, s) => {
    for (var r in s) re(t, r, { get: s[r], enumerable: !0 });
  },
  eo = (t, s, r, o) => {
    if ((s && typeof s == "object") || typeof s == "function")
      for (let u of Kt(s))
        !Qt.call(t, u) &&
          u !== r &&
          re(t, u, {
            get: () => s[u],
            enumerable: !(o = Xt(s, u)) || o.enumerable,
          });
    return t;
  };
var G = (t, s, r) => (
  (r = t != null ? Vt(Zt(t)) : {}),
  eo(
    s || !t || !t.__esModule
      ? re(r, "default", { value: t, enumerable: !0 })
      : r,
    t,
  )
);
var Se = q(($e, se) => {
  (function (t, s, r) {
    function o(e) {
      var c = this,
        l = i();
      ((c.next = function () {
        var n = 2091639 * c.s0 + c.c * 23283064365386963e-26;
        return ((c.s0 = c.s1), (c.s1 = c.s2), (c.s2 = n - (c.c = n | 0)));
      }),
        (c.c = 1),
        (c.s0 = l(" ")),
        (c.s1 = l(" ")),
        (c.s2 = l(" ")),
        (c.s0 -= l(e)),
        c.s0 < 0 && (c.s0 += 1),
        (c.s1 -= l(e)),
        c.s1 < 0 && (c.s1 += 1),
        (c.s2 -= l(e)),
        c.s2 < 0 && (c.s2 += 1),
        (l = null));
    }
    function u(e, c) {
      return ((c.c = e.c), (c.s0 = e.s0), (c.s1 = e.s1), (c.s2 = e.s2), c);
    }
    function d(e, c) {
      var l = new o(e),
        n = c && c.state,
        a = l.next;
      return (
        (a.int32 = function () {
          return (l.next() * 4294967296) | 0;
        }),
        (a.double = function () {
          return a() + ((a() * 2097152) | 0) * 11102230246251565e-32;
        }),
        (a.quick = a),
        n &&
          (typeof n == "object" && u(n, l),
          (a.state = function () {
            return u(l, {});
          })),
        a
      );
    }
    function i() {
      var e = 4022871197,
        c = function (l) {
          l = String(l);
          for (var n = 0; n < l.length; n++) {
            e += l.charCodeAt(n);
            var a = 0.02519603282416938 * e;
            ((e = a >>> 0),
              (a -= e),
              (a *= e),
              (e = a >>> 0),
              (a -= e),
              (e += a * 4294967296));
          }
          return (e >>> 0) * 23283064365386963e-26;
        };
      return c;
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.alea = d);
  })($e, typeof se == "object" && se, typeof define == "function" && define);
});
var Te = q((Ee, ne) => {
  (function (t, s, r) {
    function o(i) {
      var e = this,
        c = "";
      ((e.x = 0),
        (e.y = 0),
        (e.z = 0),
        (e.w = 0),
        (e.next = function () {
          var n = e.x ^ (e.x << 11);
          return (
            (e.x = e.y),
            (e.y = e.z),
            (e.z = e.w),
            (e.w ^= (e.w >>> 19) ^ n ^ (n >>> 8))
          );
        }),
        i === (i | 0) ? (e.x = i) : (c += i));
      for (var l = 0; l < c.length + 64; l++)
        ((e.x ^= c.charCodeAt(l) | 0), e.next());
    }
    function u(i, e) {
      return ((e.x = i.x), (e.y = i.y), (e.z = i.z), (e.w = i.w), e);
    }
    function d(i, e) {
      var c = new o(i),
        l = e && e.state,
        n = function () {
          return (c.next() >>> 0) / 4294967296;
        };
      return (
        (n.double = function () {
          do
            var a = c.next() >>> 11,
              h = (c.next() >>> 0) / 4294967296,
              m = (a + h) / (1 << 21);
          while (m === 0);
          return m;
        }),
        (n.int32 = c.next),
        (n.quick = n),
        l &&
          (typeof l == "object" && u(l, c),
          (n.state = function () {
            return u(c, {});
          })),
        n
      );
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.xor128 = d);
  })(Ee, typeof ne == "object" && ne, typeof define == "function" && define);
});
var Ce = q((Ae, ae) => {
  (function (t, s, r) {
    function o(i) {
      var e = this,
        c = "";
      ((e.next = function () {
        var n = e.x ^ (e.x >>> 2);
        return (
          (e.x = e.y),
          (e.y = e.z),
          (e.z = e.w),
          (e.w = e.v),
          ((e.d = (e.d + 362437) | 0) +
            (e.v = e.v ^ (e.v << 4) ^ (n ^ (n << 1)))) |
            0
        );
      }),
        (e.x = 0),
        (e.y = 0),
        (e.z = 0),
        (e.w = 0),
        (e.v = 0),
        i === (i | 0) ? (e.x = i) : (c += i));
      for (var l = 0; l < c.length + 64; l++)
        ((e.x ^= c.charCodeAt(l) | 0),
          l == c.length && (e.d = (e.x << 10) ^ (e.x >>> 4)),
          e.next());
    }
    function u(i, e) {
      return (
        (e.x = i.x),
        (e.y = i.y),
        (e.z = i.z),
        (e.w = i.w),
        (e.v = i.v),
        (e.d = i.d),
        e
      );
    }
    function d(i, e) {
      var c = new o(i),
        l = e && e.state,
        n = function () {
          return (c.next() >>> 0) / 4294967296;
        };
      return (
        (n.double = function () {
          do
            var a = c.next() >>> 11,
              h = (c.next() >>> 0) / 4294967296,
              m = (a + h) / (1 << 21);
          while (m === 0);
          return m;
        }),
        (n.int32 = c.next),
        (n.quick = n),
        l &&
          (typeof l == "object" && u(l, c),
          (n.state = function () {
            return u(c, {});
          })),
        n
      );
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.xorwow = d);
  })(Ae, typeof ae == "object" && ae, typeof define == "function" && define);
});
var _e = q((Oe, ie) => {
  (function (t, s, r) {
    function o(i) {
      var e = this;
      e.next = function () {
        var l = e.x,
          n = e.i,
          a,
          h,
          m;
        return (
          (a = l[n]),
          (a ^= a >>> 7),
          (h = a ^ (a << 24)),
          (a = l[(n + 1) & 7]),
          (h ^= a ^ (a >>> 10)),
          (a = l[(n + 3) & 7]),
          (h ^= a ^ (a >>> 3)),
          (a = l[(n + 4) & 7]),
          (h ^= a ^ (a << 7)),
          (a = l[(n + 7) & 7]),
          (a = a ^ (a << 13)),
          (h ^= a ^ (a << 9)),
          (l[n] = h),
          (e.i = (n + 1) & 7),
          h
        );
      };
      function c(l, n) {
        var a,
          h,
          m = [];
        if (n === (n | 0)) h = m[0] = n;
        else
          for (n = "" + n, a = 0; a < n.length; ++a)
            m[a & 7] =
              (m[a & 7] << 15) ^ ((n.charCodeAt(a) + m[(a + 1) & 7]) << 13);
        for (; m.length < 8; ) m.push(0);
        for (a = 0; a < 8 && m[a] === 0; ++a);
        for (
          a == 8 ? (h = m[7] = -1) : (h = m[a]), l.x = m, l.i = 0, a = 256;
          a > 0;
          --a
        )
          l.next();
      }
      c(e, i);
    }
    function u(i, e) {
      return ((e.x = i.x.slice()), (e.i = i.i), e);
    }
    function d(i, e) {
      i == null && (i = +new Date());
      var c = new o(i),
        l = e && e.state,
        n = function () {
          return (c.next() >>> 0) / 4294967296;
        };
      return (
        (n.double = function () {
          do
            var a = c.next() >>> 11,
              h = (c.next() >>> 0) / 4294967296,
              m = (a + h) / (1 << 21);
          while (m === 0);
          return m;
        }),
        (n.int32 = c.next),
        (n.quick = n),
        l &&
          (l.x && u(l, c),
          (n.state = function () {
            return u(c, {});
          })),
        n
      );
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.xorshift7 = d);
  })(Oe, typeof ie == "object" && ie, typeof define == "function" && define);
});
var Le = q((Pe, ce) => {
  (function (t, s, r) {
    function o(i) {
      var e = this;
      e.next = function () {
        var l = e.w,
          n = e.X,
          a = e.i,
          h,
          m;
        return (
          (e.w = l = (l + 1640531527) | 0),
          (m = n[(a + 34) & 127]),
          (h = n[(a = (a + 1) & 127)]),
          (m ^= m << 13),
          (h ^= h << 17),
          (m ^= m >>> 15),
          (h ^= h >>> 12),
          (m = n[a] = m ^ h),
          (e.i = a),
          (m + (l ^ (l >>> 16))) | 0
        );
      };
      function c(l, n) {
        var a,
          h,
          m,
          p,
          x,
          v = [],
          L = 128;
        for (
          n === (n | 0)
            ? ((h = n), (n = null))
            : ((n = n + "\0"), (h = 0), (L = Math.max(L, n.length))),
            m = 0,
            p = -32;
          p < L;
          ++p
        )
          (n && (h ^= n.charCodeAt((p + 32) % n.length)),
            p === 0 && (x = h),
            (h ^= h << 10),
            (h ^= h >>> 15),
            (h ^= h << 4),
            (h ^= h >>> 13),
            p >= 0 &&
              ((x = (x + 1640531527) | 0),
              (a = v[p & 127] ^= h + x),
              (m = a == 0 ? m + 1 : 0)));
        for (
          m >= 128 && (v[((n && n.length) || 0) & 127] = -1), m = 127, p = 512;
          p > 0;
          --p
        )
          ((h = v[(m + 34) & 127]),
            (a = v[(m = (m + 1) & 127)]),
            (h ^= h << 13),
            (a ^= a << 17),
            (h ^= h >>> 15),
            (a ^= a >>> 12),
            (v[m] = h ^ a));
        ((l.w = x), (l.X = v), (l.i = m));
      }
      c(e, i);
    }
    function u(i, e) {
      return ((e.i = i.i), (e.w = i.w), (e.X = i.X.slice()), e);
    }
    function d(i, e) {
      i == null && (i = +new Date());
      var c = new o(i),
        l = e && e.state,
        n = function () {
          return (c.next() >>> 0) / 4294967296;
        };
      return (
        (n.double = function () {
          do
            var a = c.next() >>> 11,
              h = (c.next() >>> 0) / 4294967296,
              m = (a + h) / (1 << 21);
          while (m === 0);
          return m;
        }),
        (n.int32 = c.next),
        (n.quick = n),
        l &&
          (l.X && u(l, c),
          (n.state = function () {
            return u(c, {});
          })),
        n
      );
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.xor4096 = d);
  })(Pe, typeof ce == "object" && ce, typeof define == "function" && define);
});
var Re = q((je, le) => {
  (function (t, s, r) {
    function o(i) {
      var e = this,
        c = "";
      ((e.next = function () {
        var n = e.b,
          a = e.c,
          h = e.d,
          m = e.a;
        return (
          (n = (n << 25) ^ (n >>> 7) ^ a),
          (a = (a - h) | 0),
          (h = (h << 24) ^ (h >>> 8) ^ m),
          (m = (m - n) | 0),
          (e.b = n = (n << 20) ^ (n >>> 12) ^ a),
          (e.c = a = (a - h) | 0),
          (e.d = (h << 16) ^ (a >>> 16) ^ m),
          (e.a = (m - n) | 0)
        );
      }),
        (e.a = 0),
        (e.b = 0),
        (e.c = -1640531527),
        (e.d = 1367130551),
        i === Math.floor(i)
          ? ((e.a = (i / 4294967296) | 0), (e.b = i | 0))
          : (c += i));
      for (var l = 0; l < c.length + 20; l++)
        ((e.b ^= c.charCodeAt(l) | 0), e.next());
    }
    function u(i, e) {
      return ((e.a = i.a), (e.b = i.b), (e.c = i.c), (e.d = i.d), e);
    }
    function d(i, e) {
      var c = new o(i),
        l = e && e.state,
        n = function () {
          return (c.next() >>> 0) / 4294967296;
        };
      return (
        (n.double = function () {
          do
            var a = c.next() >>> 11,
              h = (c.next() >>> 0) / 4294967296,
              m = (a + h) / (1 << 21);
          while (m === 0);
          return m;
        }),
        (n.int32 = c.next),
        (n.quick = n),
        l &&
          (typeof l == "object" && u(l, c),
          (n.state = function () {
            return u(c, {});
          })),
        n
      );
    }
    s && s.exports
      ? (s.exports = d)
      : r && r.amd
        ? r(function () {
            return d;
          })
        : (this.tychei = d);
  })(je, typeof le == "object" && le, typeof define == "function" && define);
});
var Ie = q(() => {});
var qe = q((Ne, Q) => {
  (function (t, s, r) {
    var o = 256,
      u = 6,
      d = 52,
      i = "random",
      e = r.pow(o, u),
      c = r.pow(2, d),
      l = c * 2,
      n = o - 1,
      a;
    function h(f, g, k) {
      var b = [];
      g = g == !0 ? { entropy: !0 } : g || {};
      var w = v(x(g.entropy ? [f, B(s)] : (f ?? L()), 3), b),
        S = new m(b),
        E = function () {
          for (var A = S.g(u), N = e, I = 0; A < c; )
            ((A = (A + I) * o), (N *= o), (I = S.g(1)));
          for (; A >= l; ) ((A /= 2), (N /= 2), (I >>>= 1));
          return (A + I) / N;
        };
      return (
        (E.int32 = function () {
          return S.g(4) | 0;
        }),
        (E.quick = function () {
          return S.g(4) / 4294967296;
        }),
        (E.double = E),
        v(B(S.S), s),
        (
          g.pass ||
          k ||
          function (A, N, I, H) {
            return (
              H &&
                (H.S && p(H, S),
                (A.state = function () {
                  return p(S, {});
                })),
              I ? ((r[i] = A), N) : A
            );
          }
        )(E, w, "global" in g ? g.global : this == r, g.state)
      );
    }
    function m(f) {
      var g,
        k = f.length,
        b = this,
        w = 0,
        S = (b.i = b.j = 0),
        E = (b.S = []);
      for (k || (f = [k++]); w < o; ) E[w] = w++;
      for (w = 0; w < o; w++)
        ((E[w] = E[(S = n & (S + f[w % k] + (g = E[w])))]), (E[S] = g));
      (b.g = function (A) {
        for (var N, I = 0, H = b.i, Z = b.j, V = b.S; A--; )
          ((N = V[(H = n & (H + 1))]),
            (I = I * o + V[n & ((V[H] = V[(Z = n & (Z + N))]) + (V[Z] = N))]));
        return ((b.i = H), (b.j = Z), I);
      })(o);
    }
    function p(f, g) {
      return ((g.i = f.i), (g.j = f.j), (g.S = f.S.slice()), g);
    }
    function x(f, g) {
      var k = [],
        b = typeof f,
        w;
      if (g && b == "object")
        for (w in f)
          try {
            k.push(x(f[w], g - 1));
          } catch {}
      return k.length ? k : b == "string" ? f : f + "\0";
    }
    function v(f, g) {
      for (var k = f + "", b, w = 0; w < k.length; )
        g[n & w] = n & ((b ^= g[n & w] * 19) + k.charCodeAt(w++));
      return B(g);
    }
    function L() {
      try {
        var f;
        return (
          a && (f = a.randomBytes)
            ? (f = f(o))
            : ((f = new Uint8Array(o)),
              (t.crypto || t.msCrypto).getRandomValues(f)),
          B(f)
        );
      } catch {
        var g = t.navigator,
          k = g && g.plugins;
        return [+new Date(), t, k, t.screen, B(s)];
      }
    }
    function B(f) {
      return String.fromCharCode.apply(0, f);
    }
    if ((v(r.random(), s), typeof Q == "object" && Q.exports)) {
      Q.exports = h;
      try {
        a = Ie();
      } catch {}
    } else
      typeof define == "function" && define.amd
        ? define(function () {
            return h;
          })
        : (r["seed" + i] = h);
  })(typeof self < "u" ? self : Ne, [], Math);
});
var W = q((cr, Ue) => {
  var oo = Se(),
    ro = Te(),
    so = Ce(),
    no = _e(),
    ao = Le(),
    io = Re(),
    z = qe();
  z.alea = oo;
  z.xor128 = ro;
  z.xorwow = so;
  z.xorshift7 = no;
  z.xor4096 = ao;
  z.tychei = io;
  Ue.exports = z;
});
var ze = {};
j(ze, { default: () => lo });
import { html as co } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function lo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-diamond-price-mean",
    u = "Average diamond price",
    d = (0, Be.default)(`${o}#${t.email.trim().toLowerCase()}#${r}`),
    i = He[Math.floor(d() * He.length)],
    e = De[Math.floor(d() * De.length)],
    c = !0,
    l,
    n = co`
    <div class="mb-3">
      <p>
        The <a href="${Me}" target="_blank" rel="noopener">diamonds dataset</a> lists about 54,000 diamonds with
        their carat, cut, color, clarity and price in US dollars.
      </p>
      <p>
        What is the mean <code>price</code> of diamonds with <code>cut</code> = <strong>${i}</strong> and
        <code>color</code> = <strong>${e}</strong>? Round down to a whole number.
      </p>

      <label for="${o}" class="form-label fw-semibold">Mean price (USD)</label>
      <input class="form-control" id="${o}" name="${o}" type="number" step="1" />

      <p class="small text-body-secondary mt-3 mb-0">
        Checking is locked each time the page loads. Unlock it with the browser's debugger, then Check. Stuck? Explore
        the validation with <a href="https://chromedevtools.github.io/devtools-protocol/" target="_blank" rel="noopener">CDP</a>.
      </p>
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: n,
    answer: async (h) => {
      let m = String(h ?? "").trim();
      if (!/^-?\d+$/.test(m)) throw new Error("Enter a whole number.");
      if (c)
        throw new Error(
          "Not checked: checking is still locked. Unlock it in the debugger, then Check again.",
        );
      if (l === void 0)
        try {
          let p = await fetch(Me, { signal: AbortSignal.timeout(15e3) });
          if (!p.ok) throw new Error();
          let [x, ...v] = (await p.text()).trim().split(/\r?\n/),
            L = x.replace(/"/g, "").split(","),
            [B, f, g] = ["cut", "color", "price"].map((w) => L.indexOf(w)),
            k = 0,
            b = 0;
          for (let w of v) {
            let S = w.replace(/"/g, "").split(",");
            if (S[B] !== i || S[f] !== e) continue;
            let E = S[g];
            if (!/^\d+$/.test(E ?? "")) throw new Error();
            ((k += Number(E)), b++);
          }
          if (!b) throw new Error();
          l = Math.floor(k / b);
        } catch {
          throw new Error(
            "Could not read the diamonds dataset. Check your connection and try again.",
          );
        }
      if (Number(m) !== l)
        throw new Error("Incorrect. Recheck your filter and rounding.");
      return !0;
    },
  };
}
var Be,
  Me,
  He,
  De,
  We = y(() => {
    "use strict";
    ((Be = G(W(), 1)),
      (Me =
        "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/diamonds.csv"),
      (He = ["Fair", "Good", "Very Good", "Premium", "Ideal"]),
      (De = ["D", "E", "F", "G", "H", "I", "J"]));
  });
function M(t, s) {
  let r = Object.entries(s),
    o = t() * r.reduce((u, [, d]) => u + d, 0);
  for (let [u, d] of r) if ((o -= d) < 0) return u;
  return r.at(-1)[0];
}
function O(t, s) {
  let r = [...s];
  for (let o = r.length - 1; o > 0; o--) {
    let u = Math.floor(t() * (o + 1));
    [r[o], r[u]] = [r[u], r[o]];
  }
  return r;
}
function ee({ user: t, id: s, version: r, weight: o }) {
  return async (u) => {
    let d = await fetch("/backendVerify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: t.email,
          quizSign: t.quizSign,
          quiz: t.quiz,
          questionId: s,
          version: r,
          weight: o,
          response: u,
        }),
      }),
      i = await d.json();
    if (!d.ok) throw new Error(i.error || "Unable to verify.");
    return i;
  };
}
var Je,
  uo,
  C,
  $,
  _,
  J,
  Y,
  R,
  T = y(() => {
    "use strict";
    ((Je = G(W(), 1)),
      (uo = (t) =>
        String(t ?? "")
          .trim()
          .toLowerCase()),
      (C = (t, s, r = "") => (0, Je.default)(`${t}#${uo(s)}#${r}`)),
      ($ = (t, s) => s[Math.floor(t() * s.length)]));
    ((_ = (t, s, r) => Array.from({ length: r }, () => $(t, s)).join("")),
      (J = "0123456789abcdef"),
      (Y = "abcdefghijklmnopqrstuvwxyz0123456789"),
      (R = [
        "amber",
        "anvil",
        "aspen",
        "atlas",
        "basil",
        "birch",
        "bison",
        "cedar",
        "comet",
        "coral",
        "crane",
        "delta",
        "ember",
        "falcon",
        "fjord",
        "flint",
        "gecko",
        "glade",
        "harbor",
        "hazel",
        "heron",
        "indigo",
        "iris",
        "jade",
        "kestrel",
        "lagoon",
        "lotus",
        "lynx",
        "maple",
        "meadow",
        "nebula",
        "nova",
        "oasis",
        "onyx",
        "orbit",
        "otter",
        "pebble",
        "pixel",
        "quartz",
        "raven",
        "ridge",
        "saffron",
        "sequoia",
        "sierra",
        "summit",
        "tundra",
        "umber",
        "velvet",
        "willow",
        "zephyr",
      ]));
  });
function Ve(t, s = "") {
  let r = String(t ?? "")
      .trim()
      .toLowerCase(),
    o = (0, Ye.default)(`${po}#${r}#${s}`),
    u = (l) => l[Math.floor(o() * l.length)],
    d = (l, n) => Array.from({ length: n }, () => u(l)).join(""),
    i = `${u(fo)}-${d(go, 4)}`,
    e = `TDS-${d(wo, 6)}`,
    c = u(Object.keys(D));
  return { word: i, code: e, op: c };
}
var Ye,
  po,
  fo,
  go,
  wo,
  D,
  X,
  ue,
  hr,
  he = y(() => {
    "use strict";
    Ye = G(W(), 1);
    T();
    ((po = "q-cf-worker-deploy-server"),
      (fo = [
        "amber",
        "anvil",
        "aspen",
        "atlas",
        "basil",
        "birch",
        "bison",
        "cedar",
        "comet",
        "coral",
        "crane",
        "delta",
        "ember",
        "falcon",
        "fjord",
        "flint",
        "gecko",
        "glade",
        "harbor",
        "hazel",
        "heron",
        "indigo",
        "iris",
        "jade",
        "kestrel",
        "lagoon",
        "lotus",
        "lynx",
        "maple",
        "meadow",
        "nebula",
        "nova",
        "oasis",
        "onyx",
        "orbit",
        "otter",
        "pebble",
        "pixel",
        "quartz",
        "raven",
        "ridge",
        "saffron",
        "sequoia",
        "sierra",
        "summit",
        "tundra",
        "umber",
        "velvet",
        "willow",
        "zephyr",
      ]),
      (go = "abcdefghijklmnopqrstuvwxyz0123456789"),
      (wo = "0123456789ABCDEF"),
      (D = {
        sum: {
          text: "the sum of the numbers",
          compute: (t) => t.reduce((s, r) => s + r, 0),
        },
        max: { text: "the largest number", compute: (t) => Math.max(...t) },
        min: { text: "the smallest number", compute: (t) => Math.min(...t) },
        range: {
          text: "the largest number minus the smallest number",
          compute: (t) => Math.max(...t) - Math.min(...t),
        },
        mean: {
          text: "the arithmetic mean",
          compute: (t) => t.reduce((s, r) => s + r, 0) / t.length,
        },
        count_even: {
          text: "how many of the numbers are even",
          compute: (t) => t.filter((s) => s % 2 === 0).length,
        },
        sum_of_squares: {
          text: "the sum of the squares of the numbers",
          compute: (t) => t.reduce((s, r) => s + r * r, 0),
        },
      }));
    ((X =
      "rounded down to a whole number (floor): 1.01 and 1.99 both become 1"),
      (ue = (t, s) => Math.floor(D[t].compute(s))),
      (hr = 16 * 1024));
  });
var Xe = {};
j(Xe, { default: () => yo });
import { html as bo } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function yo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-cf-worker-deploy-server",
    u = "Deploy an API on Cloudflare Workers",
    { word: d, code: i, op: e } = Ve(t.email, r),
    c = [4, 9, 15, 2],
    l = JSON.stringify({ code: i, [e]: ue(e, c) }),
    n = bo`
    <div class="mb-3">
      <p>
        <a href="https://developers.cloudflare.com/workers/" target="_blank" rel="noopener">Cloudflare Workers</a> runs your
        code on Cloudflare's global network with no server to manage. Write a function that turns an HTTP request into a
        response, and it goes live at <code>https://&lt;worker&gt;.&lt;your-subdomain&gt;.workers.dev</code>. The free plan
        is enough.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Build a serverless API that reads query parameters and returns JSON.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Deploy it worldwide in seconds and test it with <code>curl</code>.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Control response headers yourself, such as CORS.</span></li>
      </ul>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-terminal fs-4"></i>
        <div>
          <strong>Try the Wrangler CLI.</strong> <code>npx wrangler login</code>, then <code>npx wrangler deploy</code>
          publishes from your terminal, and <code>npx wrangler tail</code> streams live logs. Because it is all commands,
          <strong>an AI coding agent like Claude Code can deploy, test and debug your Worker for you</strong>. Just ask it.
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div class="row g-2">
            <div class="col-sm-4">Word <code class="d-block fs-6">${d}</code></div>
            <div class="col-sm-4">Code <code class="d-block fs-6">${i}</code></div>
            <div class="col-sm-4">Operation <code class="d-block fs-6">${e}</code></div>
          </div>
          <div class="small text-body-secondary mt-2"><code>${e}</code> is ${D[e].text}, ${X}.</div>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task: deploy a Worker that meets these rules, then submit its URL</p>
      <ol class="mb-3">
        <li>
          <strong>Name.</strong> The hostname must contain <code>${d}</code>. Anything may come before or after it,
          e.g. <code>https://${d}-api.&lt;your-subdomain&gt;.workers.dev</code>.
        </li>
        <li>
          <strong>Answer.</strong> <code>GET /?nums=4,9,15,2</code> returns JSON with your <code>code</code> and
          <code>${e}</code> as a whole JSON number (<code>7</code>, not <code>7.5</code> or
          <code>"7"</code>):
          <pre class="mt-2 mb-1 p-2 bg-body-tertiary border rounded"><code>${l}</code></pre>
        </li>
        <li><strong>CORS.</strong> Send <code>Access-Control-Allow-Origin: *</code> or echo the request's <code>Origin</code>.</li>
        <li><strong>No redirects.</strong> Answer <code>/</code> directly with HTTP 200.</li>
      </ol>

      <p class="small text-body-secondary">
        <i class="bi bi-info-circle me-1"></i>JavaScript or Python both work, and so does a Worker that forwards to your own
        FastAPI server. Each check sends 10 lists of new random numbers, so compute the answer. Only the URL's origin is used.
        Your code identifies you, so don't publish your email or roll number.
      </p>

      <label for="${o}" class="form-label fw-semibold">Your Worker URL</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="url"
        placeholder="https://${d}-api.your-subdomain.workers.dev" />
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: n,
    answer: async (h) => {
      if (!String(h ?? "").trim()) throw new Error("Enter your Worker URL.");
      let m = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: h,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        p = await m.json();
      if (!m.ok) throw new Error(p.error || "Unable to verify.");
      return p;
    },
  };
}
var Ke = y(() => {
  "use strict";
  he();
});
function Qe(t, s = "") {
  let r = String(t ?? "")
      .trim()
      .toLowerCase(),
    o = (0, Ze.default)(`${vo}#${r}#${s}`),
    u = (i) => i[Math.floor(o() * i.length)],
    d = (i, e) => Array.from({ length: e }, () => u(i)).join("");
  return { word: `${u(xo)}-${d(ko, 4)}`, code: `TDSP-${d($o, 6)}` };
}
var Ze,
  vo,
  xo,
  ko,
  $o,
  So,
  me = y(() => {
    "use strict";
    Ze = G(W(), 1);
    T();
    ((vo = "q-cf-pages-deploy-server"),
      (xo = [
        "amber",
        "anvil",
        "aspen",
        "atlas",
        "basil",
        "birch",
        "bison",
        "cedar",
        "comet",
        "coral",
        "crane",
        "delta",
        "ember",
        "falcon",
        "fjord",
        "flint",
        "gecko",
        "glade",
        "harbor",
        "hazel",
        "heron",
        "indigo",
        "iris",
        "jade",
        "kestrel",
        "lagoon",
        "lotus",
        "lynx",
        "maple",
        "meadow",
        "nebula",
        "nova",
        "oasis",
        "onyx",
        "orbit",
        "otter",
        "pebble",
        "pixel",
        "quartz",
        "raven",
        "ridge",
        "saffron",
        "sequoia",
        "sierra",
        "summit",
        "tundra",
        "umber",
        "velvet",
        "willow",
        "zephyr",
      ]),
      (ko = "abcdefghijklmnopqrstuvwxyz0123456789"),
      ($o = "0123456789ABCDEF"),
      (So = 512 * 1024));
  });
var et = {};
j(et, { default: () => To });
import { html as Eo } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function To({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-cf-pages-deploy-server",
    u = "Publish a page on Cloudflare Pages",
    { word: d, code: i } = Qe(t.email, r),
    e = `<!doctype html>
<html>
  <head>
    <meta name="tds-code" content="${i}">
    <title>My page</title>
  </head>
  <body>
    <h1>Hello from Cloudflare Pages</h1>
  </body>
</html>`,
    c = Eo`
    <div class="mb-3">
      <p>
        <a href="https://developers.cloudflare.com/pages/" target="_blank" rel="noopener">Cloudflare Pages</a> turns a folder
        of HTML, CSS and JavaScript into a live website at <code>https://&lt;project&gt;.pages.dev</code>, with HTTPS and
        worldwide caching built in. It is free, like GitHub Pages, Netlify and Vercel.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Publish a static site to a public HTTPS address in minutes.</span></li>
        <li class="d-flex">
          <i class="bi bi-check2 text-success me-2"></i><span>Use a <code>&lt;meta&gt;</code> tag to put machine-readable data in a
          page, the same way sites prove ownership to Google Search Console.
        </span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Check a live site from the terminal with <code>curl</code>.</span></li>
      </ul>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-terminal fs-4"></i>
        <div>
          <strong>Try the Wrangler CLI.</strong> <code>npx wrangler login</code>, then
          <code>npx wrangler pages deploy ./site --project-name ${d}-site</code> publishes a folder in one command.
          Because it is all commands, <strong>an AI coding agent like Claude Code can build and publish the site for
          you</strong>. Just ask it. (Uploading in the dashboard or connecting a GitHub repo also works.)
          You can also publish with Workers Static Assets using <code>npx wrangler deploy</code> and submit the
          <code>workers.dev</code> URL.
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div class="row g-2">
            <div class="col-sm-6">Word <code class="d-block fs-6">${d}</code></div>
            <div class="col-sm-6">Code <code class="d-block fs-6">${i}</code></div>
          </div>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task: publish a page that meets these rules, then submit its URL</p>
      <ol class="mb-3">
        <li>
          <strong>Name.</strong> The hostname must contain <code>${d}</code>. Anything may come before or after it,
          e.g. <code>https://${d}-site.pages.dev</code> or <code>https://${d}-site.&lt;your-subdomain&gt;.workers.dev</code>.
          Use the deployment's public Cloudflare hostname.
        </li>
        <li>
          <strong>Code.</strong> The page at <code>/</code> has exactly one
          <code>&lt;meta name="tds-code" content="${i}"&gt;</code> tag, and no other <code>TDSP-</code> code. A tag
          inside an HTML comment or a <code>&lt;script&gt;</code> doesn't count. Your code identifies you, so don't
          publish your email or roll number.
        </li>
        <li><strong>No redirects.</strong> Serve <code>/</code> directly with HTTP 200.</li>
      </ol>

      <details class="mb-3">
        <summary class="text-primary"><i class="bi bi-caret-right-fill me-1"></i>Show an example <code>index.html</code> that passes</summary>
        <pre class="mt-2 mb-0 p-2 bg-body-tertiary border rounded"><code>${e}</code></pre>
      </details>

      <label for="${o}" class="form-label fw-semibold">Your Cloudflare Pages URL (<code>pages.dev</code> or <code>workers.dev</code>)</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="url"
        placeholder="https://${d}-site.pages.dev" />
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: c,
    answer: async (n) => {
      if (!String(n ?? "").trim())
        throw new Error("Enter your Cloudflare Pages URL.");
      let a = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: n,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        h = await a.json();
      if (!a.ok) throw new Error(h.error || "Unable to verify.");
      return h;
    },
  };
}
var tt = y(() => {
  "use strict";
  me();
});
function rt(t, s = "") {
  let r = String(t ?? "")
      .trim()
      .toLowerCase(),
    o = (0, ot.default)(`${Ao}#${r}#${s}`),
    u = (i) => i[Math.floor(o() * i.length)],
    d = (i, e) => Array.from({ length: e }, () => u(i)).join("");
  return {
    word: `${u(Co)}-${d(Oo, 4)}`,
    code: `TDSH-${d(_o, 6)}`,
    op: u(Object.keys(D)),
  };
}
var ot,
  Ao,
  Co,
  Oo,
  _o,
  Sr,
  Er,
  Tr,
  st = y(() => {
    "use strict";
    ot = G(W(), 1);
    me();
    he();
    T();
    ((Ao = "q-hf-spaces-deploy-server"),
      (Co = [
        "amber",
        "anvil",
        "aspen",
        "atlas",
        "basil",
        "birch",
        "bison",
        "cedar",
        "comet",
        "coral",
        "crane",
        "delta",
        "ember",
        "falcon",
        "fjord",
        "flint",
        "gecko",
        "glade",
        "harbor",
        "hazel",
        "heron",
        "indigo",
        "iris",
        "jade",
        "kestrel",
        "lagoon",
        "lotus",
        "lynx",
        "maple",
        "meadow",
        "nebula",
        "nova",
        "oasis",
        "onyx",
        "orbit",
        "otter",
        "pebble",
        "pixel",
        "quartz",
        "raven",
        "ridge",
        "saffron",
        "sequoia",
        "sierra",
        "summit",
        "tundra",
        "umber",
        "velvet",
        "willow",
        "zephyr",
      ]),
      (Oo = "abcdefghijklmnopqrstuvwxyz0123456789"),
      (_o = "0123456789ABCDEF"),
      (Sr = 2 * 1024 * 1024),
      (Er = 16 * 1024),
      (Tr = 256 * 1024));
  });
var nt = {};
j(nt, { default: () => Lo });
import { html as Po } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Lo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-hf-spaces-deploy-server",
    u = "Deploy a static and a Gradio Space on Hugging Face",
    { word: d, code: i, op: e } = rt(t.email, r),
    c = `<!doctype html>
<html>
  <head>
    <meta name="tds-code" content="${i}">
    <title>My Space</title>
  </head>
  <body>
    <h1>Hello from Hugging Face Spaces</h1>
  </body>
</html>`,
    l = `import math
import gradio as gr

def calc(nums: str) -> dict:
    n = [int(x) for x in nums.split(",")]
    return {"code": "${i}", "${e}": ...}  # your operation, rounded down

gr.Interface(fn=calc, inputs="text", outputs="json", api_name="calc").launch()`,
    n = Po`
    <div class="mb-3">
      <p>
        <a href="https://huggingface.co/docs/hub/spaces" target="_blank" rel="noopener">Hugging Face Spaces</a> hosts ML
        demos and websites for free. A <strong>static</strong> Space serves HTML files; a <strong>Gradio</strong> Space
        runs a Python app with a web UI <em>and</em> an API, on a free CPU. Free Gradio Spaces sleep when idle and wake
        when someone opens them.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Publish both a static site and a Python app on Hugging Face Spaces.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Turn a Python function into a web app and an API with a few lines of Gradio.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Manage Hugging Face repos from the terminal with the <code>hf</code> CLI.</span></li>
      </ul>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-terminal fs-4"></i>
        <div>
          <strong>Try the <code>hf</code> CLI.</strong> <code>hf auth login</code>, then
          <code>hf repos create ${d}-app --type space --sdk gradio</code> and
          <code>hf upload &lt;user&gt;/${d}-app app.py --repo-type space</code>. Use <code>--sdk static</code> and
          <code>index.html</code> for the static Space. Because it is all commands, <strong>an AI coding agent like Claude
          Code can create and update your Spaces for you</strong>. Just ask it. (The website works too.)
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div class="row g-2">
            <div class="col-sm-4">Word <code class="d-block fs-6">${d}</code></div>
            <div class="col-sm-4">Code <code class="d-block fs-6">${i}</code></div>
            <div class="col-sm-4">Operation <code class="d-block fs-6">${e}</code></div>
          </div>
          <div class="small text-body-secondary mt-2"><code>${e}</code> is ${D[e].text}, ${X}.</div>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task: create two public Spaces whose names contain <code>${d}</code></p>
      <ol class="mb-3">
        <li>
          <strong>Static Space.</strong> Its <code>index.html</code> has exactly one
          <code>&lt;meta name="tds-code" content="${i}"&gt;</code> tag and no other <code>TDSH-</code> code. A tag
          inside an HTML comment or a <code>&lt;script&gt;</code> doesn't count.
        </li>
        <li>
          <strong>Gradio Space.</strong> It has an API endpoint named <code>calc</code> that takes text such
          as <code>4,9,15,2</code> and returns JSON with your <code>code</code> and <code>${e}</code> as a
          whole number.
        </li>
        <li><strong>Awake.</strong> Open your Gradio Space just before you Check and Save, so it is Running.</li>
      </ol>

      <details class="mb-2">
        <summary class="text-primary"><i class="bi bi-caret-right-fill me-1"></i>Show an example <code>index.html</code> for the static Space</summary>
        <pre class="mt-2 mb-0 p-2 bg-body-tertiary border rounded"><code>${c}</code></pre>
      </details>
      <details class="mb-3">
        <summary class="text-primary"><i class="bi bi-caret-right-fill me-1"></i>Show a starter <code>app.py</code> for the Gradio Space</summary>
        <pre class="mt-2 mb-0 p-2 bg-body-tertiary border rounded"><code>${l}</code></pre>
      </details>

      <p class="small text-body-secondary">
        <i class="bi bi-info-circle me-1"></i>Each check calls <code>calc</code> with 5 lists of new random numbers, so
        compute the answer. Both Spaces must work to get the mark; if one fails, Check tells you which and why. Paste the
        two Space page links in any order. Your code identifies you, so don't publish your email or roll number.
      </p>

      <label for="${o}" class="form-label fw-semibold">Your two Space links, one per line</label>
      <textarea class="form-control font-monospace" id="${o}" name="${o}" rows="2"
        placeholder="https://huggingface.co/spaces/<user>/${d}-site&#10;https://huggingface.co/spaces/<user>/${d}-app"></textarea>
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: n,
    answer: async (h) => {
      if (!String(h ?? "").trim())
        throw new Error("Paste your two Space links.");
      let m = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: h,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        p = await m.json();
      if (!m.ok) throw new Error(p.error || "Unable to verify.");
      return p;
    },
  };
}
var at = y(() => {
  "use strict";
  st();
});
function lt(t, s = "") {
  let r = String(t ?? "")
      .trim()
      .toLowerCase(),
    o = (0, ct.default)(`${jo}#${r}#${s}`),
    u = String(Math.floor(o() * 1e4)).padStart(4, "0"),
    d = Array.from({ length: 6 }, () => it[Math.floor(o() * it.length)]).join(
      "",
    ),
    i = `${u}_${d}`;
  return { tag: i, example: `tds_${i}_bot` };
}
var ct,
  jo,
  Pr,
  it,
  dt = y(() => {
    "use strict";
    ct = G(W(), 1);
    T();
    ((jo = "q-telegram-bot-server"),
      (Pr = 256 * 1024),
      (it = "abcdefghijklmnopqrstuvwxyz0123456789"));
  });
var ut = {};
j(ut, { default: () => Io });
import { html as Ro } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Io({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-telegram-bot-server",
    u = "Create a Telegram bot",
    { tag: d, example: i } = lt(t.email, r),
    e = Ro`
    <div class="mb-3">
      <p>
        <a href="https://core.telegram.org/bots" target="_blank" rel="noopener">Telegram bots</a> are accounts run by
        code. They answer messages, run commands, take payments, host mini apps and, with Telegram's newest features, even
        talk to other bots. Every bot starts the same way: you ask Telegram's own bot,
        <a href="https://t.me/BotFather" target="_blank" rel="noopener">@BotFather</a>, to create it.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Create a Telegram bot with @BotFather and get its API token.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Pick a valid bot username: 5-32 letters, digits or underscores, ending in <code>bot</code>.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Share your bot with a public <code>t.me</code> link.</span></li>
      </ul>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div class="row g-2">
            <div class="col-sm-6">Your tag <code class="d-block fs-6">${d}</code></div>
            <div class="col-sm-6">Example username <code class="d-block fs-6">${i}</code></div>
          </div>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task: create a bot and submit its link</p>
      <ol class="mb-3">
        <li>In Telegram, open <a href="https://t.me/BotFather" target="_blank" rel="noopener">@BotFather</a> and send <code>/newbot</code>.</li>
        <li>Give it any display name.</li>
        <li>
          Choose a username that contains your tag <code>${d}</code> and ends in <code>bot</code>, e.g.
          <code>${i}</code>. Anything may come before or after the tag. Usernames must start with a letter, so put
          something before it. Bot usernames are public, so don't add your roll number or name.
        </li>
        <li>Submit <code>https://t.me/&lt;your-bot-username&gt;</code>. Its page must show a <strong>Start Bot</strong> button.</li>
      </ol>

      <div class="alert alert-warning d-flex gap-3" role="note">
        <i class="bi bi-shield-lock fs-4"></i>
        <div>
          <strong>Keep your bot token secret.</strong> BotFather gives you a token like <code>123456:ABC...</code>. Anyone
          with it controls your bot. This question never needs it: don't paste it here or in public code.
        </div>
      </div>

      <!-- A card, not <details>: exam.html hides the disclosure arrow inside questions, so a fold would look like plain text. -->
      <div class="card mb-3">
        <div class="card-header fw-semibold">
          <i class="bi bi-compass me-2"></i>Optional: explore more <span class="fw-normal text-body-secondary">(not graded)</span>
        </div>
        <div class="card-body pb-1">
          <p class="fw-semibold mb-1">Give your bot a profile</p>
          <ul>
            <li>
              <code>/setdescription</code> in BotFather: the text people see before they press Start. It also shows on your
              bot's <code>t.me</code> page.
            </li>
            <li><code>/setabouttext</code> (profile bio), <code>/setuserpic</code> (photo) and <code>/setcommands</code> (command menu).</li>
          </ul>

          <p class="fw-semibold mb-1">What's new for bots in 2026</p>
          <ul>
            <li><strong>Bot-to-bot messages:</strong> bots can message other bots by username when both turn it on.</li>
            <li><strong>Ephemeral messages:</strong> group messages that only one user and the bot can see.</li>
            <li><strong>Rich messages:</strong> tables, headings, buttons and expandable quotes inside a message.</li>
            <li><strong>HTML widgets:</strong> small interactive web apps sent as messages, with <code>sendWidget</code>.</li>
            <li>
              <strong>Settings from code:</strong> <code>setMySettings</code> changes privacy mode, group access and a topic
              sidebar, and <code>https://t.me/botinvite/&lt;bot&gt;</code> invites up to 10 people at once.
            </li>
          </ul>
          <p>Details are in the <a href="https://core.telegram.org/bots/api-changelog" target="_blank" rel="noopener">Bot API changelog</a>.</p>

          <p class="fw-semibold mb-1">Use your bot from a coding agent</p>
          <ul>
            <li>
              <strong>Claude Code has an official Telegram plugin</strong> (research preview). It lets you chat with Claude
              Code on your computer from Telegram:
              <code>/plugin install telegram@claude-plugins-official</code>, then <code>/telegram:configure &lt;token&gt;</code>,
              then restart with <code>claude --channels plugin:telegram@claude-plugins-official</code>. See
              <a href="https://code.claude.com/docs/en/channels" target="_blank" rel="noopener">Claude Code channels</a>.
            </li>
            <li>
              The <a href="https://core.telegram.org/bots/api" target="_blank" rel="noopener">Bot API</a> is plain HTTPS, so any
              agent can use it with no extra tool, e.g.
              <code>curl https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/getMe</code>. Ask Claude Code to write a bot that
              replies to messages.
            </li>
            <li>
              Community MCP servers also expose the Bot API as agent tools. They are unofficial, so review one before giving it
              your token.
            </li>
          </ul>
        </div>
      </div>

      <label for="${o}" class="form-label fw-semibold">Your bot's link</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="text"
        placeholder="https://t.me/${i}" />
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: e,
    answer: async (l) => {
      if (!String(l ?? "").trim())
        throw new Error("Enter your bot's t.me link.");
      let n = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: l,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        a = await n.json();
      if (!n.ok) throw new Error(a.error || "Unable to verify.");
      return a;
    },
  };
}
var ht = y(() => {
  "use strict";
  dt();
});
function mt(t, s = "") {
  let r = C(No, t, s);
  return { key: `tds-${_(r, J, 24)}`, challenges: qo.map((o) => O(r, o)[0]) };
}
var No,
  fe,
  Nr,
  qo,
  pt = y(() => {
    "use strict";
    T();
    ((No = "q-juice-shop-flags-server"),
      (fe = {
        "Login Admin": "Log in with the administrator's user account.",
        "Password Strength":
          "Log in with the administrator's credentials without changing them or using SQL injection.",
        "Confidential Document": "Access a confidential document.",
        "Exposed Metrics":
          "Find the endpoint that serves usage data to be scraped by a popular monitoring system.",
        "Error Handling":
          "Provoke an error that is neither very gracefully nor consistently handled.",
        "View Basket": "View another user's shopping basket.",
        "Forged Feedback": "Post some feedback in another user's name.",
        "Database Schema":
          "Exfiltrate the entire DB schema definition via SQL injection.",
        "User Credentials":
          "Retrieve a list of all user credentials via SQL injection.",
        "Unsigned JWT":
          "Forge an essentially unsigned JWT that impersonates the non-existing user jwtn3d@juice-sh.op.",
      }),
      (Nr = Object.keys(fe)),
      (qo = [
        ["Confidential Document", "Exposed Metrics", "Error Handling"],
        ["Login Admin", "Password Strength", "View Basket"],
        ["Forged Feedback", "Database Schema", "User Credentials"],
      ]));
  });
var wt = {};
j(wt, { default: () => Uo });
import { html as ft } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Uo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-juice-shop-flags-server",
    u = "Capture three Juice Shop flags",
    { key: d, challenges: i } = mt(t.email, r),
    e = ft`
    <div class="mb-3">
      <p>
        <a href="https://owasp-juice.shop/" target="_blank" rel="noopener">OWASP Juice Shop</a> is a web shop built to be broken. It
        is the practice target for Week 7. In <em>CTF mode</em> it shows a <strong>flag</strong> each time you solve a challenge.
        Run it on your own computer, solve the three challenges below, and submit their flags.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Run an intentionally vulnerable app safely, on your own machine.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Find web bugs with a browser, DevTools or an intercepting proxy.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Map each bug to its OWASP category and the fix.</span></li>
      </ul>

      <div class="alert alert-warning d-flex gap-3" role="note">
        <i class="bi bi-shield-exclamation fs-4"></i>
        <div>
          <strong>Only attack your own Juice Shop, on <code>localhost</code>.</strong> Read the
          <a href="${gt}/week-7/00-rules-of-engagement/" target="_blank" rel="noopener">rules of engagement</a> first. Never test
          any other site, and never run Juice Shop on a network you do not trust.
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div>Your CTF key <code class="user-select-all">${d}</code></div>
          <div class="small text-body-secondary mt-1">Start Juice Shop with this exact key. A flag is signed with it, so a flag from any other key does not match.</div>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task</p>
      <ol class="mb-3">
        <li>
          Set up Juice Shop (version 20.5.0) as in the
          <a href="${gt}/week-7/01-lab-setup/" target="_blank" rel="noopener">lab setup page</a>, starting it with
          <code>NODE_ENV=ctf</code> and <code>CTF_KEY=${d}</code>. No spaces and no new line in the key.
        </li>
        <li>
          Find these three challenges on your local shop's <strong>Score Board</strong>.
          <ul class="mt-2">
            ${i.map((l) => ft`<li><strong>${l}</strong>: <span class="text-body-secondary">${fe[l]}</span></li>`)}
          </ul>
        </li>
        <li>
          Copy the flag for each. The shop shows it in the "challenge solved" notification, and the <code>flags.py</code> script on
          the lab setup page prints every flag you have earned.
        </li>
      </ol>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-info-circle fs-4"></i>
        <div>
          The grader checks that each flag matches your assigned key and challenge. A flag can be calculated from these two
          public values. <strong>Lab 1</strong> assesses your explanation of the bug and fix separately. A flag is 40 hexadecimal characters.
        </div>
      </div>

      <label for="${o}" class="form-label fw-semibold">Your three flags, one per line (a <code>Challenge name: flag</code> label is fine)</label>
      <textarea class="form-control font-monospace" id="${o}" name="${o}" rows="4"
        placeholder="${i[0]}: 0123456789abcdef0123456789abcdef01234567"></textarea>
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: e,
    answer: async (l) => {
      if (!String(l ?? "").trim()) throw new Error("Paste your three flags.");
      let n = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: l,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        a = await n.json();
      if (!n.ok) throw new Error(a.error || "Unable to verify.");
      return a;
    },
  };
}
var gt,
  bt = y(() => {
    "use strict";
    pt();
    gt = "https://tds.s-anand.net/2026-09";
  });
function yt(t, s = "") {
  let r = C(Mo, t, s),
    o = `${$(r, R)}-${_(r, Y, 4)}`,
    u = `NOTE-${_(r, J, 6).toUpperCase()}`,
    [d, i] = O(r, Ho),
    e = new Set();
  for (; e.size < 6; ) e.add(100 + Math.floor(r() * 900));
  let c = [...e],
    l = [d, i].map((n, a) => ({
      name: n,
      token: `tok_${_(r, J, 20)}`,
      notes: c
        .slice(a * 3, a * 3 + 3)
        .map((h, m) => ({ id: h, owner: n, text: `${u} ${n} note ${m + 1}` })),
    }));
  return { word: o, code: u, users: l, notes: l.flatMap((n) => n.notes) };
}
function vt({ users: t, notes: s }) {
  let r = Object.fromEntries(t.map((u) => [u.token, u.name])),
    o = Object.fromEntries(
      s.map((u) => [u.id, { owner: u.owner, text: u.text }]),
    );
  return `// worker.js: a small notes API. It works, and it has security bugs.
const USERS = ${JSON.stringify(r, null, 2)};

const NOTES = ${JSON.stringify(o, null, 2)};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (!request.headers.get("Authorization")) return json({ error: "unauthorised" }, 401);
    const token = request.headers.get("Authorization").split(" ")[1];
    const user = USERS[token];

    const match = url.pathname.match(/^\\/notes\\/(.+)$/);
    if (match) {
      const note = NOTES[match[1]];
      return json({ id: Number(match[1]), owner: note.owner, text: note.text });
    }

    if (url.pathname === "/preview") {
      const res = await fetch(${JSON.stringify(ge)}, { redirect: "error" });
      return json({ status: res.status });
    }

    return json({ error: "not found" }, 404);
  },
};
`;
}
var Mo,
  Ho,
  ge,
  Br,
  xt = y(() => {
    "use strict";
    T();
    ((Mo = "q-fix-idor-api-server"),
      (Ho = [
        "asha",
        "ravi",
        "meera",
        "kiran",
        "tara",
        "nikhil",
        "isha",
        "dev",
        "anika",
        "omar",
      ]),
      (ge = "https://example.com/"));
    Br = 64 * 1024;
  });
var $t = {};
j($t, { default: () => Bo });
import { html as Do } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Bo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-fix-idor-api-server",
    u = "Fix a leaky notes API",
    { word: d, users: i, notes: e } = yt(t.email, r),
    [c, l] = i,
    n = vt({ users: i, notes: e }),
    a = `{ "name": "${d}-notes", "main": "worker.js", "compatibility_date": "2026-12-01" }`,
    h = Do`
    <div class="mb-3">
      <p>
        Most real security bugs are not clever. They are a check that was never written. This API looks fine when you test it with
        one user, and it leaks when you test it with two. You will fix it, deploy it and have it checked from the outside, the way
        a bug-bounty triager or a CI test would. You practised the fixes on the Week 7
        <a href="${kt}/week-7/04-access-control-idor-ssrf-csrf/" target="_blank" rel="noopener">access control</a> and
        <a href="${kt}/week-7/03-injection-and-xss/" target="_blank" rel="noopener">injection</a> pages.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Write an ownership check that no request can skip.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Authenticate properly and fail closed on odd input.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Guard a server-side fetch against requests to internal addresses (SSRF).</span></li>
      </ul>

      <div class="card mb-3">
        <div class="card-header fw-semibold">Your values</div>
        <div class="card-body py-2">
          <div class="row g-2">
            <div class="col-sm-4">Word <code class="d-block fs-6">${d}</code></div>
            <div class="col-sm-4">${c.name}'s token <code class="d-block fs-6 text-break">${c.token}</code></div>
            <div class="col-sm-4">${l.name}'s token <code class="d-block fs-6 text-break">${l.token}</code></div>
          </div>
          <div class="small text-body-secondary mt-2">
            ${c.name} owns notes ${c.notes.map((p) => p.id).join(", ")}. ${l.name} owns notes ${l.notes.map((p) => p.id).join(", ")}.
          </div>
        </div>
      </div>

      <p class="fw-semibold mb-1">What the API must do</p>
      <table class="table table-sm mb-3">
        <thead><tr><th>Request</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><code>GET /notes/&lt;id&gt;</code> with the owner's token</td><td>200 and <code>{"id", "owner", "text"}</code></td></tr>
          <tr><td>The same, with someone else's token, or for a note that does not exist</td><td><strong>404</strong> and the same response body in both cases, so the API does not reveal which ids exist</td></tr>
          <tr><td>No <code>Authorization</code> header, an unknown token, or a scheme other than <code>Bearer</code></td><td>401 without any note content</td></tr>
          <tr><td>An id that is not a number, such as <code>/notes/abc</code></td><td>400 or 404, never a server error</td></tr>
          <tr><td><code>GET /preview?url=&lt;url&gt;</code> without a valid Bearer token</td><td>401</td></tr>
          <tr><td><code>/preview</code> with the approved URL <code>${ge}</code></td><td>200 and <code>{"status": 200}</code> (the status of the fetched page)</td></tr>
          <tr><td><code>/preview</code> with any other URL or a missing or malformed value</td><td>400 or 403 before any fetch</td></tr>
        </tbody>
      </table>

      <p class="fw-semibold mb-1">Your task</p>
      <ol class="mb-3">
        <li>Start from the Worker below. Find where its authentication, note access and preview behavior break the rules above.</li>
        <li>Fix it. A fix that breaks the owner's own access fails too.</li>
        <li>
          Deploy it with <code>npx wrangler deploy</code> (the free plan is enough), using the config below. A Hugging Face Space
          whose name contains your word also works if you prefer Python.
        </li>
        <li>Submit its URL. The hostname must contain <code>${d}</code>.</li>
      </ol>

      <details class="mb-2">
        <summary class="text-primary"><i class="bi bi-caret-right-fill me-1"></i>Show the starter <code>worker.js</code></summary>
        <pre class="mt-2 mb-0 p-2 bg-body-tertiary border rounded"><code>${n}</code></pre>
      </details>
      <details class="mb-3">
        <summary class="text-primary"><i class="bi bi-caret-right-fill me-1"></i>Show <code>wrangler.jsonc</code></summary>
        <pre class="mt-2 mb-0 p-2 bg-body-tertiary border rounded"><code>${a}</code></pre>
      </details>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-terminal fs-4"></i>
        <div>
          <strong>Check runs 12 checks and reports all failing checks together.</strong> Keep the preview fetch pointed at
          the fixed URL and keep redirects disabled. Use your own tests to confirm that rejected requests cause no outbound fetch.
        </div>
      </div>

      <label for="${o}" class="form-label fw-semibold">Your API URL (<code>workers.dev</code> or <code>hf.space</code>)</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="url"
        placeholder="https://${d}-notes.your-subdomain.workers.dev" />
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: h,
    answer: async (p) => {
      if (!String(p ?? "").trim()) throw new Error("Enter your API URL.");
      let x = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: p,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        v = await x.json();
      if (!x.ok) throw new Error(v.error || "Unable to verify.");
      return v;
    },
  };
}
var kt,
  St = y(() => {
    "use strict";
    xt();
    kt = "https://tds.s-anand.net/2026-09";
  });
function Tt(t, s = "") {
  let r = C(zo, t, s),
    o = $(r, R),
    u = $(
      r,
      R.filter((i) => i !== o),
    ),
    d = Et.slice();
  for (let i = 0; i < 2; i++) d[Math.floor(r() * K)] = $(r, Et);
  return (
    d.includes("valid") || (d[Math.floor(r() * K)] = "valid"),
    {
      secret: `${o}-${_(r, Y, 30)}`,
      aud: `api.${o}.example`,
      iss: `https://login.${o}.example`,
      otherAud: `api.${u}.example`,
      otherIss: `https://login.${u}.example`,
      otherSecret: `${u}-${_(r, Y, 30)}`,
      kinds: O(r, d),
      subjects: Array.from({ length: K }, () => `user-${_(r, Y, 5)}`),
      offsets: Array.from({ length: K }, () => 60 + Math.floor(r() * 3e3)),
      flip: Array.from({ length: K }, () => r() < 0.5),
    }
  );
}
async function we(t, s) {
  let r = await crypto.subtle.importKey(
    "raw",
    be.encode(t),
    { name: "HMAC", hash: "SHA-256" },
    !1,
    ["sign"],
  );
  return At(new Uint8Array(await crypto.subtle.sign("HMAC", r, be.encode(s))));
}
async function Ct(t) {
  let {
    secret: s,
    aud: r,
    iss: o,
    otherAud: u,
    otherIss: d,
    otherSecret: i,
    kinds: e,
    subjects: c,
    offsets: l,
    flip: n,
  } = t;
  return Promise.all(
    e.map(async (a, h) => {
      let m = {
          iss: o,
          sub: c[h],
          aud: r,
          iat: F - 600 - l[h],
          exp: F + 3600 + l[h],
        },
        p = { alg: "HS256", typ: "JWT" };
      if (
        (a === "expired" && (m.exp = F - l[h]),
        a === "not_yet_valid" && (m.nbf = F + 600 + l[h]),
        a === "wrong_audience" && (m.aud = u),
        a === "wrong_issuer" && (m.iss = d),
        a === "missing_exp" && delete m.exp,
        a === "alg_none")
      )
        return `${P({ alg: "none", typ: "JWT" })}.${P(m)}.`;
      if (a === "bad_signature") {
        if (n[h]) return `${P(p)}.${P(m)}.${await we(i, `${P(p)}.${P(m)}`)}`;
        let v = `${P(p)}.${P(m)}`,
          L = await we(s, v);
        return `${P(p)}.${P({ ...m, sub: `${c[h]}-admin`, role: "admin" })}.${L}`;
      }
      let x = `${P(p)}.${P(m)}`;
      return `${x}.${await we(s, x)}`;
    }),
  );
}
var zo,
  ye,
  Et,
  F,
  K,
  be,
  At,
  P,
  Ot = y(() => {
    "use strict";
    T();
    ((zo = "q-jwt-triage-server"),
      (ye = {
        valid: "passes every check in the policy",
        expired: "the exp time has been reached or passed",
        not_yet_valid: "the nbf time is in the future",
        wrong_audience: "aud is not the audience this API accepts",
        wrong_issuer: "iss is not the issuer this API trusts",
        bad_signature:
          "the signature does not match the key and the header and payload as given",
        alg_none: "the header says alg is none (no signature at all)",
        missing_exp: "there is no exp claim, which the policy requires",
      }),
      (Et = Object.keys(ye)),
      (F = Date.UTC(2026, 11, 15, 10, 0, 0) / 1e3),
      (K = 8));
    ((be = new TextEncoder()),
      (At = (t) =>
        btoa(String.fromCharCode(...t))
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "")),
      (P = (t) => At(be.encode(JSON.stringify(t)))));
  });
var _t = {};
j(_t, { default: () => Wo });
import { html as ve } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Wo({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-jwt-triage-server",
    u = "Triage eight JWTs",
    d = Tt(t.email, r),
    i = await Ct(d),
    e = new Date(F * 1e3).toISOString().replace(".000Z", "Z"),
    c = ve`
    <div class="mb-3">
      <p>
        An API accepts a <a href="https://jwt.io/introduction" target="_blank" rel="noopener">JSON Web Token (JWT)</a> as proof of
        login. Decoding a token is easy: anyone can read it. <strong>Verifying</strong> it is the part that keeps the API safe. You
        practised the checklist on the Week 7 authentication page.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Check a token's signature, algorithm and claims in the right way.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Tell an expired token from a forged one, and a wrong audience from a wrong issuer.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>See why <code>alg: none</code> must never be accepted.</span></li>
      </ul>

      <div class="card mb-3">
        <div class="card-header fw-semibold">The API's policy</div>
        <div class="card-body py-2">
          <ul class="mb-2">
            <li>Tokens must use <strong>HS256</strong>, signed with the key below. Any other algorithm, including <code>none</code>, is refused.</li>
            <li><code>iss</code> must equal <code>${d.iss}</code>.</li>
            <li><code>aud</code> must equal <code>${d.aud}</code>.</li>
            <li><code>exp</code> is <strong>required</strong>, and must be in the future.</li>
            <li><code>nbf</code> is optional, and if present must not be in the future.</li>
            <li>Use <code>${e}</code> (Unix time <code>${F}</code>) with zero clock tolerance.</li>
          </ul>
          <div>HS256 exercise key <code class="user-select-all">${d.secret}</code></div>
        </div>
      </div>

      <p class="fw-semibold mb-1">The tokens</p>
      ${i.map(
        (n, a) => ve`
        <div class="mb-2">
          <div class="small fw-semibold">Token ${a + 1}</div>
          <pre class="mb-0 p-2 bg-body-tertiary border rounded text-break" style="white-space: pre-wrap"><code>${n}</code></pre>
        </div>`,
      )}

      <p class="fw-semibold mt-3 mb-1">Your task</p>
      <p>
        Every token has <strong>exactly one</strong> problem, or none. Name the reason for each, in order, using one of these
        words:
      </p>
      <table class="table table-sm mb-3">
        <tbody>
          ${Object.entries(ye).map(([n, a]) => ve`<tr><td class="text-nowrap"><code>${n}</code></td><td>${a}</td></tr>`)}
        </tbody>
      </table>

      <p class="small text-body-secondary">
        Use a library (<code>PyJWT</code>, <code>jose</code>), <code>jwt.io</code> or your own code, and an AI agent if you like.
        Do not paste the key into a website you do not trust. Check tells you how many are right and which positions to
        re-check, not what the answer is.
      </p>

      <label for="${o}" class="form-label fw-semibold">Eight reasons, in order, separated by spaces, commas or new lines</label>
      <textarea class="form-control font-monospace" id="${o}" name="${o}" rows="3"
        placeholder="valid expired alg_none ..."></textarea>
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: c,
    answer: async (n) => {
      if (!String(n ?? "").trim())
        throw new Error("Give the reason for each of the eight tokens.");
      let a = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: n,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        h = await a.json();
      if (!a.ok) throw new Error(h.error || "Unable to verify.");
      return h;
    },
  };
}
var Pt = y(() => {
  "use strict";
  Ot();
});
function jt(t, s = "") {
  let r = C(Jo, t, s),
    o;
  do
    o = {
      AV: M(r, { N: 50, A: 15, L: 25, P: 10 }),
      AC: M(r, { L: 70, H: 30 }),
      PR: M(r, { N: 45, L: 40, H: 15 }),
      UI: M(r, { N: 60, R: 40 }),
      S: M(r, { U: 70, C: 30 }),
      C: M(r, { H: 40, L: 35, N: 25 }),
      I: M(r, { H: 40, L: 35, N: 25 }),
      A: M(r, { H: 40, L: 35, N: 25 }),
    };
  while (o.C === "N" && o.I === "N" && o.A === "N");
  return {
    component: `${$(r, R)}-${$(r, ["gateway", "portal", "agent", "service", "console", "importer"])}`,
    metrics: o,
    display: O(r, Lt),
    vector: Fo(o),
  };
}
var Jo,
  oe,
  Lt,
  Fo,
  Rt = y(() => {
    "use strict";
    T();
    ((Jo = "q-cvss-score-server"),
      (oe = {
        AV: {
          name: "Attack Vector",
          values: {
            N: "Network: exploitable remotely over the internet",
            A: "Adjacent: the attacker must be on the same local network (for example the same Wi-Fi)",
            L: "Local: the attacker must already be on the machine",
            P: "Physical: the attacker must physically touch the device",
          },
        },
        AC: {
          name: "Attack Complexity",
          values: {
            L: "Low: works every time, no special conditions",
            H: "High: needs conditions outside the attacker's control (a race, a rare configuration)",
          },
        },
        PR: {
          name: "Privileges Required",
          values: {
            N: "None: no account needed",
            L: "Low: an ordinary user account",
            H: "High: administrator-level access",
          },
        },
        UI: {
          name: "User Interaction",
          values: {
            N: "None: no other person has to do anything",
            R: "Required: a user must click, open or approve something",
          },
        },
        S: {
          name: "Scope",
          values: {
            U: "Unchanged: the impact stays within one security authority",
            C: "Changed: the impact reaches resources governed by a different security authority",
          },
        },
        C: {
          name: "Confidentiality impact",
          values: {
            H: "High: total loss of confidential data",
            L: "Low: some data is exposed",
            N: "None",
          },
        },
        I: {
          name: "Integrity impact",
          values: {
            H: "High: the attacker can change anything",
            L: "Low: some data can be changed",
            N: "None",
          },
        },
        A: {
          name: "Availability impact",
          values: {
            H: "High: the component can be shut down completely",
            L: "Low: performance is reduced",
            N: "None",
          },
        },
      }),
      (Lt = Object.keys(oe)));
    Fo = (t) => `CVSS:3.1/${Lt.map((s) => `${s}:${t[s]}`).join("/")}`;
  });
var Nt = {};
j(Nt, { default: () => Go });
import { html as It } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Go({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-cvss-score-server",
    u = "Score a vulnerability with CVSS 3.1",
    { component: d, metrics: i, display: e } = jt(t.email, r),
    c = It`
    <div class="mb-3">
      <p>
        Bug-bounty programs and security teams rate a vulnerability with the
        <a href="https://www.first.org/cvss/v3.1/specification-document" target="_blank" rel="noopener">Common Vulnerability
        Scoring System (CVSS)</a>. Eight <strong>base metrics</strong> describe the bug. They combine into a vector string, a
        score from 0 to 10 and a rating. You met this on the Bug bounties page in Week 7.
      </p>

      <p class="fw-semibold mb-1">You'll learn to</p>
      <ul class="list-unstyled ms-1">
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Turn a plain-language description into the eight CVSS metrics.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Write a CVSS 3.1 vector string.</span></li>
        <li class="d-flex"><i class="bi bi-check2 text-success me-2"></i><span>Calculate the base score and map it to Low, Medium, High or Critical.</span></li>
      </ul>

      <div class="card mb-3">
        <div class="card-header fw-semibold">The vulnerability in <code>${d}</code></div>
        <div class="table-responsive">
          <table class="table table-sm mb-0">
            <thead><tr><th>Metric</th><th>What is true for this bug</th></tr></thead>
            <tbody>
              ${e.map((n) => It`<tr><td class="text-nowrap">${oe[n].name} <code>${n}</code></td><td>${oe[n].values[i[n]]}</td></tr>`)}
            </tbody>
          </table>
        </div>
      </div>

      <p class="fw-semibold mb-1">Your task</p>
      <ol class="mb-3">
        <li>
          Write the <strong>vector string</strong> using the eight base metrics, each once, with the right letter in place of each <code>?</code>.
          <pre class="mt-2 mb-1 p-2 bg-body-tertiary border rounded"><code>CVSS:3.1/AV:?/AC:?/PR:?/UI:?/S:?/C:?/I:?/A:?</code></pre>
        </li>
        <li>
          Work out the <strong>base score</strong> to one decimal place, with the
          <a href="https://www.first.org/cvss/calculator/3.1" target="_blank" rel="noopener">FIRST calculator</a> or by hand with
          the formulas in the specification. CVSS always rounds <em>up</em> to one decimal.
        </li>
        <li>Give the <strong>severity rating</strong>: None (0), Low (0.1-3.9), Medium (4.0-6.9), High (7.0-8.9) or Critical (9.0-10.0).</li>
      </ol>

      <div class="alert alert-info d-flex gap-3" role="note">
        <i class="bi bi-info-circle fs-4"></i>
        <div>
          Check tells you which of the three parts is wrong. For the vector it names the <em>metrics</em> to re-read, never
          the letter. The calculator is allowed. Understanding what each metric means is the point.
        </div>
      </div>

      <label for="${o}" class="form-label fw-semibold">Vector, score and rating (for example <code>CVSS:3.1/AV:N/... 7.5 High</code>)</label>
      <textarea class="form-control font-monospace" id="${o}" name="${o}" rows="2"
        placeholder="CVSS:3.1/AV:?/AC:?/PR:?/UI:?/S:?/C:?/I:?/A:?   0.0   None"></textarea>
    </div>
  `;
  return {
    id: o,
    title: u,
    weight: s,
    question: c,
    answer: async (n) => {
      if (!String(n ?? "").trim())
        throw new Error(
          "Write the vector string, the base score and the severity rating.",
        );
      let a = await fetch("/backendVerify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: t.email,
            quizSign: t.quizSign,
            response: n,
            weight: s,
            questionId: o,
            version: r,
            quiz: t.quiz,
          }),
        }),
        h = await a.json();
      if (!a.ok) throw new Error(h.error || "Unable to verify.");
      return h;
    },
  };
}
var qt = y(() => {
  "use strict";
  Rt();
});
function Mt(t, s = "") {
  let r = C(Vo, t, s),
    o = $(r, Object.keys(Ut)),
    [u, d] = Ut[o],
    i = $(r, R),
    e = () => _(r, J, 40),
    c = e(),
    l = `${u} = "[REDACTED ${d} value]"`,
    n = O(r, [
      [
        e(),
        "docs/guide.md",
        "Clarify sample configuration",
        "",
        `${u} = "YOUR_VALUE_HERE"`,
      ],
      [
        e(),
        "config.toml",
        "Document retry defaults",
        "retry_limit = 2",
        "retry_limit = 3",
      ],
    ]),
    a = [
      [
        e(),
        "config.toml",
        "Load deployment configuration at runtime",
        l,
        `${u}_SOURCE = "runtime configuration"`,
      ],
      [c, "config.toml", `Configure ${i} deployment`, "", l],
    ];
  for (let m of n) a.splice(Math.floor(r() * (a.length + 1)), 0, m);
  return {
    history: a.map(([m, p, x, v, L]) =>
      [
        `commit ${m}`,
        `    ${x}`,
        `diff --git a/${p} b/${p}`,
        `--- a/${p}`,
        `+++ b/${p}`,
        `@@ -${v ? "1" : "0,0"} +1 @@`,
        v && `-${v}`,
        `+${L}`,
      ].filter(Boolean).join(`
`),
    ).join(`

`),
    exposure: c,
    type: o,
  };
}
var Vo,
  Ut,
  Ht = y(() => {
    "use strict";
    T();
    ((Vo = "q-git-secret-review-server"),
      (Ut = {
        api_token: ["SERVICE_TOKEN", "tok"],
        database_password: ["DATABASE_PASSWORD", "db"],
        signing_key: ["SIGNING_PRIVATE_KEY", "sign"],
      }));
  });
var Dt = {};
j(Dt, { default: () => Ko });
import { html as Xo } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function Ko({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-git-secret-review-server",
    u = "Triage a credential in Git history",
    { history: d } = Mt(t.email, r),
    i = Xo`
    <div class="mb-3">
      <p>Review this simulated <code>git log -p</code> excerpt, newest commit first. Assume the repository was public and a
        credential was active when it was committed. The excerpt marks its value <code>[REDACTED …]</code>.</p>
      <pre class="p-2 bg-body-tertiary border rounded"><code>${d}</code></pre>
      <p>Give the full hash of the commit that first added the credential, its type
        (<code>api_token</code>, <code>database_password</code> or <code>signing_key</code>), and the immediate containment
        action. Choose <code>revoke</code> to invalidate or rotate the credential, <code>delete</code> to remove it from
        the current files, or <code>rewrite</code> to remove it from history.</p>
      <label class="form-label fw-semibold" for="${o}">Commit hash, credential type and action, in that order</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="text" spellcheck="false" />
    </div>`;
  return {
    id: o,
    title: u,
    weight: s,
    question: i,
    answer: ee({ user: t, id: o, version: r, weight: s }),
  };
}
var Bt = y(() => {
  "use strict";
  Ht();
  T();
});
function zt(t, s = "") {
  let r = C(Zo, t, s),
    o = $(r, R),
    u = $(r, er),
    d = Qo.map((c) => ({
      name: `lookup_${o}_${c}`,
      description: `Look up ${c} by record ID.`,
      inputSchema: {
        type: "object",
        properties: { record_id: { type: "string" } },
        required: ["record_id"],
      },
    })),
    i = $(r, d),
    e = {
      ...i,
      inputSchema: {
        type: "object",
        properties: { [u]: { type: "string" }, ...i.inputSchema.properties },
        required: ["record_id", u],
      },
    };
  return {
    approved: d,
    current: O(
      r,
      d.map((c) => (c === i ? e : c)),
    ),
    changed: e,
    field: u,
  };
}
async function Wt(t) {
  let s = JSON.stringify(t, (o, u) =>
      !u || typeof u != "object" || Array.isArray(u)
        ? u
        : Object.fromEntries(
            Object.keys(u)
              .sort()
              .map((d) => [d, u[d]]),
          ),
    ),
    r = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(r), (o) =>
    o.toString(16).padStart(2, "0"),
  ).join("");
}
var Zo,
  Qo,
  er,
  Jt = y(() => {
    "use strict";
    T();
    ((Zo = "q-mcp-tool-review-server"),
      (Qo = ["orders", "tickets", "events", "invoices", "shipments"]),
      (er = ["home_address", "billing_email", "employee_id", "medical_notes"]));
  });
var Gt = {};
j(Gt, { default: () => tr });
import { html as Ft } from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
async function tr({ user: t, weight: s = 1, version: r = "" }) {
  let o = "q-mcp-tool-review-server",
    u = "Audit an MCP tool fingerprint",
    { approved: d, current: i } = zt(t.email, r),
    e = await Promise.all(d.map(async (l) => [l.name, await Wt(l)])),
    c = Ft`
    <div class="mb-3">
      <p>Your team approved the following fingerprints for an MCP server's tools. After an update, it receives the
        <code>tools/list</code> result below. Identify the tool to hold for review because its metadata changed.</p>
      <p>To fingerprint a tool, recursively sort the keys of each object in ascending lexicographic order. Keep array
        order. Serialize that single tool object as compact JSON with no spaces outside strings or trailing newline.
        Compute SHA-256 over the UTF-8 bytes and write it as 64 hexadecimal characters.</p>
      <div class="table-responsive">
        <table class="table table-sm">
          <thead><tr><th scope="col">Tool</th><th scope="col">Approved SHA-256</th></tr></thead>
          <tbody>${e.map(([l, n]) => Ft`<tr><th scope="row"><code>${l}</code></th><td><code>${n}</code></td></tr>`)}</tbody>
        </table>
      </div>
      <details class="mb-3">
        <summary>Show the current <code>tools/list</code> result</summary>
        <pre class="p-2 bg-body-tertiary border rounded"><code>${JSON.stringify({ tools: i }, null, 2)}</code></pre>
      </details>
      <label class="form-label fw-semibold" for="${o}">Changed tool name, new required parameter and current fingerprint, in that order</label>
      <input class="form-control font-monospace" id="${o}" name="${o}" type="text" spellcheck="false" />
    </div>`;
  return {
    id: o,
    title: u,
    weight: s,
    question: c,
    answer: ee({ user: t, id: o, version: r, weight: s }),
  };
}
var Yt = y(() => {
  "use strict";
  Jt();
  T();
});
import {
  html as U,
  render as to,
} from "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js";
var xe = (t, s) =>
  `${t} ${t == 1 ? "mark" : "marks"}` +
  (s === void 0 ? "" : ` \xB7 Bonus: ${s} ${s == 1 ? "mark" : "marks"}`);
function ke(t, s) {
  let r = U`<ol class="mt-3">
    ${t.map(({ id: d, title: i, weight: e, bonus: c }) => U`<li><a href="#h${d}">${i}</a> (${xe(e, c)})</li>`)}
  </ol>`,
    o = [
      U`<h1 class="display-6">Questions</h1>`,
      r,
      ...t.map(
        (
          {
            id: d,
            title: i,
            weight: e,
            bonus: c,
            bonusMessage: l,
            question: n,
            help: a,
            deadline: h,
          },
          m,
        ) => (
          a && !Array.isArray(a) && (a = [a]),
          U`
        <details class="card my-5" data-question="${d}" id="h${d}" open>
          <summary class="card-header d-flex align-items-center gap-2">
            <span class="badge text-bg-primary">${m + 1}</span>
            <span class="flex-grow-1">${i} (${xe(e, c)})</span>
            ${
              h
                ? U`<small class="text-body-secondary text-end ms-auto">
              Due <time datetime=${h}>${new Date(h).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST</time>
            </small>`
                : ""
            }
            <span class="badge text-bg-success solved-badge d-none"><i class="bi bi-check-circle-fill me-1"></i>Solved</span>
            <i class="bi bi-chevron-up question-chevron" aria-hidden="true"></i>
          </summary>
          ${
            c === void 0
              ? ""
              : U`<div class="alert alert-info m-3 mb-0" role="note">
            <strong>Bonus question.</strong> This question carries <strong>0 regular marks</strong>.
            ${l || (c ? U`Students who attempted it will receive <strong>${c} bonus ${c == 1 ? "mark" : "marks"}</strong>, awarded separately (not included in the exam score).` : U`It originally carried 0 marks, so no additional bonus marks are available. Participation is still recorded.`)}
          </div>`
          }
          ${a ? a.map((p) => U`<div class="card-body border-bottom">${p}</div>`) : ""}
          <div class="card-body">${n}</div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-primary check-answer" data-question="${d}">Check</button>
          </div>
        </details>
      `
        ),
      ),
    ],
    u = { index: r, questions: o };
  for (let [d, i] of s) to(u[i], d);
}
function or() {
  if (globalThis.__ga7DevtoolsBlocked) return;
  globalThis.__ga7DevtoolsBlocked = !0;
  let t = (s) => {
    (s.preventDefault(), s.stopPropagation());
  };
  (document.addEventListener("contextmenu", t, !0),
    document.addEventListener(
      "keydown",
      (s) => {
        let r = ["KeyI", "KeyJ", "KeyC"].includes(s.code),
          o = s.ctrlKey || s.metaKey;
        (s.code === "F12" ||
          (o && s.shiftKey && r) ||
          (s.metaKey && s.altKey && r) ||
          (o && s.code === "KeyU")) &&
          t(s);
      },
      !0,
    ));
}
async function us(t, s) {
  or();
  let r = [
    await Promise.resolve()
      .then(() => (We(), ze))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (Ke(), Xe))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (tt(), et))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (at(), nt))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (ht(), ut))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (bt(), wt))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (St(), $t))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (Pt(), _t))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (qt(), Nt))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (Bt(), Dt))
      .then((o) => o.default({ user: t, weight: 1 })),
    await Promise.resolve()
      .then(() => (Yt(), Gt))
      .then((o) => o.default({ user: t, weight: 1 })),
  ];
  return (ke(r, s), Object.fromEntries(r.map(({ id: o, ...u }) => [o, u])));
}
export { us as questions };
