    var $t = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
    function cn(p) {
        if (p && p.__esModule && Object.prototype.hasOwnProperty.call(p, "default")) {
            return p.default;
        }
        return p;
    }
    var Qe = {
        exports: {}
    };
    var Qe_exports = Qe.exports;
    var It;
    function dn() {
        if (!It) {
            It = 1;
            ((p, P)=>{
                ((Qe_exports_1, f)=>{
                    p.exports = f();
                })(Qe_exports, ()=>((b)=>{
                        const T = {};
                        function f(i) {
                            if (T[i]) {
                                return T[i].exports;
                            }
                            const l = T[i] = {
                                i,
                                l: false,
                                exports: {}
                            };
                            b[i].call(l.exports, l, l.exports, f);
                            l.l = true;
                            return l.exports;
                        }
                        f.m = b;
                        f.c = T;
                        f.d = function(e, l, get) {
                            if (!f.o(e, l)) {
                                Object.defineProperty(e, l, {
                                    enumerable: true,
                                    get
                                });
                            }
                        };
                        f.r = function(e) {
                            if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
                                Object.defineProperty(e, Symbol.toStringTag, {
                                    value: "Module"
                                });
                            }
                            Object.defineProperty(e, "__esModule", {
                                value: true
                            });
                        };
                        f.t = function(e, l) {
                            if (l & 1) {
                                e = f(e);
                            }
                            if (l & 8 || l & 4 && typeof e === "object" && e && e.__esModule) {
                                return e;
                            }
                            const s = Object.create(null);
                            f.r(s);
                            Object.defineProperty(s, "default", {
                                enumerable: true,
                                value: e
                            });
                            if (l & 2 && typeof e !== "string") {
                                for(const r in e){
                                    f.d(s, r, (function(d) {
                                        return e[d];
                                    }).bind(null, r));
                                }
                            }
                            return s;
                        };
                        f.n = function(e) {
                            const l = e && e.__esModule ? function() {
                                return e.default;
                            } : function() {
                                return e;
                            };
                            f.d(l, "a", l);
                            return l;
                        };
                        f.o = function(e, l) {
                            return Object.prototype.hasOwnProperty.call(e, l);
                        };
                        f.p = "";
                        return f(f.s = 20);
                    })([
                        function(b, T) {
                            const f = {};
                            b.exports = f;
                            (()=>{
                                f._baseDelta = 1000 / 60;
                                f._nextId = 0;
                                f._seed = 0;
                                f._nowStartTime = +new Date;
                                f._warnedOnce = {};
                                f._decomp = null;
                                f.extend = function(l, s) {
                                    let r;
                                    let d;
                                    if (typeof s === "boolean") {
                                        r = 2;
                                        d = s;
                                    } else {
                                        r = 1;
                                        d = true;
                                    }
                                    for(let n = r; n < arguments.length; n++){
                                        const c = arguments[n];
                                        if (c) {
                                            for(const o in c){
                                                if (d && c[o] && c[o].constructor === Object && (!l[o] || l[o].constructor === Object)) {
                                                    l[o] = l[o] || {};
                                                    f.extend(l[o], d, c[o]);
                                                } else {
                                                    l[o] = c[o];
                                                }
                                            }
                                        }
                                    }
                                    return l;
                                };
                                f.clone = function(l, s) {
                                    return f.extend({}, s, l);
                                };
                                f.keys = function(l) {
                                    if (Object.keys) {
                                        return Object.keys(l);
                                    }
                                    const s = [];
                                    for(const r in l){
                                        s.push(r);
                                    }
                                    return s;
                                };
                                f.values = function(l) {
                                    const s = [];
                                    if (Object.keys) {
                                        for(let r = Object.keys(l), d = 0; d < r.length; d++){
                                            s.push(l[r[d]]);
                                        }
                                        return s;
                                    }
                                    for(const n in l){
                                        s.push(l[n]);
                                    }
                                    return s;
                                };
                                f.get = function(l, s, r, d) {
                                    s = s.split(".").slice(r, d);
                                    for(let n = 0; n < s.length; n += 1){
                                        l = l[s[n]];
                                    }
                                    return l;
                                };
                                f.set = function(l, s, r, d, n) {
                                    const c = s.split(".").slice(d, n);
                                    f.get(l, s, 0, -1)[c[c.length - 1]] = r;
                                    return r;
                                };
                                f.shuffle = function(l) {
                                    for(let s = l.length - 1; s > 0; s--){
                                        const r = Math.floor(f.random() * (s + 1));
                                        const d = l[s];
                                        l[s] = l[r];
                                        l[r] = d;
                                    }
                                    return l;
                                };
                                f.choose = function(l) {
                                    return l[Math.floor(f.random() * l.length)];
                                };
                                f.isElement = function(l) {
                                    if (typeof HTMLElement !== "undefined") {
                                        return l instanceof HTMLElement;
                                    }
                                    return !!(l && l.nodeType && l.nodeName);
                                };
                                f.isArray = function(l) {
                                    return Object.prototype.toString.call(l) === "[object Array]";
                                };
                                f.isFunction = function(l) {
                                    return typeof l === "function";
                                };
                                f.isPlainObject = function(l) {
                                    return typeof l === "object" && l.constructor === Object;
                                };
                                f.isString = function(l) {
                                    return toString.call(l) === "[object String]";
                                };
                                f.clamp = function(l, s, r) {
                                    if (l < s) {
                                        return s;
                                    }
                                    if (l > r) {
                                        return r;
                                    }
                                    return l;
                                };
                                f.sign = function(l) {
                                    if (l < 0) {
                                        return -1;
                                    }
                                    return 1;
                                };
                                f.now = function() {
                                    if (typeof window !== "undefined" && window.performance) {
                                        if (window.performance.now) {
                                            return window.performance.now();
                                        }
                                        if (window.performance.webkitNow) {
                                            return window.performance.webkitNow();
                                        }
                                    }
                                    if (Date.now) {
                                        return Date.now();
                                    }
                                    return new Date - f._nowStartTime;
                                };
                                f.random = function(l, s) {
                                    l = typeof l !== "undefined" ? l : 0;
                                    s = typeof s !== "undefined" ? s : 1;
                                    return l + e() * (s - l);
                                };
                                var e = ()=>{
                                    f._seed = (f._seed * 9301 + 49297) % 233280;
                                    return f._seed / 233280;
                                };
                                f.colorToNumber = function(l) {
                                    l = l.replace("#", "");
                                    if (l.length == 3) {
                                        l = l.charAt(0) + l.charAt(0) + l.charAt(1) + l.charAt(1) + l.charAt(2) + l.charAt(2);
                                    }
                                    return parseInt(l, 16);
                                };
                                f.logLevel = 1;
                                f.log = function() {
                                    if (console && f.logLevel > 0 && f.logLevel <= 3) {
                                        console.log("matter-js:", ...arguments);
                                    }
                                };
                                f.info = function() {
                                    if (console && f.logLevel > 0 && f.logLevel <= 2) {
                                        console.info("matter-js:", ...arguments);
                                    }
                                };
                                f.warn = function() {
                                    if (console && f.logLevel > 0 && f.logLevel <= 3) {
                                        console.warn("matter-js:", ...arguments);
                                    }
                                };
                                f.warnOnce = function() {
                                    const l = Array.prototype.slice.call(arguments).join(" ");
                                    if (!f._warnedOnce[l]) {
                                        f.warn(l);
                                        f._warnedOnce[l] = true;
                                    }
                                };
                                f.deprecated = function(l, s, r) {
                                    l[s] = f.chain(function() {
                                        f.warnOnce("🔅 deprecated 🔅", r);
                                    }, l[s]);
                                };
                                f.nextId = function() {
                                    return f._nextId++;
                                };
                                f.indexOf = function(l, s) {
                                    if (l.indexOf) {
                                        return l.indexOf(s);
                                    }
                                    for(let r = 0; r < l.length; r++){
                                        if (l[r] === s) {
                                            return r;
                                        }
                                    }
                                    return -1;
                                };
                                f.map = function(l, s) {
                                    if (l.map) {
                                        return l.map(s);
                                    }
                                    const r = [];
                                    for(let d = 0; d < l.length; d += 1){
                                        r.push(s(l[d]));
                                    }
                                    return r;
                                };
                                f.topologicalSort = function(l) {
                                    const s = [];
                                    const r = [];
                                    const d = [];
                                    for(const n in l){
                                        if (!r[n] && !d[n]) {
                                            f._topologicalSort(n, r, d, l, s);
                                        }
                                    }
                                    return s;
                                };
                                f._topologicalSort = function(l, s, r, d, n) {
                                    const c = d[l] || [];
                                    r[l] = true;
                                    for(let o = 0; o < c.length; o += 1){
                                        const t = c[o];
                                        if (!(r[t] || s[t])) {
                                            f._topologicalSort(t, s, r, d, n);
                                        }
                                    }
                                    r[l] = false;
                                    s[l] = true;
                                    n.push(l);
                                };
                                f.chain = function() {
                                    const l = [];
                                    for(let s = 0; s < arguments.length; s += 1){
                                        const r = arguments[s];
                                        if (r._chained) {
                                            l.push.apply(l, r._chained);
                                        } else {
                                            l.push(r);
                                        }
                                    }
                                    const d = function(...args) {
                                        let n;
                                        const c = new Array(args.length);
                                        for(var o = 0, t = args.length; o < t; o++){
                                            c[o] = args[o];
                                        }
                                        for(o = 0; o < l.length; o += 1){
                                            const a = l[o].apply(n, c);
                                            if (typeof a !== "undefined") {
                                                n = a;
                                            }
                                        }
                                        return n;
                                    };
                                    d._chained = l;
                                    return d;
                                };
                                f.chainPathBefore = function(l, s, r) {
                                    return f.set(l, s, f.chain(r, f.get(l, s)));
                                };
                                f.chainPathAfter = function(l, s, r) {
                                    return f.set(l, s, f.chain(f.get(l, s), r));
                                };
                                f.setDecomp = function(l) {
                                    f._decomp = l;
                                };
                                f.getDecomp = function() {
                                    let f__decomp = f._decomp;
                                    try {
                                        if (!f__decomp && typeof window !== "undefined") {
                                            f__decomp = window.decomp;
                                        }
                                        if (!f__decomp && typeof $t !== "undefined") {
                                            f__decomp = $t.decomp;
                                        }
                                    } catch  {
                                        f__decomp = null;
                                    }
                                    return f__decomp;
                                };
                            })();
                        },
                        function(b, T) {
                            const f = {};
                            b.exports = f;
                            (()=>{
                                f.create = function(e) {
                                    const l = {
                                        min: {
                                            x: 0,
                                            y: 0
                                        },
                                        max: {
                                            x: 0,
                                            y: 0
                                        }
                                    };
                                    if (e) {
                                        f.update(l, e);
                                    }
                                    return l;
                                };
                                f.update = function(e, l, s) {
                                    e.min.x = Infinity;
                                    e.max.x = -Infinity;
                                    e.min.y = Infinity;
                                    e.max.y = -Infinity;
                                    for (const d of l){
                                        if (d.x > e.max.x) {
                                            e.max.x = d.x;
                                        }
                                        if (d.x < e.min.x) {
                                            e.min.x = d.x;
                                        }
                                        if (d.y > e.max.y) {
                                            e.max.y = d.y;
                                        }
                                        if (d.y < e.min.y) {
                                            e.min.y = d.y;
                                        }
                                    }
                                    if (s) {
                                        if (s.x > 0) {
                                            e.max.x += s.x;
                                        } else {
                                            e.min.x += s.x;
                                        }
                                        if (s.y > 0) {
                                            e.max.y += s.y;
                                        } else {
                                            e.min.y += s.y;
                                        }
                                    }
                                };
                                f.contains = function(e, l) {
                                    return l.x >= e.min.x && l.x <= e.max.x && l.y >= e.min.y && l.y <= e.max.y;
                                };
                                f.overlaps = function(e, l) {
                                    return e.min.x <= l.max.x && e.max.x >= l.min.x && e.max.y >= l.min.y && e.min.y <= l.max.y;
                                };
                                f.translate = function(e, l) {
                                    e.min.x += l.x;
                                    e.max.x += l.x;
                                    e.min.y += l.y;
                                    e.max.y += l.y;
                                };
                                f.shift = function(e, l) {
                                    const s = e.max.x - e.min.x;
                                    const r = e.max.y - e.min.y;
                                    e.min.x = l.x;
                                    e.max.x = l.x + s;
                                    e.min.y = l.y;
                                    e.max.y = l.y + r;
                                };
                            })();
                        },
                        function(b, T) {
                            const f = {};
                            b.exports = f;
                            (()=>{
                                f.create = function(e, l) {
                                    return {
                                        x: e || 0,
                                        y: l || 0
                                    };
                                };
                                f.clone = function(e) {
                                    return {
                                        x: e.x,
                                        y: e.y
                                    };
                                };
                                f.magnitude = function(e) {
                                    return Math.sqrt(e.x * e.x + e.y * e.y);
                                };
                                f.magnitudeSquared = function(e) {
                                    return e.x * e.x + e.y * e.y;
                                };
                                f.rotate = function(e, l, s) {
                                    const r = Math.cos(l);
                                    const d = Math.sin(l);
                                    if (!s) {
                                        s = {};
                                    }
                                    const n = e.x * r - e.y * d;
                                    s.y = e.x * d + e.y * r;
                                    s.x = n;
                                    return s;
                                };
                                f.rotateAbout = function(e, l, s, r) {
                                    const d = Math.cos(l);
                                    const n = Math.sin(l);
                                    if (!r) {
                                        r = {};
                                    }
                                    const c = s.x + ((e.x - s.x) * d - (e.y - s.y) * n);
                                    r.y = s.y + ((e.x - s.x) * n + (e.y - s.y) * d);
                                    r.x = c;
                                    return r;
                                };
                                f.normalise = function(e) {
                                    const l = f.magnitude(e);
                                    if (l === 0) {
                                        return {
                                            x: 0,
                                            y: 0
                                        };
                                    }
                                    return {
                                        x: e.x / l,
                                        y: e.y / l
                                    };
                                };
                                f.dot = function(e, l) {
                                    return e.x * l.x + e.y * l.y;
                                };
                                f.cross = function(e, l) {
                                    return e.x * l.y - e.y * l.x;
                                };
                                f.cross3 = function(e, l, s) {
                                    return (l.x - e.x) * (s.y - e.y) - (l.y - e.y) * (s.x - e.x);
                                };
                                f.add = function(e, l, s) {
                                    if (!s) {
                                        s = {};
                                    }
                                    s.x = e.x + l.x;
                                    s.y = e.y + l.y;
                                    return s;
                                };
                                f.sub = function(e, l, s) {
                                    if (!s) {
                                        s = {};
                                    }
                                    s.x = e.x - l.x;
                                    s.y = e.y - l.y;
                                    return s;
                                };
                                f.mult = function(e, l) {
                                    return {
                                        x: e.x * l,
                                        y: e.y * l
                                    };
                                };
                                f.div = function(e, l) {
                                    return {
                                        x: e.x / l,
                                        y: e.y / l
                                    };
                                };
                                f.perp = function(e, l) {
                                    l = l === true ? -1 : 1;
                                    return {
                                        x: l * -e.y,
                                        y: l * e.x
                                    };
                                };
                                f.neg = function(e) {
                                    return {
                                        x: -e.x,
                                        y: -e.y
                                    };
                                };
                                f.angle = function(e, l) {
                                    return Math.atan2(l.y - e.y, l.x - e.x);
                                };
                                f._temp = [
                                    f.create(),
                                    f.create(),
                                    f.create(),
                                    f.create(),
                                    f.create(),
                                    f.create()
                                ];
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(2);
                            const s = f(0);
                            (()=>{
                                e.create = function(r, body) {
                                    const n = [];
                                    for(let index = 0; index < r.length; index++){
                                        const o = r[index];
                                        const t = {
                                            x: o.x,
                                            y: o.y,
                                            index,
                                            body,
                                            isInternal: false
                                        };
                                        n.push(t);
                                    }
                                    return n;
                                };
                                e.fromPath = function(r, d) {
                                    const n = /L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig;
                                    const c = [];
                                    r.replace(n, (o, t, a)=>{
                                        c.push({
                                            x: parseFloat(t),
                                            y: parseFloat(a)
                                        });
                                    });
                                    return e.create(c, d);
                                };
                                e.centre = function(r) {
                                    const d = e.area(r, true);
                                    let n = {
                                        x: 0,
                                        y: 0
                                    };
                                    let c;
                                    let o;
                                    let t;
                                    for(let a = 0; a < r.length; a++){
                                        t = (a + 1) % r.length;
                                        c = l.cross(r[a], r[t]);
                                        o = l.mult(l.add(r[a], r[t]), c);
                                        n = l.add(n, o);
                                    }
                                    return l.div(n, 6 * d);
                                };
                                e.mean = function(r) {
                                    const d = {
                                        x: 0,
                                        y: 0
                                    };
                                    for(let n = 0; n < r.length; n++){
                                        d.x += r[n].x;
                                        d.y += r[n].y;
                                    }
                                    return l.div(d, r.length);
                                };
                                e.area = function(r, d) {
                                    let n = 0;
                                    let c = r.length - 1;
                                    for(let o = 0; o < r.length; o++){
                                        n += (r[c].x - r[o].x) * (r[c].y + r[o].y);
                                        c = o;
                                    }
                                    if (d) {
                                        return n / 2;
                                    }
                                    return Math.abs(n) / 2;
                                };
                                e.inertia = function(r, d) {
                                    let n = 0;
                                    let c = 0;
                                    let t;
                                    let a;
                                    for(let o = r, i = 0; i < o.length; i++){
                                        a = (i + 1) % o.length;
                                        t = Math.abs(l.cross(o[a], o[i]));
                                        n += t * (l.dot(o[a], o[a]) + l.dot(o[a], o[i]) + l.dot(o[i], o[i]));
                                        c += t;
                                    }
                                    return d / 6 * (n / c);
                                };
                                e.translate = function(r, d, n) {
                                    n = typeof n !== "undefined" ? n : 1;
                                    const r_length = r.length;
                                    const o = d.x * n;
                                    const t = d.y * n;
                                    let a;
                                    for(a = 0; a < r_length; a++){
                                        r[a].x += o;
                                        r[a].y += t;
                                    }
                                    return r;
                                };
                                e.rotate = function(r, d, n) {
                                    if (d !== 0) {
                                        const c = Math.cos(d);
                                        const o = Math.sin(d);
                                        const { x, y } = n;
                                        const i = r.length;
                                        let u;
                                        let g;
                                        let S;
                                        let M;
                                        for(M = 0; M < i; M++){
                                            u = r[M];
                                            g = u.x - x;
                                            S = u.y - y;
                                            u.x = x + (g * c - S * o);
                                            u.y = y + (g * o + S * c);
                                        }
                                        return r;
                                    }
                                };
                                e.contains = function(r, { x, y }) {
                                    let a;
                                    for(let o = r.length, t = r[o - 1], i = 0; i < o; i++){
                                        a = r[i];
                                        if ((x - t.x) * (a.y - t.y) + (y - t.y) * (t.x - a.x) > 0) {
                                            return false;
                                        }
                                        t = a;
                                    }
                                    return true;
                                };
                                e.scale = function(r, d, n, c) {
                                    if (d === 1 && n === 1) {
                                        return r;
                                    }
                                    c = c || e.centre(r);
                                    let o;
                                    let t;
                                    for(let a = 0; a < r.length; a++){
                                        o = r[a];
                                        t = l.sub(o, c);
                                        r[a].x = c.x + t.x * d;
                                        r[a].y = c.y + t.y * n;
                                    }
                                    return r;
                                };
                                e.chamfer = function(r, d, n, c, o) {
                                    if (typeof d === "number") {
                                        d = [
                                            d
                                        ];
                                    } else {
                                        d = d || [
                                            8
                                        ];
                                    }
                                    n = typeof n !== "undefined" ? n : -1;
                                    c = c || 2;
                                    o = o || 14;
                                    const t = [];
                                    for(let a = 0; a < r.length; a++){
                                        const i = r[a - 1 >= 0 ? a - 1 : r.length - 1];
                                        const u = r[a];
                                        const g = r[(a + 1) % r.length];
                                        const S = d[a < d.length ? a : d.length - 1];
                                        if (S === 0) {
                                            t.push(u);
                                            continue;
                                        }
                                        const M = l.normalise({
                                            x: u.y - i.y,
                                            y: i.x - u.x
                                        });
                                        const A = l.normalise({
                                            x: g.y - u.y,
                                            y: u.x - g.x
                                        });
                                        const v = Math.sqrt(2 * S ** 2);
                                        const m = l.mult(s.clone(M), S);
                                        const x = l.normalise(l.mult(l.add(M, A), 0.5));
                                        const h = l.sub(u, l.mult(x, v));
                                        let w = n;
                                        if (n === -1) {
                                            w = S ** 0.32 * 1.75;
                                        }
                                        w = s.clamp(w, c, o);
                                        if (w % 2 === 1) {
                                            w += 1;
                                        }
                                        const y = Math.acos(l.dot(M, A));
                                        const C = y / w;
                                        for(let k = 0; k < w; k++){
                                            t.push(l.add(l.rotate(m, C * k), h));
                                        }
                                    }
                                    return t;
                                };
                                e.clockwiseSort = function(r) {
                                    const d = e.mean(r);
                                    r.sort((n, c)=>l.angle(d, n) - l.angle(d, c));
                                    return r;
                                };
                                e.isConvex = function(r) {
                                    let d = 0;
                                    const r_length = r.length;
                                    let c;
                                    let o;
                                    let t;
                                    let a;
                                    if (r_length < 3) {
                                        return null;
                                    }
                                    for(c = 0; c < r_length; c++){
                                        o = (c + 1) % r_length;
                                        t = (c + 2) % r_length;
                                        a = (r[o].x - r[c].x) * (r[t].y - r[o].y);
                                        a -= (r[o].y - r[c].y) * (r[t].x - r[o].x);
                                        if (a < 0) {
                                            d |= 1;
                                        } else if (a > 0) {
                                            d |= 2;
                                        }
                                        if (d === 3) {
                                            return false;
                                        }
                                    }
                                    if (d !== 0) {
                                        return true;
                                    }
                                    return null;
                                };
                                e.hull = function(r) {
                                    const d = [];
                                    const n = [];
                                    let c;
                                    let o;
                                    r = r.slice(0);
                                    r.sort((t, a)=>{
                                        const i = t.x - a.x;
                                        if (i !== 0) {
                                            return i;
                                        }
                                        return t.y - a.y;
                                    });
                                    for(o = 0; o < r.length; o += 1){
                                        for(c = r[o]; n.length >= 2 && l.cross3(n[n.length - 2], n[n.length - 1], c) <= 0;){
                                            n.pop();
                                        }
                                        n.push(c);
                                    }
                                    for(o = r.length - 1; o >= 0; o -= 1){
                                        for(c = r[o]; d.length >= 2 && l.cross3(d[d.length - 2], d[d.length - 1], c) <= 0;){
                                            d.pop();
                                        }
                                        d.push(c);
                                    }
                                    d.pop();
                                    n.pop();
                                    return d.concat(n);
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(2);
                            const r = f(7);
                            const d = f(0);
                            const n = f(1);
                            const c = f(11);
                            (()=>{
                                e._timeCorrection = true;
                                e._inertiaScale = 4;
                                e._nextCollidingGroupId = 1;
                                e._nextNonCollidingGroupId = -1;
                                e._nextCategory = 1;
                                e._baseDelta = 1000 / 60;
                                e.create = function(t) {
                                    const a = {
                                        id: d.nextId(),
                                        type: "body",
                                        label: "Body",
                                        parts: [],
                                        plugin: {},
                                        angle: 0,
                                        vertices: l.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),
                                        position: {
                                            x: 0,
                                            y: 0
                                        },
                                        force: {
                                            x: 0,
                                            y: 0
                                        },
                                        torque: 0,
                                        positionImpulse: {
                                            x: 0,
                                            y: 0
                                        },
                                        constraintImpulse: {
                                            x: 0,
                                            y: 0,
                                            angle: 0
                                        },
                                        totalContacts: 0,
                                        speed: 0,
                                        angularSpeed: 0,
                                        velocity: {
                                            x: 0,
                                            y: 0
                                        },
                                        angularVelocity: 0,
                                        isSensor: false,
                                        isStatic: false,
                                        isSleeping: false,
                                        motion: 0,
                                        sleepThreshold: 60,
                                        density: 0.001,
                                        restitution: 0,
                                        friction: 0.1,
                                        frictionStatic: 0.5,
                                        frictionAir: 0.01,
                                        collisionFilter: {
                                            category: 1,
                                            mask: 4294967295,
                                            group: 0
                                        },
                                        slop: 0.05,
                                        timeScale: 1,
                                        render: {
                                            visible: true,
                                            opacity: 1,
                                            strokeStyle: null,
                                            fillStyle: null,
                                            lineWidth: null,
                                            sprite: {
                                                xScale: 1,
                                                yScale: 1,
                                                xOffset: 0,
                                                yOffset: 0
                                            }
                                        },
                                        events: null,
                                        bounds: null,
                                        chamfer: null,
                                        circleRadius: 0,
                                        positionPrev: null,
                                        anglePrev: 0,
                                        parent: null,
                                        axes: null,
                                        area: 0,
                                        mass: 0,
                                        inertia: 0,
                                        deltaTime: 16.666666666666668,
                                        _original: null
                                    };
                                    const i = d.extend(a, t);
                                    o(i, t);
                                    return i;
                                };
                                e.nextGroup = function(t) {
                                    if (t) {
                                        return e._nextNonCollidingGroupId--;
                                    }
                                    return e._nextCollidingGroupId++;
                                };
                                e.nextCategory = function() {
                                    e._nextCategory = e._nextCategory << 1;
                                    return e._nextCategory;
                                };
                                var o = (t, a)=>{
                                    a = a || {};
                                    e.set(t, {
                                        bounds: t.bounds || n.create(t.vertices),
                                        positionPrev: t.positionPrev || s.clone(t.position),
                                        anglePrev: t.anglePrev || t.angle,
                                        vertices: t.vertices,
                                        parts: t.parts || [
                                            t
                                        ],
                                        isStatic: t.isStatic,
                                        isSleeping: t.isSleeping,
                                        parent: t.parent || t
                                    });
                                    l.rotate(t.vertices, t.angle, t.position);
                                    c.rotate(t.axes, t.angle);
                                    n.update(t.bounds, t.vertices, t.velocity);
                                    e.set(t, {
                                        axes: a.axes || t.axes,
                                        area: a.area || t.area,
                                        mass: a.mass || t.mass,
                                        inertia: a.inertia || t.inertia
                                    });
                                    const i = t.isStatic ? "#14151f" : d.choose([
                                        "#f19648",
                                        "#f5d259",
                                        "#f55a3c",
                                        "#063e7b",
                                        "#ececd1"
                                    ]);
                                    const u = t.isStatic ? "#555" : "#ccc";
                                    const g = t.isStatic && t.render.fillStyle === null ? 1 : 0;
                                    t.render.fillStyle = t.render.fillStyle || i;
                                    t.render.strokeStyle = t.render.strokeStyle || u;
                                    t.render.lineWidth = t.render.lineWidth || g;
                                    t.render.sprite.xOffset += -(t.bounds.min.x - t.position.x) / (t.bounds.max.x - t.bounds.min.x);
                                    t.render.sprite.yOffset += -(t.bounds.min.y - t.position.y) / (t.bounds.max.y - t.bounds.min.y);
                                };
                                e.set = function(t, a, i) {
                                    let u;
                                    if (typeof a === "string") {
                                        u = a;
                                        a = {};
                                        a[u] = i;
                                    }
                                    for(u in a){
                                        if (Object.prototype.hasOwnProperty.call(a, u)) {
                                            i = a[u];
                                            switch(u){
                                                case "isStatic":
                                                    e.setStatic(t, i);
                                                    break;
                                                case "isSleeping":
                                                    r.set(t, i);
                                                    break;
                                                case "mass":
                                                    e.setMass(t, i);
                                                    break;
                                                case "density":
                                                    e.setDensity(t, i);
                                                    break;
                                                case "inertia":
                                                    e.setInertia(t, i);
                                                    break;
                                                case "vertices":
                                                    e.setVertices(t, i);
                                                    break;
                                                case "position":
                                                    e.setPosition(t, i);
                                                    break;
                                                case "angle":
                                                    e.setAngle(t, i);
                                                    break;
                                                case "velocity":
                                                    e.setVelocity(t, i);
                                                    break;
                                                case "angularVelocity":
                                                    e.setAngularVelocity(t, i);
                                                    break;
                                                case "speed":
                                                    e.setSpeed(t, i);
                                                    break;
                                                case "angularSpeed":
                                                    e.setAngularSpeed(t, i);
                                                    break;
                                                case "parts":
                                                    e.setParts(t, i);
                                                    break;
                                                case "centre":
                                                    e.setCentre(t, i);
                                                    break;
                                                default:
                                                    t[u] = i;
                                            }
                                        }
                                    }
                                };
                                e.setStatic = function(t, a) {
                                    for(let i = 0; i < t.parts.length; i++){
                                        const part = t.parts[i];
                                        if (a) {
                                            if (!part.isStatic) {
                                                part._original = {
                                                    restitution: part.restitution,
                                                    friction: part.friction,
                                                    mass: part.mass,
                                                    inertia: part.inertia,
                                                    density: part.density,
                                                    inverseMass: part.inverseMass,
                                                    inverseInertia: part.inverseInertia
                                                };
                                            }
                                            part.restitution = 0;
                                            part.friction = 1;
                                            part.mass = part.inertia = part.density = Infinity;
                                            part.inverseMass = part.inverseInertia = 0;
                                            part.positionPrev.x = part.position.x;
                                            part.positionPrev.y = part.position.y;
                                            part.anglePrev = part.angle;
                                            part.angularVelocity = 0;
                                            part.speed = 0;
                                            part.angularSpeed = 0;
                                            part.motion = 0;
                                        } else if (part._original) {
                                            part.restitution = part._original.restitution;
                                            part.friction = part._original.friction;
                                            part.mass = part._original.mass;
                                            part.inertia = part._original.inertia;
                                            part.density = part._original.density;
                                            part.inverseMass = part._original.inverseMass;
                                            part.inverseInertia = part._original.inverseInertia;
                                            part._original = null;
                                        }
                                        part.isStatic = a;
                                    }
                                };
                                e.setMass = function(t, a) {
                                    const i = t.inertia / (t.mass / 6);
                                    t.inertia = i * (a / 6);
                                    t.inverseInertia = 1 / t.inertia;
                                    t.mass = a;
                                    t.inverseMass = 1 / t.mass;
                                    t.density = t.mass / t.area;
                                };
                                e.setDensity = function(t, a) {
                                    e.setMass(t, a * t.area);
                                    t.density = a;
                                };
                                e.setInertia = function(t, a) {
                                    t.inertia = a;
                                    t.inverseInertia = 1 / t.inertia;
                                };
                                e.setVertices = function(t, a) {
                                    if (a[0].body === t) {
                                        t.vertices = a;
                                    } else {
                                        t.vertices = l.create(a, t);
                                    }
                                    t.axes = c.fromVertices(t.vertices);
                                    t.area = l.area(t.vertices);
                                    e.setMass(t, t.density * t.area);
                                    const i = l.centre(t.vertices);
                                    l.translate(t.vertices, i, -1);
                                    e.setInertia(t, e._inertiaScale * l.inertia(t.vertices, t.mass));
                                    l.translate(t.vertices, t.position);
                                    n.update(t.bounds, t.vertices, t.velocity);
                                };
                                e.setParts = function(t, a, i) {
                                    let u;
                                    a = a.slice(0);
                                    t.parts.length = 0;
                                    t.parts.push(t);
                                    t.parent = t;
                                    for(u = 0; u < a.length; u++){
                                        const g = a[u];
                                        if (g !== t) {
                                            g.parent = t;
                                            t.parts.push(g);
                                        }
                                    }
                                    if (t.parts.length !== 1) {
                                        i = typeof i !== "undefined" ? i : true;
                                        if (i) {
                                            let S = [];
                                            for(u = 0; u < a.length; u++){
                                                S = S.concat(a[u].vertices);
                                            }
                                            l.clockwiseSort(S);
                                            const M = l.hull(S);
                                            const A = l.centre(M);
                                            e.setVertices(t, M);
                                            l.translate(t.vertices, A);
                                        }
                                        const v = e._totalProperties(t);
                                        t.area = v.area;
                                        t.parent = t;
                                        t.position.x = v.centre.x;
                                        t.position.y = v.centre.y;
                                        t.positionPrev.x = v.centre.x;
                                        t.positionPrev.y = v.centre.y;
                                        e.setMass(t, v.mass);
                                        e.setInertia(t, v.inertia);
                                        e.setPosition(t, v.centre);
                                    }
                                };
                                e.setCentre = function(t, a, i) {
                                    if (i) {
                                        t.positionPrev.x += a.x;
                                        t.positionPrev.y += a.y;
                                        t.position.x += a.x;
                                        t.position.y += a.y;
                                    } else {
                                        t.positionPrev.x = a.x - (t.position.x - t.positionPrev.x);
                                        t.positionPrev.y = a.y - (t.position.y - t.positionPrev.y);
                                        t.position.x = a.x;
                                        t.position.y = a.y;
                                    }
                                };
                                e.setPosition = function(t, a, i) {
                                    const u = s.sub(a, t.position);
                                    if (i) {
                                        t.positionPrev.x = t.position.x;
                                        t.positionPrev.y = t.position.y;
                                        t.velocity.x = u.x;
                                        t.velocity.y = u.y;
                                        t.speed = s.magnitude(u);
                                    } else {
                                        t.positionPrev.x += u.x;
                                        t.positionPrev.y += u.y;
                                    }
                                    for(let g = 0; g < t.parts.length; g++){
                                        const part = t.parts[g];
                                        part.position.x += u.x;
                                        part.position.y += u.y;
                                        l.translate(part.vertices, u);
                                        n.update(part.bounds, part.vertices, t.velocity);
                                    }
                                };
                                e.setAngle = function(t, a, i) {
                                    const u = a - t.angle;
                                    if (i) {
                                        t.anglePrev = t.angle;
                                        t.angularVelocity = u;
                                        t.angularSpeed = Math.abs(u);
                                    } else {
                                        t.anglePrev += u;
                                    }
                                    for(let g = 0; g < t.parts.length; g++){
                                        const part = t.parts[g];
                                        part.angle += u;
                                        l.rotate(part.vertices, u, t.position);
                                        c.rotate(part.axes, u);
                                        n.update(part.bounds, part.vertices, t.velocity);
                                        if (g > 0) {
                                            s.rotateAbout(part.position, u, t.position, part.position);
                                        }
                                    }
                                };
                                e.setVelocity = function(t, a) {
                                    const i = t.deltaTime / e._baseDelta;
                                    t.positionPrev.x = t.position.x - a.x * i;
                                    t.positionPrev.y = t.position.y - a.y * i;
                                    t.velocity.x = (t.position.x - t.positionPrev.x) / i;
                                    t.velocity.y = (t.position.y - t.positionPrev.y) / i;
                                    t.speed = s.magnitude(t.velocity);
                                };
                                e.getVelocity = function(t) {
                                    const a = e._baseDelta / t.deltaTime;
                                    return {
                                        x: (t.position.x - t.positionPrev.x) * a,
                                        y: (t.position.y - t.positionPrev.y) * a
                                    };
                                };
                                e.getSpeed = function(t) {
                                    return s.magnitude(e.getVelocity(t));
                                };
                                e.setSpeed = function(t, a) {
                                    e.setVelocity(t, s.mult(s.normalise(e.getVelocity(t)), a));
                                };
                                e.setAngularVelocity = function(t, a) {
                                    const i = t.deltaTime / e._baseDelta;
                                    t.anglePrev = t.angle - a * i;
                                    t.angularVelocity = (t.angle - t.anglePrev) / i;
                                    t.angularSpeed = Math.abs(t.angularVelocity);
                                };
                                e.getAngularVelocity = function(t) {
                                    return (t.angle - t.anglePrev) * e._baseDelta / t.deltaTime;
                                };
                                e.getAngularSpeed = function(t) {
                                    return Math.abs(e.getAngularVelocity(t));
                                };
                                e.setAngularSpeed = function(t, a) {
                                    e.setAngularVelocity(t, d.sign(e.getAngularVelocity(t)) * a);
                                };
                                e.translate = function(t, a, i) {
                                    e.setPosition(t, s.add(t.position, a), i);
                                };
                                e.rotate = function(t, a, i, u) {
                                    if (!i) {
                                        e.setAngle(t, t.angle + a, u);
                                    } else {
                                        const g = Math.cos(a);
                                        const S = Math.sin(a);
                                        const M = t.position.x - i.x;
                                        const A = t.position.y - i.y;
                                        e.setPosition(t, {
                                            x: i.x + (M * g - A * S),
                                            y: i.y + (M * S + A * g)
                                        }, u);
                                        e.setAngle(t, t.angle + a, u);
                                    }
                                };
                                e.scale = function(t, a, i, u) {
                                    let g = 0;
                                    let S = 0;
                                    u = u || t.position;
                                    for(let M = 0; M < t.parts.length; M++){
                                        const part = t.parts[M];
                                        l.scale(part.vertices, a, i, u);
                                        part.axes = c.fromVertices(part.vertices);
                                        part.area = l.area(part.vertices);
                                        e.setMass(part, t.density * part.area);
                                        l.translate(part.vertices, {
                                            x: -part.position.x,
                                            y: -part.position.y
                                        });
                                        e.setInertia(part, e._inertiaScale * l.inertia(part.vertices, part.mass));
                                        l.translate(part.vertices, {
                                            x: part.position.x,
                                            y: part.position.y
                                        });
                                        if (M > 0) {
                                            g += part.area;
                                            S += part.inertia;
                                        }
                                        part.position.x = u.x + (part.position.x - u.x) * a;
                                        part.position.y = u.y + (part.position.y - u.y) * i;
                                        n.update(part.bounds, part.vertices, t.velocity);
                                    }
                                    if (t.parts.length > 1) {
                                        t.area = g;
                                        if (!t.isStatic) {
                                            e.setMass(t, t.density * g);
                                            e.setInertia(t, S);
                                        }
                                    }
                                    if (t.circleRadius) {
                                        if (a === i) {
                                            t.circleRadius *= a;
                                        } else {
                                            t.circleRadius = null;
                                        }
                                    }
                                };
                                e.update = function(t, a) {
                                    a = (typeof a !== "undefined" ? a : 1000 / 60) * t.timeScale;
                                    const i = a * a;
                                    const u = e._timeCorrection ? a / (t.deltaTime || a) : 1;
                                    const g = 1 - t.frictionAir * (a / d._baseDelta);
                                    const S = (t.position.x - t.positionPrev.x) * u;
                                    const M = (t.position.y - t.positionPrev.y) * u;
                                    t.velocity.x = S * g + t.force.x / t.mass * i;
                                    t.velocity.y = M * g + t.force.y / t.mass * i;
                                    t.positionPrev.x = t.position.x;
                                    t.positionPrev.y = t.position.y;
                                    t.position.x += t.velocity.x;
                                    t.position.y += t.velocity.y;
                                    t.deltaTime = a;
                                    t.angularVelocity = (t.angle - t.anglePrev) * g * u + t.torque / t.inertia * i;
                                    t.anglePrev = t.angle;
                                    t.angle += t.angularVelocity;
                                    for(let A = 0; A < t.parts.length; A++){
                                        const part = t.parts[A];
                                        l.translate(part.vertices, t.velocity);
                                        if (A > 0) {
                                            part.position.x += t.velocity.x;
                                            part.position.y += t.velocity.y;
                                        }
                                        if (t.angularVelocity !== 0) {
                                            l.rotate(part.vertices, t.angularVelocity, t.position);
                                            c.rotate(part.axes, t.angularVelocity);
                                            if (A > 0) {
                                                s.rotateAbout(part.position, t.angularVelocity, t.position, part.position);
                                            }
                                        }
                                        n.update(part.bounds, part.vertices, t.velocity);
                                    }
                                };
                                e.updateVelocities = function(t) {
                                    const a = e._baseDelta / t.deltaTime;
                                    const t_velocity = t.velocity;
                                    t_velocity.x = (t.position.x - t.positionPrev.x) * a;
                                    t_velocity.y = (t.position.y - t.positionPrev.y) * a;
                                    t.speed = Math.sqrt(t_velocity.x * t_velocity.x + t_velocity.y * t_velocity.y);
                                    t.angularVelocity = (t.angle - t.anglePrev) * a;
                                    t.angularSpeed = Math.abs(t.angularVelocity);
                                };
                                e.applyForce = function(t, a, i) {
                                    const u = {
                                        x: a.x - t.position.x,
                                        y: a.y - t.position.y
                                    };
                                    t.force.x += i.x;
                                    t.force.y += i.y;
                                    t.torque += u.x * i.y - u.y * i.x;
                                };
                                e._totalProperties = function(t) {
                                    const a = {
                                        mass: 0,
                                        area: 0,
                                        inertia: 0,
                                        centre: {
                                            x: 0,
                                            y: 0
                                        }
                                    };
                                    for(let i = t.parts.length === 1 ? 0 : 1; i < t.parts.length; i++){
                                        const part = t.parts[i];
                                        const g = part.mass !== Infinity ? part.mass : 1;
                                        a.mass += g;
                                        a.area += part.area;
                                        a.inertia += part.inertia;
                                        a.centre = s.add(a.centre, s.mult(part.position, g));
                                    }
                                    a.centre = s.div(a.centre, a.mass);
                                    return a;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(0);
                            (()=>{
                                e.on = function(s, r, d) {
                                    let c;
                                    for(let n = r.split(" "), o = 0; o < n.length; o++){
                                        c = n[o];
                                        s.events = s.events || {};
                                        s.events[c] = s.events[c] || [];
                                        s.events[c].push(d);
                                    }
                                    return d;
                                };
                                e.off = function(s, r, d) {
                                    if (!r) {
                                        s.events = {};
                                        return;
                                    }
                                    if (typeof r === "function") {
                                        d = r;
                                        r = l.keys(s.events).join(" ");
                                    }
                                    for(let n = r.split(" "), c = 0; c < n.length; c++){
                                        const o = s.events[n[c]];
                                        const t = [];
                                        if (d && o) {
                                            for(let a = 0; a < o.length; a++){
                                                if (o[a] !== d) {
                                                    t.push(o[a]);
                                                }
                                            }
                                        }
                                        s.events[n[c]] = t;
                                    }
                                };
                                e.trigger = function(s, r, d) {
                                    let n;
                                    let c;
                                    let o;
                                    let t;
                                    const s_events = s.events;
                                    if (s_events && l.keys(s_events).length > 0) {
                                        if (!d) {
                                            d = {};
                                        }
                                        n = r.split(" ");
                                        for(let i = 0; i < n.length; i++){
                                            c = n[i];
                                            o = s_events[c];
                                            if (o) {
                                                t = l.clone(d, false);
                                                t.name = c;
                                                t.source = s;
                                                for(let u = 0; u < o.length; u++){
                                                    o[u].apply(s, [
                                                        t
                                                    ]);
                                                }
                                            }
                                        }
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(5);
                            const s = f(0);
                            const r = f(1);
                            const d = f(4);
                            (()=>{
                                e.create = function(n) {
                                    return s.extend({
                                        id: s.nextId(),
                                        type: "composite",
                                        parent: null,
                                        isModified: false,
                                        bodies: [],
                                        constraints: [],
                                        composites: [],
                                        label: "Composite",
                                        plugin: {},
                                        cache: {
                                            allBodies: null,
                                            allConstraints: null,
                                            allComposites: null
                                        }
                                    }, n);
                                };
                                e.setModified = function(n, c, o, t) {
                                    n.isModified = c;
                                    if (c && n.cache) {
                                        n.cache.allBodies = null;
                                        n.cache.allConstraints = null;
                                        n.cache.allComposites = null;
                                    }
                                    if (o && n.parent) {
                                        e.setModified(n.parent, c, o, t);
                                    }
                                    if (t) {
                                        for(let a = 0; a < n.composites.length; a++){
                                            const composite = n.composites[a];
                                            e.setModified(composite, c, o, t);
                                        }
                                    }
                                };
                                e.add = function(n, c) {
                                    const o = [].concat(c);
                                    l.trigger(n, "beforeAdd", {
                                        object: c
                                    });
                                    for (const a of o){
                                        switch(a.type){
                                            case "body":
                                                if (a.parent !== a) {
                                                    s.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");
                                                    break;
                                                }
                                                e.addBody(n, a);
                                                break;
                                            case "constraint":
                                                e.addConstraint(n, a);
                                                break;
                                            case "composite":
                                                e.addComposite(n, a);
                                                break;
                                            case "mouseConstraint":
                                                e.addConstraint(n, a.constraint);
                                                break;
                                        }
                                    }
                                    l.trigger(n, "afterAdd", {
                                        object: c
                                    });
                                    return n;
                                };
                                e.remove = function(n, c, o) {
                                    const t = [].concat(c);
                                    l.trigger(n, "beforeRemove", {
                                        object: c
                                    });
                                    for (const i of t){
                                        switch(i.type){
                                            case "body":
                                                e.removeBody(n, i, o);
                                                break;
                                            case "constraint":
                                                e.removeConstraint(n, i, o);
                                                break;
                                            case "composite":
                                                e.removeComposite(n, i, o);
                                                break;
                                            case "mouseConstraint":
                                                e.removeConstraint(n, i.constraint);
                                                break;
                                        }
                                    }
                                    l.trigger(n, "afterRemove", {
                                        object: c
                                    });
                                    return n;
                                };
                                e.addComposite = function(n, c) {
                                    n.composites.push(c);
                                    c.parent = n;
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.removeComposite = function(n, c, o) {
                                    const t = s.indexOf(n.composites, c);
                                    if (t !== -1) {
                                        const a = e.allBodies(c);
                                        e.removeCompositeAt(n, t);
                                        for(var i = 0; i < a.length; i++){
                                            a[i].sleepCounter = 0;
                                        }
                                    }
                                    if (o) {
                                        for(var i = 0; i < n.composites.length; i++){
                                            e.removeComposite(n.composites[i], c, true);
                                        }
                                    }
                                    return n;
                                };
                                e.removeCompositeAt = function(n, c) {
                                    n.composites.splice(c, 1);
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.addBody = function(n, c) {
                                    n.bodies.push(c);
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.removeBody = function(n, c, o) {
                                    const t = s.indexOf(n.bodies, c);
                                    if (t !== -1) {
                                        e.removeBodyAt(n, t);
                                        c.sleepCounter = 0;
                                    }
                                    if (o) {
                                        for(let a = 0; a < n.composites.length; a++){
                                            e.removeBody(n.composites[a], c, true);
                                        }
                                    }
                                    return n;
                                };
                                e.removeBodyAt = function(n, c) {
                                    n.bodies.splice(c, 1);
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.addConstraint = function(n, c) {
                                    n.constraints.push(c);
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.removeConstraint = function(n, c, o) {
                                    const t = s.indexOf(n.constraints, c);
                                    if (t !== -1) {
                                        e.removeConstraintAt(n, t);
                                    }
                                    if (o) {
                                        for(let a = 0; a < n.composites.length; a++){
                                            e.removeConstraint(n.composites[a], c, true);
                                        }
                                    }
                                    return n;
                                };
                                e.removeConstraintAt = function(n, c) {
                                    n.constraints.splice(c, 1);
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.clear = function(n, c, o) {
                                    if (o) {
                                        for(let t = 0; t < n.composites.length; t++){
                                            e.clear(n.composites[t], c, true);
                                        }
                                    }
                                    if (c) {
                                        n.bodies = n.bodies.filter((a)=>a.isStatic);
                                    } else {
                                        n.bodies.length = 0;
                                    }
                                    n.constraints.length = 0;
                                    n.composites.length = 0;
                                    e.setModified(n, true, true, false);
                                    return n;
                                };
                                e.allBodies = function(n) {
                                    if (n.cache && n.cache.allBodies) {
                                        return n.cache.allBodies;
                                    }
                                    let c = [].concat(n.bodies);
                                    for(let o = 0; o < n.composites.length; o++){
                                        c = c.concat(e.allBodies(n.composites[o]));
                                    }
                                    if (n.cache) {
                                        n.cache.allBodies = c;
                                    }
                                    return c;
                                };
                                e.allConstraints = function(n) {
                                    if (n.cache && n.cache.allConstraints) {
                                        return n.cache.allConstraints;
                                    }
                                    let c = [].concat(n.constraints);
                                    for(let o = 0; o < n.composites.length; o++){
                                        c = c.concat(e.allConstraints(n.composites[o]));
                                    }
                                    if (n.cache) {
                                        n.cache.allConstraints = c;
                                    }
                                    return c;
                                };
                                e.allComposites = function(n) {
                                    if (n.cache && n.cache.allComposites) {
                                        return n.cache.allComposites;
                                    }
                                    let c = [].concat(n.composites);
                                    for(let o = 0; o < n.composites.length; o++){
                                        c = c.concat(e.allComposites(n.composites[o]));
                                    }
                                    if (n.cache) {
                                        n.cache.allComposites = c;
                                    }
                                    return c;
                                };
                                e.get = function(n, c, o) {
                                    let t;
                                    let a;
                                    switch(o){
                                        case "body":
                                            t = e.allBodies(n);
                                            break;
                                        case "constraint":
                                            t = e.allConstraints(n);
                                            break;
                                        case "composite":
                                            t = e.allComposites(n).concat(n);
                                            break;
                                    }
                                    if (t) {
                                        a = t.filter((i)=>i.id.toString() === c.toString());
                                        if (a.length === 0) {
                                            return null;
                                        }
                                        return a[0];
                                    }
                                    return null;
                                };
                                e.move = function(n, c, o) {
                                    e.remove(n, c);
                                    e.add(o, c);
                                    return n;
                                };
                                e.rebase = function(n) {
                                    for(let c = e.allBodies(n).concat(e.allConstraints(n)).concat(e.allComposites(n)), o = 0; o < c.length; o++){
                                        c[o].id = s.nextId();
                                    }
                                    return n;
                                };
                                e.translate = function(n, c, o) {
                                    for(let t = o ? e.allBodies(n) : n.bodies, a = 0; a < t.length; a++){
                                        d.translate(t[a], c);
                                    }
                                    return n;
                                };
                                e.rotate = function(n, c, o, t) {
                                    const a = Math.cos(c);
                                    const i = Math.sin(c);
                                    for(let u = t ? e.allBodies(n) : n.bodies, g = 0; g < u.length; g++){
                                        const S = u[g];
                                        const M = S.position.x - o.x;
                                        const A = S.position.y - o.y;
                                        d.setPosition(S, {
                                            x: o.x + (M * a - A * i),
                                            y: o.y + (M * i + A * a)
                                        });
                                        d.rotate(S, c);
                                    }
                                    return n;
                                };
                                e.scale = function(n, c, o, t, a) {
                                    for(let i = a ? e.allBodies(n) : n.bodies, u = 0; u < i.length; u++){
                                        const g = i[u];
                                        const S = g.position.x - t.x;
                                        const M = g.position.y - t.y;
                                        d.setPosition(g, {
                                            x: t.x + S * c,
                                            y: t.y + M * o
                                        });
                                        d.scale(g, c, o);
                                    }
                                    return n;
                                };
                                e.bounds = function(n) {
                                    const o = [];
                                    for(let c = e.allBodies(n), t = 0; t < c.length; t += 1){
                                        const a = c[t];
                                        o.push(a.bounds.min, a.bounds.max);
                                    }
                                    return r.create(o);
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(4);
                            const s = f(5);
                            const r = f(0);
                            (()=>{
                                e._motionWakeThreshold = 0.18;
                                e._motionSleepThreshold = 0.08;
                                e._minBias = 0.9;
                                e.update = function(d, n) {
                                    const c = n / r._baseDelta;
                                    const e__motionSleepThreshold = e._motionSleepThreshold;
                                    for (const a of d){
                                        const i = l.getSpeed(a);
                                        const u = l.getAngularSpeed(a);
                                        const g = i * i + u * u;
                                        if (a.force.x !== 0 || a.force.y !== 0) {
                                            e.set(a, false);
                                            continue;
                                        }
                                        const S = Math.min(a.motion, g);
                                        const M = Math.max(a.motion, g);
                                        a.motion = e._minBias * S + (1 - e._minBias) * M;
                                        if (a.sleepThreshold > 0 && a.motion < e__motionSleepThreshold) {
                                            a.sleepCounter += 1;
                                            if (a.sleepCounter >= a.sleepThreshold / c) {
                                                e.set(a, true);
                                            }
                                        } else if (a.sleepCounter > 0) {
                                            a.sleepCounter -= 1;
                                        }
                                    }
                                };
                                e.afterCollisions = function(d) {
                                    const e__motionSleepThreshold = e._motionSleepThreshold;
                                    for (const o of d){
                                        if (o.isActive) {
                                            const t = o.collision;
                                            const a = t.bodyA.parent;
                                            const i = t.bodyB.parent;
                                            if (!(a.isSleeping && i.isSleeping || a.isStatic || i.isStatic) && (a.isSleeping || i.isSleeping)) {
                                                const u = a.isSleeping && !a.isStatic ? a : i;
                                                const g = u === a ? i : a;
                                                if (!u.isStatic && g.motion > e__motionSleepThreshold) {
                                                    e.set(u, false);
                                                }
                                            }
                                        }
                                    }
                                };
                                e.set = function(d, n) {
                                    const d_isSleeping = d.isSleeping;
                                    if (n) {
                                        d.isSleeping = true;
                                        d.sleepCounter = d.sleepThreshold;
                                        d.positionImpulse.x = 0;
                                        d.positionImpulse.y = 0;
                                        d.positionPrev.x = d.position.x;
                                        d.positionPrev.y = d.position.y;
                                        d.anglePrev = d.angle;
                                        d.speed = 0;
                                        d.angularSpeed = 0;
                                        d.motion = 0;
                                        if (!d_isSleeping) {
                                            s.trigger(d, "sleepStart");
                                        }
                                    } else {
                                        d.isSleeping = false;
                                        d.sleepCounter = 0;
                                        if (d_isSleeping) {
                                            s.trigger(d, "sleepEnd");
                                        }
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(9);
                            (()=>{
                                const r = [];
                                const d = {
                                    overlap: 0,
                                    axis: null
                                };
                                const n = {
                                    overlap: 0,
                                    axis: null
                                };
                                e.create = function(c, o) {
                                    return {
                                        pair: null,
                                        collided: false,
                                        bodyA: c,
                                        bodyB: o,
                                        parentA: c.parent,
                                        parentB: o.parent,
                                        depth: 0,
                                        normal: {
                                            x: 0,
                                            y: 0
                                        },
                                        tangent: {
                                            x: 0,
                                            y: 0
                                        },
                                        penetration: {
                                            x: 0,
                                            y: 0
                                        },
                                        supports: [
                                            null,
                                            null
                                        ],
                                        supportCount: 0
                                    };
                                };
                                e.collides = function(c, o, t) {
                                    e._overlapAxes(d, c.vertices, o.vertices, c.axes);
                                    if (d.overlap <= 0 || (e._overlapAxes(n, o.vertices, c.vertices, o.axes), n.overlap <= 0)) {
                                        return null;
                                    }
                                    const a = t && t.table[s.id(c, o)];
                                    let i;
                                    if (a) {
                                        i = a.collision;
                                    } else {
                                        i = e.create(c, o);
                                        i.collided = true;
                                        i.bodyA = c.id < o.id ? c : o;
                                        i.bodyB = c.id < o.id ? o : c;
                                        i.parentA = i.bodyA.parent;
                                        i.parentB = i.bodyB.parent;
                                    }
                                    c = i.bodyA;
                                    o = i.bodyB;
                                    let u;
                                    if (d.overlap < n.overlap) {
                                        u = d;
                                    } else {
                                        u = n;
                                    }
                                    const { normal, tangent, penetration, supports } = i;
                                    const { overlap, axis } = u;
                                    let axis_x = axis.x;
                                    let axis_y = axis.y;
                                    const w = o.position.x - c.position.x;
                                    const y = o.position.y - c.position.y;
                                    if (axis_x * w + axis_y * y >= 0) {
                                        axis_x = -axis_x;
                                        axis_y = -axis_y;
                                    }
                                    normal.x = axis_x;
                                    normal.y = axis_y;
                                    tangent.x = -axis_y;
                                    tangent.y = axis_x;
                                    penetration.x = axis_x * overlap;
                                    penetration.y = axis_y * overlap;
                                    i.depth = overlap;
                                    const C = e._findSupports(c, o, normal, 1);
                                    let k = 0;
                                    if (l.contains(c.vertices, C[0])) {
                                        supports[k++] = C[0];
                                    }
                                    if (l.contains(c.vertices, C[1])) {
                                        supports[k++] = C[1];
                                    }
                                    if (k < 2) {
                                        const L = e._findSupports(o, c, normal, -1);
                                        if (l.contains(o.vertices, L[0])) {
                                            supports[k++] = L[0];
                                        }
                                        if (k < 2 && l.contains(o.vertices, L[1])) {
                                            supports[k++] = L[1];
                                        }
                                    }
                                    if (k === 0) {
                                        supports[k++] = C[0];
                                    }
                                    i.supportCount = k;
                                    return i;
                                };
                                e._overlapAxes = function(c, o, t, a) {
                                    const o_length = o.length;
                                    const t_length = t.length;
                                    const g = o[0].x;
                                    const S = o[0].y;
                                    const M = t[0].x;
                                    const A = t[0].y;
                                    const a_length = a.length;
                                    let Number_MAX_VALUE = Number.MAX_VALUE;
                                    let x = 0;
                                    let h;
                                    let w;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    for(k = 0; k < a_length; k++){
                                        const $ = a[k];
                                        const { x: x_1, y: y_1 } = $;
                                        let E = g * x_1 + S * y_1;
                                        let H = M * x_1 + A * y_1;
                                        let U = E;
                                        let z = H;
                                        for(L = 1; L < o_length; L += 1){
                                            C = o[L].x * x_1 + o[L].y * y_1;
                                            if (C > U) {
                                                U = C;
                                            } else if (C < E) {
                                                E = C;
                                            }
                                        }
                                        for(L = 1; L < t_length; L += 1){
                                            C = t[L].x * x_1 + t[L].y * y_1;
                                            if (C > z) {
                                                z = C;
                                            } else if (C < H) {
                                                H = C;
                                            }
                                        }
                                        w = U - H;
                                        y = z - E;
                                        h = w < y ? w : y;
                                        if (h < Number_MAX_VALUE && (Number_MAX_VALUE = h, x = k, h <= 0)) {
                                            break;
                                        }
                                    }
                                    c.axis = a[x];
                                    c.overlap = Number_MAX_VALUE;
                                };
                                e._findSupports = function(c, { vertices }, t, a) {
                                    const vertices_length = vertices.length;
                                    const g = c.position.x;
                                    const S = c.position.y;
                                    const M = t.x * a;
                                    const A = t.y * a;
                                    let v = vertices[0];
                                    let m = v;
                                    let x = M * (g - m.x) + A * (S - m.y);
                                    let h;
                                    let w;
                                    let y;
                                    for(y = 1; y < vertices_length; y += 1){
                                        m = vertices[y];
                                        w = M * (g - m.x) + A * (S - m.y);
                                        if (w < x) {
                                            x = w;
                                            v = m;
                                        }
                                    }
                                    h = vertices[(vertices_length + v.index - 1) % vertices_length];
                                    x = M * (g - h.x) + A * (S - h.y);
                                    m = vertices[(v.index + 1) % vertices_length];
                                    if (M * (g - m.x) + A * (S - m.y) < x) {
                                        r[0] = v;
                                        r[1] = m;
                                        return r;
                                    }
                                    r[0] = v;
                                    r[1] = h;
                                    return r;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(16);
                            (()=>{
                                e.create = function(collision, r) {
                                    const { bodyA, bodyB } = collision;
                                    const c = {
                                        id: e.id(bodyA, bodyB),
                                        bodyA,
                                        bodyB,
                                        collision,
                                        contacts: [
                                            l.create(),
                                            l.create()
                                        ],
                                        contactCount: 0,
                                        separation: 0,
                                        isActive: true,
                                        isSensor: bodyA.isSensor || bodyB.isSensor,
                                        timeCreated: r,
                                        timeUpdated: r,
                                        inverseMass: 0,
                                        friction: 0,
                                        frictionStatic: 0,
                                        restitution: 0,
                                        slop: 0
                                    };
                                    e.update(c, collision, r);
                                    return c;
                                };
                                e.update = function(s, r, d) {
                                    const { supports, supportCount } = r;
                                    const s_contacts = s.contacts;
                                    const { parentA, parentB } = r;
                                    s.isActive = true;
                                    s.timeUpdated = d;
                                    s.collision = r;
                                    s.separation = r.depth;
                                    s.inverseMass = parentA.inverseMass + parentB.inverseMass;
                                    s.friction = parentA.friction < parentB.friction ? parentA.friction : parentB.friction;
                                    s.frictionStatic = parentA.frictionStatic > parentB.frictionStatic ? parentA.frictionStatic : parentB.frictionStatic;
                                    s.restitution = parentA.restitution > parentB.restitution ? parentA.restitution : parentB.restitution;
                                    s.slop = parentA.slop > parentB.slop ? parentA.slop : parentB.slop;
                                    s.contactCount = supportCount;
                                    r.pair = s;
                                    const i = supports[0];
                                    let u = s_contacts[0];
                                    const g = supports[1];
                                    let S = s_contacts[1];
                                    if (S.vertex === i || u.vertex === g) {
                                        s_contacts[1] = u;
                                        s_contacts[0] = u = S;
                                        S = s_contacts[1];
                                    }
                                    u.vertex = i;
                                    S.vertex = g;
                                };
                                e.setActive = function(s, r, d) {
                                    if (r) {
                                        s.isActive = true;
                                        s.timeUpdated = d;
                                    } else {
                                        s.isActive = false;
                                        s.contactCount = 0;
                                    }
                                };
                                e.id = function(s, r) {
                                    if (s.id < r.id) {
                                        return `${s.id.toString(36)}:${r.id.toString(36)}`;
                                    }
                                    return `${r.id.toString(36)}:${s.id.toString(36)}`;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(2);
                            const r = f(7);
                            const d = f(1);
                            const n = f(11);
                            const c = f(0);
                            (()=>{
                                e._warming = 0.4;
                                e._torqueDampen = 1;
                                e._minLength = 0.000001;
                                e.create = function(o) {
                                    const t = o;
                                    if (t.bodyA && !t.pointA) {
                                        t.pointA = {
                                            x: 0,
                                            y: 0
                                        };
                                    }
                                    if (t.bodyB && !t.pointB) {
                                        t.pointB = {
                                            x: 0,
                                            y: 0
                                        };
                                    }
                                    const a = t.bodyA ? s.add(t.bodyA.position, t.pointA) : t.pointA;
                                    const i = t.bodyB ? s.add(t.bodyB.position, t.pointB) : t.pointB;
                                    const u = s.magnitude(s.sub(a, i));
                                    t.length = typeof t.length !== "undefined" ? t.length : u;
                                    t.id = t.id || c.nextId();
                                    t.label = t.label || "Constraint";
                                    t.type = "constraint";
                                    t.stiffness = t.stiffness || (t.length > 0 ? 1 : 0.7);
                                    t.damping = t.damping || 0;
                                    t.angularStiffness = t.angularStiffness || 0;
                                    t.angleA = t.bodyA ? t.bodyA.angle : t.angleA;
                                    t.angleB = t.bodyB ? t.bodyB.angle : t.angleB;
                                    t.plugin = {};
                                    const g = {
                                        visible: true,
                                        lineWidth: 2,
                                        strokeStyle: "#ffffff",
                                        type: "line",
                                        anchors: true
                                    };
                                    if (t.length === 0 && t.stiffness > 0.1) {
                                        g.type = "pin";
                                        g.anchors = false;
                                    } else if (t.stiffness < 0.9) {
                                        g.type = "spring";
                                    }
                                    t.render = c.extend(g, t.render);
                                    return t;
                                };
                                e.preSolveAll = function(o) {
                                    for(let t = 0; t < o.length; t += 1){
                                        const a = o[t];
                                        const i = a.constraintImpulse;
                                        if (!(a.isStatic || i.x === 0 && i.y === 0 && i.angle === 0)) {
                                            a.position.x += i.x;
                                            a.position.y += i.y;
                                            a.angle += i.angle;
                                        }
                                    }
                                };
                                e.solveAll = function(o, t) {
                                    const a = c.clamp(t / c._baseDelta, 0, 1);
                                    for(var i = 0; i < o.length; i += 1){
                                        var u = o[i];
                                        var g = !u.bodyA || u.bodyA && u.bodyA.isStatic;
                                        var S = !u.bodyB || u.bodyB && u.bodyB.isStatic;
                                        if (g || S) {
                                            e.solve(o[i], a);
                                        }
                                    }
                                    for(i = 0; i < o.length; i += 1){
                                        u = o[i];
                                        g = !u.bodyA || u.bodyA && u.bodyA.isStatic;
                                        S = !u.bodyB || u.bodyB && u.bodyB.isStatic;
                                        if (!g && !S) {
                                            e.solve(o[i], a);
                                        }
                                    }
                                };
                                e.solve = function(o, t) {
                                    const { bodyA, bodyB, pointA, pointB } = o;
                                    if (!(!bodyA && !bodyB)) {
                                        if (bodyA && !bodyA.isStatic) {
                                            s.rotate(pointA, bodyA.angle - o.angleA, pointA);
                                            o.angleA = bodyA.angle;
                                        }
                                        if (bodyB && !bodyB.isStatic) {
                                            s.rotate(pointB, bodyB.angle - o.angleB, pointB);
                                            o.angleB = bodyB.angle;
                                        }
                                        let S = pointA;
                                        let M = pointB;
                                        if (bodyA) {
                                            S = s.add(bodyA.position, pointA);
                                        }
                                        if (bodyB) {
                                            M = s.add(bodyB.position, pointB);
                                        }
                                        if (!(!S || !M)) {
                                            const A = s.sub(S, M);
                                            let v = s.magnitude(A);
                                            if (v < e._minLength) {
                                                v = e._minLength;
                                            }
                                            const m = (v - o.length) / v;
                                            const x = o.stiffness >= 1 || o.length === 0;
                                            const h = x ? o.stiffness * t : o.stiffness * t * t;
                                            const w = o.damping * t;
                                            const y = s.mult(A, m * h);
                                            const C = (bodyA ? bodyA.inverseMass : 0) + (bodyB ? bodyB.inverseMass : 0);
                                            const k = (bodyA ? bodyA.inverseInertia : 0) + (bodyB ? bodyB.inverseInertia : 0);
                                            const L = C + k;
                                            let $;
                                            let B;
                                            let R;
                                            let E;
                                            let H;
                                            if (w > 0) {
                                                const U = s.create();
                                                R = s.div(A, v);
                                                H = s.sub(bodyB && s.sub(bodyB.position, bodyB.positionPrev) || U, bodyA && s.sub(bodyA.position, bodyA.positionPrev) || U);
                                                E = s.dot(R, H);
                                            }
                                            if (bodyA && !bodyA.isStatic) {
                                                B = bodyA.inverseMass / C;
                                                bodyA.constraintImpulse.x -= y.x * B;
                                                bodyA.constraintImpulse.y -= y.y * B;
                                                bodyA.position.x -= y.x * B;
                                                bodyA.position.y -= y.y * B;
                                                if (w > 0) {
                                                    bodyA.positionPrev.x -= w * R.x * E * B;
                                                    bodyA.positionPrev.y -= w * R.y * E * B;
                                                }
                                                $ = s.cross(pointA, y) / L * e._torqueDampen * bodyA.inverseInertia * (1 - o.angularStiffness);
                                                bodyA.constraintImpulse.angle -= $;
                                                bodyA.angle -= $;
                                            }
                                            if (bodyB && !bodyB.isStatic) {
                                                B = bodyB.inverseMass / C;
                                                bodyB.constraintImpulse.x += y.x * B;
                                                bodyB.constraintImpulse.y += y.y * B;
                                                bodyB.position.x += y.x * B;
                                                bodyB.position.y += y.y * B;
                                                if (w > 0) {
                                                    bodyB.positionPrev.x += w * R.x * E * B;
                                                    bodyB.positionPrev.y += w * R.y * E * B;
                                                }
                                                $ = s.cross(pointB, y) / L * e._torqueDampen * bodyB.inverseInertia * (1 - o.angularStiffness);
                                                bodyB.constraintImpulse.angle += $;
                                                bodyB.angle += $;
                                            }
                                        }
                                    }
                                };
                                e.postSolveAll = function(o) {
                                    for (const a of o){
                                        const i = a.constraintImpulse;
                                        if (!(a.isStatic || i.x === 0 && i.y === 0 && i.angle === 0)) {
                                            r.set(a, false);
                                            for(let u = 0; u < a.parts.length; u++){
                                                const part = a.parts[u];
                                                l.translate(part.vertices, i);
                                                if (u > 0) {
                                                    part.position.x += i.x;
                                                    part.position.y += i.y;
                                                }
                                                if (i.angle !== 0) {
                                                    l.rotate(part.vertices, i.angle, a.position);
                                                    n.rotate(part.axes, i.angle);
                                                    if (u > 0) {
                                                        s.rotateAbout(part.position, i.angle, a.position, part.position);
                                                    }
                                                }
                                                d.update(part.bounds, part.vertices, a.velocity);
                                            }
                                            i.angle *= e._warming;
                                            i.x *= e._warming;
                                            i.y *= e._warming;
                                        }
                                    }
                                };
                                e.pointAWorld = function(o) {
                                    return {
                                        x: (o.bodyA ? o.bodyA.position.x : 0) + (o.pointA ? o.pointA.x : 0),
                                        y: (o.bodyA ? o.bodyA.position.y : 0) + (o.pointA ? o.pointA.y : 0)
                                    };
                                };
                                e.pointBWorld = function(o) {
                                    return {
                                        x: (o.bodyB ? o.bodyB.position.x : 0) + (o.pointB ? o.pointB.x : 0),
                                        y: (o.bodyB ? o.bodyB.position.y : 0) + (o.pointB ? o.pointB.y : 0)
                                    };
                                };
                                e.currentLength = function(o) {
                                    const t = (o.bodyA ? o.bodyA.position.x : 0) + (o.pointA ? o.pointA.x : 0);
                                    const a = (o.bodyA ? o.bodyA.position.y : 0) + (o.pointA ? o.pointA.y : 0);
                                    const i = (o.bodyB ? o.bodyB.position.x : 0) + (o.pointB ? o.pointB.x : 0);
                                    const u = (o.bodyB ? o.bodyB.position.y : 0) + (o.pointB ? o.pointB.y : 0);
                                    const g = t - i;
                                    const S = a - u;
                                    return Math.sqrt(g * g + S * S);
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(2);
                            const s = f(0);
                            (()=>{
                                e.fromVertices = function(r) {
                                    const d = {};
                                    for(let n = 0; n < r.length; n++){
                                        const c = (n + 1) % r.length;
                                        const o = l.normalise({
                                            x: r[c].y - r[n].y,
                                            y: r[n].x - r[c].x
                                        });
                                        let t = o.y === 0 ? Infinity : o.x / o.y;
                                        t = t.toFixed(3).toString();
                                        d[t] = o;
                                    }
                                    return s.values(d);
                                };
                                e.rotate = function(r, d) {
                                    if (d !== 0) {
                                        const n = Math.cos(d);
                                        const c = Math.sin(d);
                                        for (const t of r){
                                            let a;
                                            a = t.x * n - t.y * c;
                                            t.y = t.x * c + t.y * n;
                                            t.x = a;
                                        }
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(0);
                            const r = f(4);
                            const d = f(1);
                            const n = f(2);
                            (()=>{
                                e.rectangle = function(c, o, t, a, i) {
                                    i = i || {};
                                    const u = {
                                        label: "Rectangle Body",
                                        position: {
                                            x: c,
                                            y: o
                                        },
                                        vertices: l.fromPath(`L 0 0 L ${t} 0 L ${t} ${a} L 0 ${a}`)
                                    };
                                    if (i.chamfer) {
                                        const g = i.chamfer;
                                        u.vertices = l.chamfer(u.vertices, g.radius, g.quality, g.qualityMin, g.qualityMax);
                                        delete i.chamfer;
                                    }
                                    return r.create(s.extend({}, u, i));
                                };
                                e.trapezoid = function(c, o, t, a, i, u) {
                                    u = u || {};
                                    if (i >= 1) {
                                        s.warn("Bodies.trapezoid: slope parameter must be < 1.");
                                    }
                                    i *= 0.5;
                                    const g = (1 - i * 2) * t;
                                    const S = t * i;
                                    const M = S + g;
                                    const A = M + S;
                                    let v;
                                    if (i < 0.5) {
                                        v = `L 0 0 L ${S} ${-a} L ${M} ${-a} L ${A} 0`;
                                    } else {
                                        v = `L 0 0 L ${M} ${-a} L ${A} 0`;
                                    }
                                    const m = {
                                        label: "Trapezoid Body",
                                        position: {
                                            x: c,
                                            y: o
                                        },
                                        vertices: l.fromPath(v)
                                    };
                                    if (u.chamfer) {
                                        const x = u.chamfer;
                                        m.vertices = l.chamfer(m.vertices, x.radius, x.quality, x.qualityMin, x.qualityMax);
                                        delete u.chamfer;
                                    }
                                    return r.create(s.extend({}, m, u));
                                };
                                e.circle = function(c, o, circleRadius, a, i) {
                                    a = a || {};
                                    const u = {
                                        label: "Circle Body",
                                        circleRadius
                                    };
                                    i = i || 25;
                                    let g = Math.ceil(Math.max(10, Math.min(i, circleRadius)));
                                    if (g % 2 === 1) {
                                        g += 1;
                                    }
                                    return e.polygon(c, o, g, circleRadius, s.extend({}, u, a));
                                };
                                e.polygon = function(c, o, t, a, i) {
                                    i = i || {};
                                    if (t < 3) {
                                        return e.circle(c, o, a, i);
                                    }
                                    const u = 2 * Math.PI / t;
                                    let g = "";
                                    const S = u * 0.5;
                                    for(let M = 0; M < t; M += 1){
                                        const A = S + M * u;
                                        const v = Math.cos(A) * a;
                                        const m = Math.sin(A) * a;
                                        g += `L ${v.toFixed(3)} ${m.toFixed(3)} `;
                                    }
                                    const x = {
                                        label: "Polygon Body",
                                        position: {
                                            x: c,
                                            y: o
                                        },
                                        vertices: l.fromPath(g)
                                    };
                                    if (i.chamfer) {
                                        const h = i.chamfer;
                                        x.vertices = l.chamfer(x.vertices, h.radius, h.quality, h.qualityMin, h.qualityMax);
                                        delete i.chamfer;
                                    }
                                    return r.create(s.extend({}, x, i));
                                };
                                e.fromVertices = function(c, o, t, a, i, u, g, S) {
                                    const M = s.getDecomp();
                                    let A;
                                    let v;
                                    let m;
                                    let x;
                                    let h;
                                    let w;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    let $;
                                    A = !!(M && M.quickDecomp);
                                    a = a || {};
                                    m = [];
                                    i = typeof i !== "undefined" ? i : false;
                                    u = typeof u !== "undefined" ? u : 0.01;
                                    g = typeof g !== "undefined" ? g : 10;
                                    S = typeof S !== "undefined" ? S : 0.01;
                                    if (!s.isArray(t[0])) {
                                        t = [
                                            t
                                        ];
                                    }
                                    for(L = 0; L < t.length; L += 1){
                                        w = t[L];
                                        x = l.isConvex(w);
                                        h = !x;
                                        if (h && !A) {
                                            s.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices.");
                                        }
                                        if (x || !A) {
                                            if (x) {
                                                w = l.clockwiseSort(w);
                                            } else {
                                                w = l.hull(w);
                                            }
                                            m.push({
                                                position: {
                                                    x: c,
                                                    y: o
                                                },
                                                vertices: w
                                            });
                                        } else {
                                            const B = w.map((O)=>[
                                                    O.x,
                                                    O.y
                                                ]);
                                            M.makeCCW(B);
                                            if (u !== false) {
                                                M.removeCollinearPoints(B, u);
                                            }
                                            if (S !== false && M.removeDuplicatePoints) {
                                                M.removeDuplicatePoints(B, S);
                                            }
                                            const R = M.quickDecomp(B);
                                            for(y = 0; y < R.length; y++){
                                                const E = R[y];
                                                const H = E.map((O)=>({
                                                        x: O[0],
                                                        y: O[1]
                                                    }));
                                                if (!(g > 0 && l.area(H) < g)) {
                                                    m.push({
                                                        position: l.centre(H),
                                                        vertices: H
                                                    });
                                                }
                                            }
                                        }
                                    }
                                    for(y = 0; y < m.length; y++){
                                        m[y] = r.create(s.extend(m[y], a));
                                    }
                                    if (i) {
                                        const U = 5;
                                        for(y = 0; y < m.length; y++){
                                            const z = m[y];
                                            for(C = y + 1; C < m.length; C++){
                                                const X = m[C];
                                                if (d.overlaps(z.bounds, X.bounds)) {
                                                    const J = z.vertices;
                                                    const ne = X.vertices;
                                                    for(k = 0; k < z.vertices.length; k++){
                                                        for($ = 0; $ < X.vertices.length; $++){
                                                            const Se = n.magnitudeSquared(n.sub(J[(k + 1) % J.length], ne[$]));
                                                            const le = n.magnitudeSquared(n.sub(J[k], ne[($ + 1) % ne.length]));
                                                            if (Se < U && le < U) {
                                                                J[k].isInternal = true;
                                                                ne[$].isInternal = true;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    if (m.length > 1) {
                                        v = r.create(s.extend({
                                            parts: m.slice(0)
                                        }, a));
                                        r.setPosition(v, {
                                            x: c,
                                            y: o
                                        });
                                        return v;
                                    }
                                    return m[0];
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(0);
                            const s = f(8);
                            (()=>{
                                e.create = function(r) {
                                    const d = {
                                        bodies: [],
                                        collisions: [],
                                        pairs: null
                                    };
                                    return l.extend(d, r);
                                };
                                e.setBodies = function(r, d) {
                                    r.bodies = d.slice(0);
                                };
                                e.clear = function(r) {
                                    r.bodies = [];
                                    r.collisions = [];
                                };
                                e.collisions = function(r) {
                                    const { pairs, bodies } = r;
                                    const bodies_length = bodies.length;
                                    const e_canCollide = e.canCollide;
                                    const s_collides = s.collides;
                                    const r_collisions = r.collisions;
                                    let i = 0;
                                    let u;
                                    let g;
                                    bodies.sort(e._compareBoundsX);
                                    for(u = 0; u < bodies_length; u++){
                                        const S = bodies[u];
                                        var M = S.bounds;
                                        const A = S.bounds.max.x;
                                        const v = S.bounds.max.y;
                                        const m = S.bounds.min.y;
                                        const x = S.isStatic || S.isSleeping;
                                        const h = S.parts.length;
                                        const w = h === 1;
                                        for(g = u + 1; g < bodies_length; g++){
                                            const y = bodies[g];
                                            var C = y.bounds;
                                            if (C.min.x > A) {
                                                break;
                                            }
                                            if (!(v < C.min.y || m > C.max.y) && !(x && (y.isStatic || y.isSleeping)) && e_canCollide(S.collisionFilter, y.collisionFilter)) {
                                                const k = y.parts.length;
                                                if (w && k === 1) {
                                                    var L = s_collides(S, y, pairs);
                                                    if (L) {
                                                        r_collisions[i++] = L;
                                                    }
                                                } else {
                                                    const $ = h > 1 ? 1 : 0;
                                                    const B = k > 1 ? 1 : 0;
                                                    for(let R = $; R < h; R++){
                                                        const E = S.parts[R];
                                                        var M = E.bounds;
                                                        for(let H = B; H < k; H++){
                                                            const U = y.parts[H];
                                                            var C = U.bounds;
                                                            if (!(M.min.x > C.max.x || M.max.x < C.min.x || M.max.y < C.min.y || M.min.y > C.max.y)) {
                                                                var L = s_collides(E, U, pairs);
                                                                if (L) {
                                                                    r_collisions[i++] = L;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    if (r_collisions.length !== i) {
                                        r_collisions.length = i;
                                    }
                                    return r_collisions;
                                };
                                e.canCollide = function(r, d) {
                                    if (r.group === d.group && r.group !== 0) {
                                        return r.group > 0;
                                    }
                                    return (r.mask & d.category) !== 0 && (d.mask & r.category) !== 0;
                                };
                                e._compareBoundsX = function(r, d) {
                                    return r.bounds.min.x - d.bounds.min.x;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(0);
                            (()=>{
                                e.create = function(s) {
                                    const r = {};
                                    if (!s) {
                                        l.log("Mouse.create: element was undefined, defaulting to document.body", "warn");
                                    }
                                    r.element = s || document.body;
                                    r.absolute = {
                                        x: 0,
                                        y: 0
                                    };
                                    r.position = {
                                        x: 0,
                                        y: 0
                                    };
                                    r.mousedownPosition = {
                                        x: 0,
                                        y: 0
                                    };
                                    r.mouseupPosition = {
                                        x: 0,
                                        y: 0
                                    };
                                    r.offset = {
                                        x: 0,
                                        y: 0
                                    };
                                    r.scale = {
                                        x: 1,
                                        y: 1
                                    };
                                    r.wheelDelta = 0;
                                    r.button = -1;
                                    r.pixelRatio = parseInt(r.element.getAttribute("data-pixel-ratio"), 10) || 1;
                                    r.sourceEvents = {
                                        mousemove: null,
                                        mousedown: null,
                                        mouseup: null,
                                        mousewheel: null
                                    };
                                    r.mousemove = function(d) {
                                        const n = e._getRelativeMousePosition(d, r.element, r.pixelRatio);
                                        const d_changedTouches = d.changedTouches;
                                        if (d_changedTouches) {
                                            r.button = 0;
                                            d.preventDefault();
                                        }
                                        r.absolute.x = n.x;
                                        r.absolute.y = n.y;
                                        r.position.x = r.absolute.x * r.scale.x + r.offset.x;
                                        r.position.y = r.absolute.y * r.scale.y + r.offset.y;
                                        r.sourceEvents.mousemove = d;
                                    };
                                    r.mousedown = function(d) {
                                        const n = e._getRelativeMousePosition(d, r.element, r.pixelRatio);
                                        const d_changedTouches = d.changedTouches;
                                        if (d_changedTouches) {
                                            r.button = 0;
                                            d.preventDefault();
                                        } else {
                                            r.button = d.button;
                                        }
                                        r.absolute.x = n.x;
                                        r.absolute.y = n.y;
                                        r.position.x = r.absolute.x * r.scale.x + r.offset.x;
                                        r.position.y = r.absolute.y * r.scale.y + r.offset.y;
                                        r.mousedownPosition.x = r.position.x;
                                        r.mousedownPosition.y = r.position.y;
                                        r.sourceEvents.mousedown = d;
                                    };
                                    r.mouseup = function(d) {
                                        const n = e._getRelativeMousePosition(d, r.element, r.pixelRatio);
                                        const d_changedTouches = d.changedTouches;
                                        if (d_changedTouches) {
                                            d.preventDefault();
                                        }
                                        r.button = -1;
                                        r.absolute.x = n.x;
                                        r.absolute.y = n.y;
                                        r.position.x = r.absolute.x * r.scale.x + r.offset.x;
                                        r.position.y = r.absolute.y * r.scale.y + r.offset.y;
                                        r.mouseupPosition.x = r.position.x;
                                        r.mouseupPosition.y = r.position.y;
                                        r.sourceEvents.mouseup = d;
                                    };
                                    r.mousewheel = function(d) {
                                        r.wheelDelta = Math.max(-1, Math.min(1, d.wheelDelta || -d.detail));
                                        d.preventDefault();
                                        r.sourceEvents.mousewheel = d;
                                    };
                                    e.setElement(r, r.element);
                                    return r;
                                };
                                e.setElement = function(s, r) {
                                    s.element = r;
                                    r.addEventListener("mousemove", s.mousemove, {
                                        passive: true
                                    });
                                    r.addEventListener("mousedown", s.mousedown, {
                                        passive: true
                                    });
                                    r.addEventListener("mouseup", s.mouseup, {
                                        passive: true
                                    });
                                    r.addEventListener("wheel", s.mousewheel, {
                                        passive: false
                                    });
                                    r.addEventListener("touchmove", s.mousemove, {
                                        passive: false
                                    });
                                    r.addEventListener("touchstart", s.mousedown, {
                                        passive: false
                                    });
                                    r.addEventListener("touchend", s.mouseup, {
                                        passive: false
                                    });
                                };
                                e.clearSourceEvents = function(s) {
                                    s.sourceEvents.mousemove = null;
                                    s.sourceEvents.mousedown = null;
                                    s.sourceEvents.mouseup = null;
                                    s.sourceEvents.mousewheel = null;
                                    s.wheelDelta = 0;
                                };
                                e.setOffset = function(s, r) {
                                    s.offset.x = r.x;
                                    s.offset.y = r.y;
                                    s.position.x = s.absolute.x * s.scale.x + s.offset.x;
                                    s.position.y = s.absolute.y * s.scale.y + s.offset.y;
                                };
                                e.setScale = function(s, r) {
                                    s.scale.x = r.x;
                                    s.scale.y = r.y;
                                    s.position.x = s.absolute.x * s.scale.x + s.offset.x;
                                    s.position.y = s.absolute.y * s.scale.y + s.offset.y;
                                };
                                e._getRelativeMousePosition = function(s, r, d) {
                                    const n = r.getBoundingClientRect();
                                    const c = document.documentElement || document.body.parentNode || document.body;
                                    const o = window.pageXOffset !== undefined ? window.pageXOffset : c.scrollLeft;
                                    const t = window.pageYOffset !== undefined ? window.pageYOffset : c.scrollTop;
                                    const s_changedTouches = s.changedTouches;
                                    let i;
                                    let u;
                                    if (s_changedTouches) {
                                        i = s_changedTouches[0].pageX - n.left - o;
                                        u = s_changedTouches[0].pageY - n.top - t;
                                    } else {
                                        i = s.pageX - n.left - o;
                                        u = s.pageY - n.top - t;
                                    }
                                    return {
                                        x: i / (r.clientWidth / (r.width || r.clientWidth) * d),
                                        y: u / (r.clientHeight / (r.height || r.clientHeight) * d)
                                    };
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(0);
                            (()=>{
                                e._registry = {};
                                e.register = function(s) {
                                    if (!e.isPlugin(s)) {
                                        l.warn("Plugin.register:", e.toString(s), "does not implement all required fields.");
                                    }
                                    if (s.name in e._registry) {
                                        const r = e._registry[s.name];
                                        const d = e.versionParse(s.version).number;
                                        const n = e.versionParse(r.version).number;
                                        if (d > n) {
                                            l.warn("Plugin.register:", e.toString(r), "was upgraded to", e.toString(s));
                                            e._registry[s.name] = s;
                                        } else if (d < n) {
                                            l.warn("Plugin.register:", e.toString(r), "can not be downgraded to", e.toString(s));
                                        } else if (s !== r) {
                                            l.warn("Plugin.register:", e.toString(s), "is already registered to different plugin object");
                                        }
                                    } else {
                                        e._registry[s.name] = s;
                                    }
                                    return s;
                                };
                                e.resolve = function(s) {
                                    return e._registry[e.dependencyParse(s).name];
                                };
                                e.toString = function(s) {
                                    if (typeof s === "string") {
                                        return s;
                                    }
                                    return `${s.name || "anonymous"}@${s.version || s.range || "0.0.0"}`;
                                };
                                e.isPlugin = function(s) {
                                    return s && s.name && s.version && s.install;
                                };
                                e.isUsed = function(s, r) {
                                    return s.used.indexOf(r) > -1;
                                };
                                e.isFor = function(s, r) {
                                    const d = s.for && e.dependencyParse(s.for);
                                    return !s.for || r.name === d.name && e.versionSatisfies(r.version, d.range);
                                };
                                e.use = function(s, r) {
                                    s.uses = (s.uses || []).concat(r || []);
                                    if (s.uses.length === 0) {
                                        l.warn("Plugin.use:", e.toString(s), "does not specify any dependencies to install.");
                                        return;
                                    }
                                    const d = e.dependencies(s);
                                    const c = [];
                                    for(let n = l.topologicalSort(d), o = 0; o < n.length; o += 1){
                                        if (n[o] !== s.name) {
                                            const t = e.resolve(n[o]);
                                            if (!t) {
                                                c.push(`❌ ${n[o]}`);
                                                continue;
                                            }
                                            if (!e.isUsed(s, t.name)) {
                                                if (!e.isFor(t, s)) {
                                                    l.warn("Plugin.use:", e.toString(t), "is for", t.for, "but installed on", `${e.toString(s)}.`);
                                                    t._warned = true;
                                                }
                                                if (t.install) {
                                                    t.install(s);
                                                } else {
                                                    l.warn("Plugin.use:", e.toString(t), "does not specify an install function.");
                                                    t._warned = true;
                                                }
                                                if (t._warned) {
                                                    c.push(`🔶 ${e.toString(t)}`);
                                                    delete t._warned;
                                                } else {
                                                    c.push(`✅ ${e.toString(t)}`);
                                                }
                                                s.used.push(t.name);
                                            }
                                        }
                                    }
                                    if (c.length > 0) {
                                        l.info(c.join("  "));
                                    }
                                };
                                e.dependencies = function(s, r) {
                                    const d = e.dependencyParse(s);
                                    const d_name = d.name;
                                    r = r || {};
                                    if (!(d_name in r)) {
                                        s = e.resolve(s) || s;
                                        r[d_name] = l.map(s.uses || [], function(o) {
                                            if (e.isPlugin(o)) {
                                                e.register(o);
                                            }
                                            const t = e.dependencyParse(o);
                                            const a = e.resolve(o);
                                            if (a && !e.versionSatisfies(a.version, t.range)) {
                                                l.warn("Plugin.dependencies:", e.toString(a), "does not satisfy", e.toString(t), "used by", `${e.toString(d)}.`);
                                                a._warned = true;
                                                s._warned = true;
                                            } else if (!a) {
                                                l.warn("Plugin.dependencies:", e.toString(o), "used by", e.toString(d), "could not be resolved.");
                                                s._warned = true;
                                            }
                                            return t.name;
                                        });
                                        for(let c = 0; c < r[d_name].length; c += 1){
                                            e.dependencies(r[d_name][c], r);
                                        }
                                        return r;
                                    }
                                };
                                e.dependencyParse = function(s) {
                                    if (l.isString(s)) {
                                        const r = /^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;
                                        if (!r.test(s)) {
                                            l.warn("Plugin.dependencyParse:", s, "is not a valid dependency string.");
                                        }
                                        return {
                                            name: s.split("@")[0],
                                            range: s.split("@")[1] || "*"
                                        };
                                    }
                                    return {
                                        name: s.name,
                                        range: s.range || s.version
                                    };
                                };
                                e.versionParse = function(range) {
                                    const r = /^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;
                                    if (!r.test(range)) {
                                        l.warn("Plugin.versionParse:", range, "is not a valid version or range.");
                                    }
                                    const d = r.exec(range);
                                    const major = Number(d[4]);
                                    const minor = Number(d[5]);
                                    const patch = Number(d[6]);
                                    return {
                                        isRange: !!(d[1] || d[2]),
                                        version: d[3],
                                        range,
                                        operator: d[1] || d[2] || "",
                                        major,
                                        minor,
                                        patch,
                                        parts: [
                                            major,
                                            minor,
                                            patch
                                        ],
                                        prerelease: d[7],
                                        number: major * 100000000 + minor * 10000 + patch
                                    };
                                };
                                e.versionSatisfies = function(s, r) {
                                    r = r || "*";
                                    const d = e.versionParse(r);
                                    const n = e.versionParse(s);
                                    if (d.isRange) {
                                        if (d.operator === "*" || s === "*") {
                                            return true;
                                        }
                                        if (d.operator === ">") {
                                            return n.number > d.number;
                                        }
                                        if (d.operator === ">=") {
                                            return n.number >= d.number;
                                        }
                                        if (d.operator === "~") {
                                            return n.major === d.major && n.minor === d.minor && n.patch >= d.patch;
                                        }
                                        if (d.operator === "^") {
                                            if (d.major > 0) {
                                                return n.major === d.major && n.number >= d.number;
                                            }
                                            if (d.minor > 0) {
                                                return n.minor === d.minor && n.patch >= d.patch;
                                            }
                                            return n.patch === d.patch;
                                        }
                                    }
                                    return s === r || s === "*";
                                };
                            })();
                        },
                        function(b, T) {
                            const f = {};
                            b.exports = f;
                            (()=>{
                                f.create = function(vertex) {
                                    return {
                                        vertex,
                                        normalImpulse: 0,
                                        tangentImpulse: 0
                                    };
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(7);
                            const s = f(18);
                            const r = f(13);
                            const d = f(19);
                            const n = f(5);
                            const c = f(6);
                            const o = f(10);
                            const t = f(0);
                            const a = f(4);
                            (()=>{
                                e._deltaMax = 1000 / 60;
                                e.create = function(i) {
                                    i = i || {};
                                    const u = {
                                        positionIterations: 6,
                                        velocityIterations: 4,
                                        constraintIterations: 2,
                                        enableSleeping: false,
                                        events: [],
                                        plugin: {},
                                        gravity: {
                                            x: 0,
                                            y: 1,
                                            scale: 0.001
                                        },
                                        timing: {
                                            timestamp: 0,
                                            timeScale: 1,
                                            lastDelta: 0,
                                            lastElapsed: 0,
                                            lastUpdatesPerFrame: 0
                                        }
                                    };
                                    const g = t.extend(u, i);
                                    g.world = i.world || c.create({
                                        label: "World"
                                    });
                                    g.pairs = i.pairs || d.create();
                                    g.detector = i.detector || r.create();
                                    g.detector.pairs = g.pairs;
                                    g.grid = {
                                        buckets: []
                                    };
                                    g.world.gravity = g.gravity;
                                    g.broadphase = g.grid;
                                    g.metrics = {};
                                    return g;
                                };
                                e.update = function(i, delta) {
                                    const g = t.now();
                                    const { world, detector, pairs, timing } = i;
                                    const timing_timestamp = timing.timestamp;
                                    let x;
                                    if (delta > e._deltaMax) {
                                        t.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to", e._deltaMax.toFixed(3), "ms.");
                                    }
                                    delta = typeof delta !== "undefined" ? delta : t._baseDelta;
                                    delta *= timing.timeScale;
                                    timing.timestamp += delta;
                                    timing.lastDelta = delta;
                                    const h = {
                                        timestamp: timing.timestamp,
                                        delta
                                    };
                                    n.trigger(i, "beforeUpdate", h);
                                    const w = c.allBodies(world);
                                    const y = c.allConstraints(world);
                                    if (world.isModified) {
                                        r.setBodies(detector, w);
                                        c.setModified(world, false, false, true);
                                    }
                                    if (i.enableSleeping) {
                                        l.update(w, delta);
                                    }
                                    e._bodiesApplyGravity(w, i.gravity);
                                    if (delta > 0) {
                                        e._bodiesUpdate(w, delta);
                                    }
                                    n.trigger(i, "beforeSolve", h);
                                    o.preSolveAll(w);
                                    for(x = 0; x < i.constraintIterations; x++){
                                        o.solveAll(y, delta);
                                    }
                                    o.postSolveAll(w);
                                    const C = r.collisions(detector);
                                    d.update(pairs, C, timing_timestamp);
                                    if (i.enableSleeping) {
                                        l.afterCollisions(pairs.list);
                                    }
                                    if (pairs.collisionStart.length > 0) {
                                        n.trigger(i, "collisionStart", {
                                            pairs: pairs.collisionStart,
                                            timestamp: timing.timestamp,
                                            delta
                                        });
                                    }
                                    const k = t.clamp(20 / i.positionIterations, 0, 1);
                                    s.preSolvePosition(pairs.list);
                                    for(x = 0; x < i.positionIterations; x++){
                                        s.solvePosition(pairs.list, delta, k);
                                    }
                                    s.postSolvePosition(w);
                                    o.preSolveAll(w);
                                    for(x = 0; x < i.constraintIterations; x++){
                                        o.solveAll(y, delta);
                                    }
                                    o.postSolveAll(w);
                                    s.preSolveVelocity(pairs.list);
                                    for(x = 0; x < i.velocityIterations; x++){
                                        s.solveVelocity(pairs.list, delta);
                                    }
                                    e._bodiesUpdateVelocities(w);
                                    if (pairs.collisionActive.length > 0) {
                                        n.trigger(i, "collisionActive", {
                                            pairs: pairs.collisionActive,
                                            timestamp: timing.timestamp,
                                            delta
                                        });
                                    }
                                    if (pairs.collisionEnd.length > 0) {
                                        n.trigger(i, "collisionEnd", {
                                            pairs: pairs.collisionEnd,
                                            timestamp: timing.timestamp,
                                            delta
                                        });
                                    }
                                    e._bodiesClearForces(w);
                                    n.trigger(i, "afterUpdate", h);
                                    i.timing.lastElapsed = t.now() - g;
                                    return i;
                                };
                                e.merge = function(i, u) {
                                    t.extend(i, u);
                                    if (u.world) {
                                        i.world = u.world;
                                        e.clear(i);
                                        for(let g = c.allBodies(i.world), S = 0; S < g.length; S++){
                                            const M = g[S];
                                            l.set(M, false);
                                            M.id = t.nextId();
                                        }
                                    }
                                };
                                e.clear = function(i) {
                                    d.clear(i.pairs);
                                    r.clear(i.detector);
                                };
                                e._bodiesClearForces = function(i) {
                                    for(let u = i.length, g = 0; g < u; g++){
                                        const S = i[g];
                                        S.force.x = 0;
                                        S.force.y = 0;
                                        S.torque = 0;
                                    }
                                };
                                e._bodiesApplyGravity = function(i, u) {
                                    const g = typeof u.scale !== "undefined" ? u.scale : 0.001;
                                    const i_length = i.length;
                                    if (!(u.x === 0 && u.y === 0 || g === 0)) {
                                        for(let M = 0; M < i_length; M++){
                                            const A = i[M];
                                            if (!(A.isStatic || A.isSleeping)) {
                                                A.force.y += A.mass * u.y * g;
                                                A.force.x += A.mass * u.x * g;
                                            }
                                        }
                                    }
                                };
                                e._bodiesUpdate = function(i, u) {
                                    for(let g = i.length, S = 0; S < g; S++){
                                        const M = i[S];
                                        if (!(M.isStatic || M.isSleeping)) {
                                            a.update(M, u);
                                        }
                                    }
                                };
                                e._bodiesUpdateVelocities = function(i) {
                                    for(let u = i.length, g = 0; g < u; g++){
                                        a.updateVelocities(i[g]);
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(0);
                            const r = f(1);
                            (()=>{
                                e._restingThresh = 2;
                                e._restingThreshTangent = Math.sqrt(6);
                                e._positionDampen = 0.9;
                                e._positionWarming = 0.8;
                                e._frictionNormalMultiplier = 5;
                                e._frictionMaxStatic = Number.MAX_VALUE;
                                e.preSolvePosition = function(d) {
                                    let n;
                                    let c;
                                    let o;
                                    const d_length = d.length;
                                    for(n = 0; n < d_length; n++){
                                        c = d[n];
                                        if (c.isActive) {
                                            o = c.contactCount;
                                            c.collision.parentA.totalContacts += o;
                                            c.collision.parentB.totalContacts += o;
                                        }
                                    }
                                };
                                e.solvePosition = function(d, n, c) {
                                    let o;
                                    let t;
                                    let a;
                                    let i;
                                    let u;
                                    let g;
                                    let S;
                                    let M;
                                    const A = e._positionDampen * (c || 1);
                                    const v = s.clamp(n / s._baseDelta, 0, 1);
                                    const d_length = d.length;
                                    for(o = 0; o < d_length; o++){
                                        t = d[o];
                                        if (!(!t.isActive || t.isSensor)) {
                                            a = t.collision;
                                            i = a.parentA;
                                            u = a.parentB;
                                            g = a.normal;
                                            t.separation = a.depth + g.x * (u.positionImpulse.x - i.positionImpulse.x) + g.y * (u.positionImpulse.y - i.positionImpulse.y);
                                        }
                                    }
                                    for(o = 0; o < d_length; o++){
                                        t = d[o];
                                        if (!(!t.isActive || t.isSensor)) {
                                            a = t.collision;
                                            i = a.parentA;
                                            u = a.parentB;
                                            g = a.normal;
                                            M = t.separation - t.slop * v;
                                            if (i.isStatic || u.isStatic) {
                                                M *= 2;
                                            }
                                            if (!(i.isStatic || i.isSleeping)) {
                                                S = A / i.totalContacts;
                                                i.positionImpulse.x += g.x * M * S;
                                                i.positionImpulse.y += g.y * M * S;
                                            }
                                            if (!(u.isStatic || u.isSleeping)) {
                                                S = A / u.totalContacts;
                                                u.positionImpulse.x -= g.x * M * S;
                                                u.positionImpulse.y -= g.y * M * S;
                                            }
                                        }
                                    }
                                };
                                e.postSolvePosition = function(d) {
                                    const e__positionWarming = e._positionWarming;
                                    for(let c = d.length, o = l.translate, t = r.update, a = 0; a < c; a++){
                                        const i = d[a];
                                        const u = i.positionImpulse;
                                        const { x, y } = u;
                                        const M = i.velocity;
                                        i.totalContacts = 0;
                                        if (x !== 0 || y !== 0) {
                                            for(let A = 0; A < i.parts.length; A++){
                                                const part = i.parts[A];
                                                o(part.vertices, u);
                                                t(part.bounds, part.vertices, M);
                                                part.position.x += x;
                                                part.position.y += y;
                                            }
                                            i.positionPrev.x += x;
                                            i.positionPrev.y += y;
                                            if (x * M.x + y * M.y < 0) {
                                                u.x = 0;
                                                u.y = 0;
                                            } else {
                                                u.x *= e__positionWarming;
                                                u.y *= e__positionWarming;
                                            }
                                        }
                                    }
                                };
                                e.preSolveVelocity = function(d) {
                                    const d_length = d.length;
                                    let c;
                                    let o;
                                    for(c = 0; c < d_length; c++){
                                        const t = d[c];
                                        if (!(!t.isActive || t.isSensor)) {
                                            const { contacts, contactCount, collision } = t;
                                            const { parentA, parentB, normal, tangent } = collision;
                                            for(o = 0; o < contactCount; o++){
                                                const v = contacts[o];
                                                const { vertex, normalImpulse, tangentImpulse } = v;
                                                if (normalImpulse !== 0 || tangentImpulse !== 0) {
                                                    const w = normal.x * normalImpulse + tangent.x * tangentImpulse;
                                                    const y = normal.y * normalImpulse + tangent.y * tangentImpulse;
                                                    if (!(parentA.isStatic || parentA.isSleeping)) {
                                                        parentA.positionPrev.x += w * parentA.inverseMass;
                                                        parentA.positionPrev.y += y * parentA.inverseMass;
                                                        parentA.anglePrev += parentA.inverseInertia * ((vertex.x - parentA.position.x) * y - (vertex.y - parentA.position.y) * w);
                                                    }
                                                    if (!(parentB.isStatic || parentB.isSleeping)) {
                                                        parentB.positionPrev.x -= w * parentB.inverseMass;
                                                        parentB.positionPrev.y -= y * parentB.inverseMass;
                                                        parentB.anglePrev -= parentB.inverseInertia * ((vertex.x - parentB.position.x) * y - (vertex.y - parentB.position.y) * w);
                                                    }
                                                }
                                            }
                                        }
                                    }
                                };
                                e.solveVelocity = function(d, n) {
                                    const c = n / s._baseDelta;
                                    const o = c * c;
                                    const t = o * c;
                                    const a = -e._restingThresh * c;
                                    const e__restingThreshTangent = e._restingThreshTangent;
                                    const u = e._frictionNormalMultiplier * c;
                                    const e__frictionMaxStatic = e._frictionMaxStatic;
                                    const d_length = d.length;
                                    let M;
                                    let A;
                                    let v;
                                    let m;
                                    for(v = 0; v < d_length; v++){
                                        const x = d[v];
                                        if (!(!x.isActive || x.isSensor)) {
                                            const h = x.collision;
                                            const { parentA, parentB } = h;
                                            const C = h.normal.x;
                                            const k = h.normal.y;
                                            const L = h.tangent.x;
                                            const $ = h.tangent.y;
                                            const B = x.inverseMass;
                                            const R = x.friction * x.frictionStatic * u;
                                            const { contacts, contactCount } = x;
                                            const U = 1 / contactCount;
                                            const z = parentA.position.x - parentA.positionPrev.x;
                                            const X = parentA.position.y - parentA.positionPrev.y;
                                            const J = parentA.angle - parentA.anglePrev;
                                            const ne = parentB.position.x - parentB.positionPrev.x;
                                            const Se = parentB.position.y - parentB.positionPrev.y;
                                            const le = parentB.angle - parentB.anglePrev;
                                            for(m = 0; m < contactCount; m++){
                                                const O = contacts[m];
                                                const fe = O.vertex;
                                                const ee = fe.x - parentA.position.x;
                                                const Ee = fe.y - parentA.position.y;
                                                const de = fe.x - parentB.position.x;
                                                const ve = fe.y - parentB.position.y;
                                                const ae = z - Ee * J;
                                                const nn = X + ee * J;
                                                const an = ne - ve * le;
                                                const rn = Se + de * le;
                                                const Ct = ae - an;
                                                const kt = nn - rn;
                                                const tt = C * Ct + k * kt;
                                                const me = L * Ct + $ * kt;
                                                const bt = x.separation + tt;
                                                let nt = Math.min(bt, 1);
                                                nt = bt < 0 ? 0 : nt;
                                                const Tt = nt * R;
                                                if (me < -Tt || me > Tt) {
                                                    A = me > 0 ? me : -me;
                                                    M = x.friction * (me > 0 ? 1 : -1) * t;
                                                    if (M < -A) {
                                                        M = -A;
                                                    } else if (M > A) {
                                                        M = A;
                                                    }
                                                } else {
                                                    M = me;
                                                    A = e__frictionMaxStatic;
                                                }
                                                const At = ee * k - Ee * C;
                                                const Lt = de * k - ve * C;
                                                const Bt = U / (B + parentA.inverseInertia * At * At + parentB.inverseInertia * Lt * Lt);
                                                let Oe = (1 + x.restitution) * tt * Bt;
                                                M *= Bt;
                                                if (tt < a) {
                                                    O.normalImpulse = 0;
                                                } else {
                                                    const on = O.normalImpulse;
                                                    O.normalImpulse += Oe;
                                                    if (O.normalImpulse > 0) {
                                                        O.normalImpulse = 0;
                                                    }
                                                    Oe = O.normalImpulse - on;
                                                }
                                                if (me < -e__restingThreshTangent || me > e__restingThreshTangent) {
                                                    O.tangentImpulse = 0;
                                                } else {
                                                    const sn = O.tangentImpulse;
                                                    O.tangentImpulse += M;
                                                    if (O.tangentImpulse < -A) {
                                                        O.tangentImpulse = -A;
                                                    }
                                                    if (O.tangentImpulse > A) {
                                                        O.tangentImpulse = A;
                                                    }
                                                    M = O.tangentImpulse - sn;
                                                }
                                                const Ue = C * Oe + L * M;
                                                const We = k * Oe + $ * M;
                                                if (!(parentA.isStatic || parentA.isSleeping)) {
                                                    parentA.positionPrev.x += Ue * parentA.inverseMass;
                                                    parentA.positionPrev.y += We * parentA.inverseMass;
                                                    parentA.anglePrev += (ee * We - Ee * Ue) * parentA.inverseInertia;
                                                }
                                                if (!(parentB.isStatic || parentB.isSleeping)) {
                                                    parentB.positionPrev.x -= Ue * parentB.inverseMass;
                                                    parentB.positionPrev.y -= We * parentB.inverseMass;
                                                    parentB.anglePrev -= (de * We - ve * Ue) * parentB.inverseInertia;
                                                }
                                            }
                                        }
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(9);
                            const s = f(0);
                            (()=>{
                                e.create = function(r) {
                                    return s.extend({
                                        table: {},
                                        list: [],
                                        collisionStart: [],
                                        collisionActive: [],
                                        collisionEnd: []
                                    }, r);
                                };
                                e.update = function(r, d, n) {
                                    const { update, create, setActive } = l;
                                    const { table, list } = r;
                                    let list_length = list.length;
                                    let g = list_length;
                                    const { collisionStart, collisionEnd, collisionActive } = r;
                                    const d_length = d.length;
                                    let m = 0;
                                    let x = 0;
                                    let h = 0;
                                    let w;
                                    let y;
                                    let C;
                                    for(C = 0; C < d_length; C++){
                                        w = d[C];
                                        y = w.pair;
                                        if (y) {
                                            if (y.isActive) {
                                                collisionActive[h++] = y;
                                            }
                                            update(y, w, n);
                                        } else {
                                            y = create(w, n);
                                            table[y.id] = y;
                                            collisionStart[m++] = y;
                                            list[g++] = y;
                                        }
                                    }
                                    g = 0;
                                    list_length = list.length;
                                    for(C = 0; C < list_length; C++){
                                        y = list[C];
                                        if (y.timeUpdated >= n) {
                                            list[g++] = y;
                                        } else {
                                            setActive(y, false, n);
                                            if (y.collision.bodyA.sleepCounter > 0 && y.collision.bodyB.sleepCounter > 0) {
                                                list[g++] = y;
                                            } else {
                                                collisionEnd[x++] = y;
                                                delete table[y.id];
                                            }
                                        }
                                    }
                                    if (list.length !== g) {
                                        list.length = g;
                                    }
                                    if (collisionStart.length !== m) {
                                        collisionStart.length = m;
                                    }
                                    if (collisionEnd.length !== x) {
                                        collisionEnd.length = x;
                                    }
                                    if (collisionActive.length !== h) {
                                        collisionActive.length = h;
                                    }
                                };
                                e.clear = function(r) {
                                    r.table = {};
                                    r.list.length = 0;
                                    r.collisionStart.length = 0;
                                    r.collisionActive.length = 0;
                                    r.collisionEnd.length = 0;
                                    return r;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = b.exports = f(21);
                            e.Axes = f(11);
                            e.Bodies = f(12);
                            e.Body = f(4);
                            e.Bounds = f(1);
                            e.Collision = f(8);
                            e.Common = f(0);
                            e.Composite = f(6);
                            e.Composites = f(22);
                            e.Constraint = f(10);
                            e.Contact = f(16);
                            e.Detector = f(13);
                            e.Engine = f(17);
                            e.Events = f(5);
                            e.Grid = f(23);
                            e.Mouse = f(14);
                            e.MouseConstraint = f(24);
                            e.Pair = f(9);
                            e.Pairs = f(19);
                            e.Plugin = f(15);
                            e.Query = f(25);
                            e.Render = f(26);
                            e.Resolver = f(18);
                            e.Runner = f(27);
                            e.SAT = f(28);
                            e.Sleeping = f(7);
                            e.Svg = f(29);
                            e.Vector = f(2);
                            e.Vertices = f(3);
                            e.World = f(30);
                            e.Engine.run = e.Runner.run;
                            e.Common.deprecated(e.Engine, "run", "Engine.run ➤ use Matter.Runner.run(engine) instead");
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(15);
                            const s = f(0);
                            (()=>{
                                e.name = "matter-js";
                                e.version = "0.20.0";
                                e.uses = [];
                                e.used = [];
                                e.use = function() {
                                    l.use(e, Array.prototype.slice.call(arguments));
                                };
                                e.before = function(r, d) {
                                    r = r.replace(/^Matter./, "");
                                    return s.chainPathBefore(e, r, d);
                                };
                                e.after = function(r, d) {
                                    r = r.replace(/^Matter./, "");
                                    return s.chainPathAfter(e, r, d);
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(6);
                            const s = f(10);
                            const r = f(0);
                            const d = f(4);
                            const n = f(12);
                            const r_deprecated = r.deprecated;
                            (()=>{
                                e.stack = function(o, t, a, i, u, g, S) {
                                    const M = l.create({
                                        label: "Stack"
                                    });
                                    let A = o;
                                    let v = t;
                                    let m;
                                    let x = 0;
                                    for(let h = 0; h < i; h++){
                                        let w = 0;
                                        for(let y = 0; y < a; y++){
                                            const C = S(A, v, y, h, m, x);
                                            if (C) {
                                                const k = C.bounds.max.y - C.bounds.min.y;
                                                const L = C.bounds.max.x - C.bounds.min.x;
                                                if (k > w) {
                                                    w = k;
                                                }
                                                d.translate(C, {
                                                    x: L * 0.5,
                                                    y: k * 0.5
                                                });
                                                A = C.bounds.max.x + u;
                                                l.addBody(M, C);
                                                m = C;
                                                x += 1;
                                            } else {
                                                A += u;
                                            }
                                        }
                                        v += w + g;
                                        A = o;
                                    }
                                    return M;
                                };
                                e.chain = function(o, t, a, i, u, g) {
                                    for(let S = o.bodies, M = 1; M < S.length; M++){
                                        const A = S[M - 1];
                                        const v = S[M];
                                        const m = A.bounds.max.y - A.bounds.min.y;
                                        const x = A.bounds.max.x - A.bounds.min.x;
                                        const h = v.bounds.max.y - v.bounds.min.y;
                                        const w = v.bounds.max.x - v.bounds.min.x;
                                        const y = {
                                            bodyA: A,
                                            pointA: {
                                                x: x * t,
                                                y: m * a
                                            },
                                            bodyB: v,
                                            pointB: {
                                                x: w * i,
                                                y: h * u
                                            }
                                        };
                                        const C = r.extend(y, g);
                                        l.addConstraint(o, s.create(C));
                                    }
                                    o.label += " Chain";
                                    return o;
                                };
                                e.mesh = function(o, t, a, i, u) {
                                    const o_bodies = o.bodies;
                                    let S;
                                    let M;
                                    let A;
                                    let v;
                                    let m;
                                    for(S = 0; S < a; S++){
                                        for(M = 1; M < t; M++){
                                            A = o_bodies[M - 1 + S * t];
                                            v = o_bodies[M + S * t];
                                            l.addConstraint(o, s.create(r.extend({
                                                bodyA: A,
                                                bodyB: v
                                            }, u)));
                                        }
                                        if (S > 0) {
                                            for(M = 0; M < t; M++){
                                                A = o_bodies[M + (S - 1) * t];
                                                v = o_bodies[M + S * t];
                                                l.addConstraint(o, s.create(r.extend({
                                                    bodyA: A,
                                                    bodyB: v
                                                }, u)));
                                                if (i && M > 0) {
                                                    m = o_bodies[M - 1 + (S - 1) * t];
                                                    l.addConstraint(o, s.create(r.extend({
                                                        bodyA: m,
                                                        bodyB: v
                                                    }, u)));
                                                }
                                                if (i && M < t - 1) {
                                                    m = o_bodies[M + 1 + (S - 1) * t];
                                                    l.addConstraint(o, s.create(r.extend({
                                                        bodyA: m,
                                                        bodyB: v
                                                    }, u)));
                                                }
                                            }
                                        }
                                    }
                                    o.label += " Mesh";
                                    return o;
                                };
                                e.pyramid = function(o, t, a, i, u, g, S) {
                                    return e.stack(o, t, a, i, u, g, function(M, A, v, m, x, h) {
                                        const w = Math.min(i, Math.ceil(a / 2));
                                        const y = x ? x.bounds.max.x - x.bounds.min.x : 0;
                                        if (!(m > w)) {
                                            m = w - m;
                                            const C = m;
                                            const k = a - 1 - m;
                                            if (!(v < C || v > k)) {
                                                if (h === 1) {
                                                    d.translate(x, {
                                                        x: (v + (a % 2 === 1 ? 1 : -1)) * y,
                                                        y: 0
                                                    });
                                                }
                                                const L = x ? v * y : 0;
                                                return S(o + L + v * u, A, v, m, x, h);
                                            }
                                        }
                                    });
                                };
                                e.newtonsCradle = function(o, t, a, i, u) {
                                    const g = l.create({
                                        label: "Newtons Cradle"
                                    });
                                    for(let S = 0; S < a; S++){
                                        const M = 1.9;
                                        const A = n.circle(o + S * (i * M), t + u, i, {
                                            inertia: Infinity,
                                            restitution: 1,
                                            friction: 0,
                                            frictionAir: 0.0001,
                                            slop: 1
                                        });
                                        const v = s.create({
                                            pointA: {
                                                x: o + S * (i * M),
                                                y: t
                                            },
                                            bodyB: A
                                        });
                                        l.addBody(g, A);
                                        l.addConstraint(g, v);
                                    }
                                    return g;
                                };
                                r_deprecated(e, "newtonsCradle", "Composites.newtonsCradle ➤ moved to newtonsCradle example");
                                e.car = function(o, t, a, i, u) {
                                    const group = d.nextGroup(true);
                                    const S = 20;
                                    const M = -a * 0.5 + S;
                                    const A = a * 0.5 - S;
                                    const v = 0;
                                    const m = l.create({
                                        label: "Car"
                                    });
                                    const x = n.rectangle(o, t, a, i, {
                                        collisionFilter: {
                                            group
                                        },
                                        chamfer: {
                                            radius: i * 0.5
                                        },
                                        density: 0.0002
                                    });
                                    const h = n.circle(o + M, t + v, u, {
                                        collisionFilter: {
                                            group
                                        },
                                        friction: 0.8
                                    });
                                    const w = n.circle(o + A, t + v, u, {
                                        collisionFilter: {
                                            group
                                        },
                                        friction: 0.8
                                    });
                                    const y = s.create({
                                        bodyB: x,
                                        pointB: {
                                            x: M,
                                            y: v
                                        },
                                        bodyA: h,
                                        stiffness: 1,
                                        length: 0
                                    });
                                    const C = s.create({
                                        bodyB: x,
                                        pointB: {
                                            x: A,
                                            y: v
                                        },
                                        bodyA: w,
                                        stiffness: 1,
                                        length: 0
                                    });
                                    l.addBody(m, x);
                                    l.addBody(m, h);
                                    l.addBody(m, w);
                                    l.addConstraint(m, y);
                                    l.addConstraint(m, C);
                                    return m;
                                };
                                r_deprecated(e, "car", "Composites.car ➤ moved to car example");
                                e.softBody = function(o, t, a, i, u, g, S, M, A, v) {
                                    A = r.extend({
                                        inertia: Infinity
                                    }, A);
                                    v = r.extend({
                                        stiffness: 0.2,
                                        render: {
                                            type: "line",
                                            anchors: false
                                        }
                                    }, v);
                                    const m = e.stack(o, t, a, i, u, g, function(x, h) {
                                        return n.circle(x, h, M, A);
                                    });
                                    e.mesh(m, a, i, S, v);
                                    m.label = "Soft Body";
                                    return m;
                                };
                                r_deprecated(e, "softBody", "Composites.softBody ➤ moved to softBody and cloth examples");
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(9);
                            const s = f(0);
                            const s_deprecated = s.deprecated;
                            (()=>{
                                e.create = function(d) {
                                    const n = {
                                        buckets: {},
                                        pairs: {},
                                        pairsList: [],
                                        bucketWidth: 48,
                                        bucketHeight: 48
                                    };
                                    return s.extend(n, d);
                                };
                                e.update = function(d, n, c, o) {
                                    let t;
                                    let a;
                                    let i;
                                    const c_world = c.world;
                                    const d_buckets = d.buckets;
                                    let S;
                                    let M;
                                    let A = false;
                                    for(t = 0; t < n.length; t++){
                                        const v = n[t];
                                        if (!(v.isSleeping && !o) && !(c_world.bounds && (v.bounds.max.x < c_world.bounds.min.x || v.bounds.min.x > c_world.bounds.max.x || v.bounds.max.y < c_world.bounds.min.y || v.bounds.min.y > c_world.bounds.max.y))) {
                                            const m = e._getRegion(d, v);
                                            if (!v.region || m.id !== v.region.id || o) {
                                                if (!v.region || o) {
                                                    v.region = m;
                                                }
                                                const x = e._regionUnion(m, v.region);
                                                for(a = x.startCol; a <= x.endCol; a++){
                                                    for(i = x.startRow; i <= x.endRow; i++){
                                                        M = e._getBucketId(a, i);
                                                        S = d_buckets[M];
                                                        const h = a >= m.startCol && a <= m.endCol && i >= m.startRow && i <= m.endRow;
                                                        const w = a >= v.region.startCol && a <= v.region.endCol && i >= v.region.startRow && i <= v.region.endRow;
                                                        if (!h && w && w && S) {
                                                            e._bucketRemoveBody(d, S, v);
                                                        }
                                                        if (v.region === m || h && !w || o) {
                                                            if (!S) {
                                                                S = e._createBucket(d_buckets, M);
                                                            }
                                                            e._bucketAddBody(d, S, v);
                                                        }
                                                    }
                                                }
                                                v.region = m;
                                                A = true;
                                            }
                                        }
                                    }
                                    if (A) {
                                        d.pairsList = e._createActivePairsList(d);
                                    }
                                };
                                s_deprecated(e, "update", "Grid.update ➤ replaced by Matter.Detector");
                                e.clear = function(d) {
                                    d.buckets = {};
                                    d.pairs = {};
                                    d.pairsList = [];
                                };
                                s_deprecated(e, "clear", "Grid.clear ➤ replaced by Matter.Detector");
                                e._regionUnion = function(d, n) {
                                    const c = Math.min(d.startCol, n.startCol);
                                    const o = Math.max(d.endCol, n.endCol);
                                    const t = Math.min(d.startRow, n.startRow);
                                    const a = Math.max(d.endRow, n.endRow);
                                    return e._createRegion(c, o, t, a);
                                };
                                e._getRegion = function(d, { bounds }) {
                                    const o = Math.floor(bounds.min.x / d.bucketWidth);
                                    const t = Math.floor(bounds.max.x / d.bucketWidth);
                                    const a = Math.floor(bounds.min.y / d.bucketHeight);
                                    const i = Math.floor(bounds.max.y / d.bucketHeight);
                                    return e._createRegion(o, t, a, i);
                                };
                                e._createRegion = function(startCol, endCol, startRow, endRow) {
                                    return {
                                        id: `${startCol},${endCol},${startRow},${endRow}`,
                                        startCol,
                                        endCol,
                                        startRow,
                                        endRow
                                    };
                                };
                                e._getBucketId = function(d, n) {
                                    return `C${d}R${n}`;
                                };
                                e._createBucket = function(d, n) {
                                    const c = d[n] = [];
                                    return c;
                                };
                                e._bucketAddBody = function({ pairs }, n, c) {
                                    const t = l.id;
                                    const n_length = n.length;
                                    let i;
                                    for(i = 0; i < n_length; i++){
                                        const u = n[i];
                                        if (!(c.id === u.id || c.isStatic && u.isStatic)) {
                                            const g = t(c, u);
                                            const S = pairs[g];
                                            if (S) {
                                                S[2] += 1;
                                            } else {
                                                pairs[g] = [
                                                    c,
                                                    u,
                                                    1
                                                ];
                                            }
                                        }
                                    }
                                    n.push(c);
                                };
                                e._bucketRemoveBody = function({ pairs }, n, c) {
                                    const t = l.id;
                                    let a;
                                    n.splice(s.indexOf(n, c), 1);
                                    const n_length = n.length;
                                    for(a = 0; a < n_length; a++){
                                        const u = pairs[t(c, n[a])];
                                        if (u) {
                                            u[2] -= 1;
                                        }
                                    }
                                };
                                e._createActivePairsList = function(d) {
                                    let n;
                                    const d_pairs = d.pairs;
                                    const o = s.keys(d_pairs);
                                    const o_length = o.length;
                                    const a = [];
                                    let i;
                                    for(i = 0; i < o_length; i++){
                                        n = d_pairs[o[i]];
                                        if (n[2] > 0) {
                                            a.push(n);
                                        } else {
                                            delete d_pairs[o[i]];
                                        }
                                    }
                                    return a;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(3);
                            const s = f(7);
                            const r = f(14);
                            const d = f(5);
                            const n = f(13);
                            const c = f(10);
                            const o = f(6);
                            const t = f(0);
                            const a = f(1);
                            (()=>{
                                e.create = function(i, u) {
                                    let mouse = (i ? i.mouse : null) || (u ? u.mouse : null);
                                    if (!mouse) {
                                        if (i && i.render && i.render.canvas) {
                                            mouse = r.create(i.render.canvas);
                                        } else if (u && u.element) {
                                            mouse = r.create(u.element);
                                        } else {
                                            mouse = r.create();
                                            t.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected");
                                        }
                                    }
                                    const constraint = c.create({
                                        label: "Mouse Constraint",
                                        pointA: mouse.position,
                                        pointB: {
                                            x: 0,
                                            y: 0
                                        },
                                        length: 0.01,
                                        stiffness: 0.1,
                                        angularStiffness: 1,
                                        render: {
                                            strokeStyle: "#90EE90",
                                            lineWidth: 3
                                        }
                                    });
                                    const M = {
                                        type: "mouseConstraint",
                                        mouse,
                                        element: null,
                                        body: null,
                                        constraint,
                                        collisionFilter: {
                                            category: 1,
                                            mask: 4294967295,
                                            group: 0
                                        }
                                    };
                                    const A = t.extend(M, u);
                                    d.on(i, "beforeUpdate", function() {
                                        const v = o.allBodies(i.world);
                                        e.update(A, v);
                                        e._triggerEvents(A);
                                    });
                                    return A;
                                };
                                e.update = function(i, u) {
                                    const { mouse, constraint } = i;
                                    let i_body = i.body;
                                    if (mouse.button === 0) {
                                        if (constraint.bodyB) {
                                            s.set(constraint.bodyB, false);
                                            constraint.pointA = mouse.position;
                                        } else {
                                            for(let A = 0; A < u.length; A++){
                                                i_body = u[A];
                                                if (a.contains(i_body.bounds, mouse.position) && n.canCollide(i_body.collisionFilter, i.collisionFilter)) {
                                                    for(let v = i_body.parts.length > 1 ? 1 : 0; v < i_body.parts.length; v++){
                                                        const part = i_body.parts[v];
                                                        if (l.contains(part.vertices, mouse.position)) {
                                                            constraint.pointA = mouse.position;
                                                            constraint.bodyB = i.body = i_body;
                                                            constraint.pointB = {
                                                                x: mouse.position.x - i_body.position.x,
                                                                y: mouse.position.y - i_body.position.y
                                                            };
                                                            constraint.angleB = i_body.angle;
                                                            s.set(i_body, false);
                                                            d.trigger(i, "startdrag", {
                                                                mouse,
                                                                body: i_body
                                                            });
                                                            break;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    } else {
                                        constraint.bodyB = i.body = null;
                                        constraint.pointB = null;
                                        if (i_body) {
                                            d.trigger(i, "enddrag", {
                                                mouse,
                                                body: i_body
                                            });
                                        }
                                    }
                                };
                                e._triggerEvents = function(i) {
                                    const i_mouse = i.mouse;
                                    const u_sourceEvents = i_mouse.sourceEvents;
                                    if (u_sourceEvents.mousemove) {
                                        d.trigger(i, "mousemove", {
                                            mouse: i_mouse
                                        });
                                    }
                                    if (u_sourceEvents.mousedown) {
                                        d.trigger(i, "mousedown", {
                                            mouse: i_mouse
                                        });
                                    }
                                    if (u_sourceEvents.mouseup) {
                                        d.trigger(i, "mouseup", {
                                            mouse: i_mouse
                                        });
                                    }
                                    r.clearSourceEvents(i_mouse);
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(2);
                            const s = f(8);
                            const r = f(1);
                            const d = f(12);
                            const n = f(3);
                            (()=>{
                                e.collides = function(c, o) {
                                    const t = [];
                                    for(let a = o.length, i = c.bounds, u = s.collides, g = r.overlaps, S = 0; S < a; S++){
                                        const M = o[S];
                                        const A = M.parts.length;
                                        const v = A === 1 ? 0 : 1;
                                        if (g(M.bounds, i)) {
                                            for(let m = v; m < A; m++){
                                                const x = M.parts[m];
                                                if (g(x.bounds, i)) {
                                                    const h = u(x, c);
                                                    if (h) {
                                                        t.push(h);
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    return t;
                                };
                                e.ray = function(c, o, t, a) {
                                    a = a || 1e-100;
                                    const angle = l.angle(o, t);
                                    const u = l.magnitude(l.sub(o, t));
                                    const g = (t.x + o.x) * 0.5;
                                    const S = (t.y + o.y) * 0.5;
                                    const M = d.rectangle(g, S, u, a, {
                                        angle
                                    });
                                    for(var A = e.collides(M, c), v = 0; v < A.length; v += 1){
                                        const m = A[v];
                                        m.body = m.bodyB = m.bodyA;
                                    }
                                    return A;
                                };
                                e.region = function(c, o, t) {
                                    const a = [];
                                    for (const u of c){
                                        const g = r.overlaps(u.bounds, o);
                                        if (g && !t || !g && t) {
                                            a.push(u);
                                        }
                                    }
                                    return a;
                                };
                                e.point = function(c, o) {
                                    const t = [];
                                    for (const i of c){
                                        if (r.contains(i.bounds, o)) {
                                            for(let u = i.parts.length === 1 ? 0 : 1; u < i.parts.length; u++){
                                                const part = i.parts[u];
                                                if (r.contains(part.bounds, o) && n.contains(part.vertices, o)) {
                                                    t.push(i);
                                                    break;
                                                }
                                            }
                                        }
                                    }
                                    return t;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(4);
                            const s = f(0);
                            const r = f(6);
                            const d = f(1);
                            const n = f(5);
                            const c = f(2);
                            const o = f(14);
                            (()=>{
                                let t;
                                let a;
                                if (typeof window !== "undefined") {
                                    t = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame || function(v) {
                                        window.setTimeout(function() {
                                            v(s.now());
                                        }, 1000 / 60);
                                    };
                                    a = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.webkitCancelAnimationFrame || window.msCancelAnimationFrame;
                                }
                                e._goodFps = 30;
                                e._goodDelta = 1000 / 60;
                                e.create = function(v) {
                                    const m = {
                                        engine: null,
                                        element: null,
                                        canvas: null,
                                        mouse: null,
                                        frameRequestId: null,
                                        timing: {
                                            historySize: 60,
                                            delta: 0,
                                            deltaHistory: [],
                                            lastTime: 0,
                                            lastTimestamp: 0,
                                            lastElapsed: 0,
                                            timestampElapsed: 0,
                                            timestampElapsedHistory: [],
                                            engineDeltaHistory: [],
                                            engineElapsedHistory: [],
                                            engineUpdatesHistory: [],
                                            elapsedHistory: []
                                        },
                                        options: {
                                            width: 800,
                                            height: 600,
                                            pixelRatio: 1,
                                            background: "#14151f",
                                            wireframeBackground: "#14151f",
                                            wireframeStrokeStyle: "#bbb",
                                            hasBounds: !!v.bounds,
                                            enabled: true,
                                            wireframes: true,
                                            showSleeping: true,
                                            showDebug: false,
                                            showStats: false,
                                            showPerformance: false,
                                            showBounds: false,
                                            showVelocity: false,
                                            showCollisions: false,
                                            showSeparations: false,
                                            showAxes: false,
                                            showPositions: false,
                                            showAngleIndicator: false,
                                            showIds: false,
                                            showVertexNumbers: false,
                                            showConvexHulls: false,
                                            showInternalEdges: false,
                                            showMousePosition: false
                                        }
                                    };
                                    const x = s.extend(m, v);
                                    if (x.canvas) {
                                        x.canvas.width = x.options.width || x.canvas.width;
                                        x.canvas.height = x.options.height || x.canvas.height;
                                    }
                                    x.mouse = v.mouse;
                                    x.engine = v.engine;
                                    x.canvas = x.canvas || g(x.options.width, x.options.height);
                                    x.context = x.canvas.getContext("2d");
                                    x.textures = {};
                                    x.bounds = x.bounds || {
                                        min: {
                                            x: 0,
                                            y: 0
                                        },
                                        max: {
                                            x: x.canvas.width,
                                            y: x.canvas.height
                                        }
                                    };
                                    x.controller = e;
                                    x.options.showBroadphase = false;
                                    if (x.options.pixelRatio !== 1) {
                                        e.setPixelRatio(x, x.options.pixelRatio);
                                    }
                                    if (s.isElement(x.element)) {
                                        x.element.appendChild(x.canvas);
                                    }
                                    return x;
                                };
                                e.run = function(v) {
                                    (function m(x) {
                                        v.frameRequestId = t(m);
                                        i(v, x);
                                        e.world(v, x);
                                        v.context.setTransform(v.options.pixelRatio, 0, 0, v.options.pixelRatio, 0, 0);
                                        if (v.options.showStats || v.options.showDebug) {
                                            e.stats(v, v.context, x);
                                        }
                                        if (v.options.showPerformance || v.options.showDebug) {
                                            e.performance(v, v.context, x);
                                        }
                                        v.context.setTransform(1, 0, 0, 1, 0, 0);
                                    })();
                                };
                                e.stop = function(v) {
                                    a(v.frameRequestId);
                                };
                                e.setPixelRatio = function({ options, canvas }, m) {
                                    if (m === "auto") {
                                        m = S(canvas);
                                    }
                                    options.pixelRatio = m;
                                    canvas.setAttribute("data-pixel-ratio", m);
                                    canvas.width = options.width * m;
                                    canvas.height = options.height * m;
                                    canvas.style.width = `${options.width}px`;
                                    canvas.style.height = `${options.height}px`;
                                };
                                e.setSize = function(v, m, x) {
                                    v.options.width = m;
                                    v.options.height = x;
                                    v.bounds.max.x = v.bounds.min.x + m;
                                    v.bounds.max.y = v.bounds.min.y + x;
                                    if (v.options.pixelRatio !== 1) {
                                        e.setPixelRatio(v, v.options.pixelRatio);
                                    } else {
                                        v.canvas.width = m;
                                        v.canvas.height = x;
                                    }
                                };
                                e.lookAt = function(v, m, x, h) {
                                    h = typeof h !== "undefined" ? h : true;
                                    m = s.isArray(m) ? m : [
                                        m
                                    ];
                                    x = x || {
                                        x: 0,
                                        y: 0
                                    };
                                    const w = {
                                        min: {
                                            x: Infinity,
                                            y: Infinity
                                        },
                                        max: {
                                            x: -Infinity,
                                            y: -Infinity
                                        }
                                    };
                                    for(let y = 0; y < m.length; y += 1){
                                        const C = m[y];
                                        const k = C.bounds ? C.bounds.min : C.min || C.position || C;
                                        const L = C.bounds ? C.bounds.max : C.max || C.position || C;
                                        if (k && L) {
                                            if (k.x < w.min.x) {
                                                w.min.x = k.x;
                                            }
                                            if (L.x > w.max.x) {
                                                w.max.x = L.x;
                                            }
                                            if (k.y < w.min.y) {
                                                w.min.y = k.y;
                                            }
                                            if (L.y > w.max.y) {
                                                w.max.y = L.y;
                                            }
                                        }
                                    }
                                    const $ = w.max.x - w.min.x + 2 * x.x;
                                    const B = w.max.y - w.min.y + 2 * x.y;
                                    const height = v.canvas.height;
                                    const width = v.canvas.width;
                                    const H = width / height;
                                    const U = $ / B;
                                    let z = 1;
                                    let X = 1;
                                    if (U > H) {
                                        X = U / H;
                                    } else {
                                        z = H / U;
                                    }
                                    v.options.hasBounds = true;
                                    v.bounds.min.x = w.min.x;
                                    v.bounds.max.x = w.min.x + $ * z;
                                    v.bounds.min.y = w.min.y;
                                    v.bounds.max.y = w.min.y + B * X;
                                    if (h) {
                                        v.bounds.min.x += $ * 0.5 - $ * z * 0.5;
                                        v.bounds.max.x += $ * 0.5 - $ * z * 0.5;
                                        v.bounds.min.y += B * 0.5 - B * X * 0.5;
                                        v.bounds.max.y += B * 0.5 - B * X * 0.5;
                                    }
                                    v.bounds.min.x -= x.x;
                                    v.bounds.max.x -= x.x;
                                    v.bounds.min.y -= x.y;
                                    v.bounds.max.y -= x.y;
                                    if (v.mouse) {
                                        o.setScale(v.mouse, {
                                            x: (v.bounds.max.x - v.bounds.min.x) / v.canvas.width,
                                            y: (v.bounds.max.y - v.bounds.min.y) / v.canvas.height
                                        });
                                        o.setOffset(v.mouse, v.bounds.min);
                                    }
                                };
                                e.startViewTransform = function(v) {
                                    const m = v.bounds.max.x - v.bounds.min.x;
                                    const x = v.bounds.max.y - v.bounds.min.y;
                                    const h = m / v.options.width;
                                    const w = x / v.options.height;
                                    v.context.setTransform(v.options.pixelRatio / h, 0, 0, v.options.pixelRatio / w, 0, 0);
                                    v.context.translate(-v.bounds.min.x, -v.bounds.min.y);
                                };
                                e.endViewTransform = function(v) {
                                    v.context.setTransform(v.options.pixelRatio, 0, 0, v.options.pixelRatio, 0, 0);
                                };
                                e.world = function(v, m) {
                                    const x = s.now();
                                    const v_engine = v.engine;
                                    const h_world = v_engine.world;
                                    const { canvas, context, options, timing } = v;
                                    const $ = r.allBodies(h_world);
                                    const B = r.allConstraints(h_world);
                                    const R = options.wireframes ? options.wireframeBackground : options.background;
                                    let E = [];
                                    let H = [];
                                    let U;
                                    const z = {
                                        timestamp: v_engine.timing.timestamp
                                    };
                                    n.trigger(v, "beforeRender", z);
                                    if (v.currentBackground !== R) {
                                        A(v, R);
                                    }
                                    context.globalCompositeOperation = "source-in";
                                    context.fillStyle = "transparent";
                                    context.fillRect(0, 0, canvas.width, canvas.height);
                                    context.globalCompositeOperation = "source-over";
                                    if (options.hasBounds) {
                                        for(U = 0; U < $.length; U++){
                                            const X = $[U];
                                            if (d.overlaps(X.bounds, v.bounds)) {
                                                E.push(X);
                                            }
                                        }
                                        for(U = 0; U < B.length; U++){
                                            const J = B[U];
                                            const { bodyA, bodyB } = J;
                                            let le = J.pointA;
                                            let O = J.pointB;
                                            if (bodyA) {
                                                le = c.add(bodyA.position, J.pointA);
                                            }
                                            if (bodyB) {
                                                O = c.add(bodyB.position, J.pointB);
                                            }
                                            if (!(!le || !O) && (d.contains(v.bounds, le) || d.contains(v.bounds, O))) {
                                                H.push(J);
                                            }
                                        }
                                        e.startViewTransform(v);
                                        if (v.mouse) {
                                            o.setScale(v.mouse, {
                                                x: (v.bounds.max.x - v.bounds.min.x) / v.options.width,
                                                y: (v.bounds.max.y - v.bounds.min.y) / v.options.height
                                            });
                                            o.setOffset(v.mouse, v.bounds.min);
                                        }
                                    } else {
                                        H = B;
                                        E = $;
                                        if (v.options.pixelRatio !== 1) {
                                            v.context.setTransform(v.options.pixelRatio, 0, 0, v.options.pixelRatio, 0, 0);
                                        }
                                    }
                                    if (!options.wireframes || v_engine.enableSleeping && options.showSleeping) {
                                        e.bodies(v, E, context);
                                    } else {
                                        if (options.showConvexHulls) {
                                            e.bodyConvexHulls(v, E, context);
                                        }
                                        e.bodyWireframes(v, E, context);
                                    }
                                    if (options.showBounds) {
                                        e.bodyBounds(v, E, context);
                                    }
                                    if (options.showAxes || options.showAngleIndicator) {
                                        e.bodyAxes(v, E, context);
                                    }
                                    if (options.showPositions) {
                                        e.bodyPositions(v, E, context);
                                    }
                                    if (options.showVelocity) {
                                        e.bodyVelocity(v, E, context);
                                    }
                                    if (options.showIds) {
                                        e.bodyIds(v, E, context);
                                    }
                                    if (options.showSeparations) {
                                        e.separations(v, v_engine.pairs.list, context);
                                    }
                                    if (options.showCollisions) {
                                        e.collisions(v, v_engine.pairs.list, context);
                                    }
                                    if (options.showVertexNumbers) {
                                        e.vertexNumbers(v, E, context);
                                    }
                                    if (options.showMousePosition) {
                                        e.mousePosition(v, v.mouse, context);
                                    }
                                    e.constraints(H, context);
                                    if (options.hasBounds) {
                                        e.endViewTransform(v);
                                    }
                                    n.trigger(v, "afterRender", z);
                                    timing.lastElapsed = s.now() - x;
                                };
                                e.stats = function({ engine }, m, x) {
                                    const engine_world = engine.world;
                                    let Part = 0;
                                    const k = 55;
                                    const L = 44;
                                    let $ = 0;
                                    const B = 0;
                                    for(var y = r.allBodies(engine_world), R = 0; R < y.length; R += 1){
                                        Part += y[R].parts.length;
                                    }
                                    const E = {
                                        Part,
                                        Body: y.length,
                                        Cons: r.allConstraints(engine_world).length,
                                        Comp: r.allComposites(engine_world).length,
                                        Pair: engine.pairs.list.length
                                    };
                                    m.fillStyle = "#0e0f19";
                                    m.fillRect($, B, k * 5.5, L);
                                    m.font = "12px Arial";
                                    m.textBaseline = "top";
                                    m.textAlign = "right";
                                    for(const H in E){
                                        const U = E[H];
                                        m.fillStyle = "#aaa";
                                        m.fillText(H, $ + k, B + 8);
                                        m.fillStyle = "#eee";
                                        m.fillText(U, $ + k, B + 26);
                                        $ += k;
                                    }
                                };
                                e.performance = function({ engine, timing }, m) {
                                    const { deltaHistory, elapsedHistory, timestampElapsedHistory, engineDeltaHistory, engineUpdatesHistory, engineElapsedHistory } = timing;
                                    const lastUpdatesPerFrame = engine.timing.lastUpdatesPerFrame;
                                    const lastDelta = engine.timing.lastDelta;
                                    const E = u(deltaHistory);
                                    const H = u(elapsedHistory);
                                    const U = u(engineDeltaHistory);
                                    const z = u(engineUpdatesHistory);
                                    const X = u(engineElapsedHistory);
                                    const J = u(timestampElapsedHistory);
                                    const ne = J / E || 0;
                                    const Se = Math.round(E / lastDelta);
                                    const le = 1000 / E || 0;
                                    const O = 4;
                                    const fe = 12;
                                    const ee = 60;
                                    const Ee = 34;
                                    const de = 10;
                                    const ve = 69;
                                    m.fillStyle = "#0e0f19";
                                    m.fillRect(0, 50, fe * 5 + ee * 6 + 22, Ee);
                                    e.status(m, de, ve, ee, O, deltaHistory.length, `${Math.round(le)} fps`, le / e._goodFps, function(ae) {
                                        return deltaHistory[ae] / E - 1;
                                    });
                                    e.status(m, de + fe + ee, ve, ee, O, engineDeltaHistory.length, `${lastDelta.toFixed(2)} dt`, e._goodDelta / lastDelta, function(ae) {
                                        return engineDeltaHistory[ae] / U - 1;
                                    });
                                    e.status(m, de + (fe + ee) * 2, ve, ee, O, engineUpdatesHistory.length, `${lastUpdatesPerFrame} upf`, s.clamp(z / Se || 1, 0, 1) ** 4, function(ae) {
                                        return engineUpdatesHistory[ae] / z - 1;
                                    });
                                    e.status(m, de + (fe + ee) * 3, ve, ee, O, engineElapsedHistory.length, `${X.toFixed(2)} ut`, 1 - lastUpdatesPerFrame * X / e._goodFps, function(ae) {
                                        return engineElapsedHistory[ae] / X - 1;
                                    });
                                    e.status(m, de + (fe + ee) * 4, ve, ee, O, elapsedHistory.length, `${H.toFixed(2)} rt`, 1 - H / e._goodFps, function(ae) {
                                        return elapsedHistory[ae] / H - 1;
                                    });
                                    e.status(m, de + (fe + ee) * 5, ve, ee, O, timestampElapsedHistory.length, `${ne.toFixed(2)} x`, ne * ne * ne, function(ae) {
                                        return (timestampElapsedHistory[ae] / deltaHistory[ae] / ne || 0) - 1;
                                    });
                                };
                                e.status = function(v, m, x, h, w, y, C, k, L) {
                                    v.strokeStyle = "#888";
                                    v.fillStyle = "#444";
                                    v.lineWidth = 1;
                                    v.fillRect(m, x + 7, h, 1);
                                    v.beginPath();
                                    v.moveTo(m, x + 7 - w * s.clamp(0.4 * L(0), -2, 2));
                                    for(let $ = 0; $ < h; $ += 1){
                                        v.lineTo(m + $, x + 7 - ($ < y ? w * s.clamp(0.4 * L($), -2, 2) : 0));
                                    }
                                    v.stroke();
                                    v.fillStyle = `hsl(${s.clamp(25 + 95 * k, 0, 120)},100%,60%)`;
                                    v.fillRect(m, x - 7, 4, 4);
                                    v.font = "12px Arial";
                                    v.textBaseline = "middle";
                                    v.textAlign = "right";
                                    v.fillStyle = "#eee";
                                    v.fillText(C, m + h, x - 5);
                                };
                                e.constraints = function(v, m) {
                                    const x = m;
                                    for (const w of v){
                                        if (!(!w.render.visible || !w.pointA || !w.pointB)) {
                                            const { bodyA, bodyB } = w;
                                            let k;
                                            var L;
                                            if (bodyA) {
                                                k = c.add(bodyA.position, w.pointA);
                                            } else {
                                                k = w.pointA;
                                            }
                                            if (w.render.type === "pin") {
                                                x.beginPath();
                                                x.arc(k.x, k.y, 3, 0, 2 * Math.PI);
                                                x.closePath();
                                            } else {
                                                if (bodyB) {
                                                    L = c.add(bodyB.position, w.pointB);
                                                } else {
                                                    L = w.pointB;
                                                }
                                                x.beginPath();
                                                x.moveTo(k.x, k.y);
                                                if (w.render.type === "spring") {
                                                    const $ = c.sub(L, k);
                                                    const B = c.perp(c.normalise($));
                                                    let E;
                                                    for(let R = Math.ceil(s.clamp(w.length / 5, 12, 20)), H = 1; H < R; H += 1){
                                                        E = H % 2 === 0 ? 1 : -1;
                                                        x.lineTo(k.x + $.x * (H / R) + B.x * E * 4, k.y + $.y * (H / R) + B.y * E * 4);
                                                    }
                                                }
                                                x.lineTo(L.x, L.y);
                                            }
                                            if (w.render.lineWidth) {
                                                x.lineWidth = w.render.lineWidth;
                                                x.strokeStyle = w.render.strokeStyle;
                                                x.stroke();
                                            }
                                            if (w.render.anchors) {
                                                x.fillStyle = w.render.strokeStyle;
                                                x.beginPath();
                                                x.arc(k.x, k.y, 3, 0, 2 * Math.PI);
                                                x.arc(L.x, L.y, 3, 0, 2 * Math.PI);
                                                x.closePath();
                                                x.fill();
                                            }
                                        }
                                    }
                                };
                                e.bodies = function(v, m, x) {
                                    const h = x;
                                    v.engine;
                                    const v_options = v.options;
                                    const y = v_options.showInternalEdges || !v_options.wireframes;
                                    let C;
                                    let k;
                                    let L;
                                    let $;
                                    for(L = 0; L < m.length; L++){
                                        C = m[L];
                                        if (C.render.visible) {
                                            for($ = C.parts.length > 1 ? 1 : 0; $ < C.parts.length; $++){
                                                k = C.parts[$];
                                                if (k.render.visible) {
                                                    if (v_options.showSleeping && C.isSleeping) {
                                                        h.globalAlpha = 0.5 * k.render.opacity;
                                                    } else if (k.render.opacity !== 1) {
                                                        h.globalAlpha = k.render.opacity;
                                                    }
                                                    if (k.render.sprite && k.render.sprite.texture && !v_options.wireframes) {
                                                        const B = k.render.sprite;
                                                        const R = M(v, B.texture);
                                                        h.translate(k.position.x, k.position.y);
                                                        h.rotate(k.angle);
                                                        h.drawImage(R, R.width * -B.xOffset * B.xScale, R.height * -B.yOffset * B.yScale, R.width * B.xScale, R.height * B.yScale);
                                                        h.rotate(-k.angle);
                                                        h.translate(-k.position.x, -k.position.y);
                                                    } else {
                                                        if (k.circleRadius) {
                                                            h.beginPath();
                                                            h.arc(k.position.x, k.position.y, k.circleRadius, 0, 2 * Math.PI);
                                                        } else {
                                                            h.beginPath();
                                                            h.moveTo(k.vertices[0].x, k.vertices[0].y);
                                                            for(let E = 1; E < k.vertices.length; E++){
                                                                if (!k.vertices[E - 1].isInternal || y) {
                                                                    h.lineTo(k.vertices[E].x, k.vertices[E].y);
                                                                } else {
                                                                    h.moveTo(k.vertices[E].x, k.vertices[E].y);
                                                                }
                                                                if (k.vertices[E].isInternal && !y) {
                                                                    h.moveTo(k.vertices[(E + 1) % k.vertices.length].x, k.vertices[(E + 1) % k.vertices.length].y);
                                                                }
                                                            }
                                                            h.lineTo(k.vertices[0].x, k.vertices[0].y);
                                                            h.closePath();
                                                        }
                                                        if (v_options.wireframes) {
                                                            h.lineWidth = 1;
                                                            h.strokeStyle = v.options.wireframeStrokeStyle;
                                                            h.stroke();
                                                        } else {
                                                            h.fillStyle = k.render.fillStyle;
                                                            if (k.render.lineWidth) {
                                                                h.lineWidth = k.render.lineWidth;
                                                                h.strokeStyle = k.render.strokeStyle;
                                                                h.stroke();
                                                            }
                                                            h.fill();
                                                        }
                                                    }
                                                    h.globalAlpha = 1;
                                                }
                                            }
                                        }
                                    }
                                };
                                e.bodyWireframes = function(v, m, x) {
                                    const h = x;
                                    const showInternalEdges = v.options.showInternalEdges;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    let $;
                                    h.beginPath();
                                    for(k = 0; k < m.length; k++){
                                        y = m[k];
                                        if (y.render.visible) {
                                            for($ = y.parts.length > 1 ? 1 : 0; $ < y.parts.length; $++){
                                                C = y.parts[$];
                                                h.moveTo(C.vertices[0].x, C.vertices[0].y);
                                                for(L = 1; L < C.vertices.length; L++){
                                                    if (!C.vertices[L - 1].isInternal || showInternalEdges) {
                                                        h.lineTo(C.vertices[L].x, C.vertices[L].y);
                                                    } else {
                                                        h.moveTo(C.vertices[L].x, C.vertices[L].y);
                                                    }
                                                    if (C.vertices[L].isInternal && !showInternalEdges) {
                                                        h.moveTo(C.vertices[(L + 1) % C.vertices.length].x, C.vertices[(L + 1) % C.vertices.length].y);
                                                    }
                                                }
                                                h.lineTo(C.vertices[0].x, C.vertices[0].y);
                                            }
                                        }
                                    }
                                    h.lineWidth = 1;
                                    h.strokeStyle = v.options.wireframeStrokeStyle;
                                    h.stroke();
                                };
                                e.bodyConvexHulls = function(v, m, x) {
                                    const h = x;
                                    let w;
                                    let y;
                                    let C;
                                    h.beginPath();
                                    for(y = 0; y < m.length; y++){
                                        w = m[y];
                                        if (!(!w.render.visible || w.parts.length === 1)) {
                                            h.moveTo(w.vertices[0].x, w.vertices[0].y);
                                            for(C = 1; C < w.vertices.length; C++){
                                                h.lineTo(w.vertices[C].x, w.vertices[C].y);
                                            }
                                            h.lineTo(w.vertices[0].x, w.vertices[0].y);
                                        }
                                    }
                                    h.lineWidth = 1;
                                    h.strokeStyle = "rgba(255,255,255,0.2)";
                                    h.stroke();
                                };
                                e.vertexNumbers = function(v, m, x) {
                                    const h = x;
                                    let w;
                                    let y;
                                    let C;
                                    for(w = 0; w < m.length; w++){
                                        const k = m[w].parts;
                                        for(C = k.length > 1 ? 1 : 0; C < k.length; C++){
                                            const L = k[C];
                                            for(y = 0; y < L.vertices.length; y++){
                                                h.fillStyle = "rgba(255,255,255,0.2)";
                                                h.fillText(`${w}_${y}`, L.position.x + (L.vertices[y].x - L.position.x) * 0.8, L.position.y + (L.vertices[y].y - L.position.y) * 0.8);
                                            }
                                        }
                                    }
                                };
                                e.mousePosition = function(v, m, x) {
                                    const h = x;
                                    h.fillStyle = "rgba(255,255,255,0.8)";
                                    h.fillText(`${m.position.x}  ${m.position.y}`, m.position.x + 5, m.position.y - 5);
                                };
                                e.bodyBounds = function(v, m, x) {
                                    const h = x;
                                    v.engine;
                                    const v_options = v.options;
                                    h.beginPath();
                                    for(let y = 0; y < m.length; y++){
                                        const C = m[y];
                                        if (C.render.visible) {
                                            for(let k = m[y].parts, L = k.length > 1 ? 1 : 0; L < k.length; L++){
                                                const $ = k[L];
                                                h.rect($.bounds.min.x, $.bounds.min.y, $.bounds.max.x - $.bounds.min.x, $.bounds.max.y - $.bounds.min.y);
                                            }
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.strokeStyle = "rgba(255,255,255,0.08)";
                                    } else {
                                        h.strokeStyle = "rgba(0,0,0,0.1)";
                                    }
                                    h.lineWidth = 1;
                                    h.stroke();
                                };
                                e.bodyAxes = function(v, m, x) {
                                    const h = x;
                                    v.engine;
                                    const v_options = v.options;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    h.beginPath();
                                    for(C = 0; C < m.length; C++){
                                        const $ = m[C];
                                        const B = $.parts;
                                        if ($.render.visible) {
                                            if (v_options.showAxes) {
                                                for(k = B.length > 1 ? 1 : 0; k < B.length; k++){
                                                    y = B[k];
                                                    for(L = 0; L < y.axes.length; L++){
                                                        const R = y.axes[L];
                                                        h.moveTo(y.position.x, y.position.y);
                                                        h.lineTo(y.position.x + R.x * 20, y.position.y + R.y * 20);
                                                    }
                                                }
                                            } else {
                                                for(k = B.length > 1 ? 1 : 0; k < B.length; k++){
                                                    y = B[k];
                                                    for(L = 0; L < y.axes.length; L++){
                                                        h.moveTo(y.position.x, y.position.y);
                                                        h.lineTo((y.vertices[0].x + y.vertices[y.vertices.length - 1].x) / 2, (y.vertices[0].y + y.vertices[y.vertices.length - 1].y) / 2);
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.strokeStyle = "indianred";
                                        h.lineWidth = 1;
                                    } else {
                                        h.strokeStyle = "rgba(255, 255, 255, 0.4)";
                                        h.globalCompositeOperation = "overlay";
                                        h.lineWidth = 2;
                                    }
                                    h.stroke();
                                    h.globalCompositeOperation = "source-over";
                                };
                                e.bodyPositions = function(v, m, x) {
                                    const h = x;
                                    v.engine;
                                    const v_options = v.options;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    h.beginPath();
                                    for(k = 0; k < m.length; k++){
                                        y = m[k];
                                        if (y.render.visible) {
                                            for(L = 0; L < y.parts.length; L++){
                                                C = y.parts[L];
                                                h.arc(C.position.x, C.position.y, 3, 0, 2 * Math.PI, false);
                                                h.closePath();
                                            }
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.fillStyle = "indianred";
                                    } else {
                                        h.fillStyle = "rgba(0,0,0,0.5)";
                                    }
                                    h.fill();
                                    h.beginPath();
                                    for(k = 0; k < m.length; k++){
                                        y = m[k];
                                        if (y.render.visible) {
                                            h.arc(y.positionPrev.x, y.positionPrev.y, 2, 0, 2 * Math.PI, false);
                                            h.closePath();
                                        }
                                    }
                                    h.fillStyle = "rgba(255,165,0,0.8)";
                                    h.fill();
                                };
                                e.bodyVelocity = function(v, m, x) {
                                    const h = x;
                                    h.beginPath();
                                    for (const y of m){
                                        if (y.render.visible) {
                                            const C = l.getVelocity(y);
                                            h.moveTo(y.position.x, y.position.y);
                                            h.lineTo(y.position.x + C.x, y.position.y + C.y);
                                        }
                                    }
                                    h.lineWidth = 3;
                                    h.strokeStyle = "cornflowerblue";
                                    h.stroke();
                                };
                                e.bodyIds = function(v, m, x) {
                                    const h = x;
                                    let w;
                                    let y;
                                    for(w = 0; w < m.length; w++){
                                        if (m[w].render.visible) {
                                            const C = m[w].parts;
                                            for(y = C.length > 1 ? 1 : 0; y < C.length; y++){
                                                const k = C[y];
                                                h.font = "12px Arial";
                                                h.fillStyle = "rgba(255,255,255,0.5)";
                                                h.fillText(k.id, k.position.x + 10, k.position.y - 10);
                                            }
                                        }
                                    }
                                };
                                e.collisions = function(v, m, x) {
                                    const h = x;
                                    const v_options = v.options;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    h.beginPath();
                                    for(k = 0; k < m.length; k++){
                                        y = m[k];
                                        if (y.isActive) {
                                            C = y.collision;
                                            for(L = 0; L < y.contactCount; L++){
                                                const $ = y.contacts[L];
                                                const B = $.vertex;
                                                h.rect(B.x - 1.5, B.y - 1.5, 3.5, 3.5);
                                            }
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.fillStyle = "rgba(255,255,255,0.7)";
                                    } else {
                                        h.fillStyle = "orange";
                                    }
                                    h.fill();
                                    h.beginPath();
                                    for(k = 0; k < m.length; k++){
                                        y = m[k];
                                        if (!!y.isActive && (C = y.collision, y.contactCount > 0)) {
                                            let R = y.contacts[0].vertex.x;
                                            let E = y.contacts[0].vertex.y;
                                            if (y.contactCount === 2) {
                                                R = (y.contacts[0].vertex.x + y.contacts[1].vertex.x) / 2;
                                                E = (y.contacts[0].vertex.y + y.contacts[1].vertex.y) / 2;
                                            }
                                            if (C.bodyB === C.supports[0].body || C.bodyA.isStatic === true) {
                                                h.moveTo(R - C.normal.x * 8, E - C.normal.y * 8);
                                            } else {
                                                h.moveTo(R + C.normal.x * 8, E + C.normal.y * 8);
                                            }
                                            h.lineTo(R, E);
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.strokeStyle = "rgba(255,165,0,0.7)";
                                    } else {
                                        h.strokeStyle = "orange";
                                    }
                                    h.lineWidth = 1;
                                    h.stroke();
                                };
                                e.separations = function(v, m, x) {
                                    const h = x;
                                    const v_options = v.options;
                                    let y;
                                    let C;
                                    let k;
                                    let L;
                                    let $;
                                    h.beginPath();
                                    for($ = 0; $ < m.length; $++){
                                        y = m[$];
                                        if (y.isActive) {
                                            C = y.collision;
                                            k = C.bodyA;
                                            L = C.bodyB;
                                            let B = 1;
                                            if (!L.isStatic && !k.isStatic) {
                                                B = 0.5;
                                            }
                                            if (L.isStatic) {
                                                B = 0;
                                            }
                                            h.moveTo(L.position.x, L.position.y);
                                            h.lineTo(L.position.x - C.penetration.x * B, L.position.y - C.penetration.y * B);
                                            B = 1;
                                            if (!L.isStatic && !k.isStatic) {
                                                B = 0.5;
                                            }
                                            if (k.isStatic) {
                                                B = 0;
                                            }
                                            h.moveTo(k.position.x, k.position.y);
                                            h.lineTo(k.position.x + C.penetration.x * B, k.position.y + C.penetration.y * B);
                                        }
                                    }
                                    if (v_options.wireframes) {
                                        h.strokeStyle = "rgba(255,165,0,0.5)";
                                    } else {
                                        h.strokeStyle = "orange";
                                    }
                                    h.stroke();
                                };
                                e.inspector = function(v, m) {
                                    v.engine;
                                    const { selected, render } = v;
                                    const render_options = render.options;
                                    let y;
                                    if (render_options.hasBounds) {
                                        const C = render.bounds.max.x - render.bounds.min.x;
                                        const k = render.bounds.max.y - render.bounds.min.y;
                                        const L = C / render.options.width;
                                        const $ = k / render.options.height;
                                        m.scale(1 / L, 1 / $);
                                        m.translate(-render.bounds.min.x, -render.bounds.min.y);
                                    }
                                    for(let B = 0; B < selected.length; B++){
                                        const R = selected[B].data;
                                        m.translate(0.5, 0.5);
                                        m.lineWidth = 1;
                                        m.strokeStyle = "rgba(255,165,0,0.9)";
                                        m.setLineDash([
                                            1,
                                            2
                                        ]);
                                        switch(R.type){
                                            case "body":
                                                y = R.bounds;
                                                m.beginPath();
                                                m.rect(Math.floor(y.min.x - 3), Math.floor(y.min.y - 3), Math.floor(y.max.x - y.min.x + 6), Math.floor(y.max.y - y.min.y + 6));
                                                m.closePath();
                                                m.stroke();
                                                break;
                                            case "constraint":
                                                let E = R.pointA;
                                                if (R.bodyA) {
                                                    E = R.pointB;
                                                }
                                                m.beginPath();
                                                m.arc(E.x, E.y, 10, 0, 2 * Math.PI);
                                                m.closePath();
                                                m.stroke();
                                                break;
                                        }
                                        m.setLineDash([]);
                                        m.translate(-0.5, -0.5);
                                    }
                                    if (v.selectStart !== null) {
                                        m.translate(0.5, 0.5);
                                        m.lineWidth = 1;
                                        m.strokeStyle = "rgba(255,165,0,0.6)";
                                        m.fillStyle = "rgba(255,165,0,0.1)";
                                        y = v.selectBounds;
                                        m.beginPath();
                                        m.rect(Math.floor(y.min.x), Math.floor(y.min.y), Math.floor(y.max.x - y.min.x), Math.floor(y.max.y - y.min.y));
                                        m.closePath();
                                        m.stroke();
                                        m.fill();
                                        m.translate(-0.5, -0.5);
                                    }
                                    if (render_options.hasBounds) {
                                        m.setTransform(1, 0, 0, 1, 0, 0);
                                    }
                                };
                                var i = ({ engine, timing }, m)=>{
                                    const timing_historySize = timing.historySize;
                                    const timestamp = engine.timing.timestamp;
                                    timing.delta = m - timing.lastTime || e._goodDelta;
                                    timing.lastTime = m;
                                    timing.timestampElapsed = timestamp - timing.lastTimestamp || 0;
                                    timing.lastTimestamp = timestamp;
                                    timing.deltaHistory.unshift(timing.delta);
                                    timing.deltaHistory.length = Math.min(timing.deltaHistory.length, timing_historySize);
                                    timing.engineDeltaHistory.unshift(engine.timing.lastDelta);
                                    timing.engineDeltaHistory.length = Math.min(timing.engineDeltaHistory.length, timing_historySize);
                                    timing.timestampElapsedHistory.unshift(timing.timestampElapsed);
                                    timing.timestampElapsedHistory.length = Math.min(timing.timestampElapsedHistory.length, timing_historySize);
                                    timing.engineUpdatesHistory.unshift(engine.timing.lastUpdatesPerFrame);
                                    timing.engineUpdatesHistory.length = Math.min(timing.engineUpdatesHistory.length, timing_historySize);
                                    timing.engineElapsedHistory.unshift(engine.timing.lastElapsed);
                                    timing.engineElapsedHistory.length = Math.min(timing.engineElapsedHistory.length, timing_historySize);
                                    timing.elapsedHistory.unshift(timing.lastElapsed);
                                    timing.elapsedHistory.length = Math.min(timing.elapsedHistory.length, timing_historySize);
                                };
                                var u = (v)=>{
                                    let m = 0;
                                    for(let x = 0; x < v.length; x += 1){
                                        m += v[x];
                                    }
                                    return m / v.length || 0;
                                };
                                var g = (width, height)=>{
                                    const canvasElement = document.createElement("canvas");
                                    canvasElement.width = width;
                                    canvasElement.height = height;
                                    canvasElement.oncontextmenu = function() {
                                        return false;
                                    };
                                    canvasElement.onselectstart = function() {
                                        return false;
                                    };
                                    return canvasElement;
                                };
                                var S = (canvas)=>{
                                    const m = canvas.getContext("2d");
                                    const x = window.devicePixelRatio || 1;
                                    const h = m.webkitBackingStorePixelRatio || m.mozBackingStorePixelRatio || m.msBackingStorePixelRatio || m.oBackingStorePixelRatio || m.backingStorePixelRatio || 1;
                                    return x / h;
                                };
                                var M = (v, texture)=>{
                                    let x = v.textures[texture];
                                    return x || (x = v.textures[texture] = new Image, x.src = texture, x);
                                };
                                var A = (v, m)=>{
                                    let x = m;
                                    if (/(jpg|gif|png)$/.test(m)) {
                                        x = `url(${m})`;
                                    }
                                    v.canvas.style.background = x;
                                    v.canvas.style.backgroundSize = "contain";
                                    v.currentBackground = m;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(5);
                            const s = f(17);
                            const r = f(0);
                            (()=>{
                                e._maxFrameDelta = 1000 / 15;
                                e._frameDeltaFallback = 1000 / 60;
                                e._timeBufferMargin = 1.5;
                                e._elapsedNextEstimate = 1;
                                e._smoothingLowerBound = 0.1;
                                e._smoothingUpperBound = 0.9;
                                e.create = function(n) {
                                    const c = {
                                        delta: 16.666666666666668,
                                        frameDelta: null,
                                        frameDeltaSmoothing: true,
                                        frameDeltaSnapping: true,
                                        frameDeltaHistory: [],
                                        frameDeltaHistorySize: 100,
                                        frameRequestId: null,
                                        timeBuffer: 0,
                                        timeLastTick: null,
                                        maxUpdates: null,
                                        maxFrameTime: 33.333333333333336,
                                        lastUpdatesDeferred: 0,
                                        enabled: true
                                    };
                                    const o = r.extend(c, n);
                                    o.fps = 0;
                                    return o;
                                };
                                e.run = function(n, c) {
                                    n.timeBuffer = e._frameDeltaFallback;
                                    (function o(t) {
                                        n.frameRequestId = e._onNextFrame(n, o);
                                        if (t && n.enabled) {
                                            e.tick(n, c, t);
                                        }
                                    })();
                                    return n;
                                };
                                e.tick = function(n, c, o) {
                                    const t = r.now();
                                    const n_delta = n.delta;
                                    let i = 0;
                                    let u = o - n.timeLastTick;
                                    if (!u || !n.timeLastTick || u > Math.max(e._maxFrameDelta, n.maxFrameTime)) {
                                        u = n.frameDelta || e._frameDeltaFallback;
                                    }
                                    if (n.frameDeltaSmoothing) {
                                        n.frameDeltaHistory.push(u);
                                        n.frameDeltaHistory = n.frameDeltaHistory.slice(-n.frameDeltaHistorySize);
                                        const g = n.frameDeltaHistory.slice(0).sort();
                                        const S = n.frameDeltaHistory.slice(g.length * e._smoothingLowerBound, g.length * e._smoothingUpperBound);
                                        const M = d(S);
                                        u = M || u;
                                    }
                                    if (n.frameDeltaSnapping) {
                                        u = 1000 / Math.round(1000 / u);
                                    }
                                    n.frameDelta = u;
                                    n.timeLastTick = o;
                                    n.timeBuffer += n.frameDelta;
                                    n.timeBuffer = r.clamp(n.timeBuffer, 0, n.frameDelta + n_delta * e._timeBufferMargin);
                                    n.lastUpdatesDeferred = 0;
                                    const A = n.maxUpdates || Math.ceil(n.maxFrameTime / n_delta);
                                    const v = {
                                        timestamp: c.timing.timestamp
                                    };
                                    l.trigger(n, "beforeTick", v);
                                    l.trigger(n, "tick", v);
                                    const m = r.now();
                                    while(n_delta > 0 && n.timeBuffer >= n_delta * e._timeBufferMargin){
                                        l.trigger(n, "beforeUpdate", v);
                                        s.update(c, n_delta);
                                        l.trigger(n, "afterUpdate", v);
                                        n.timeBuffer -= n_delta;
                                        i += 1;
                                        const x = r.now() - t;
                                        const h = r.now() - m;
                                        const w = x + e._elapsedNextEstimate * h / i;
                                        if (i >= A || w > n.maxFrameTime) {
                                            n.lastUpdatesDeferred = Math.round(Math.max(0, n.timeBuffer / n_delta - e._timeBufferMargin));
                                            break;
                                        }
                                    }
                                    c.timing.lastUpdatesPerFrame = i;
                                    l.trigger(n, "afterTick", v);
                                    if (n.frameDeltaHistory.length >= 100) {
                                        if (n.lastUpdatesDeferred && Math.round(n.frameDelta / n_delta) > A) {
                                            r.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs.");
                                        } else if (n.lastUpdatesDeferred) {
                                            r.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs.");
                                        }
                                        if (typeof n.isFixed !== "undefined") {
                                            r.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs.");
                                        }
                                        if (n.deltaMin || n.deltaMax) {
                                            r.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs.");
                                        }
                                        if (n.fps !== 0) {
                                            r.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs.");
                                        }
                                    }
                                };
                                e.stop = function(n) {
                                    e._cancelNextFrame(n);
                                };
                                e._onNextFrame = function(n, c) {
                                    if (typeof window !== "undefined" && window.requestAnimationFrame) {
                                        n.frameRequestId = window.requestAnimationFrame(c);
                                    } else {
                                        throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");
                                    }
                                    return n.frameRequestId;
                                };
                                e._cancelNextFrame = function(n) {
                                    if (typeof window !== "undefined" && window.cancelAnimationFrame) {
                                        window.cancelAnimationFrame(n.frameRequestId);
                                    } else {
                                        throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.");
                                    }
                                };
                                var d = (n)=>{
                                    let c = 0;
                                    for(var o = n.length, t = 0; t < o; t += 1){
                                        c += n[t];
                                    }
                                    return c / o || 0;
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(8);
                            const s = f(0);
                            const s_deprecated = s.deprecated;
                            (()=>{
                                e.collides = function(d, n) {
                                    return l.collides(d, n);
                                };
                                s_deprecated(e, "collides", "SAT.collides ➤ replaced by Collision.collides");
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            f(1);
                            const l = f(0);
                            (()=>{
                                e.pathToVertices = function(s, r) {
                                    if (typeof window !== "undefined" && !("SVGPathSeg" in window)) {
                                        l.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");
                                    }
                                    let d;
                                    let n;
                                    let c;
                                    let o;
                                    let t;
                                    let a;
                                    let i;
                                    let u;
                                    let g;
                                    let S;
                                    const M = [];
                                    let A;
                                    let v;
                                    let m = 0;
                                    let x = 0;
                                    let h = 0;
                                    r = r || 15;
                                    const w = (C, k, L)=>{
                                        const $ = L % 2 === 1 && L > 1;
                                        if (!g || C != g.x || k != g.y) {
                                            if (g && $) {
                                                A = g.x;
                                                v = g.y;
                                            } else {
                                                A = 0;
                                                v = 0;
                                            }
                                            const B = {
                                                x: A + C,
                                                y: v + k
                                            };
                                            if ($ || !g) {
                                                g = B;
                                            }
                                            M.push(B);
                                            x = A + C;
                                            h = v + k;
                                        }
                                    };
                                    const y = (C)=>{
                                        const k = C.pathSegTypeAsLetter.toUpperCase();
                                        if (k !== "Z") {
                                            switch(k){
                                                case "M":
                                                case "L":
                                                case "T":
                                                case "C":
                                                case "S":
                                                case "Q":
                                                    x = C.x;
                                                    h = C.y;
                                                    break;
                                                case "H":
                                                    x = C.x;
                                                    break;
                                                case "V":
                                                    h = C.y;
                                                    break;
                                            }
                                            w(x, h, C.pathSegType);
                                        }
                                    };
                                    e._svgPathToAbsolute(s);
                                    c = s.getTotalLength();
                                    a = [];
                                    for(d = 0; d < s.pathSegList.numberOfItems; d += 1){
                                        a.push(s.pathSegList.getItem(d));
                                    }
                                    for(i = a.concat(); m < c;){
                                        S = s.getPathSegAtLength(m);
                                        t = a[S];
                                        if (t != u) {
                                            while(i.length && i[0] != t){
                                                y(i.shift());
                                            }
                                            u = t;
                                        }
                                        switch(t.pathSegTypeAsLetter.toUpperCase()){
                                            case "C":
                                            case "T":
                                            case "S":
                                            case "Q":
                                            case "A":
                                                o = s.getPointAtLength(m);
                                                w(o.x, o.y, 0);
                                                break;
                                        }
                                        m += r;
                                    }
                                    d = 0;
                                    for(n = i.length; d < n; ++d){
                                        y(i[d]);
                                    }
                                    return M;
                                };
                                e._svgPathToAbsolute = function(s) {
                                    let r;
                                    let d;
                                    let n;
                                    let c;
                                    let o;
                                    let t;
                                    const s_pathSegList = s.pathSegList;
                                    let i = 0;
                                    let u = 0;
                                    for(let g = s_pathSegList.numberOfItems, S = 0; S < g; ++S){
                                        const M = s_pathSegList.getItem(S);
                                        const A = M.pathSegTypeAsLetter;
                                        if (/[MLHVCSQTA]/.test(A)) {
                                            if ("x" in M) {
                                                i = M.x;
                                            }
                                            if ("y" in M) {
                                                u = M.y;
                                            }
                                        } else {
                                            if ("x1" in M) {
                                                n = i + M.x1;
                                            }
                                            if ("x2" in M) {
                                                o = i + M.x2;
                                            }
                                            if ("y1" in M) {
                                                c = u + M.y1;
                                            }
                                            if ("y2" in M) {
                                                t = u + M.y2;
                                            }
                                            if ("x" in M) {
                                                i += M.x;
                                            }
                                            if ("y" in M) {
                                                u += M.y;
                                            }
                                            switch(A){
                                                case "m":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegMovetoAbs(i, u), S);
                                                    break;
                                                case "l":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegLinetoAbs(i, u), S);
                                                    break;
                                                case "h":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegLinetoHorizontalAbs(i), S);
                                                    break;
                                                case "v":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegLinetoVerticalAbs(u), S);
                                                    break;
                                                case "c":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegCurvetoCubicAbs(i, u, n, c, o, t), S);
                                                    break;
                                                case "s":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegCurvetoCubicSmoothAbs(i, u, o, t), S);
                                                    break;
                                                case "q":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegCurvetoQuadraticAbs(i, u, n, c), S);
                                                    break;
                                                case "t":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegCurvetoQuadraticSmoothAbs(i, u), S);
                                                    break;
                                                case "a":
                                                    s_pathSegList.replaceItem(s.createSVGPathSegArcAbs(i, u, M.r1, M.r2, M.angle, M.largeArcFlag, M.sweepFlag), S);
                                                    break;
                                                case "z":
                                                case "Z":
                                                    i = r;
                                                    u = d;
                                                    break;
                                            }
                                        }
                                        if (A == "M" || A == "m") {
                                            r = i;
                                            d = u;
                                        }
                                    }
                                };
                            })();
                        },
                        function(b, T, f) {
                            const e = {};
                            b.exports = e;
                            const l = f(6);
                            f(0);
                            (()=>{
                                e.create = l.create;
                                e.add = l.add;
                                e.remove = l.remove;
                                e.clear = l.clear;
                                e.addComposite = l.addComposite;
                                e.addBody = l.addBody;
                                e.addConstraint = l.addConstraint;
                            })();
                        }
                    ]));
            })(Qe);
        }
        return Qe.exports;
    }
    var vn = dn();
    const Rt = cn(vn);
    const { Engine, Bodies, Body, Composite, Constraint } = Rt;
    const Matter = Rt;
    export { Engine, Bodies, Body, Composite, Constraint, Matter };
