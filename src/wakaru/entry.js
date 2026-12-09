import { T } from "./chunk_b.js";
(()=>{
    const relList = document.createElement("link").relList;
    if (relList && relList.supports && relList.supports("modulepreload")) {
        return;
    }
    for (const f of document.querySelectorAll('link[rel="modulepreload"]')){
        T(f);
    }
    new MutationObserver((f)=>{
        for (const e of f){
            if (e.type === "childList") {
                for (const l of e.addedNodes){
                    if (l.tagName === "LINK" && l.rel === "modulepreload") {
                        T(l);
                    }
                }
            }
        }
    }).observe(document, {
        childList: true,
        subtree: true
    });
    function ln(image) {
        const canvasElement = document.createElement("canvas");
        canvasElement.width = 1800;
        canvasElement.height = 1040;
        const b = canvasElement.getContext("2d");
        b.fillStyle = "#f1eddc";
        b.fillRect(0, 0, 1800, 1040);
        const T = image.naturalWidth / 1254;
        const f = image.naturalHeight / 1254;
        const e = [
            58,
            274,
            484,
            707,
            917
        ];
        const l = [
            63,
            307,
            550,
            796,
            1040
        ];
        for(let s = -1; s < 6; s++){
            for(let r = -1; r < 10; r++){
                const d = 120 + r * 180 + 21;
                const n = 90 + s * 160 + 20;
                if (d + 138 < 0 || n + 120 < 0 || d > 1800 || n > 1040) {
                    continue;
                }
                const c = ((r + 10) * 7 + (s + 7) * 11) % 25;
                const o = c % 5;
                const t = Math.floor(c / 5);
                b.fillStyle = "#d6d6bf";
                b.beginPath();
                b.roundRect(d - 3, n - 3, 144, 126, 9);
                b.fill();
                b.save();
                b.beginPath();
                b.roundRect(d, n, 138, 120, 6);
                b.clip();
                b.globalAlpha = 0.85;
                b.drawImage(image, e[o] * T, l[t] * f, 184 * T, 160 * f, d, n, 138, 120);
                b.restore();
            }
        }
        b.strokeStyle = "#ddd9c6";
        b.lineWidth = 2;
        b.setLineDash([
            8,
            12
        ]);
        b.beginPath();
        for(let s = 120; s < 1800; s += 180){
            b.moveTo(s, 0);
            b.lineTo(s, 1040);
        }
        for(let s = 90; s < 1040; s += 160){
            b.moveTo(0, s);
            b.lineTo(1800, s);
        }
        b.stroke();
        b.setLineDash([]);
        return canvasElement;
    }
    function fn(level, equip, b) {
        const T = "#29483e";
        const f = level >= 13;
        const e = level >= 6;
        const l = f ? level - 13 : e ? level - 6 : level;
        const r = [
            "#8b9b76",
            "#bc9570",
            "#759f91",
            "#668ba4",
            "#b77d64",
            "#3c7965",
            "#c19e61",
            "#dd9866",
            "#8daa80",
            "#6f9ca0",
            "#578173",
            "#426d62",
            "#2c5d50",
            "#ad7f60",
            "#678d8b",
            "#5e7c9a",
            "#6d7873",
            "#9a7954",
            "#3f6460",
            "#294f48"
        ][level];
        const d = (o, t)=>`<g transform="translate(${o} 176)"><circle r="${t}" fill="#34463e"/><circle r="${t - 5}" fill="#eee9d7" stroke="#a6b5a1" stroke-width="2"/>${Array.from({
                length: f ? 6 : 12
            }, (a, i)=>`<path d="M0 0L${Math.cos(i * Math.PI / (f ? 3 : 6)) * (t - 7)} ${Math.sin(i * Math.PI / (f ? 3 : 6)) * (t - 7)}" stroke="${f ? "#819285" : "#b4bdab"}" stroke-width="${f ? 4 : 1}"/>`).join("")}<circle r="6" fill="${r}" stroke="${T}" stroke-width="2"/><path d="M-${t - 3} -6 A${t - 2} ${t - 2} 0 0 1 0 -${t - 2}" fill="none" stroke="#667269" stroke-width="2"/></g>`;
        const n = (o, t, a, i)=>`<g><rect x="${o}" y="${t}" width="${a}" height="${i}" rx="7" fill="${equip ? "#b7d49e" : "#dca56c"}" stroke="${T}" stroke-width="2.5"/><path d="M${o + 3} ${t + 12}h${a - 6}M${o + a - 10} ${t + 13}v${i - 17}" stroke="#8a7753" stroke-width="2"/><rect x="${o + 8}" y="${t + 19}" width="${a - 23}" height="9" rx="2" fill="#fff3d0"/><path d="M${o + 15} ${t}v-5h${a - 30}v5" fill="none" stroke="${T}" stroke-width="3"/><path d="M${o + 7} ${t + i - 8}h${a - 14}" stroke="#efdbac" stroke-width="3"/>${equip >= 2 ? `<path d="M${o + 5} ${t + i + 3}l6 4-6 4 6 4" fill="none" stroke="#7b8b71" stroke-width="2"/>` : ""}</g>`;
        let c = "";
        if (level) {
            c = d(88, f ? 30 : e ? 26 : 31) + d(274, f ? 30 : e ? 26 : 31);
            if (e) {
                c += `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round"><path d="M58 151Q86 125 115 150M247 149Q276 130 301 160" fill="${r}"/><path d="M112 143Q140 113 185 128L216 155 244 155 232 113 247 104 267 160Q234 185 123 169Z" fill="${r}"/><path d="M127 148Q159 135 189 144L204 161H132Z" fill="#b7c8ae" stroke="none"/><rect x="119" y="113" width="82" height="12" rx="6" fill="#35493f"/><path d="M249 162L237 113 244 94 262 94" fill="none" stroke-width="6"/><rect x="244" y="105" width="16" height="12" rx="4" fill="#ffe5a0"/><path d="M249 92v-17l10-4" fill="none" stroke-width="2"/><ellipse cx="262" cy="70" rx="9" ry="5" fill="#b8ccbc"/><rect x="110" y="145" width="8" height="11" rx="2" fill="#bf5f44"/>${f ? `<path d="M139 157h43l-3 15h-34Z" fill="#65786e"/><path d="M144 160h31m-28 5h25" stroke="#a8b6a4" stroke-width="2"/><path d="M171 176h63l10-7" fill="none" stroke="#72877a" stroke-width="8"/>${l >= 2 ? '<path d="M238 109L235 80Q245 73 253 84L260 108Z" fill="#d7e6d1" fill-opacity=".75"/>' : ""}` : '<rect x="142" y="145" width="29" height="19" rx="4" fill="#536e58"/><path d="M157 148l-6 7h8l-5 7" fill="none" stroke="#e7d08d" stroke-width="2"/>'}${l >= 4 ? '<path d="M128 132h53M215 161h19" stroke="#e7d39e" stroke-width="3"/>' : ""}</g>`;
            } else {
                c += `<g fill="none" stroke-linejoin="round"><path d="M88 176L136 116 184 176H88L127 129H242L184 176" stroke="${T}" stroke-width="8"/><path d="M88 176L136 116 184 176H88M127 129H242L184 176" stroke="${r}" stroke-width="4"/><path d="M274 176L238 111 245 94H261M137 121L133 106" stroke="${T}" stroke-width="5"/><path d="M122 105h33" stroke="${T}" stroke-width="9" stroke-linecap="round"/><ellipse cx="140" cy="176" rx="43" ry="12" stroke="#809081" stroke-width="2"/><circle cx="183" cy="176" r="11" stroke="#647667" stroke-width="3"/><path d="M183 176l13 10h13" stroke="${T}" stroke-width="3"/>${l >= 2 ? '<path d="M58 159Q85 127 114 154M250 149Q276 130 298 161" stroke="#829889" stroke-width="4"/>' : ""}${l >= 3 ? '<path d="M245 101Q206 81 178 115" stroke="#606c5c" stroke-width="1.5"/><circle cx="88" cy="176" r="12" stroke="#8c9c8c" stroke-width="2"/>' : ""}</g>`;
            }
            c += `<path d="M55 119h67m-56 0-5 20m52-20 5 18" fill="none" stroke="${T}" stroke-width="3"/>${n(53, level >= 10 ? 67 : 76, level >= 10 ? 65 : 54, level >= 10 ? 49 : 40)}`;
            if (level >= 10) {
                c += n(25, 111, 37, 40);
            }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 230" role="img" aria-label="骑手与${b}"><ellipse cx="180" cy="211" rx="141" ry="10" fill="#bcccad" opacity=".65"/>${c}<g stroke="${T}" stroke-linecap="round" stroke-linejoin="round"><path d="M172 117L155 148 ${level ? "191 171" : "147 195"}M193 119L211 149 ${level ? "224 170" : "216 196"}" fill="none" stroke-width="15"/><path d="M${level ? "183 174h20" : "139 199h22"}M${level ? "218 174h20" : "211 200h21"}" stroke="#34443b" stroke-width="10"/><path d="M164 73Q178 64 198 75L210 120Q183 128 156 118Z" fill="#e6b653" stroke-width="2.5"/><path d="M181 75l-2 45M161 105l43 2" fill="none" stroke="#fff0b4" stroke-width="3"/><path d="M163 81L145 105l-13 10M198 83l23 23 23-4" fill="none" stroke="#e6b653" stroke-width="12"/><path d="M238 102h10M128 115h8" stroke="#edc39b" stroke-width="7"/><path d="M176 62v10h15v-12" fill="#e9bf94" stroke-width="2"/><path d="M164 39Q165 20 187 25Q208 30 201 52L195 65Q173 72 167 52Z" fill="#edc79e" stroke-width="2"/><path d="M162 40Q159 14 184 15Q207 16 208 40Z" fill="${r}" stroke-width="2.5"/><path d="M169 22l-2 11m15-13v12m14-8 2 9" stroke="#dce8ce" stroke-width="2"/><path d="M160 41h53" stroke-width="4"/><path d="M169 45l5 16h17" fill="none" stroke-width="2"/><circle cx="193" cy="46" r="1.5" fill="${T}" stroke="none"/><path d="M196 56l-6 1" stroke-width="1.5"/><rect x="187" y="85" width="12" height="9" rx="2" fill="#fff3cc" stroke="none"/><path d="M162 115h40" stroke="#bd9144" stroke-width="2"/></g>${level ? "" : n(116, 78, 40, 53)}${level >= 5 ? `<path d="M201 29l7 12-6 12h-17V40Z" fill="#b8d5c4" opacity=".65" stroke="${T}" stroke-width="1.5"/>` : ""}<g transform="translate(280 23)"><rect width="53" height="25" rx="12" fill="#fff8e4" stroke="#b7c5a6"/><text x="26.5" y="17" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="${T}">LV.${String(level + 1).padStart(2, "0")}</text></g></svg>`;
    }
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
    let Ie = JSON.parse(localStorage.getItem("delivery-save") || "{}");
    let money = Ie.money ?? 0;
    let level = Ie.level ?? 0;
    let equip = Ie.equip ?? 0;
    let done = Ie.done ?? 0;
    let ze = false;
    let Q = [];
    let ce = [];
    let id = 0;
    let travel = false;
    let te = [];
    let pos = {
        x: 120,
        y: 90
    };
    let we = null;
    let W = null;
    let heading = 0;
    let stamina = Math.max(0, Math.min(100, Ie.stamina ?? 100));
    let resting = stamina <= 0;
    const pn = 0.08;
    const st = [
        30,
        22,
        20,
        18,
        16,
        14,
        12,
        11,
        10,
        9,
        8,
        7,
        6,
        5.8,
        5.5,
        5.2,
        4.9,
        4.6,
        4.3,
        4
    ];
    function Ht() {
        document.body.classList.toggle("stamina-exhausted", resting);
        const deliveryRecoverStaminaElement = document.querySelector("#delivery-recover-stamina");
        if (deliveryRecoverStaminaElement) {
            deliveryRecoverStaminaElement.hidden = false;
            deliveryRecoverStaminaElement.disabled = stamina >= 100;
        }
        const recoverStaminaElement = document.querySelector("#recover-stamina");
        if (recoverStaminaElement) {
            recoverStaminaElement.disabled = stamina >= 100;
        }
        const b = resting ? "体力不足 · 休息恢复至5点后继续" : `体力 ${Math.floor(stamina)} / 100 · ${stamina >= 100 ? "体力已满" : "自动恢复中"}`;
        document.querySelectorAll(".stamina-meter").forEach((T)=>{
            T.classList.toggle("low", stamina < 20);
            T.querySelector("span").textContent = b;
            T.querySelector("progress").value = stamina;
        });
    }
    const Z = [
        [
            "步行",
            1,
            240,
            145,
            1,
            0
        ],
        [
            "入门自行车",
            2,
            250,
            148,
            1,
            60
        ],
        [
            "城市自行车",
            2.4,
            260,
            151,
            1,
            110
        ],
        [
            "轻量自行车",
            2.8,
            270,
            154,
            1,
            180
        ],
        [
            "变速自行车",
            3.2,
            280,
            157,
            1,
            280
        ],
        [
            "专业自行车",
            3.6,
            290,
            160,
            1,
            420
        ],
        [
            "入门电动车",
            4,
            300,
            163,
            1,
            650
        ],
        [
            "城市电动车",
            4.4,
            310,
            166,
            1,
            900
        ],
        [
            "长续航电动车",
            4.8,
            320,
            169,
            1,
            1250
        ],
        [
            "舒适电动车",
            5.2,
            330,
            172,
            1,
            1700
        ],
        [
            "高配电动车",
            5.6,
            220,
            175,
            2,
            2300
        ],
        [
            "旗舰电动车",
            6,
            232,
            178,
            2,
            3100
        ],
        [
            "专业配送电动车",
            6.4,
            244,
            181,
            2,
            4200
        ],
        [
            "入门摩托车",
            6.8,
            256,
            184,
            2,
            5600
        ],
        [
            "城市摩托车",
            7.2,
            268,
            187,
            2,
            7400
        ],
        [
            "轻型巡航摩托",
            7.6,
            280,
            190,
            2,
            9700
        ],
        [
            "长途摩托车",
            8,
            292,
            193,
            2,
            12700
        ],
        [
            "高配巡航摩托",
            8.4,
            304,
            195,
            2,
            16500
        ],
        [
            "旗舰摩托车",
            8.8,
            316,
            195,
            2,
            21500
        ],
        [
            "专业配送摩托",
            9,
            328,
            195,
            2,
            28000
        ]
    ];
    if (!Ie.saveVersion) {
        level = [
            0,
            1,
            6,
            12
        ][level] ?? 0;
    }
    level = Math.max(0, Math.min(Z.length - 1, level));
    const mn = [
        "巷口饭堂",
        "小林寿司",
        "暖暖咖啡",
        "意面研究所",
        "一颗披萨"
    ];
    const Et = [
        [
            "招牌便当",
            108,
            67.5,
            "#dfa36c"
        ],
        [
            "寿司拼盘",
            142.5,
            54,
            "#8cb79b"
        ],
        [
            "双杯咖啡",
            67.5,
            96,
            "#d0a981"
        ],
        [
            "热汤面",
            90,
            90,
            "#edb74d"
        ],
        [
            "家庭披萨",
            150,
            97.5,
            "#d98c68"
        ]
    ];
    document.querySelector("#app").innerHTML = '<header><span style="font-size:32px">▧</span><div><h1>巷里速递<span style="color:#8ca47a">.</span></h1><small>LANE DELIVERY / 把热爱准时送达</small></div><div class="stats"><div><small>配送收入</small><br><strong id="money"></strong></div><div><small>已完成</small><br><strong id="done"></strong></div><span class="pill">● 营业中</span></div></header><main><section><div class="panel"><div class="bar"><h2>街区实况 <small> / 青禾街区</small></h2><span id="status" class="tag">等待接单</span></div><div class="map"><canvas id="map"></canvas></div></div><div class="panel packing"><div class="bar"><h2>我的配送箱 <small id="capacity"></small></h2><span class="tag" id="count"></span></div><canvas id="pack"></canvas><div class="foot"><span id="packing-hint">先接单，再把餐品装入配送箱</span><button id="continue-orders">接单大厅</button><button id="go">去配送</button></div></div></section><aside><div class="panel rider-panel"><div class="bar"><h2>我的骑手</h2><span class="tag">成长之路</span></div><div id="rider-art"></div><div id="rider-progress"></div></div><div class="panel"><div class="bar"><h2>接单大厅</h2><label><input id="auto" type="checkbox"> 自动派单</label></div><div id="orders"></div></div><div class="panel" style="margin-top:20px"><div class="bar"><h2>骑手成长</h2><span class="tag">运力升级</span></div><div class="upgrade"><div id="vehicle"></div><p class="muted">更快的速度，更大的配送空间。</p><button id="up"></button><button id="equipment"></button></div></div><p class="muted" style="padding:0 10px;line-height:1.9">配送小贴士<br>先放大餐盒，再利用空隙装入饮品。<br>每份餐品都要完整放入箱内才能出发。</p></aside></main><div class="toast" id="toast"></div>';
    const mainElement = document.querySelector("main");
    const gt = document.querySelector(".rider-panel");
    const parentElement = document.querySelector(".upgrade").parentElement;
    const divElement = document.createElement("div");
    divElement.className = "delivery-content";
    divElement.append(document.querySelector("#map").closest(".panel"), document.querySelector(".packing"));
    const gn = [
        [
            "orders",
            "接单大厅",
            document.querySelector("#orders").parentElement
        ],
        [
            "delivery",
            "配送",
            divElement
        ]
    ];
    const divElement_1 = document.createElement("div");
    divElement_1.className = "growth-zone";
    divElement_1.append(document.querySelector("#rider-progress"), document.querySelector("#up"), document.querySelector("#equipment"));
    gt.append(divElement_1);
    parentElement.hidden = true;
    mainElement.replaceChildren(gt, parentElement);
    const divElement_2 = document.createElement("div");
    divElement_2.className = "wealth-display";
    divElement_2.innerHTML = '<div class="wealth-label"><span class="wealth-coin">¥</span> 我的资产</div><div class="wealth-value"></div><div class="wealth-caption">每一单，离理想座驾更近一步</div>';
    divElement_2.querySelector(".wealth-value").append(document.querySelector("#money"));
    gt.insertBefore(divElement_2, divElement_1);
    document.querySelector("header .stats").innerHTML = '<span class="completed-label">累计送达 <b id="done">00</b> 单</span>';
    const buttonElement = document.createElement("button");
    buttonElement.id = "reset-data";
    buttonElement.textContent = "重置数据";
    document.querySelector("header").append(buttonElement);
    const dialogElement = document.createElement("dialog");
    dialogElement.id = "reset-dialog";
    dialogElement.setAttribute("aria-label", "重置游戏数据");
    dialogElement.innerHTML = '<div class="reset-content"><h2>从步行重新开始？</h2><p>资产、车辆、装备、已完成订单及当前订单将清空，体力恢复至100。</p><div><button id="cancel-reset">取消</button><button id="confirm-reset">确认重置</button></div></div>';
    document.body.append(dialogElement);
    buttonElement.onclick = ()=>dialogElement.showModal();
    dialogElement.querySelector("#cancel-reset").onclick = ()=>dialogElement.close();
    dialogElement.querySelector("#confirm-reset").onclick = ()=>{
        localStorage.removeItem("delivery-save");
        location.reload();
    };
    const navElement = document.createElement("nav");
    navElement.className = "home-nav";
    navElement.innerHTML = '<button data-open="orders">＋<span>接单大厅</span></button><button data-open="delivery">▣<span>配送 · 地图与装箱</span></button>';
    mainElement.append(navElement);
    for (const [p, P, b] of gn){
        const T = document.createElement("dialog");
        T.id = `dialog-${p}`;
        T.setAttribute("aria-label", P);
        T.innerHTML = `<div class="dialog-head"><h2>${P}</h2><button aria-label="关闭${P}" data-close>✕</button></div>`;
        if (p === "delivery") {
            const f = document.createElement("div");
            f.className = "delivery-balance";
            f.innerHTML = '<small>当前资产</small><strong id="delivery-money">¥ 0</strong>';
            T.querySelector(".dialog-head").insertBefore(f, T.querySelector("[data-close]"));
        }
        T.append(b);
        document.body.append(T);
        T.querySelector("[data-close]").onclick = ()=>it(T);
        T.onclick = (f)=>{
            if (f.target === T) {
                it(T);
            }
        };
        T.addEventListener("cancel", (f)=>{
            f.preventDefault();
            it(T);
        });
    }
    for (const p of [
        divElement_2,
        document.querySelector("#dialog-delivery .dialog-head")
    ]){
        const P = document.createElement("div");
        P.className = "stamina-meter";
        P.innerHTML = '<span>体力 100 / 100</span><progress max="100" value="100"></progress>';
        p.append(P);
    }
    const dialogElement_1 = document.createElement("dialog");
    dialogElement_1.id = "stamina-dialog";
    dialogElement_1.innerHTML = '<div class="stamina-content"><h2>恢复体力</h2><p>补充体力，继续穿行街巷</p><button id="stamina-confirm"><span class="ad-badge">▶ 广告</span> 恢复体力</button><button id="stamina-cancel">继续配送</button></div>';
    document.body.append(dialogElement_1);
    dialogElement_1.querySelector("#stamina-cancel").onclick = ()=>dialogElement_1.close();
    dialogElement_1.querySelector("#stamina-confirm").onclick = ()=>{
        stamina = 100;
        resting = false;
        Ht();
        Gt();
        dialogElement_1.close();
        K("体力已恢复");
    };
    let Ge = null;
    function it(p) {
        p.close();
        if (p.id === "dialog-delivery" && Ge) {
            const P = Ge;
            Ge = null;
            Te(P);
        }
    }
    function Te(p, P = null) {
        if (p === "map" || p === "pack") {
            p = "delivery";
        }
        if (p === "orders") {
            W = null;
            ue();
        }
        Ge = p === "delivery" ? P : null;
        document.querySelectorAll("dialog[open]").forEach((T)=>T.close());
        document.querySelector(`#dialog-${p}`).showModal();
        const toastElement = document.querySelector("#toast");
        if (toastElement.classList.contains("show")) {
            toastElement.hidePopover();
            toastElement.showPopover();
        }
    }
    navElement.querySelectorAll("button").forEach((p)=>p.onclick = ()=>Te(p.dataset.open));
    const V = (p)=>document.querySelector(p);
    const ke = V("#map");
    const D = ke.getContext("2d");
    const se = V("#pack");
    const I = se.getContext("2d");
    ke.width = 1800;
    ke.height = 1040;
    se.width = 900;
    se.height = 400;
    let xe = Engine.create();
    xe.gravity.y = 0.6;
    let Ne = [];
    let Fe = [];
    let Ut = null;
    let lt = null;
    const image = new Image;
    image.onload = ()=>{
        lt = ln(image);
    };
    image.src = "./city.png";
    const divElement_3 = document.createElement("div");
    divElement_3.id = "active-jobs";
    document.querySelector(".delivery-content").append(divElement_3);
    function Wt() {
        return W && ce.includes(W);
    }
    function Nt() {
        const p = Wt();
        V("#go").textContent = p ? "＋ 确认接单" : "去配送";
        V("#go").classList.toggle("confirm-order", !!p);
        V("#continue-orders").textContent = "接单大厅";
        V("#go").disabled = p ? false : !Q.length || travel;
        if (p) {
            const P = qt(W);
            V("#packing-hint").textContent = `预计消耗体力 ${P.toFixed(1)} 点${P > stamina ? " · 当前体力不足，途中需休息" : ""}`;
        }
    }
    function xn() {
        V("#delivery-money").textContent = `¥ ${money.toLocaleString("zh-CN", {
            maximumFractionDigits: 0
        })}`;
        const p = ie().filter((f)=>f.body && !f.locked);
        const P = p.length > 0;
        document.querySelector("#dialog-delivery").classList.toggle("needs-packing", P);
        const b = document.querySelector('[data-open="delivery"]');
        b.classList.toggle("needs-attention", P);
        b.querySelector("span").textContent = P ? `待取餐 · ${p.length} 份未装箱` : "配送 · 地图与装箱";
        if (P) {
            V("#packing-hint").textContent = `餐品已备好！请拖入配送箱 · ${p.length} 份待装箱`;
        }
        buttonElement_2.disabled = !travel || !te.length;
        Nt();
        se.style.aspectRatio = `${ge()}/400`;
        V("#count").textContent = `${ie().length} 件 · 稳定 ${et()}%${performance.now() < Yt ? " · 颠簸中" : ""}`;
        const T = Q.length ? `<h3>手头订单 · ${Q.length}</h3>${Q.map((f)=>{
            let e = Math.ceil((f.deadline - Date.now()) / 1000);
            return `<button class="job ${f.compensation ? "damaged" : ""}" data-job="${f.id}"><b>#${f.id} ${f.name} · ${f.items.length} 件</b><span>${f.picked ? f.items.some((l)=>!l.locked) ? "待装箱" : "待送达" : "待取餐"} · ${e < 0 ? "超时" : "剩余"} ${Math.abs(e)}秒</span><small>${f.items.every((l)=>l.locked) ? `预计赔偿 ¥${f.compensation || 0} · 最大倾角 ${Math.round(f.maxTilt || 0)}° · ${dt(f)}` : `货值 ¥${f.value}  · ${dt(f)}`}</small></button>`;
        }).join("")}` : '<p class="muted">暂无订单，去接单大厅开始营业</p>';
        if (divElement_3.innerHTML !== T) {
            divElement_3.innerHTML = T;
            divElement_3.querySelectorAll("button").forEach((f)=>f.onclick = ()=>{
                    W = Q.find((e)=>e.id === +f.dataset.job);
                    K(`已定位订单 #${f.dataset.job}`);
                });
        }
    }
    function ge() {
        const p = Z[level];
        return 72 + p[2] * p[4] + 22 * (p[4] - 1);
    }
    function at() {
        return ge() / 2;
    }
    const ke_parentElement = ke.parentElement;
    let He = true;
    let Pe = null;
    const buttonElement_1 = document.createElement("button");
    buttonElement_1.id = "locate-rider";
    buttonElement_1.textContent = "◎ 定位骑手";
    buttonElement_1.onclick = ()=>{
        He = true;
        Ze(pos);
    };
    const divElement_4 = document.createElement("div");
    divElement_4.className = "map-shell";
    ke_parentElement.before(divElement_4);
    divElement_4.append(ke_parentElement, buttonElement_1);
    function Ze(p) {
        ke_parentElement.scrollLeft = p.x * 0.5 - ke_parentElement.clientWidth / 2;
        ke_parentElement.scrollTop = p.y * 0.5 - ke_parentElement.clientHeight / 2;
    }
    ke_parentElement.onpointerdown = (p)=>{
        He = false;
        Pe = {
            x: p.clientX,
            y: p.clientY,
            left: ke_parentElement.scrollLeft,
            top: ke_parentElement.scrollTop
        };
        ke_parentElement.setPointerCapture(p.pointerId);
    };
    ke_parentElement.onpointermove = (p)=>{
        if (Pe) {
            ke_parentElement.scrollLeft = Pe.left + Pe.x - p.clientX;
            ke_parentElement.scrollTop = Pe.top + Pe.y - p.clientY;
        }
    };
    ke_parentElement.onpointerup = ke_parentElement.onpointercancel = ()=>{
        Pe = null;
    };
    const dialogElement_2 = document.createElement("dialog");
    dialogElement_2.id = "reward-dialog";
    dialogElement_2.setAttribute("aria-label", "送达奖励");
    document.body.append(dialogElement_2);
    const ct = [];
    let $e = false;
    function yn(order, fee) {
        ct.push({
            order,
            fee
        });
        if (!$e) {
            Qt();
        }
    }
    function Qt() {
        if (!ct.length) {
            $e = false;
            if (ze && !Q.length && !travel) {
                _e(ce[0].id);
            }
            return;
        }
        $e = true;
        const { order, fee } = ct.shift();
        dialogElement_2.innerHTML = `<div class="reward-content"><div class="reward-sparkles" aria-hidden="true">✦　 ·　 ✦<br>　✧　✦　✧</div><div class="reward-medal">¥</div><small>订单 #${String(order.id).padStart(3, "0")} · ${order.name}</small><h2>配送完成</h2><p>本单净收益</p><div class="reward-total">¥<span>0</span></div><div class="reward-details"><div class="row"><span>基础配送费</span><b>¥${order.fee}</b></div>${order.grossFee > order.fee ? `<div class="row"><span>保温装备加成</span><b>+ ¥${order.grossFee - order.fee}</b></div>` : ""}<div class="row"><span>货物价值</span><b>¥${order.value}</b></div><div class="row"><span>最大倾角</span><b>${Math.round(order.maxTilt || 0)}°</b></div><div class="row"><span>倾倒赔偿</span><b>− ¥${order.compensation || 0}</b></div><div class="row"><span>完成订单</span><b>+ 1 单</b></div></div><p class="reward-balance">收入已到账 · 当前余额 ¥${money.toFixed(0)}</p><button id="claim-reward">收下奖励</button></div>`;
        const claimRewardElement = dialogElement_2.querySelector("#claim-reward");
        claimRewardElement.disabled = true;
        setTimeout(()=>{
            if (claimRewardElement.isConnected) {
                claimRewardElement.disabled = false;
            }
        }, 450);
        dialogElement_2.showModal();
        const T = performance.now();
        const f = dialogElement_2.querySelector(".reward-total span");
        function e(l) {
            const s = Math.min((l - T) / 700, 1);
            f.textContent = Math.round(fee * (1 - (1 - s) ** 3));
            if (s < 1 && dialogElement_2.open) {
                requestAnimationFrame(e);
            }
        }
        requestAnimationFrame(e);
        dialogElement_2.querySelector("button").onclick = ()=>dialogElement_2.close();
    }
    dialogElement_2.addEventListener("close", ()=>{
        buttonElement_2.resumeAfter = performance.now() + 450;
        if ($e) {
            Qt();
        }
    });
    function K(p) {
        V("#toast").setAttribute("popover", "manual");
        V("#toast").setAttribute("role", "status");
        V("#toast").textContent = p;
        V("#toast").showPopover();
        V("#toast").classList.add("show");
        clearTimeout(K.t);
        K.t = setTimeout(()=>{
            V("#toast").classList.remove("show");
            V("#toast").hidePopover();
        }, 1700);
    }
    function Gt() {
        localStorage.setItem("delivery-save", JSON.stringify({
            saveVersion: 2,
            money,
            level,
            equip,
            done,
            stamina
        }));
    }
    function zt() {
        Ne.forEach((P)=>Composite.remove(xe.world, P));
        Ne = [];
        Fe = [];
        let p = Z[level];
        for(let P = 0; P < p[4]; P++){
            let b = 36 + P * (p[2] + 22);
            let T = 380 - p[3];
            let w = p[2];
            let h = p[3];
            Fe.push({
                x: b,
                y: T,
                w,
                h
            });
            Ne.push(Bodies.rectangle(b + w / 2, 385, w + 12, 12, {
                isStatic: true
            }), Bodies.rectangle(b - 5, T + h / 2, 10, h, {
                isStatic: true
            }), Bodies.rectangle(b + w + 5, T + h / 2, 10, h, {
                isStatic: true
            }));
        }
        Composite.add(xe.world, Ne);
    }
    function ie() {
        return Q.flatMap((p)=>p.items);
    }
    function Zt() {
        let k = id++ % 5;
        const length = 1 + Math.floor(Math.random() * 3);
        return {
            items: Array.from({
                length
            }, ()=>({
                    k,
                    food: Et[k],
                    value: [
                        32,
                        48,
                        26,
                        35,
                        68
                    ][k],
                    tolerance: [
                        25,
                        360,
                        15,
                        10,
                        45
                    ][k]
                })),
            id,
            k,
            name: mn[k],
            food: Et[k],
            fee: 18 + k * 4 + (length - 1) * 6,
            value: [
                32,
                48,
                26,
                35,
                68
            ][k] * length,
            tolerance: [
                25,
                360,
                15,
                10,
                45
            ][k],
            a: {
                x: 120 + id % 9 * 180,
                y: 90 + id % 6 * 160
            },
            b: {
                x: 120 + (id + 2) % 9 * 180,
                y: 90 + (id + 1) % 6 * 160
            }
        };
    }
    ce = Array.from({
        length: 3
    }, Zt);
    zt();
    const Le = [
        5,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24,
        26,
        28,
        30,
        32,
        34,
        36,
        38,
        40,
        42,
        44,
        45
    ];
    const Sn = 300;
    function St() {
        return Le[level] * Sn / 3600;
    }
    function qt(p) {
        return (Math.abs(pos.x - p.a.x) + Math.abs(pos.y - p.a.y) + Math.abs(p.a.x - p.b.x) + Math.abs(p.a.y - p.b.y)) / 300 * st[level];
    }
    function wt(p) {
        const P = (b, T)=>Math.abs(b.x - T.x) + Math.abs(b.y - T.y);
        return Math.ceil((P(pos, p.a) + P(p.a, p.b)) / St() * 1.5 + 180);
    }
    function Kt() {
        return ie().reduce((acc, item)=>acc + item.food[1] * item.food[2], 0);
    }
    function _e(p) {
        let P = ce.find((f)=>f.id === p);
        let b = Z[level];
        if (!P) {
            return;
        }
        if (Kt() + P.items.reduce((acc, item)=>acc + item.food[1] * item.food[2], 0) > b[2] * b[3] * b[4] * 0.72) {
            return K("配送箱容量不足，请先完成配送");
        }
        P.deadline = Date.now() + wt(P) * 1000;
        Q.push(P);
        ce = ce.filter((f)=>f !== P);
        ce.push(Zt());
        W = null;
        const T = ie().some((f)=>f.body && !f.locked);
        if (!travel && !T) {
            Jt();
        }
        K(T ? "已接单，先装好当前餐品再前往取餐" : "接单成功");
        ue();
        if (!T) {
            Te("map");
        }
    }
    const wn = 0.1;
    let ut = 0;
    let Ce = 0;
    function Xt() {
        Ce = 0;
        ut = 0;
        let p = pos;
        for (const P of te){
            ut += Math.hypot(P.x - p.x, P.y - p.y);
            p = P;
        }
    }
    const buttonElement_2 = document.createElement("button");
    buttonElement_2.id = "boost";
    buttonElement_2.textContent = "⚡ 点击加速 · 前进 10%";
    document.querySelector(".foot").append(buttonElement_2);
    buttonElement_2.onclick = ()=>{
        if (!(dialogElement_2.open || performance.now() < (buttonElement_2.resumeAfter || 0) || !travel || !te.length)) {
            if (resting) {
                if (!dialogElement_1.open) {
                    dialogElement_1.showModal();
                }
                return;
            }
            Ce += ut * wn;
            buttonElement_2.classList.remove("boost-hit");
            buttonElement_2.offsetWidth;
            buttonElement_2.classList.add("boost-hit");
        }
    };
    function qe(p, P) {
        return [
            {
                x: P.x,
                y: p.y
            },
            {
                ...P
            }
        ];
    }
    function Jt() {
        if (travel || ie().some((P)=>P.body && !P.locked)) {
            return;
        }
        const p = Q.find((P)=>!P.picked);
        if (p) {
            travel = true;
            te = qe(pos, {
                ...p.a,
                pick: true,
                o: p
            });
            Xt();
            ue();
        }
    }
    function dt(p) {
        if (p.tolerance === 360) {
            return "密封 · 可任意旋转";
        }
        return `安全倾角 ±${p.tolerance}°`;
    }
    function et() {
        return Math.min(95, 35 + level * 2.8 + (equip >= 2 ? 15 : 0));
    }
    let rt = 0;
    let bumpCount = 0;
    let Yt = 0;
    function Mn(p) {
        if (!travel || !te.length || (rt += St() * p, rt < 70)) {
            return;
        }
        rt -= 70;
        bumpCount++;
        const P = (100 - et()) / 100;
        const b = bumpCount % 2 ? 1 : -1;
        for (const T of ie()){
            if (!T.locked || !T.body) {
                continue;
            }
            const f = T.body;
            Body.applyForce(f, {
                x: f.position.x + b * T.food[1] * 0.3,
                y: f.position.y
            }, {
                x: b * f.mass * 0.0018 * P,
                y: -f.mass * 0.0045 * P
            });
        }
        Yt = performance.now() + 450;
    }
    function ht(p) {
        if (!p.locked || !p.body) {
            return;
        }
        const P = Math.abs(Math.atan2(Math.sin(p.body.angle), Math.cos(p.body.angle))) * 180 / Math.PI;
        p.maxTilt = Math.max(p.maxTilt || 0, P);
        p.compensation = Math.round(p.value * (p.tolerance === 360 ? 0 : Math.min(1, Math.max(0, (p.maxTilt - p.tolerance) / (90 - p.tolerance)))));
    }
    function Mt() {
        let p = false;
        for (const P of ie()){
            if (P.body && !P.locked && P !== we && pt(P)) {
                P.locked = true;
                P.packedAt = performance.now();
                ht(P);
                P.box = Fe.find((b)=>P.body.bounds.min.x >= b.x - 2 && P.body.bounds.max.x <= b.x + b.w + 2 && P.body.bounds.min.y >= b.y - 3);
                Body.setStatic(P.body, false);
                p = true;
            }
        }
        if (p) {
            K("餐品已入箱，可在箱内调整，不可取出");
            ue();
            Jt();
        }
    }
    function pt(p) {
        if (!p.body) {
            return false;
        }
        let bounds = p.body.bounds;
        return Fe.some((b)=>bounds.min.x >= b.x - 2 && bounds.max.x <= b.x + b.w + 2 && bounds.min.y >= b.y - 3 && bounds.max.y <= 385);
    }
    function Pn() {
        return fn(level, equip, Z[level][0]);
    }
    function ue() {
        V("#rider-art").innerHTML = `${Pn()}<div class="rider-name">青禾骑手 <span>Lv.${level + 1}</span></div><div class="rider-loadout"><b>${Z[level][0]}</b><span>时速 ${Le[level]} km/h · 稳定 ${et()}% · ${Z[level][4]} 箱</span></div><div class="equipment-slots"><span class="${equip >= 1 ? "owned" : ""}">${equip >= 1 ? "✓" : "◇"} 保温内胆</span><span class="${equip >= 2 ? "owned" : ""}">${equip >= 2 ? "✓" : "◇"} 减震支架</span></div>`;
        let p = Z[level + 1];
        V("#rider-progress").innerHTML = p ? `<div class="row"><b>${level + 1}/20 · 下一站 ${p[0]}</b><small>¥${money.toFixed(0)} / ${p[5]}</small></div><progress max="${p[5]}" value="${money}"></progress><small>速度提升 ${Math.round((Le[level + 1] / Le[level] - 1) * 100)}% · 稳定 ${Math.min(95, 35 + (level + 1) * 2.8 + (equip >= 2 ? 15 : 0)).toFixed(0)}% · ${p[4]} 箱 · 还需约 ${Math.ceil(Math.max(0, p[5] - money) / 24)} 单</small>` : "<b>专业骑手 · 座驾已满级</b>";
        V("#packing-hint").textContent = travel ? resting ? "体力不足 · 原地恢复中" : "骑手正在路上" : ie().some((P)=>P.body && !P.locked) ? "请先装箱 · 可继续接单，装箱后自动前往下一店" : Q.some((P)=>!P.picked) ? "前往取餐处后才能装箱" : Q.length ? "已到店 · 请装箱后出发送达" : "接单后自动前往取餐处";
        Nt();
        V("#money").textContent = `¥ ${money.toLocaleString("zh-CN", {
            maximumFractionDigits: 0
        })}`;
        V("#done").textContent = String(done).padStart(2, "0");
        V("#capacity").textContent = ` / ${Z[level][4]} 箱 · ${Z[level][0]}`;
        V("#vehicle").innerHTML = `<b style="font-size:20px">${level === 0 || level < 6 ? "♧" : level < 13 ? "ϟ" : "◆"} ${Z[level][0]}</b> <span class="tag">时速 ${Le[level]} km/h</span>`;
        V("#count").textContent = `${ie().length} 件餐品 · 占用 ${Math.round(Kt() / (Z[level][2] * Z[level][3] * Z[level][4]) * 100)}%`;
        V("#up").textContent = level < Z.length - 1 ? `升级为${Z[level + 1][0]}　 ¥${Z[level + 1][5]}` : "✓ 已达最高运力";
        V("#equipment").textContent = equip < 2 ? `${equip === 0 ? "保温内胆 · 配送费 +20%" : "减震支架 · 稳定性 +15"}　¥${equip === 0 ? 45 : 90}` : "✓ 保温与减震已配齐";
        V("#orders").innerHTML = ce.map((P)=>`<div class="order ${W?.id === P.id ? "selected-order" : ""}" data-preview="${P.id}" tabindex="0" role="button" aria-label="预览${P.name}路线" aria-pressed="${W?.id === P.id}"><div class="row"><small>#${String(P.id).padStart(3, "0")} · ${P.food[0]} ×${P.items.length}</small><div class="order-cost"><span class="price">¥${P.fee}</span><span class="stamina-cost">⚡ 预计耗体力 ${qt(P).toFixed(1)}</span></div></div><h3>${P.name}</h3><p>取 ${P.name} → 送 ${[
                "青禾公寓",
                "湖畔小区",
                "创意园",
                "梧桐里"
            ][P.id % 4]}</p><div class="row"><small>约 ${((Math.abs(P.a.x - P.b.x) + Math.abs(P.a.y - P.b.y)) / 300).toFixed(1)} km · 预计 ${Math.ceil(wt(P) / 60)} 分钟时限 · 货值 ¥${P.value} · ${dt(P)}</small><span class="preview-link">查看路线 →</span></div></div>`).join("");
        document.querySelectorAll("[data-preview]").forEach((P)=>{
            const b = ()=>{
                W = ce.find((T)=>T.id === +P.dataset.preview);
                ue();
                Te("map", "orders");
                He = false;
                Ze(W.a);
                K("预览路线 · 接单后先前往取餐处");
            };
            P.onclick = b;
            P.onkeydown = (T)=>{
                if (T.target === P && (T.key === "Enter" || T.key === " ")) {
                    T.preventDefault();
                    b();
                }
            };
        });
        Gt();
    }
    V("#auto").onchange = (p)=>{
        ze = p.target.checked;
        if (ze && !Q.length && !$e) {
            _e(ce[0].id);
        }
    };
    V("#up").onclick = ()=>{
        if (Q.length || travel) {
            return K("请先完成当前订单再升级");
        }
        if (!(level >= Z.length - 1)) {
            if (money < Z[level + 1][5]) {
                return K("收入不足，多送几单就能升级");
            }
            money -= Z[++level][5];
            zt();
            ue();
            K("升级成功，运力提升！");
        }
    };
    V("#equipment").onclick = ()=>{
        let p = equip ? 90 : 45;
        if (equip !== 2) {
            if (money < p) {
                return K("收入不足");
            }
            money -= p;
            equip++;
            xe.gravity.y = 0.6;
            ie().forEach((P)=>{
                if (P.body) {
                    P.body.frictionAir = equip === 2 ? 0.08 : 0.01;
                }
            });
            ue();
            K("装备已安装");
        }
    };
    let be = null;
    function jt(p) {
        if (!p.locked || !p.box) {
            return;
        }
        const { body, box } = p;
        let T = 0;
        let f = 0;
        if (body.bounds.min.x < box.x) {
            T = box.x - body.bounds.min.x;
        } else if (body.bounds.max.x > box.x + box.w) {
            T = box.x + box.w - body.bounds.max.x;
        }
        if (body.bounds.min.y < box.y) {
            f = box.y - body.bounds.min.y;
        } else if (body.bounds.max.y > 380) {
            f = 380 - body.bounds.max.y;
        }
        if (T || f) {
            Body.translate(body, {
                x: T,
                y: f
            });
            Body.setVelocity(body, {
                x: T ? 0 : body.velocity.x,
                y: f ? 0 : body.velocity.y
            });
        }
    }
    function _t(p) {
        let P = se.getBoundingClientRect();
        return {
            x: (p.clientX - P.left) * ge() / P.width,
            y: (p.clientY - P.top) * 400 / P.height
        };
    }
    function en(p, P) {
        if (!p.locked) {
            return P;
        }
        const { box, body } = p;
        const f = (body.bounds.max.x - body.bounds.min.x) / 2;
        const e = (body.bounds.max.y - body.bounds.min.y) / 2;
        return {
            x: Math.max(box.x + f, Math.min(box.x + box.w - f, P.x)),
            y: Math.max(box.y + e, Math.min(380 - e, P.y))
        };
    }
    function Pt() {
        if (be) {
            Composite.remove(xe.world, be);
            be = null;
        }
        if (we) {
            Body.setStatic(we.body, false);
            jt(we);
            we = null;
        }
        Mt();
    }
    se.onpointerdown = (p)=>{
        const P = _t(p);
        const b = ie().reverse().find((T)=>T.body && !T.flying && Rt.Query.point([
                T.body
            ], P).length);
        if (b) {
            Ut = b;
            we = b;
            Body.setStatic(b.body, false);
            se.setPointerCapture(p.pointerId);
            be = Constraint.create({
                pointA: en(b, P),
                bodyB: b.body,
                pointB: {
                    x: 0,
                    y: 0
                },
                stiffness: 0.15,
                damping: 0.2,
                length: 0
            });
            Composite.add(xe.world, be);
        }
    };
    se.onpointermove = (p)=>{
        if (be && we) {
            be.pointA = en(we, _t(p));
        }
    };
    se.onpointerup = Pt;
    se.onpointercancel = Pt;
    se.onlostpointercapture = Pt;
    V("#continue-orders").onclick = ()=>Te("orders");
    V("#go").onclick = ()=>{
        if (Wt()) {
            return _e(W.id);
        }
        if (travel) {
            return;
        }
        if (!Q.length) {
            return K("先接一单开始吧");
        }
        Mt();
        if (travel) {
            return;
        }
        if (ie().some((b)=>!b.locked)) {
            return K("还有餐品没装好，请完整放入配送箱");
        }
        W = null;
        travel = true;
        let p = Q.map((b)=>({
                ...b.b,
                pick: false,
                o: b
            }));
        te = [];
        let P = {
            ...pos
        };
        while(p.length){
            p.sort((f, e)=>Math.abs(f.x - P.x) + Math.abs(f.y - P.y) - (Math.abs(e.x - P.x) + Math.abs(e.y - P.y)));
            let b = p.findIndex((f)=>true);
            let T = p.splice(b, 1)[0];
            if (T.pick) {
                T.o.picked = true;
            }
            te.push(...qe(P, T));
            P = T;
        }
        Xt();
        ue();
        Te("map");
        K("路线已规划，开始送达");
    };
    let ot = false;
    let Dt = performance.now();
    function tn(p) {
        let P = Math.min((p - Dt) / 1000, 0.04);
        Dt = p;
        stamina = Math.min(100, stamina + pn * P);
        if (resting && stamina >= 5) {
            resting = false;
        }
        Ht();
        Engine.update(xe, Math.min(P * 1000, 16));
        ie().forEach((T, f)=>{
            if (T.body) {
                if (T.locked) {
                    ht(T);
                    jt(T);
                    return;
                }
                if (T.body.position.y > 430 || T.body.position.x < 0 || T.body.position.x > 900) {
                    Body.setStatic(T.body, true);
                    Body.setPosition(T.body, {
                        x: at(),
                        y: 70 + Math.floor(f / 4) * 65
                    });
                    Body.setAngle(T.body, 0);
                }
            }
        });
        Mt();
        const b = !!(travel && !resting && te.length);
        if (b && !ot) {
            He = true;
            Ze(pos);
        }
        ot = b;
        if (travel && !resting && te.length) {
            let T = te[0];
            let f = T.x - pos.x;
            let e = T.y - pos.y;
            let l = Math.hypot(f, e);
            let s = St();
            let r = Math.min(Ce, l);
            let d = Math.min(s * P + r, stamina / st[level] * 300);
            Ce -= r;
            if (l > 0 && d > 0) {
                heading = Math.atan2(e, f);
            }
            const n = Math.min(l, d);
            stamina = Math.max(0, stamina - n / 300 * st[level]);
            Mn(n / s);
            if (stamina <= 0.000001) {
                stamina = 0;
                resting = true;
                Ce = 0;
                K("体力耗尽，正在原地休息恢复");
            }
            if (l <= d) {
                if (!resting) {
                    Ce += Math.max(0, d - l);
                }
                pos = {
                    x: T.x,
                    y: T.y
                };
                te.shift();
                if (T.o) {
                    if (T.pick) {
                        T.o.picked = true;
                        T.o.items.forEach((c, o)=>{
                            c.appearedAt = performance.now();
                            c.body = c.k === 2 || c.k === 3 ? Bodies.trapezoid(at() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food[1], c.food[2], 0.22, {
                                restitution: 0.08,
                                friction: 0.7
                            }) : Bodies.rectangle(at() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food[1], c.food[2], {
                                restitution: 0.08,
                                friction: 0.7
                            });
                            c.body.frictionAir = equip === 2 ? 0.08 : 0.01;
                            Body.setStatic(c.body, true);
                            Composite.add(xe.world, c.body);
                        });
                        Te("pack");
                        requestAnimationFrame(()=>kn(T.o));
                        K(`已到店：${T.o.name}，请装箱后出发`);
                    } else {
                        let c = Math.round(T.o.fee * (equip >= 1 ? 1.2 : 1));
                        T.o.items.forEach(ht);
                        T.o.compensation = T.o.items.reduce((acc, item)=>acc + (item.compensation || 0), 0);
                        T.o.maxTilt = Math.max(...T.o.items.map((o)=>o.maxTilt || 0));
                        T.o.grossFee = c;
                        c -= T.o.compensation || 0;
                        money += c;
                        done++;
                        T.o.items.forEach((o)=>Composite.remove(xe.world, o.body));
                        Q = Q.filter((o)=>o !== T.o);
                        if (W === T.o) {
                            W = null;
                        }
                        ue();
                        yn(T.o, c);
                    }
                }
                if (!te.length) {
                    Ce = 0;
                    travel = false;
                    ue();
                    if (ze && !Q.length && !$e) {
                        _e(ce[0].id);
                    }
                }
            } else {
                pos.x += f / l * d;
                pos.y += e / l * d;
            }
        }
        ot = !!(travel && !resting && te.length);
        V("#status").textContent = resting && travel ? "体力不足 · 原地恢复" : W ? `路线预览 · ${W.name}` : travel ? Q.some((T)=>!T.picked) ? "● 前往取餐处" : "● 配送途中" : Q.length ? "等待装箱出发" : "● 自由接单";
        if (He && ke_parentElement.clientWidth) {
            Ze(pos);
        }
        xn();
        Cn();
        bn();
        requestAnimationFrame(tn);
    }
    function Cn() {
        D.fillStyle = "#e9e9d9";
        D.fillRect(0, 0, 1800, 1040);
        if (lt) {
            D.drawImage(lt, 0, 0);
        }
        if (te.length) {
            D.save();
            D.strokeStyle = "#17684c";
            D.lineWidth = 8;
            D.lineCap = "round";
            D.shadowColor = "#f4ffe5";
            D.shadowBlur = 5;
            D.setLineDash([
                18,
                12
            ]);
            D.lineDashOffset = travel && !resting && !matchMedia("(prefers-reduced-motion: reduce)").matches ? -(performance.now() * 0.06) % 30 : 0;
            D.beginPath();
            D.moveTo(pos.x, pos.y);
            te.forEach((p)=>D.lineTo(p.x, p.y));
            D.stroke();
            D.restore();
        }
        if (W) {
            let p = W;
            D.save();
            D.lineWidth = 7;
            D.setLineDash([
                12,
                7
            ]);
            [
                [
                    [
                        pos,
                        ...qe(pos, p.a)
                    ],
                    "#df8c50"
                ],
                [
                    [
                        p.a,
                        ...qe(p.a, p.b)
                    ],
                    "#317e66"
                ]
            ].forEach(([P, b])=>{
                D.strokeStyle = b;
                D.beginPath();
                P.forEach((T, f)=>{
                    if (f) {
                        return D.lineTo(T.x, T.y);
                    }
                    return D.moveTo(T.x, T.y);
                });
                D.stroke();
            });
            D.restore();
        }
        [
            ...Q,
            ...W && !Q.includes(W) ? [
                W
            ] : []
        ].forEach((p)=>{
            [
                [
                    p.a,
                    "#df8c50",
                    "取"
                ],
                [
                    p.b,
                    "#427c65",
                    "送"
                ]
            ].forEach(([P, b, T])=>{
                D.fillStyle = b;
                D.beginPath();
                D.arc(P.x, P.y, 17, 0, 7);
                D.fill();
                D.fillStyle = "white";
                D.font = "bold 14px sans-serif";
                D.textAlign = "center";
                D.fillText(T, P.x, P.y + 5);
                if (T === "送") {
                    const f = p.deadline ? Math.ceil((p.deadline - Date.now()) / 1000) : wt(p);
                    const e = Math.abs(f);
                    const l = `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`;
                    const s = p.deadline ? f < 0 ? `已超时 ${l}` : `剩余 ${l}` : `时限 ${l}`;
                    D.font = "bold 24px sans-serif";
                    const r = D.measureText(s).width + 24;
                    const d = Math.max(r / 2 + 4, Math.min(1796 - r / 2, P.x));
                    const n = P.y + 43;
                    D.fillStyle = f <= 30 && p.deadline ? "#ac4638" : "#254d3e";
                    D.beginPath();
                    D.roundRect(d - r / 2, n - 22, r, 34, 9);
                    D.fill();
                    D.fillStyle = "#fff9e8";
                    D.fillText(s, d, n + 3);
                }
            });
        });
        D.fillStyle = "#ffffff88";
        D.beginPath();
        D.arc(pos.x, pos.y, 29 + Math.sin(Date.now() / 300) * 3, 0, 7);
        D.fill();
        D.fillStyle = resting ? "#d13b32" : "#203d35";
        D.beginPath();
        D.arc(pos.x, pos.y, 19, 0, 7);
        D.fill();
        D.fillStyle = resting ? "#ffffff" : "#d4ef9f";
        D.font = "bold 20px sans-serif";
        D.textAlign = "center";
        D.save();
        D.translate(pos.x, pos.y);
        D.rotate(heading);
        D.textBaseline = "middle";
        D.fillText("➤", 0, 0);
        D.restore();
    }
    function kn(p) {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const dialogDeliveryElement = document.querySelector("#dialog-delivery");
        const b = ke_parentElement.getBoundingClientRect();
        const T = ke.getBoundingClientRect();
        const f = se.getBoundingClientRect();
        const e = dialogDeliveryElement.getBoundingClientRect();
        const l = Math.max(b.left + 16, Math.min(b.right - 16, T.left + p.a.x * T.width / ke.width));
        const s = Math.max(b.top + 16, Math.min(b.bottom - 16, T.top + p.a.y * T.height / ke.height));
        p.items.forEach((r, d)=>{
            r.flying = true;
            const divElement = document.createElement("div");
            divElement.className = "pickup-flight";
            divElement.textContent = [
                "便当",
                "寿司",
                "咖啡",
                "汤面",
                "披萨"
            ][r.k];
            const c = r.food[1] * f.width / ge();
            const o = r.food[2] * f.height / 400;
            Object.assign(divElement.style, {
                left: `${l - e.left}px`,
                top: `${s - e.top}px`,
                width: `${c}px`,
                height: `${o}px`,
                background: r.food[3]
            });
            dialogDeliveryElement.append(divElement);
            const t = f.left + r.body.position.x * f.width / ge() - e.left;
            const a = f.top + r.body.position.y * f.height / 400 - e.top;
            const i = t - (l - e.left);
            const u = a - (s - e.top);
            const g = divElement.animate([
                {
                    transform: "translate(-50%,-50%) scale(.45)",
                    opacity: 0
                },
                {
                    transform: `translate(calc(-50% + ${i * 0.35}px),calc(-50% + ${u * 0.2 - 26}px)) scale(.8)`,
                    opacity: 1,
                    offset: 0.4
                },
                {
                    transform: `translate(calc(-50% + ${i}px),calc(-50% + ${u}px)) scale(1)`,
                    opacity: 1
                }
            ], {
                duration: 650,
                delay: d * 110,
                easing: "cubic-bezier(.2,.65,.25,1)",
                fill: "both"
            });
            const S = ()=>{
                r.flying = false;
                divElement.remove();
            };
            g.onfinish = S;
            g.oncancel = S;
        });
    }
    function bn() {
        I.setTransform(1, 0, 0, 1, 0, 0);
        I.clearRect(0, 0, 900, 400);
        I.save();
        I.scale(900 / ge(), 1);
        I.fillStyle = "#f8e8c9";
        I.fillRect(0, 0, ge(), 140);
        I.strokeStyle = "#d9c8a6";
        I.setLineDash([
            5,
            5
        ]);
        I.beginPath();
        I.moveTo(12, 140);
        I.lineTo(ge() - 12, 140);
        I.stroke();
        I.setLineDash([]);
        Fe.forEach((p, P)=>{
            I.fillStyle = "#dde2d1";
            I.fillRect(p.x - 9, p.y - 9, p.w + 18, p.h + 18);
            I.fillStyle = "#faf9ee";
            I.fillRect(p.x, p.y, p.w, p.h);
            I.strokeStyle = "#cfd6c2";
            I.setLineDash([
                5,
                5
            ]);
            I.strokeRect(p.x + 5, p.y + 5, p.w - 10, p.h - 10);
            I.setLineDash([]);
            I.fillStyle = "#8c9b80";
            I.font = "12px sans-serif";
            I.fillText(`配送箱 ${P + 1}`, p.x + 12, p.y + 23);
        });
        I.fillStyle = "#9aa38f";
        I.font = "12px sans-serif";
        I.fillText(ie().some((p)=>p.body && !p.locked) ? "↓ 餐品已备好 · 拖入箱内" : Q.length ? "已装箱 / 等待取餐" : "尚未接单 · 暂无可装餐品", 20, 28);
        ie().forEach((p)=>{
            if (!p.body) {
                return;
            }
            let p_body = p.body;
            I.save();
            I.translate(p_body.position.x, p_body.position.y);
            I.rotate(p_body.angle);
            const matches = matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (p.flying) {
                I.restore();
                return;
            }
            if (!matches && p.packedAt) {
                const f = (performance.now() - p.packedAt) / 400;
                if (f < 1) {
                    I.shadowColor = "#74a75b";
                    I.shadowBlur = 22 * (1 - f);
                }
            }
            I.fillStyle = p.food[3];
            I.strokeStyle = Ut === p ? "#254b3d" : p.locked ? "#ffffff" : "#c46521";
            I.lineWidth = p.locked ? 3 : 4;
            if (!p.locked) {
                I.shadowColor = "#efac43";
                I.shadowBlur = 12 + 5 * Math.sin(performance.now() / 260);
            }
            I.beginPath();
            p_body.vertices.forEach((f, e)=>{
                const l = f.x - p_body.position.x;
                const s = f.y - p_body.position.y;
                const r = Math.cos(-p_body.angle);
                const d = Math.sin(-p_body.angle);
                const n = l * r - s * d;
                const c = l * d + s * r;
                if (e) {
                    I.lineTo(n, c);
                } else {
                    I.moveTo(n, c);
                }
            });
            I.closePath();
            I.fill();
            I.stroke();
            I.shadowBlur = 0;
            I.fillStyle = "#fff9e8";
            I.font = "bold 30px sans-serif";
            I.textAlign = "center";
            I.textBaseline = "middle";
            I.fillText([
                "便当",
                "寿司",
                "咖啡",
                "汤面",
                "披萨"
            ][p.k], 0, 0, p.food[1] - 8);
            I.restore();
            const T = p.tolerance === 360 ? 0 : Math.min(1, Math.max(0, ((p.maxTilt || 0) - p.tolerance) / (90 - p.tolerance)));
            if (T > 0) {
                I.save();
                const f = `损坏 ${Math.ceil(T * 100)}%`;
                I.font = "bold 13px sans-serif";
                I.textAlign = "center";
                I.textBaseline = "middle";
                const e = I.measureText(f).width + 12;
                const l = Math.max(e / 2 + 2, Math.min(ge() - e / 2 - 2, p_body.position.x));
                const s = p_body.position.y + p.food[2] / 2 - 9;
                I.fillStyle = "#b93830";
                I.beginPath();
                I.roundRect(l - e / 2, s - 11, e, 22, 5);
                I.fill();
                I.fillStyle = "#fff";
                I.fillText(f, l, s);
                I.restore();
            }
        });
        I.restore();
    }
    ue();
    requestAnimationFrame(tn);
    globalThis.__OHMYGAME_PLAYTEST__ = {
        snapshot: ()=>({
                money,
                level,
                done,
                active: Q.map((p)=>({
                        id: p.id,
                        itemCount: p.items.length,
                        items: p.items.map((P)=>({
                                locked: !!P.locked,
                                inside: pt(P)
                            })),
                        tolerance: p.tolerance,
                        value: p.value,
                        maxTilt: p.maxTilt || 0,
                        compensation: p.compensation || 0,
                        locked: !!p.locked,
                        dynamic: p.body ? !p.body.isStatic : false,
                        inside: pt(p),
                        remainingSeconds: Math.ceil((p.deadline - Date.now()) / 1000)
                    })),
                travel,
                pos,
                heading,
                route: te.map((p)=>({
                        x: p.x,
                        y: p.y
                    })),
                previewOrderId: W?.id ?? null,
                rewardVisible: dialogElement_2.open,
                stability: et(),
                speedKmh: Le[level],
                stamina,
                resting,
                bumpCount
            })
    };
})();
