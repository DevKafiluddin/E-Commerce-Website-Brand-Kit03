(function() {
    const a = document.createElement("link").relList;
    if (a && a.supports && a.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        o(c);
    new MutationObserver(c => {
        for (const f of c)
            if (f.type === "childList")
                for (const d of f.addedNodes)
                    d.tagName === "LINK" && d.rel === "modulepreload" && o(d)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function s(c) {
        const f = {};
        return c.integrity && (f.integrity = c.integrity),
        c.referrerPolicy && (f.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? f.credentials = "include" : c.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin",
        f
    }
    function o(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const f = s(c);
        fetch(c.href, f)
    }
}
)();
const Tu = [];
let tg = !0;
const ng = console.error;
function Zh(u) {
    Tu.length > 5 || !tg || Tu.push(u)
}
function lg(u) {
    Tu.push({
        type: "runtime",
        args: u
    })
}
function ag(u) {
    u.preventDefault()
}
function gy(u) {
    try {
        const a = u.find(s => s instanceof Error);
        if (a && a.stack)
            Zh({
                type: "console.error",
                args: a
            });
        else if (u.length > 0) {
            const s = u.map(c => typeof c == "object" ? JSON.stringify(c) : String(c)).join(" ")
              , o = new Error(s);
            Zh({
                type: "console.error",
                args: o
            })
        }
    } catch (a) {
        console.warn(a)
    }
}
window.addEventListener("error", lg);
window.addEventListener("unhandledrejection", ag);
console.error = function(...a) {
    gy(a),
    ng.apply(this, a)
}
;
function py() {
    return window.removeEventListener("error", lg),
    window.removeEventListener("unhandledrejection", ag),
    console.error = ng,
    tg = !1,
    Tu
}
const yy = 1e3
  , kh = Symbol("postMessageResponseTimeout");
let xu = 0;
const no = "*";
class Wa {
    client;
    baseTimeout;
    waitRes = new Map;
    removeListeners = new Set;
    clear;
    constructor(a, s) {
        this.client = a,
        this.baseTimeout = s?.timeout || yy;
        const o = this.emitResponse.bind(this);
        this.clear = () => {
            window.removeEventListener("message", o)
        }
        ,
        window.addEventListener("message", o)
    }
    destroy() {
        this.clear(),
        this.removeListeners.forEach(a => a())
    }
    isTimeout(a) {
        return a === kh
    }
    post(a, s, o) {
        xu++;
        const {timeout: c, origin: f=no} = o || {};
        return this.client.postMessage({
            data: s,
            id: xu,
            type: a
        }, f),
        new Promise(d => {
            this.waitRes.set(xu, m => {
                d(m)
            }
            ),
            setTimeout( () => {
                this.waitRes.delete(xu),
                d(kh)
            }
            , c || this.baseTimeout)
        }
        )
    }
    on(a, s, o) {
        const {once: c, origin: f=no} = o || {}
          , d = async g => {
            const {id: p, type: x, data: v} = g.data;
            let b;
            x === a && (b = await s(v),
            console.log(a, c, b, v),
            (p && f === g.origin || f === no) && g.source?.postMessage({
                fromType: a,
                id: p,
                data: b
            }, g.origin),
            c && m())
        }
        ;
        window.addEventListener("message", d);
        const m = () => {
            window.removeEventListener("message", d),
            this.removeListeners.delete(m)
        }
        ;
        return this.removeListeners.add(m),
        m
    }
    emitResponse(a) {
        const s = a.data
          , {id: o, data: c} = s
          , f = this.waitRes.get(o);
        f && f(c)
    }
}
function vy(u) {
    return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u
}
function xy(u) {
    if (Object.prototype.hasOwnProperty.call(u, "__esModule"))
        return u;
    var a = u.default;
    if (typeof a == "function") {
        var s = function o() {
            var c = !1;
            try {
                c = this instanceof o
            } catch {}
            return c ? Reflect.construct(a, arguments, this.constructor) : a.apply(this, arguments)
        };
        s.prototype = a.prototype
    } else
        s = {};
    return Object.defineProperty(s, "__esModule", {
        value: !0
    }),
    Object.keys(u).forEach(function(o) {
        var c = Object.getOwnPropertyDescriptor(u, o);
        Object.defineProperty(s, o, c.get ? c : {
            enumerable: !0,
            get: function() {
                return u[o]
            }
        })
    }),
    s
}
var Ha = {}, lo = {}, ao = {}, io = {}, Kh;
function Sy() {
    if (Kh)
        return io;
    Kh = 1;
    const u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    return io.encode = function(a) {
        if (0 <= a && a < u.length)
            return u[a];
        throw new TypeError("Must be between 0 and 63: " + a)
    }
    ,
    io
}
var Jh;
function ig() {
    if (Jh)
        return ao;
    Jh = 1;
    const u = Sy()
      , a = 5
      , s = 1 << a
      , o = s - 1
      , c = s;
    function f(d) {
        return d < 0 ? (-d << 1) + 1 : (d << 1) + 0
    }
    return ao.encode = function(m) {
        let g = "", p, x = f(m);
        do
            p = x & o,
            x >>>= a,
            x > 0 && (p |= c),
            g += u.encode(p);
        while (x > 0);
        return g
    }
    ,
    ao
}
var jt = {};
const by = {}
  , Ey = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: by
}, Symbol.toStringTag, {
    value: "Module"
}))
  , _y = xy(Ey);
var uo, $h;
function wy() {
    return $h || ($h = 1,
    uo = typeof URL == "function" ? URL : _y.URL),
    uo
}
var Fh;
function Du() {
    if (Fh)
        return jt;
    Fh = 1;
    const u = wy();
    function a(Q, Z, K) {
        if (Z in Q)
            return Q[Z];
        if (arguments.length === 3)
            return K;
        throw new Error('"' + Z + '" is a required argument.')
    }
    jt.getArg = a;
    const s = (function() {
        return !("__proto__"in Object.create(null))
    }
    )();
    function o(Q) {
        return Q
    }
    function c(Q) {
        return d(Q) ? "$" + Q : Q
    }
    jt.toSetString = s ? o : c;
    function f(Q) {
        return d(Q) ? Q.slice(1) : Q
    }
    jt.fromSetString = s ? o : f;
    function d(Q) {
        if (!Q)
            return !1;
        const Z = Q.length;
        if (Z < 9 || Q.charCodeAt(Z - 1) !== 95 || Q.charCodeAt(Z - 2) !== 95 || Q.charCodeAt(Z - 3) !== 111 || Q.charCodeAt(Z - 4) !== 116 || Q.charCodeAt(Z - 5) !== 111 || Q.charCodeAt(Z - 6) !== 114 || Q.charCodeAt(Z - 7) !== 112 || Q.charCodeAt(Z - 8) !== 95 || Q.charCodeAt(Z - 9) !== 95)
            return !1;
        for (let K = Z - 10; K >= 0; K--)
            if (Q.charCodeAt(K) !== 36)
                return !1;
        return !0
    }
    function m(Q, Z) {
        return Q === Z ? 0 : Q === null ? 1 : Z === null ? -1 : Q > Z ? 1 : -1
    }
    function g(Q, Z) {
        let K = Q.generatedLine - Z.generatedLine;
        return K !== 0 || (K = Q.generatedColumn - Z.generatedColumn,
        K !== 0) || (K = m(Q.source, Z.source),
        K !== 0) || (K = Q.originalLine - Z.originalLine,
        K !== 0) || (K = Q.originalColumn - Z.originalColumn,
        K !== 0) ? K : m(Q.name, Z.name)
    }
    jt.compareByGeneratedPositionsInflated = g;
    function p(Q) {
        return JSON.parse(Q.replace(/^\)]}'[^\n]*\n/, ""))
    }
    jt.parseSourceMapInput = p;
    const x = "http:"
      , v = `${x}//host`;
    function b(Q) {
        return Z => {
            const K = D(Z)
              , le = O(Z)
              , ce = new u(Z,le);
            Q(ce);
            const Ae = ce.toString();
            return K === "absolute" ? Ae : K === "scheme-relative" ? Ae.slice(x.length) : K === "path-absolute" ? Ae.slice(v.length) : U(le, Ae)
        }
    }
    function S(Q, Z) {
        return new u(Q,Z).toString()
    }
    function E(Q, Z) {
        let K = 0;
        do {
            const le = Q + K++;
            if (Z.indexOf(le) === -1)
                return le
        } while (!0)
    }
    function O(Q) {
        const Z = Q.split("..").length - 1
          , K = E("p", Q);
        let le = `${v}/`;
        for (let ce = 0; ce < Z; ce++)
            le += `${K}/`;
        return le
    }
    const w = /^[A-Za-z0-9\+\-\.]+:/;
    function D(Q) {
        return Q[0] === "/" ? Q[1] === "/" ? "scheme-relative" : "path-absolute" : w.test(Q) ? "absolute" : "path-relative"
    }
    function U(Q, Z) {
        typeof Q == "string" && (Q = new u(Q)),
        typeof Z == "string" && (Z = new u(Z));
        const K = Z.pathname.split("/")
          , le = Q.pathname.split("/");
        for (le.length > 0 && !le[le.length - 1] && le.pop(); K.length > 0 && le.length > 0 && K[0] === le[0]; )
            K.shift(),
            le.shift();
        return le.map( () => "..").concat(K).join("/") + Z.search + Z.hash
    }
    const V = b(Q => {
        Q.pathname = Q.pathname.replace(/\/?$/, "/")
    }
    )
      , J = b(Q => {
        Q.href = new u(".",Q.toString()).toString()
    }
    )
      , W = b(Q => {}
    );
    jt.normalize = W;
    function oe(Q, Z) {
        const K = D(Z)
          , le = D(Q);
        if (Q = V(Q),
        K === "absolute")
            return S(Z, void 0);
        if (le === "absolute")
            return S(Z, Q);
        if (K === "scheme-relative")
            return W(Z);
        if (le === "scheme-relative")
            return S(Z, S(Q, v)).slice(x.length);
        if (K === "path-absolute")
            return W(Z);
        if (le === "path-absolute")
            return S(Z, S(Q, v)).slice(v.length);
        const ce = O(Z + Q)
          , Ae = S(Z, S(Q, ce));
        return U(ce, Ae)
    }
    jt.join = oe;
    function P(Q, Z) {
        const K = pe(Q, Z);
        return typeof K == "string" ? K : W(Z)
    }
    jt.relative = P;
    function pe(Q, Z) {
        if (D(Q) !== D(Z))
            return null;
        const le = O(Q + Z)
          , ce = new u(Q,le)
          , Ae = new u(Z,le);
        try {
            new u("",Ae.toString())
        } catch {
            return null
        }
        return Ae.protocol !== ce.protocol || Ae.user !== ce.user || Ae.password !== ce.password || Ae.hostname !== ce.hostname || Ae.port !== ce.port ? null : U(ce, Ae)
    }
    function Ee(Q, Z, K) {
        Q && D(Z) === "path-absolute" && (Z = Z.replace(/^\//, ""));
        let le = W(Z || "");
        return Q && (le = oe(Q, le)),
        K && (le = oe(J(K), le)),
        le
    }
    return jt.computeSourceURL = Ee,
    jt
}
var ro = {}, Wh;
function ug() {
    if (Wh)
        return ro;
    Wh = 1;
    class u {
        constructor() {
            this._array = [],
            this._set = new Map
        }
        static fromArray(s, o) {
            const c = new u;
            for (let f = 0, d = s.length; f < d; f++)
                c.add(s[f], o);
            return c
        }
        size() {
            return this._set.size
        }
        add(s, o) {
            const c = this.has(s)
              , f = this._array.length;
            (!c || o) && this._array.push(s),
            c || this._set.set(s, f)
        }
        has(s) {
            return this._set.has(s)
        }
        indexOf(s) {
            const o = this._set.get(s);
            if (o >= 0)
                return o;
            throw new Error('"' + s + '" is not in the set.')
        }
        at(s) {
            if (s >= 0 && s < this._array.length)
                return this._array[s];
            throw new Error("No element indexed by " + s)
        }
        toArray() {
            return this._array.slice()
        }
    }
    return ro.ArraySet = u,
    ro
}
var so = {}, Ph;
function Ay() {
    if (Ph)
        return so;
    Ph = 1;
    const u = Du();
    function a(o, c) {
        const f = o.generatedLine
          , d = c.generatedLine
          , m = o.generatedColumn
          , g = c.generatedColumn;
        return d > f || d == f && g >= m || u.compareByGeneratedPositionsInflated(o, c) <= 0
    }
    class s {
        constructor() {
            this._array = [],
            this._sorted = !0,
            this._last = {
                generatedLine: -1,
                generatedColumn: 0
            }
        }
        unsortedForEach(c, f) {
            this._array.forEach(c, f)
        }
        add(c) {
            a(this._last, c) ? (this._last = c,
            this._array.push(c)) : (this._sorted = !1,
            this._array.push(c))
        }
        toArray() {
            return this._sorted || (this._array.sort(u.compareByGeneratedPositionsInflated),
            this._sorted = !0),
            this._array
        }
    }
    return so.MappingList = s,
    so
}
var Ih;
function rg() {
    if (Ih)
        return lo;
    Ih = 1;
    const u = ig()
      , a = Du()
      , s = ug().ArraySet
      , o = Ay().MappingList;
    class c {
        constructor(d) {
            d || (d = {}),
            this._file = a.getArg(d, "file", null),
            this._sourceRoot = a.getArg(d, "sourceRoot", null),
            this._skipValidation = a.getArg(d, "skipValidation", !1),
            this._sources = new s,
            this._names = new s,
            this._mappings = new o,
            this._sourcesContents = null
        }
        static fromSourceMap(d) {
            const m = d.sourceRoot
              , g = new c({
                file: d.file,
                sourceRoot: m
            });
            return d.eachMapping(function(p) {
                const x = {
                    generated: {
                        line: p.generatedLine,
                        column: p.generatedColumn
                    }
                };
                p.source != null && (x.source = p.source,
                m != null && (x.source = a.relative(m, x.source)),
                x.original = {
                    line: p.originalLine,
                    column: p.originalColumn
                },
                p.name != null && (x.name = p.name)),
                g.addMapping(x)
            }),
            d.sources.forEach(function(p) {
                let x = p;
                m != null && (x = a.relative(m, p)),
                g._sources.has(x) || g._sources.add(x);
                const v = d.sourceContentFor(p);
                v != null && g.setSourceContent(p, v)
            }),
            g
        }
        addMapping(d) {
            const m = a.getArg(d, "generated")
              , g = a.getArg(d, "original", null);
            let p = a.getArg(d, "source", null)
              , x = a.getArg(d, "name", null);
            this._skipValidation || this._validateMapping(m, g, p, x),
            p != null && (p = String(p),
            this._sources.has(p) || this._sources.add(p)),
            x != null && (x = String(x),
            this._names.has(x) || this._names.add(x)),
            this._mappings.add({
                generatedLine: m.line,
                generatedColumn: m.column,
                originalLine: g && g.line,
                originalColumn: g && g.column,
                source: p,
                name: x
            })
        }
        setSourceContent(d, m) {
            let g = d;
            this._sourceRoot != null && (g = a.relative(this._sourceRoot, g)),
            m != null ? (this._sourcesContents || (this._sourcesContents = Object.create(null)),
            this._sourcesContents[a.toSetString(g)] = m) : this._sourcesContents && (delete this._sourcesContents[a.toSetString(g)],
            Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null))
        }
        applySourceMap(d, m, g) {
            let p = m;
            if (m == null) {
                if (d.file == null)
                    throw new Error(`SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`);
                p = d.file
            }
            const x = this._sourceRoot;
            x != null && (p = a.relative(x, p));
            const v = this._mappings.toArray().length > 0 ? new s : this._sources
              , b = new s;
            this._mappings.unsortedForEach(function(S) {
                if (S.source === p && S.originalLine != null) {
                    const w = d.originalPositionFor({
                        line: S.originalLine,
                        column: S.originalColumn
                    });
                    w.source != null && (S.source = w.source,
                    g != null && (S.source = a.join(g, S.source)),
                    x != null && (S.source = a.relative(x, S.source)),
                    S.originalLine = w.line,
                    S.originalColumn = w.column,
                    w.name != null && (S.name = w.name))
                }
                const E = S.source;
                E != null && !v.has(E) && v.add(E);
                const O = S.name;
                O != null && !b.has(O) && b.add(O)
            }, this),
            this._sources = v,
            this._names = b,
            d.sources.forEach(function(S) {
                const E = d.sourceContentFor(S);
                E != null && (g != null && (S = a.join(g, S)),
                x != null && (S = a.relative(x, S)),
                this.setSourceContent(S, E))
            }, this)
        }
        _validateMapping(d, m, g, p) {
            if (m && typeof m.line != "number" && typeof m.column != "number")
                throw new Error("original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.");
            if (!(d && "line"in d && "column"in d && d.line > 0 && d.column >= 0 && !m && !g && !p)) {
                if (!(d && "line"in d && "column"in d && m && "line"in m && "column"in m && d.line > 0 && d.column >= 0 && m.line > 0 && m.column >= 0 && g))
                    throw new Error("Invalid mapping: " + JSON.stringify({
                        generated: d,
                        source: g,
                        original: m,
                        name: p
                    }))
            }
        }
        _serializeMappings() {
            let d = 0, m = 1, g = 0, p = 0, x = 0, v = 0, b = "", S, E, O, w;
            const D = this._mappings.toArray();
            for (let U = 0, V = D.length; U < V; U++) {
                if (E = D[U],
                S = "",
                E.generatedLine !== m)
                    for (d = 0; E.generatedLine !== m; )
                        S += ";",
                        m++;
                else if (U > 0) {
                    if (!a.compareByGeneratedPositionsInflated(E, D[U - 1]))
                        continue;
                    S += ","
                }
                S += u.encode(E.generatedColumn - d),
                d = E.generatedColumn,
                E.source != null && (w = this._sources.indexOf(E.source),
                S += u.encode(w - v),
                v = w,
                S += u.encode(E.originalLine - 1 - p),
                p = E.originalLine - 1,
                S += u.encode(E.originalColumn - g),
                g = E.originalColumn,
                E.name != null && (O = this._names.indexOf(E.name),
                S += u.encode(O - x),
                x = O)),
                b += S
            }
            return b
        }
        _generateSourcesContent(d, m) {
            return d.map(function(g) {
                if (!this._sourcesContents)
                    return null;
                m != null && (g = a.relative(m, g));
                const p = a.toSetString(g);
                return Object.prototype.hasOwnProperty.call(this._sourcesContents, p) ? this._sourcesContents[p] : null
            }, this)
        }
        toJSON() {
            const d = {
                version: this._version,
                sources: this._sources.toArray(),
                names: this._names.toArray(),
                mappings: this._serializeMappings()
            };
            return this._file != null && (d.file = this._file),
            this._sourceRoot != null && (d.sourceRoot = this._sourceRoot),
            this._sourcesContents && (d.sourcesContent = this._generateSourcesContent(d.sources, d.sourceRoot)),
            d
        }
        toString() {
            return JSON.stringify(this.toJSON())
        }
    }
    return c.prototype._version = 3,
    lo.SourceMapGenerator = c,
    lo
}
var qa = {}, oo = {}, em;
function Cy() {
    return em || (em = 1,
    (function(u) {
        u.GREATEST_LOWER_BOUND = 1,
        u.LEAST_UPPER_BOUND = 2;
        function a(s, o, c, f, d, m) {
            const g = Math.floor((o - s) / 2) + s
              , p = d(c, f[g], !0);
            return p === 0 ? g : p > 0 ? o - g > 1 ? a(g, o, c, f, d, m) : m === u.LEAST_UPPER_BOUND ? o < f.length ? o : -1 : g : g - s > 1 ? a(s, g, c, f, d, m) : m == u.LEAST_UPPER_BOUND ? g : s < 0 ? -1 : s
        }
        u.search = function(o, c, f, d) {
            if (c.length === 0)
                return -1;
            let m = a(-1, c.length, o, c, f, d || u.GREATEST_LOWER_BOUND);
            if (m < 0)
                return -1;
            for (; m - 1 >= 0 && f(c[m], c[m - 1], !0) === 0; )
                --m;
            return m
        }
    }
    )(oo)),
    oo
}
var Su = {
    exports: {}
}, tm;
function sg() {
    if (tm)
        return Su.exports;
    tm = 1;
    let u = null;
    return Su.exports = function() {
        if (typeof u == "string")
            return fetch(u).then(s => s.arrayBuffer());
        if (u instanceof ArrayBuffer)
            return Promise.resolve(u);
        throw new Error("You must provide the string URL or ArrayBuffer contents of lib/mappings.wasm by calling SourceMapConsumer.initialize({ 'lib/mappings.wasm': ... }) before using SourceMapConsumer")
    }
    ,
    Su.exports.initialize = a => {
        u = a
    }
    ,
    Su.exports
}
var co, nm;
function Oy() {
    if (nm)
        return co;
    nm = 1;
    const u = sg();
    function a() {
        this.generatedLine = 0,
        this.generatedColumn = 0,
        this.lastGeneratedColumn = null,
        this.source = null,
        this.originalLine = null,
        this.originalColumn = null,
        this.name = null
    }
    let s = null;
    return co = function() {
        if (s)
            return s;
        const c = [];
        return s = u().then(f => WebAssembly.instantiate(f, {
            env: {
                mapping_callback(d, m, g, p, x, v, b, S, E, O) {
                    const w = new a;
                    w.generatedLine = d + 1,
                    w.generatedColumn = m,
                    g && (w.lastGeneratedColumn = p - 1),
                    x && (w.source = v,
                    w.originalLine = b + 1,
                    w.originalColumn = S,
                    E && (w.name = O)),
                    c[c.length - 1](w)
                },
                start_all_generated_locations_for() {
                    console.time("all_generated_locations_for")
                },
                end_all_generated_locations_for() {
                    console.timeEnd("all_generated_locations_for")
                },
                start_compute_column_spans() {
                    console.time("compute_column_spans")
                },
                end_compute_column_spans() {
                    console.timeEnd("compute_column_spans")
                },
                start_generated_location_for() {
                    console.time("generated_location_for")
                },
                end_generated_location_for() {
                    console.timeEnd("generated_location_for")
                },
                start_original_location_for() {
                    console.time("original_location_for")
                },
                end_original_location_for() {
                    console.timeEnd("original_location_for")
                },
                start_parse_mappings() {
                    console.time("parse_mappings")
                },
                end_parse_mappings() {
                    console.timeEnd("parse_mappings")
                },
                start_sort_by_generated_location() {
                    console.time("sort_by_generated_location")
                },
                end_sort_by_generated_location() {
                    console.timeEnd("sort_by_generated_location")
                },
                start_sort_by_original_location() {
                    console.time("sort_by_original_location")
                },
                end_sort_by_original_location() {
                    console.timeEnd("sort_by_original_location")
                }
            }
        })).then(f => ({
            exports: f.instance.exports,
            withMappingCallback: (d, m) => {
                c.push(d);
                try {
                    m()
                } finally {
                    c.pop()
                }
            }
        })).then(null, f => {
            throw s = null,
            f
        }
        ),
        s
    }
    ,
    co
}
var lm;
function Ty() {
    if (lm)
        return qa;
    lm = 1;
    const u = Du()
      , a = Cy()
      , s = ug().ArraySet;
    ig();
    const o = sg()
      , c = Oy()
      , f = Symbol("smcInternal");
    class d {
        constructor(b, S) {
            return b == f ? Promise.resolve(this) : p(b, S)
        }
        static initialize(b) {
            o.initialize(b["lib/mappings.wasm"])
        }
        static fromSourceMap(b, S) {
            return x(b, S)
        }
        static async with(b, S, E) {
            const O = await new d(b,S);
            try {
                return await E(O)
            } finally {
                O.destroy()
            }
        }
        eachMapping(b, S, E) {
            throw new Error("Subclasses must implement eachMapping")
        }
        allGeneratedPositionsFor(b) {
            throw new Error("Subclasses must implement allGeneratedPositionsFor")
        }
        destroy() {
            throw new Error("Subclasses must implement destroy")
        }
    }
    d.prototype._version = 3,
    d.GENERATED_ORDER = 1,
    d.ORIGINAL_ORDER = 2,
    d.GREATEST_LOWER_BOUND = 1,
    d.LEAST_UPPER_BOUND = 2,
    qa.SourceMapConsumer = d;
    class m extends d {
        constructor(b, S) {
            return super(f).then(E => {
                let O = b;
                typeof b == "string" && (O = u.parseSourceMapInput(b));
                const w = u.getArg(O, "version")
                  , D = u.getArg(O, "sources").map(String)
                  , U = u.getArg(O, "names", [])
                  , V = u.getArg(O, "sourceRoot", null)
                  , J = u.getArg(O, "sourcesContent", null)
                  , W = u.getArg(O, "mappings")
                  , oe = u.getArg(O, "file", null)
                  , P = u.getArg(O, "x_google_ignoreList", null);
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                return E._sourceLookupCache = new Map,
                E._names = s.fromArray(U.map(String), !0),
                E._sources = s.fromArray(D, !0),
                E._absoluteSources = s.fromArray(E._sources.toArray().map(function(pe) {
                    return u.computeSourceURL(V, pe, S)
                }), !0),
                E.sourceRoot = V,
                E.sourcesContent = J,
                E._mappings = W,
                E._sourceMapURL = S,
                E.file = oe,
                E.x_google_ignoreList = P,
                E._computedColumnSpans = !1,
                E._mappingsPtr = 0,
                E._wasm = null,
                c().then(pe => (E._wasm = pe,
                E))
            }
            )
        }
        _findSourceIndex(b) {
            const S = this._sourceLookupCache.get(b);
            if (typeof S == "number")
                return S;
            const E = u.computeSourceURL(null, b, this._sourceMapURL);
            if (this._absoluteSources.has(E)) {
                const w = this._absoluteSources.indexOf(E);
                return this._sourceLookupCache.set(b, w),
                w
            }
            const O = u.computeSourceURL(this.sourceRoot, b, this._sourceMapURL);
            if (this._absoluteSources.has(O)) {
                const w = this._absoluteSources.indexOf(O);
                return this._sourceLookupCache.set(b, w),
                w
            }
            return -1
        }
        static fromSourceMap(b, S) {
            return new m(b.toString())
        }
        get sources() {
            return this._absoluteSources.toArray()
        }
        _getMappingsPtr() {
            return this._mappingsPtr === 0 && this._parseMappings(),
            this._mappingsPtr
        }
        _parseMappings() {
            const b = this._mappings
              , S = b.length
              , E = this._wasm.exports.allocate_mappings(S) >>> 0
              , O = new Uint8Array(this._wasm.exports.memory.buffer,E,S);
            for (let D = 0; D < S; D++)
                O[D] = b.charCodeAt(D);
            const w = this._wasm.exports.parse_mappings(E);
            if (!w) {
                const D = this._wasm.exports.get_last_error();
                let U = `Error parsing mappings (code ${D}): `;
                switch (D) {
                case 1:
                    U += "the mappings contained a negative line, column, source index, or name index";
                    break;
                case 2:
                    U += "the mappings contained a number larger than 2**32";
                    break;
                case 3:
                    U += "reached EOF while in the middle of parsing a VLQ";
                    break;
                case 4:
                    U += "invalid base 64 character while parsing a VLQ";
                    break;
                default:
                    U += "unknown error code";
                    break
                }
                throw new Error(U)
            }
            this._mappingsPtr = w
        }
        eachMapping(b, S, E) {
            const O = S || null
              , w = E || d.GENERATED_ORDER;
            this._wasm.withMappingCallback(D => {
                D.source !== null && (D.source = this._absoluteSources.at(D.source),
                D.name !== null && (D.name = this._names.at(D.name))),
                this._computedColumnSpans && D.lastGeneratedColumn === null && (D.lastGeneratedColumn = 1 / 0),
                b.call(O, D)
            }
            , () => {
                switch (w) {
                case d.GENERATED_ORDER:
                    this._wasm.exports.by_generated_location(this._getMappingsPtr());
                    break;
                case d.ORIGINAL_ORDER:
                    this._wasm.exports.by_original_location(this._getMappingsPtr());
                    break;
                default:
                    throw new Error("Unknown order of iteration.")
                }
            }
            )
        }
        allGeneratedPositionsFor(b) {
            let S = u.getArg(b, "source");
            const E = u.getArg(b, "line")
              , O = b.column || 0;
            if (S = this._findSourceIndex(S),
            S < 0)
                return [];
            if (E < 1)
                throw new Error("Line numbers must be >= 1");
            if (O < 0)
                throw new Error("Column numbers must be >= 0");
            const w = [];
            return this._wasm.withMappingCallback(D => {
                let U = D.lastGeneratedColumn;
                this._computedColumnSpans && U === null && (U = 1 / 0),
                w.push({
                    line: D.generatedLine,
                    column: D.generatedColumn,
                    lastColumn: U
                })
            }
            , () => {
                this._wasm.exports.all_generated_locations_for(this._getMappingsPtr(), S, E - 1, "column"in b, O)
            }
            ),
            w
        }
        destroy() {
            this._mappingsPtr !== 0 && (this._wasm.exports.free_mappings(this._mappingsPtr),
            this._mappingsPtr = 0)
        }
        computeColumnSpans() {
            this._computedColumnSpans || (this._wasm.exports.compute_column_spans(this._getMappingsPtr()),
            this._computedColumnSpans = !0)
        }
        originalPositionFor(b) {
            const S = {
                generatedLine: u.getArg(b, "line"),
                generatedColumn: u.getArg(b, "column")
            };
            if (S.generatedLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (S.generatedColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let E = u.getArg(b, "bias", d.GREATEST_LOWER_BOUND);
            E == null && (E = d.GREATEST_LOWER_BOUND);
            let O;
            if (this._wasm.withMappingCallback(w => O = w, () => {
                this._wasm.exports.original_location_for(this._getMappingsPtr(), S.generatedLine - 1, S.generatedColumn, E)
            }
            ),
            O && O.generatedLine === S.generatedLine) {
                let w = u.getArg(O, "source", null);
                w !== null && (w = this._absoluteSources.at(w));
                let D = u.getArg(O, "name", null);
                return D !== null && (D = this._names.at(D)),
                {
                    source: w,
                    line: u.getArg(O, "originalLine", null),
                    column: u.getArg(O, "originalColumn", null),
                    name: D
                }
            }
            return {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(b) {
                return b == null
            }) : !1
        }
        sourceContentFor(b, S) {
            if (!this.sourcesContent)
                return null;
            const E = this._findSourceIndex(b);
            if (E >= 0)
                return this.sourcesContent[E];
            if (S)
                return null;
            throw new Error('"' + b + '" is not in the SourceMap.')
        }
        generatedPositionFor(b) {
            let S = u.getArg(b, "source");
            if (S = this._findSourceIndex(S),
            S < 0)
                return {
                    line: null,
                    column: null,
                    lastColumn: null
                };
            const E = {
                source: S,
                originalLine: u.getArg(b, "line"),
                originalColumn: u.getArg(b, "column")
            };
            if (E.originalLine < 1)
                throw new Error("Line numbers must be >= 1");
            if (E.originalColumn < 0)
                throw new Error("Column numbers must be >= 0");
            let O = u.getArg(b, "bias", d.GREATEST_LOWER_BOUND);
            O == null && (O = d.GREATEST_LOWER_BOUND);
            let w;
            if (this._wasm.withMappingCallback(D => w = D, () => {
                this._wasm.exports.generated_location_for(this._getMappingsPtr(), E.source, E.originalLine - 1, E.originalColumn, O)
            }
            ),
            w && w.source === E.source) {
                let D = w.lastGeneratedColumn;
                return this._computedColumnSpans && D === null && (D = 1 / 0),
                {
                    line: u.getArg(w, "generatedLine", null),
                    column: u.getArg(w, "generatedColumn", null),
                    lastColumn: D
                }
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
    }
    m.prototype.consumer = d,
    qa.BasicSourceMapConsumer = m;
    class g extends d {
        constructor(b, S) {
            return super(f).then(E => {
                let O = b;
                typeof b == "string" && (O = u.parseSourceMapInput(b));
                const w = u.getArg(O, "version")
                  , D = u.getArg(O, "sections");
                if (w != E._version)
                    throw new Error("Unsupported version: " + w);
                let U = {
                    line: -1,
                    column: 0
                };
                return Promise.all(D.map(V => {
                    if (V.url)
                        throw new Error("Support for url field in sections not implemented.");
                    const J = u.getArg(V, "offset")
                      , W = u.getArg(J, "line")
                      , oe = u.getArg(J, "column");
                    if (W < U.line || W === U.line && oe < U.column)
                        throw new Error("Section offsets must be ordered and non-overlapping.");
                    return U = J,
                    new d(u.getArg(V, "map"),S).then(pe => ({
                        generatedOffset: {
                            generatedLine: W + 1,
                            generatedColumn: oe + 1
                        },
                        consumer: pe
                    }))
                }
                )).then(V => (E._sections = V,
                E))
            }
            )
        }
        get sources() {
            const b = [];
            for (let S = 0; S < this._sections.length; S++)
                for (let E = 0; E < this._sections[S].consumer.sources.length; E++)
                    b.push(this._sections[S].consumer.sources[E]);
            return b
        }
        originalPositionFor(b) {
            const S = {
                generatedLine: u.getArg(b, "line"),
                generatedColumn: u.getArg(b, "column")
            }
              , E = a.search(S, this._sections, function(w, D) {
                const U = w.generatedLine - D.generatedOffset.generatedLine;
                return U || w.generatedColumn - (D.generatedOffset.generatedColumn - 1)
            })
              , O = this._sections[E];
            return O ? O.consumer.originalPositionFor({
                line: S.generatedLine - (O.generatedOffset.generatedLine - 1),
                column: S.generatedColumn - (O.generatedOffset.generatedLine === S.generatedLine ? O.generatedOffset.generatedColumn - 1 : 0),
                bias: b.bias
            }) : {
                source: null,
                line: null,
                column: null,
                name: null
            }
        }
        hasContentsOfAllSources() {
            return this._sections.every(function(b) {
                return b.consumer.hasContentsOfAllSources()
            })
        }
        sourceContentFor(b, S) {
            for (let E = 0; E < this._sections.length; E++) {
                const w = this._sections[E].consumer.sourceContentFor(b, !0);
                if (w)
                    return w
            }
            if (S)
                return null;
            throw new Error('"' + b + '" is not in the SourceMap.')
        }
        _findSectionIndex(b) {
            for (let S = 0; S < this._sections.length; S++) {
                const {consumer: E} = this._sections[S];
                if (E._findSourceIndex(b) !== -1)
                    return S
            }
            return -1
        }
        generatedPositionFor(b) {
            const S = this._findSectionIndex(u.getArg(b, "source"))
              , E = S >= 0 ? this._sections[S] : null
              , O = S >= 0 && S + 1 < this._sections.length ? this._sections[S + 1] : null
              , w = E && E.consumer.generatedPositionFor(b);
            if (w && w.line !== null) {
                const D = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && O && w.line === O.generatedOffset.generatedLine && (w.lastColumn = O.generatedOffset.generatedColumn - 2),
                w.line += D,
                w
            }
            return {
                line: null,
                column: null,
                lastColumn: null
            }
        }
        allGeneratedPositionsFor(b) {
            const S = this._findSectionIndex(u.getArg(b, "source"))
              , E = S >= 0 ? this._sections[S] : null
              , O = S >= 0 && S + 1 < this._sections.length ? this._sections[S + 1] : null;
            return E ? E.consumer.allGeneratedPositionsFor(b).map(w => {
                const D = E.generatedOffset.generatedLine - 1
                  , U = E.generatedOffset.generatedColumn - 1;
                return w.line === 1 && (w.column += U,
                typeof w.lastColumn == "number" && (w.lastColumn += U)),
                w.lastColumn === 1 / 0 && O && w.line === O.generatedOffset.generatedLine && (w.lastColumn = O.generatedOffset.generatedColumn - 2),
                w.line += D,
                w
            }
            ) : []
        }
        eachMapping(b, S, E) {
            this._sections.forEach( (O, w) => {
                const D = w + 1 < this._sections.length ? this._sections[w + 1] : null
                  , {generatedOffset: U} = O
                  , V = U.generatedLine - 1
                  , J = U.generatedColumn - 1;
                O.consumer.eachMapping(function(W) {
                    W.generatedLine === 1 && (W.generatedColumn += J,
                    typeof W.lastGeneratedColumn == "number" && (W.lastGeneratedColumn += J)),
                    W.lastGeneratedColumn === 1 / 0 && D && W.generatedLine === D.generatedOffset.generatedLine && (W.lastGeneratedColumn = D.generatedOffset.generatedColumn - 2),
                    W.generatedLine += V,
                    b.call(this, W)
                }, S, E)
            }
            )
        }
        computeColumnSpans() {
            for (let b = 0; b < this._sections.length; b++)
                this._sections[b].consumer.computeColumnSpans()
        }
        destroy() {
            for (let b = 0; b < this._sections.length; b++)
                this._sections[b].consumer.destroy()
        }
    }
    qa.IndexedSourceMapConsumer = g;
    function p(v, b) {
        let S = v;
        typeof v == "string" && (S = u.parseSourceMapInput(v));
        const E = S.sections != null ? new g(S,b) : new m(S,b);
        return Promise.resolve(E)
    }
    function x(v, b) {
        return m.fromSourceMap(v, b)
    }
    return qa
}
var fo = {}, am;
function Ry() {
    if (am)
        return fo;
    am = 1;
    const u = rg().SourceMapGenerator
      , a = Du()
      , s = /(\r?\n)/
      , o = 10
      , c = "$$$isSourceNode$$$";
    class f {
        constructor(m, g, p, x, v) {
            this.children = [],
            this.sourceContents = {},
            this.line = m ?? null,
            this.column = g ?? null,
            this.source = p ?? null,
            this.name = v ?? null,
            this[c] = !0,
            x != null && this.add(x)
        }
        static fromStringWithSourceMap(m, g, p) {
            const x = new f
              , v = m.split(s);
            let b = 0;
            const S = function() {
                const V = W()
                  , J = W() || "";
                return V + J;
                function W() {
                    return b < v.length ? v[b++] : void 0
                }
            };
            let E = 1, O = 0, w = null, D;
            return g.eachMapping(function(V) {
                if (w !== null)
                    if (E < V.generatedLine)
                        U(w, S()),
                        E++,
                        O = 0;
                    else {
                        D = v[b] || "";
                        const J = D.substr(0, V.generatedColumn - O);
                        v[b] = D.substr(V.generatedColumn - O),
                        O = V.generatedColumn,
                        U(w, J),
                        w = V;
                        return
                    }
                for (; E < V.generatedLine; )
                    x.add(S()),
                    E++;
                O < V.generatedColumn && (D = v[b] || "",
                x.add(D.substr(0, V.generatedColumn)),
                v[b] = D.substr(V.generatedColumn),
                O = V.generatedColumn),
                w = V
            }, this),
            b < v.length && (w && U(w, S()),
            x.add(v.splice(b).join(""))),
            g.sources.forEach(function(V) {
                const J = g.sourceContentFor(V);
                J != null && (p != null && (V = a.join(p, V)),
                x.setSourceContent(V, J))
            }),
            x;
            function U(V, J) {
                if (V === null || V.source === void 0)
                    x.add(J);
                else {
                    const W = p ? a.join(p, V.source) : V.source;
                    x.add(new f(V.originalLine,V.originalColumn,W,J,V.name))
                }
            }
        }
        add(m) {
            if (Array.isArray(m))
                m.forEach(function(g) {
                    this.add(g)
                }, this);
            else if (m[c] || typeof m == "string")
                m && this.children.push(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        prepend(m) {
            if (Array.isArray(m))
                for (let g = m.length - 1; g >= 0; g--)
                    this.prepend(m[g]);
            else if (m[c] || typeof m == "string")
                this.children.unshift(m);
            else
                throw new TypeError("Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + m);
            return this
        }
        walk(m) {
            let g;
            for (let p = 0, x = this.children.length; p < x; p++)
                g = this.children[p],
                g[c] ? g.walk(m) : g !== "" && m(g, {
                    source: this.source,
                    line: this.line,
                    column: this.column,
                    name: this.name
                })
        }
        join(m) {
            let g, p;
            const x = this.children.length;
            if (x > 0) {
                for (g = [],
                p = 0; p < x - 1; p++)
                    g.push(this.children[p]),
                    g.push(m);
                g.push(this.children[p]),
                this.children = g
            }
            return this
        }
        replaceRight(m, g) {
            const p = this.children[this.children.length - 1];
            return p[c] ? p.replaceRight(m, g) : typeof p == "string" ? this.children[this.children.length - 1] = p.replace(m, g) : this.children.push("".replace(m, g)),
            this
        }
        setSourceContent(m, g) {
            this.sourceContents[a.toSetString(m)] = g
        }
        walkSourceContents(m) {
            for (let p = 0, x = this.children.length; p < x; p++)
                this.children[p][c] && this.children[p].walkSourceContents(m);
            const g = Object.keys(this.sourceContents);
            for (let p = 0, x = g.length; p < x; p++)
                m(a.fromSetString(g[p]), this.sourceContents[g[p]])
        }
        toString() {
            let m = "";
            return this.walk(function(g) {
                m += g
            }),
            m
        }
        toStringWithSourceMap(m) {
            const g = {
                code: "",
                line: 1,
                column: 0
            }
              , p = new u(m);
            let x = !1
              , v = null
              , b = null
              , S = null
              , E = null;
            return this.walk(function(O, w) {
                g.code += O,
                w.source !== null && w.line !== null && w.column !== null ? ((v !== w.source || b !== w.line || S !== w.column || E !== w.name) && p.addMapping({
                    source: w.source,
                    original: {
                        line: w.line,
                        column: w.column
                    },
                    generated: {
                        line: g.line,
                        column: g.column
                    },
                    name: w.name
                }),
                v = w.source,
                b = w.line,
                S = w.column,
                E = w.name,
                x = !0) : x && (p.addMapping({
                    generated: {
                        line: g.line,
                        column: g.column
                    }
                }),
                v = null,
                x = !1);
                for (let D = 0, U = O.length; D < U; D++)
                    O.charCodeAt(D) === o ? (g.line++,
                    g.column = 0,
                    D + 1 === U ? (v = null,
                    x = !1) : x && p.addMapping({
                        source: w.source,
                        original: {
                            line: w.line,
                            column: w.column
                        },
                        generated: {
                            line: g.line,
                            column: g.column
                        },
                        name: w.name
                    })) : g.column++
            }),
            this.walkSourceContents(function(O, w) {
                p.setSourceContent(O, w)
            }),
            {
                code: g.code,
                map: p
            }
        }
    }
    return fo.SourceNode = f,
    fo
}
var im;
function Ny() {
    return im || (im = 1,
    Ha.SourceMapGenerator = rg().SourceMapGenerator,
    Ha.SourceMapConsumer = Ty().SourceMapConsumer,
    Ha.SourceNode = Ry().SourceNode),
    Ha
}
var Ro = Ny();
function My(u, a, s) {
    const o = u[a];
    if (!o)
        return {
            lineIndex: a,
            column: s
        };
    const c = o.trim()
      , f = /^<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c)
      , d = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(c);
    let m = !1;
    if (s != null) {
        const g = o.substring(0, s);
        m = /<\/[A-Za-z][A-Za-z0-9\-_.]*\s*>$/.test(g)
    }
    if (f || d || m) {
        if (s != null) {
            const g = o.substring(s)
              , p = g.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (p && g[p.index + 1] !== "/")
                return {
                    lineIndex: a,
                    column: s + p.index + 1
                }
        }
        for (let g = a + 1; g < u.length && g < a + 50; g++) {
            const p = u[g]
              , x = p.match(/<([A-Za-z][A-Za-z0-9\-_.]*)/);
            if (x && p[x.index + 1] !== "/")
                return {
                    lineIndex: g,
                    column: x.index + 1
                }
        }
    }
    return {
        lineIndex: a,
        column: s
    }
}
function Lo(u, a, s) {
    let o = 0;
    for (let c = a; c < u.length; c++) {
        const f = u[c]
          , d = c === a ? s : 0;
        for (let m = d; m < f.length; m++) {
            const g = f[m];
            if (g === "{")
                o++;
            else if (g === "}")
                o--;
            else if (o === 0) {
                if (g === "/" && f[m + 1] === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 2,
                        isSelfClosing: !0
                    };
                if (g === ">")
                    return {
                        lineIndex: c,
                        columnEnd: m + 1,
                        isSelfClosing: !1
                    }
            }
        }
    }
}
function og(u, a, s, o) {
    let c = 1;
    const f = new RegExp(`<${a}(?=\\s|>|/>)`,"g")
      , d = new RegExp(`</${a}\\s*>`,"g");
    for (let m = s; m < u.length; m++) {
        const g = m === s ? o : 0
          , p = u[m].substring(g)
          , x = [];
        let v;
        for (f.lastIndex = 0; (v = f.exec(p)) !== null; ) {
            const b = Lo([p], 0, v.index + v[0].length);
            b && !b.isSelfClosing && x.push({
                type: "open",
                index: v.index,
                length: v[0].length
            })
        }
        for (d.lastIndex = 0; (v = d.exec(p)) !== null; )
            x.push({
                type: "close",
                index: v.index,
                length: v[0].length
            });
        x.sort( (b, S) => b.index - S.index);
        for (const b of x)
            if (b.type === "open")
                c++;
            else if (b.type === "close" && (c--,
            c === 0))
                return {
                    lineIndex: m,
                    columnEnd: g + b.index + b.length
                }
    }
}
function um(u, a, s) {
    let o;
    for (let c = a; c >= 0; c--) {
        const f = u[c]
          , d = /<([A-Za-z][A-Za-z0-9\-_.]*)/g;
        let m;
        for (; (m = d.exec(f)) !== null; ) {
            const g = m.index
              , p = m[1];
            if (f[g + 1] === "/" || !(c < a || c === a && g <= (s ?? f.length)))
                continue;
            const v = g + m[0].length
              , b = Lo(u, c, v);
            if (!b)
                continue;
            let S = c
              , E = b.columnEnd;
            if (!b.isSelfClosing) {
                const w = og(u, p, c, b.columnEnd);
                if (!w)
                    continue;
                S = w.lineIndex,
                E = w.columnEnd
            }
            (c < a || c === a && g <= (s ?? f.length)) && (S > a || S === a && E >= (s ?? 0)) && (!o || S - c < o.closeLineIndex - o.lineIndex || S - c === o.closeLineIndex - o.lineIndex && E - g < o.closeColumnEnd - o.columnStart) && (o = {
                tagName: p,
                lineIndex: c,
                columnStart: g,
                columnEnd: b.columnEnd,
                isSelfClosing: b.isSelfClosing,
                closeLineIndex: S,
                closeColumnEnd: E
            })
        }
    }
    return o
}
function zy(u, a, s) {
    const o = new RegExp(`<(${s})(?=\\s|>|/>)`,"i");
    for (let c = a + 1; c < u.length && c < a + 50; c++) {
        const f = u[c]
          , d = o.exec(f);
        if (d) {
            const m = d.index
              , g = d[1]
              , p = m + d[0].length
              , x = Lo(u, c, p);
            if (!x)
                continue;
            let v = c
              , b = x.columnEnd;
            if (!x.isSelfClosing) {
                const S = og(u, g, c, x.columnEnd);
                if (!S)
                    continue;
                v = S.lineIndex,
                b = S.columnEnd
            }
            return {
                tagName: g,
                lineIndex: c,
                columnStart: m,
                columnEnd: x.columnEnd,
                isSelfClosing: x.isSelfClosing,
                closeLineIndex: v,
                closeColumnEnd: b
            }
        }
    }
}
function Dy(u, a, s, o, c) {
    if (a === o)
        return u[a].substring(s, c);
    let f = u[a].substring(s);
    for (let d = a + 1; d < o; d++)
        f += `
` + u[d];
    return f += `
` + u[o].substring(0, c),
    f
}
function Ly(u, a, s=10) {
    const o = u.split(`
`)
      , c = Math.max(0, a - s - 1)
      , f = Math.min(o.length - 1, a + s - 1)
      , d = [];
    for (let m = c; m <= f; m++) {
        const g = m + 1
          , v = `${g === a ? ">>>" : "   "} ${g.toString().padStart(4, " ")} | ${o[m] || ""}`;
        d.push(v)
    }
    return d.join(`
`)
}
async function jy(u) {
    try {
        const a = await fetch(u);
        if (!a.ok)
            throw new Error(`Failed to load source map: ${a.status}`);
        return await a.json()
    } catch (a) {
        const s = a instanceof Error ? a.message : String(a);
        console.warn("Error loading source map from", u, s)
    }
}
let ho = !1;
const Ql = new Map
  , Uy = 300 * 1e3
  , By = 1e3;
setInterval( () => {
    const u = Date.now();
    for (const [a,s] of Ql.entries())
        u - s.timestamp > Uy && Ql.delete(a)
}
, 6e4);
async function Hy() {
    if (!ho)
        try {
            await Ro.SourceMapConsumer.initialize({
                "lib/mappings.wasm": "https://unpkg.com/source-map@0.7.6/lib/mappings.wasm"
            }),
            ho = !0
        } catch (u) {
            console.warn("Failed to initialize SourceMapConsumer:", u);
            try {
                await Ro.SourceMapConsumer.initialize({}),
                ho = !0
            } catch (a) {
                throw console.error("SourceMapConsumer initialization failed completely:", a),
                a
            }
        }
}
function qy(u) {
    if (!u || !u.stack)
        return `no-stack-${u?.message || "unknown"}`;
    const o = u.stack.split(`
`).slice(0, 6).map(c => c.replace(/\?t=\d+/g, "").replace(/\?v=[\w\d]+/g, "").replace(/\d{13,}/g, "TIMESTAMP"));
    return `${u.name || "Error"}-${u.message}-${o.join("|")}`
}
const Gy = "preview-inject/";
async function Xa(u, a=10, s) {
    if (!u || !u.stack)
        return {
            errorMessage: u?.message || "",
            mappedStack: u?.stack || "",
            sourceContext: []
        };
    const o = qy(u);
    if (Ql.has(o)) {
        const v = Ql.get(o);
        return console.log("Using cached error mapping for:", o),
        v
    }
    if (Ql.size >= By)
        return null;
    await Hy();
    const c = u.stack.split(`
`)
      , f = []
      , d = []
      , m = new Map
      , g = new Map;
    let p = 0;
    for (const v of c) {
        const b = v.match(/at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)|at\s+(.+?):(\d+):(\d+)|([^@]*)@(.+?):(\d+):(\d+)/);
        if (!b) {
            f.push(v);
            continue
        }
        let S, E, O, w;
        b[1] ? (S = b[1],
        E = b[2],
        O = parseInt(b[3]),
        w = parseInt(b[4])) : b[5] ? (S = "<anonymous>",
        E = b[5],
        O = parseInt(b[6]),
        w = parseInt(b[7])) : (S = b[8],
        E = b[9],
        O = parseInt(b[10]),
        w = parseInt(b[11]));
        try {
            const D = `${E}.map`;
            let U = m.get(D);
            if (!U) {
                const J = await jy(D);
                U = await new Ro.SourceMapConsumer(J),
                m.set(D, U)
            }
            const V = U.originalPositionFor({
                line: O,
                column: w
            });
            if (V.source) {
                if (V.source.includes(Gy))
                    continue;
                const J = V.source.split("/").filter(P => P !== "..").join("/")
                  , oe = `    at ${V.name || S} (${J}:${V.line}:${V.column})`;
                if (f.push(oe),
                V.line && V.column && p < a) {
                    p++;
                    try {
                        const P = await Yy(U, V.source, g);
                        if (P) {
                            const pe = J.includes("node_modules")
                              , Ee = /\.(tsx|jsx)$/.test(J);
                            let Q;
                            if (!pe && Ee) {
                                const K = Vy(P, V.line, V.column, s);
                                K && (Q = {
                                    tagName: K.tagName,
                                    code: K.code,
                                    context: K.context,
                                    startLine: K.startLine,
                                    endLine: K.endLine
                                })
                            }
                            const Z = Ly(P, V.line, pe ? 1 : 10);
                            d.push({
                                file: J,
                                line: V.line,
                                column: V.column,
                                context: Z,
                                closedBlock: Q
                            })
                        }
                    } catch (P) {
                        console.warn("Failed to extract source context:", P)
                    }
                }
            } else
                f.push(v)
        } catch (D) {
            console.warn("Failed to map stack line:", v, D),
            f.push(v)
        }
    }
    for (const v of m.values())
        v.destroy();
    const x = {
        errorMessage: u?.message || "",
        mappedStack: f.join(`
`),
        sourceContext: d
    };
    return x.timestamp = Date.now(),
    Ql.set(o, x),
    x
}
async function Yy(u, a, s) {
    if (s.has(a))
        return s.get(a) || null;
    const o = u.sourceContentFor(a);
    return o ? (s.set(a, o),
    o) : null
}
function Vy(u, a, s, o) {
    const c = u.split(`
`);
    let f = a - 1;
    if (f < 0 || f >= c.length)
        return;
    let d = um(c, f, s);
    if (o && d) {
        const S = o.toLowerCase()
          , E = d.tagName.toLowerCase();
        if (S !== E) {
            const O = zy(c, f, S);
            O && (d = O)
        }
    } else if (!d) {
        const S = My(c, f, s);
        d = um(c, S.lineIndex, S.column)
    }
    if (!d)
        return;
    const {tagName: m, lineIndex: g, columnStart: p, closeLineIndex: x, closeColumnEnd: v, isSelfClosing: b} = d;
    return {
        tagName: m,
        code: Dy(c, g, p, x, v),
        context: c.slice(g, x + 1).join(`
`),
        startLine: g + 1,
        endLine: x + 1,
        isSelfClosing: b
    }
}
class Qy {
    client;
    originalConsoleError;
    constructor() {
        const a = py();
        a.length > 0 && a.forEach(s => {
            s.type === "console.error" ? this.handleConsoleError(s.args) : s.type === "runtime" && this.handleError(s.args)
        }
        ),
        this.client = new Wa(window.parent),
        this.originalConsoleError = console.error,
        this.initErrorHandlers()
    }
    initErrorHandlers() {
        window.addEventListener("error", this.handleError.bind(this)),
        window.addEventListener("unhandledrejection", this.handlePromiseRejection.bind(this)),
        this.interceptConsoleError()
    }
    async handleError(a) {
        const s = a.target;
        if (!(s && s instanceof HTMLElement && s.tagName && ["IMG", "SCRIPT", "LINK", "VIDEO", "AUDIO", "SOURCE", "IFRAME"].includes(s.tagName)) && a.error && a.error.stack)
            try {
                const o = await Xa(a.error);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map error stack:", o)
            }
    }
    async handlePromiseRejection(a) {
        const s = a.reason instanceof Error ? a.reason : new Error(String(a.reason));
        if (s.stack)
            try {
                const o = await Xa(s);
                this.sendError(o)
            } catch (o) {
                console.warn("Failed to map promise rejection stack:", o)
            }
    }
    interceptConsoleError() {
        console.error = (...a) => {
            this.originalConsoleError.apply(console, a);
            const s = a.find(o => o instanceof Error);
            if (s && s.stack)
                this.handleConsoleError(s);
            else if (a.length > 0) {
                const o = a.map(f => typeof f == "object" ? JSON.stringify(f) : String(f)).join(" ")
                  , c = new Error(o);
                this.handleConsoleError(c)
            }
        }
    }
    async handleConsoleError(a) {
        try {
            const s = await Xa(a);
            this.sendError(s)
        } catch (s) {
            console.warn("Failed to map console error stack:", s)
        }
    }
    reportError(a) {
        this.handleReactError(a)
    }
    async handleReactError(a) {
        try {
            const s = await Xa(a);
            this.sendError(s)
        } catch (s) {
            console.warn("Failed to map React error stack:", s)
        }
    }
    async sendError(a) {
        if (!a) {
            console.warn("error is too many");
            return
        }
        if (a.sourceContext.length !== 0)
            try {
                await this.client.post("runtime-error", a)
            } catch (s) {
                console.warn("Failed to send error to parent:", s)
            }
    }
    destroy() {
        console.error = this.originalConsoleError,
        this.client.destroy()
    }
}
function Xy() {
    const u = new Qy;
    return window.runtimeErrorCollector = u,
    u
}
class Zy {
    _client;
    constructor() {
        this._client = new Wa(window.parent),
        this._domContentLoadedListener()
    }
    _domContentLoadedListener() {
        const a = () => {
            console.log("DOMContentLoaded"),
            this._client.post("DOMContentLoaded"),
            document.removeEventListener("DOMContentLoaded", a)
        }
        ;
        document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : (console.log("DOMContentLoaded"),
        this._client.post("DOMContentLoaded"))
    }
}
function ky() {
    return new Zy
}
const jo = u => {
    const a = "/preview/c2fa5269-5c21-4c26-baae-008002bb7662/6555431";
    return u.startsWith(a) ? u.replaceAll(a, "") || "/" : u || "/"
}
  , Ky = "modulepreload"
  , Jy = function(u) {
    return "/preview/c2fa5269-5c21-4c26-baae-008002bb7662/6555431/" + u
}
  , rm = {}
  , cg = function(a, s, o) {
    let c = Promise.resolve();
    if (s && s.length > 0) {
        let p = function(x) {
            return Promise.all(x.map(v => Promise.resolve(v).then(b => ({
                status: "fulfilled",
                value: b
            }), b => ({
                status: "rejected",
                reason: b
            }))))
        };
        var d = p;
        document.getElementsByTagName("link");
        const m = document.querySelector("meta[property=csp-nonce]")
          , g = m?.nonce || m?.getAttribute("nonce");
        c = p(s.map(x => {
            if (x = Jy(x),
            x in rm)
                return;
            rm[x] = !0;
            const v = x.endsWith(".css")
              , b = v ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${x}"]${b}`))
                return;
            const S = document.createElement("link");
            if (S.rel = v ? "stylesheet" : Ky,
            v || (S.as = "script"),
            S.crossOrigin = "",
            S.href = x,
            g && S.setAttribute("nonce", g),
            document.head.appendChild(S),
            v)
                return new Promise( (E, O) => {
                    S.addEventListener("load", E),
                    S.addEventListener("error", () => O(new Error(`Unable to preload CSS for ${x}`)))
                }
                )
        }
        ))
    }
    function f(m) {
        const g = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (g.payload = m,
        window.dispatchEvent(g),
        !g.defaultPrevented)
            throw m
    }
    return c.then(m => {
        for (const g of m || [])
            g.status === "rejected" && f(g.reason);
        return a().catch(f)
    }
    )
};
async function $y() {
    await await cg( () => Promise.resolve().then( () => aS), []).then(a => a.navigatePromise).catch(a => (console.error(a),
    Promise.resolve( () => {}
    ))),
    window.REACT_APP_ROUTER = {
        push: (a, s) => {
            window.REACT_APP_NAVIGATE(a, s)
        }
        ,
        replace: (a, s, o) => {
            window.REACT_APP_NAVIGATE(a, {
                replace: !0,
                ...o
            })
        }
        ,
        forward: () => {
            window.REACT_APP_NAVIGATE(1)
        }
        ,
        back: () => {
            window.REACT_APP_NAVIGATE(-1)
        }
        ,
        refresh: () => {
            window.REACT_APP_NAVIGATE(0)
        }
        ,
        prefetch: (a, s) => {
            window.REACT_APP_NAVIGATE(a, s)
        }
    }
}
const fg = new Promise(u => {
    $y().then( () => {
        u(window.REACT_APP_ROUTER)
    }
    )
}
)
  , Uo = () => window.REACT_APP_ROUTER
  , dg = new Wa(window.parent)
  , No = async (u, a) => {
    await dg.post("routeWillChange", {
        next: jo(u)
    }, a)
}
;
function Fy(u) {
    const a = document.querySelector(u);
    a && a.scrollIntoView({
        behavior: "smooth"
    })
}
function Wy() {
    const u = window.open;
    return window.open = function(a, s, o) {
        return a && typeof a == "string" && a.startsWith("#") ? (Fy(a),
        null) : (u(a, "_blank", o),
        null)
    }
    ,
    () => {
        window.open = u
    }
}
function Py() {
    const u = async a => {
        const o = a.target.closest("a");
        if (!o || o.tagName !== "A")
            return;
        const c = o.getAttribute("href");
        if (c && !["#", "javascript:void(0)", ""].includes(c) && !c.startsWith("#")) {
            if (a.preventDefault(),
            c.startsWith("/")) {
                const f = Uo();
                await No(c, {
                    timeout: 500
                });
                const d = jo(c);
                f.push(d);
                return
            }
            window.open(o.href, "_blank")
        }
    }
    ;
    return window.addEventListener("click", u, !0),
    () => {
        window.removeEventListener("click", u, !0)
    }
}
const sm = u => u.startsWith("http://") || u.startsWith("https://");
function Iy() {
    const u = () => {
        const a = Uo()
          , s = a.push;
        a.push = async function(c, f, d) {
            return sm(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await No(c, {
                timeout: 500
            }),
            s.call(this, c, f, d))
        }
        ;
        const o = a.replace;
        a.replace = async function(c, f, d) {
            return sm(c) ? (window.open(c, "_blank"),
            Promise.resolve(!1)) : (await No(c, {
                timeout: 500
            }),
            o.call(this, c, f, d))
        }
    }
    ;
    return window.addEventListener("load", u),
    () => {
        window.removeEventListener("load", u)
    }
}
async function ev() {
    await fg;
    const u = Wy()
      , a = Py()
      , s = Iy();
    return () => {
        dg.destroy(),
        u(),
        a(),
        s()
    }
}
async function tv() {
    const u = await cg( () => Promise.resolve().then( () => nS), void 0).then(f => f.default).catch(f => []);
    let a = []
      , s = 0;
    function o(f, d) {
        const {path: m="", children: g, index: p} = f;
        s++;
        const x = p === !0 || m === ""
          , v = m && m[0] === "/"
          , b = x ? d.path : `${d.path}/${m}`
          , S = v && !x ? m : b
          , E = {
            id: s,
            parentId: d.id,
            path: "/" + S.split("/").filter(Boolean).join("/")
        };
        /\*/.test(E.path) || a.push(E),
        g && g.forEach(O => o(O, E))
    }
    u.forEach(f => o(f, {
        id: 0,
        path: ""
    }));
    const c = new Set;
    return a = a.filter(f => c.has(f.path) ? !1 : (c.add(f.path),
    !0)),
    a
}
async function nv() {
    const u = new Wa(window.parent)
      , a = await tv();
    window.REACT_APP_ROUTES = a,
    u.post("routes", {
        routes: a
    }),
    u.on("getRouteInfo", async v => a),
    await fg,
    u.on("routeAction", async v => {
        const b = Uo()
          , {action: S, route: E} = v;
        switch (S) {
        case "goForward":
            b.forward();
            break;
        case "goBack":
            b.back();
            break;
        case "refresh":
            b.refresh();
            break;
        case "goTo":
            E && b.push(E);
            break;
        default:
            console.warn("Unknown action:", S)
        }
    }
    );
    function s() {
        const v = window.history.state?.index ?? 0
          , b = window.history.length > v + 1
          , S = v > 0
          , E = window.location.pathname;
        u.post("updateNavigationState", {
            canGoForward: b,
            canGoBack: S,
            currentRoute: jo(E)
        })
    }
    function o() {
        const v = new MutationObserver(S => {
            S.forEach(E => {
                (E.type === "childList" || E.type === "characterData") && u.post("titleChanged", {
                    title: document.title
                })
            }
            )
        }
        )
          , b = document.querySelector("title");
        return u.post("titleChanged", {
            title: document.title
        }),
        b && v.observe(b, {
            childList: !0,
            characterData: !0,
            subtree: !0
        }),
        v
    }
    let c = o();
    function f() {
        c.disconnect(),
        setTimeout( () => {
            c = o()
        }
        , 100)
    }
    const d = window.history.pushState
      , m = window.history.replaceState
      , g = window.history.go
      , p = window.history.back
      , x = window.history.forward;
    return window.history.pushState = function(v, b, S) {
        d.apply(this, arguments),
        s(),
        f()
    }
    ,
    window.history.replaceState = function(v, b, S) {
        m.apply(this, arguments),
        s(),
        f()
    }
    ,
    window.history.go = function(v) {
        g.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    window.history.back = function() {
        p.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    window.history.forward = function() {
        x.apply(this, arguments),
        setTimeout( () => {
            s(),
            f()
        }
        , 100)
    }
    ,
    {
        destroy: () => {
            u.destroy(),
            c.disconnect()
        }
    }
}
var mo = {
    exports: {}
}
  , ie = {};
var om;
function lv() {
    if (om)
        return ie;
    om = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.portal")
      , s = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , f = Symbol.for("react.consumer")
      , d = Symbol.for("react.context")
      , m = Symbol.for("react.forward_ref")
      , g = Symbol.for("react.suspense")
      , p = Symbol.for("react.memo")
      , x = Symbol.for("react.lazy")
      , v = Symbol.for("react.activity")
      , b = Symbol.iterator;
    function S(A) {
        return A === null || typeof A != "object" ? null : (A = b && A[b] || A["@@iterator"],
        typeof A == "function" ? A : null)
    }
    var E = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , O = Object.assign
      , w = {};
    function D(A, q, k) {
        this.props = A,
        this.context = q,
        this.refs = w,
        this.updater = k || E
    }
    D.prototype.isReactComponent = {},
    D.prototype.setState = function(A, q) {
        if (typeof A != "object" && typeof A != "function" && A != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, q, "setState")
    }
    ,
    D.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    }
    ;
    function U() {}
    U.prototype = D.prototype;
    function V(A, q, k) {
        this.props = A,
        this.context = q,
        this.refs = w,
        this.updater = k || E
    }
    var J = V.prototype = new U;
    J.constructor = V,
    O(J, D.prototype),
    J.isPureReactComponent = !0;
    var W = Array.isArray;
    function oe() {}
    var P = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , pe = Object.prototype.hasOwnProperty;
    function Ee(A, q, k) {
        var $ = k.ref;
        return {
            $$typeof: u,
            type: A,
            key: q,
            ref: $ !== void 0 ? $ : null,
            props: k
        }
    }
    function Q(A, q) {
        return Ee(A.type, q, A.props)
    }
    function Z(A) {
        return typeof A == "object" && A !== null && A.$$typeof === u
    }
    function K(A) {
        var q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(k) {
            return q[k]
        })
    }
    var le = /\/+/g;
    function ce(A, q) {
        return typeof A == "object" && A !== null && A.key != null ? K("" + A.key) : q.toString(36)
    }
    function Ae(A) {
        switch (A.status) {
        case "fulfilled":
            return A.value;
        case "rejected":
            throw A.reason;
        default:
            switch (typeof A.status == "string" ? A.then(oe, oe) : (A.status = "pending",
            A.then(function(q) {
                A.status === "pending" && (A.status = "fulfilled",
                A.value = q)
            }, function(q) {
                A.status === "pending" && (A.status = "rejected",
                A.reason = q)
            })),
            A.status) {
            case "fulfilled":
                return A.value;
            case "rejected":
                throw A.reason
            }
        }
        throw A
    }
    function j(A, q, k, $, ue) {
        var fe = typeof A;
        (fe === "undefined" || fe === "boolean") && (A = null);
        var we = !1;
        if (A === null)
            we = !0;
        else
            switch (fe) {
            case "bigint":
            case "string":
            case "number":
                we = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                case u:
                case a:
                    we = !0;
                    break;
                case x:
                    return we = A._init,
                    j(we(A._payload), q, k, $, ue)
                }
            }
        if (we)
            return ue = ue(A),
            we = $ === "" ? "." + ce(A, 0) : $,
            W(ue) ? (k = "",
            we != null && (k = we.replace(le, "$&/") + "/"),
            j(ue, q, k, "", function(Zl) {
                return Zl
            })) : ue != null && (Z(ue) && (ue = Q(ue, k + (ue.key == null || A && A.key === ue.key ? "" : ("" + ue.key).replace(le, "$&/") + "/") + we)),
            q.push(ue)),
            1;
        we = 0;
        var nt = $ === "" ? "." : $ + ":";
        if (W(A))
            for (var Be = 0; Be < A.length; Be++)
                $ = A[Be],
                fe = nt + ce($, Be),
                we += j($, q, k, fe, ue);
        else if (Be = S(A),
        typeof Be == "function")
            for (A = Be.call(A),
            Be = 0; !($ = A.next()).done; )
                $ = $.value,
                fe = nt + ce($, Be++),
                we += j($, q, k, fe, ue);
        else if (fe === "object") {
            if (typeof A.then == "function")
                return j(Ae(A), q, k, $, ue);
            throw q = String(A),
            Error("Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return we
    }
    function X(A, q, k) {
        if (A == null)
            return A;
        var $ = []
          , ue = 0;
        return j(A, $, "", "", function(fe) {
            return q.call(k, fe, ue++)
        }),
        $
    }
    function te(A) {
        if (A._status === -1) {
            var q = A._result;
            q = q(),
            q.then(function(k) {
                (A._status === 0 || A._status === -1) && (A._status = 1,
                A._result = k)
            }, function(k) {
                (A._status === 0 || A._status === -1) && (A._status = 2,
                A._result = k)
            }),
            A._status === -1 && (A._status = 0,
            A._result = q)
        }
        if (A._status === 1)
            return A._result.default;
        throw A._result
    }
    var ve = typeof reportError == "function" ? reportError : function(A) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var q = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
                error: A
            });
            if (!window.dispatchEvent(q))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", A);
            return
        }
        console.error(A)
    }
      , _e = {
        map: X,
        forEach: function(A, q, k) {
            X(A, function() {
                q.apply(this, arguments)
            }, k)
        },
        count: function(A) {
            var q = 0;
            return X(A, function() {
                q++
            }),
            q
        },
        toArray: function(A) {
            return X(A, function(q) {
                return q
            }) || []
        },
        only: function(A) {
            if (!Z(A))
                throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    };
    return ie.Activity = v,
    ie.Children = _e,
    ie.Component = D,
    ie.Fragment = s,
    ie.Profiler = c,
    ie.PureComponent = V,
    ie.StrictMode = o,
    ie.Suspense = g,
    ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P,
    ie.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(A) {
            return P.H.useMemoCache(A)
        }
    },
    ie.cache = function(A) {
        return function() {
            return A.apply(null, arguments)
        }
    }
    ,
    ie.cacheSignal = function() {
        return null
    }
    ,
    ie.cloneElement = function(A, q, k) {
        if (A == null)
            throw Error("The argument must be a React element, but you passed " + A + ".");
        var $ = O({}, A.props)
          , ue = A.key;
        if (q != null)
            for (fe in q.key !== void 0 && (ue = "" + q.key),
            q)
                !pe.call(q, fe) || fe === "key" || fe === "__self" || fe === "__source" || fe === "ref" && q.ref === void 0 || ($[fe] = q[fe]);
        var fe = arguments.length - 2;
        if (fe === 1)
            $.children = k;
        else if (1 < fe) {
            for (var we = Array(fe), nt = 0; nt < fe; nt++)
                we[nt] = arguments[nt + 2];
            $.children = we
        }
        return Ee(A.type, ue, $)
    }
    ,
    ie.createContext = function(A) {
        return A = {
            $$typeof: d,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        A.Provider = A,
        A.Consumer = {
            $$typeof: f,
            _context: A
        },
        A
    }
    ,
    ie.createElement = function(A, q, k) {
        var $, ue = {}, fe = null;
        if (q != null)
            for ($ in q.key !== void 0 && (fe = "" + q.key),
            q)
                pe.call(q, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ue[$] = q[$]);
        var we = arguments.length - 2;
        if (we === 1)
            ue.children = k;
        else if (1 < we) {
            for (var nt = Array(we), Be = 0; Be < we; Be++)
                nt[Be] = arguments[Be + 2];
            ue.children = nt
        }
        if (A && A.defaultProps)
            for ($ in we = A.defaultProps,
            we)
                ue[$] === void 0 && (ue[$] = we[$]);
        return Ee(A, fe, ue)
    }
    ,
    ie.createRef = function() {
        return {
            current: null
        }
    }
    ,
    ie.forwardRef = function(A) {
        return {
            $$typeof: m,
            render: A
        }
    }
    ,
    ie.isValidElement = Z,
    ie.lazy = function(A) {
        return {
            $$typeof: x,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: te
        }
    }
    ,
    ie.memo = function(A, q) {
        return {
            $$typeof: p,
            type: A,
            compare: q === void 0 ? null : q
        }
    }
    ,
    ie.startTransition = function(A) {
        var q = P.T
          , k = {};
        P.T = k;
        try {
            var $ = A()
              , ue = P.S;
            ue !== null && ue(k, $),
            typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(oe, ve)
        } catch (fe) {
            ve(fe)
        } finally {
            q !== null && k.types !== null && (q.types = k.types),
            P.T = q
        }
    }
    ,
    ie.unstable_useCacheRefresh = function() {
        return P.H.useCacheRefresh()
    }
    ,
    ie.use = function(A) {
        return P.H.use(A)
    }
    ,
    ie.useActionState = function(A, q, k) {
        return P.H.useActionState(A, q, k)
    }
    ,
    ie.useCallback = function(A, q) {
        return P.H.useCallback(A, q)
    }
    ,
    ie.useContext = function(A) {
        return P.H.useContext(A)
    }
    ,
    ie.useDebugValue = function() {}
    ,
    ie.useDeferredValue = function(A, q) {
        return P.H.useDeferredValue(A, q)
    }
    ,
    ie.useEffect = function(A, q) {
        return P.H.useEffect(A, q)
    }
    ,
    ie.useEffectEvent = function(A) {
        return P.H.useEffectEvent(A)
    }
    ,
    ie.useId = function() {
        return P.H.useId()
    }
    ,
    ie.useImperativeHandle = function(A, q, k) {
        return P.H.useImperativeHandle(A, q, k)
    }
    ,
    ie.useInsertionEffect = function(A, q) {
        return P.H.useInsertionEffect(A, q)
    }
    ,
    ie.useLayoutEffect = function(A, q) {
        return P.H.useLayoutEffect(A, q)
    }
    ,
    ie.useMemo = function(A, q) {
        return P.H.useMemo(A, q)
    }
    ,
    ie.useOptimistic = function(A, q) {
        return P.H.useOptimistic(A, q)
    }
    ,
    ie.useReducer = function(A, q, k) {
        return P.H.useReducer(A, q, k)
    }
    ,
    ie.useRef = function(A) {
        return P.H.useRef(A)
    }
    ,
    ie.useState = function(A) {
        return P.H.useState(A)
    }
    ,
    ie.useSyncExternalStore = function(A, q, k) {
        return P.H.useSyncExternalStore(A, q, k)
    }
    ,
    ie.useTransition = function() {
        return P.H.useTransition()
    }
    ,
    ie.version = "19.2.4",
    ie
}
var cm;
function Bo() {
    return cm || (cm = 1,
    mo.exports = lv()),
    mo.exports
}
var H = Bo();
const fm = vy(H);
var go = {
    exports: {}
}
  , Ga = {};
var dm;
function av() {
    if (dm)
        return Ga;
    dm = 1;
    var u = Symbol.for("react.transitional.element")
      , a = Symbol.for("react.fragment");
    function s(o, c, f) {
        var d = null;
        if (f !== void 0 && (d = "" + f),
        c.key !== void 0 && (d = "" + c.key),
        "key"in c) {
            f = {};
            for (var m in c)
                m !== "key" && (f[m] = c[m])
        } else
            f = c;
        return c = f.ref,
        {
            $$typeof: u,
            type: o,
            key: d,
            ref: c !== void 0 ? c : null,
            props: f
        }
    }
    return Ga.Fragment = a,
    Ga.jsx = s,
    Ga.jsxs = s,
    Ga
}
var hm;
function iv() {
    return hm || (hm = 1,
    go.exports = av()),
    go.exports
}
var T = iv()
  , po = {
    exports: {}
}
  , bu = {};
var mm;
function uv() {
    if (mm)
        return bu;
    mm = 1;
    var u = Symbol.for("react.fragment");
    return bu.Fragment = u,
    bu.jsxDEV = void 0,
    bu
}
var gm;
function rv() {
    return gm || (gm = 1,
    po.exports = uv()),
    po.exports
}
var pm = rv();
class hg {
    static getFiberFromDOMNode(a) {
        if (!a)
            return null;
        const s = Object.keys(a).find(o => o.startsWith("__reactFiber$") || o.startsWith("__reactInternalInstance$"));
        return s ? a[s] : null
    }
}
const mg = new WeakMap
  , gg = new WeakMap
  , ym = new WeakMap
  , yo = new WeakMap
  , vm = new WeakMap
  , xm = new WeakMap
  , vo = (u, a) => {
    try {
        gg.set(u, a);
        const s = hg.getFiberFromDOMNode(u);
        s && mg.set(s, a)
    } catch {}
}
  , Eu = (u, a) => {
    if (!u)
        return s => {
            s instanceof HTMLElement && vo(s, a)
        }
        ;
    if (typeof u == "function") {
        let s = yo.get(u);
        s || (s = [],
        yo.set(u, s)),
        s.push(a);
        let o = ym.get(u);
        return o || (o = c => {
            if (c instanceof HTMLElement) {
                const f = yo.get(u);
                if (f && f.length > 0) {
                    const d = f.shift();
                    vo(c, d)
                }
            }
            u(c)
        }
        ,
        ym.set(u, o)),
        o
    }
    if (u && typeof u == "object" && "current"in u) {
        xm.set(u, a);
        let s = vm.get(u);
        return s || (s = o => {
            if (o instanceof HTMLElement) {
                const c = xm.get(u);
                c && vo(o, c)
            }
            u.current = o
        }
        ,
        vm.set(u, s)),
        s
    }
}
;
function sv() {
    const u = fm.createElement
      , a = T.jsx
      , s = T.jsxs
      , o = pm.jsxDEV
      , c = () => {
        const d = new Error;
        return () => d
    }
      , f = d => typeof d == "string";
    fm.createElement = function(d, m, ...g) {
        if (!f(d) && typeof d != "function")
            return u(d, m, ...g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        u(d, x, ...g)
    }
    ,
    T.jsx = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return a(d, m, g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        a(d, x, g)
    }
    ,
    T.jsxs = function(d, m, g) {
        if (!f(d) && typeof d != "function")
            return s(d, m, g);
        const p = c()
          , x = m ? {
            ...m
        } : {}
          , v = Eu(x.ref, p);
        return v && (x.ref = v),
        s(d, x, g)
    }
    ,
    o && (pm.jsxDEV = function(d, m, g, p, x, v) {
        if (!f(d) && typeof d != "function")
            return o(d, m, g, p, x, v);
        const b = c()
          , S = m ? {
            ...m
        } : {}
          , E = Eu(S.ref, b);
        return E && (S.ref = E),
        o(d, S, g, p, x, v)
    }
    )
}
function ov(u) {
    const a = document.querySelector(u);
    if (!a)
        return null;
    const s = a.tagName.toLowerCase()
      , o = gg.get(a);
    if (o)
        return {
            element: a,
            tagName: s,
            debugError: o()
        };
    const c = hg.getFiberFromDOMNode(a);
    if (c) {
        const f = mg.get(c);
        if (f)
            return {
                element: a,
                tagName: s,
                debugError: f()
            }
    }
    return null
}
sv();
function cv() {
    const u = new WeakMap
      , a = new Wa(window.parent);
    return a.on("get-element-source", async ({selector: s}) => {
        const o = ov(s);
        if (!o)
            return null;
        const {element: c, tagName: f, debugError: d} = o;
        if (u.has(c))
            return u.get(c);
        const m = await Xa(d, 10, f);
        if (!m)
            return null;
        const p = {
            ...m.sourceContext.filter(x => !x.file.includes("node_modules"))[0],
            domInfo: {
                tagName: c.tagName,
                textContent: c.textContent.slice(0, 300)
            }
        };
        return u.set(c, p),
        p
    }
    ),
    () => {
        a.destroy()
    }
}
const fv = !0;
console.log("Is preview build:", fv);
async function dv() {
    Xy(),
    ev(),
    ky(),
    nv(),
    cv()
}
dv();
const hv = "phc_V7JMHB0fVJGRu8UHyrsj6pSL1BS76P5zD8qCi7lrTTV"
  , Je = {
    colors: {
        text: "#5D5D5D",
        white: "#FFFFFF",
        border: "rgba(0, 10, 36, 0.08)"
    },
    font: {
        family: '"Geist"',
        weight: "600",
        size: {
            normal: "14px",
            button: "18px"
        },
        lineHeight: "20px"
    },
    button: {
        gradient: "linear-gradient(180deg, #A797FF 0%, #7057FF 100%)"
    },
    shadow: "0px 8px 12px 0px rgba(9, 10, 20, 0.06)",
    zIndex: `${Number.MAX_SAFE_INTEGER}`
}
  , Sm = {
    close: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D303D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>')}`,
    generate: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.87 4.94c.227-.71 1.21-.723 1.456-.02l1.177 3.378 3.101 1.013c.708.231.714 1.216.01 1.455l-3.183 1.082-1.105 3.17c-.245.704-1.23.69-1.455-.02l-.989-3.107-3.367-1.203c-.702-.25-.68-1.234.04-1.455l3.282-1.016 1.043-3.277Z" fill="#FFF"/><path fill-rule="evenodd" d="M12.238 1.3c.167-.667 1.1-.667 1.266 0l.388 1.551 1.55.388c.666.166.667 1.1 0 1.266l-1.55.388-.388 1.55c-.167.666-1.1.667-1.266 0l-.388-1.55-1.55-.388c-.667-.166-.667-1.1 0-1.266l1.55-.388.388-1.551Z" fill="#FFF"/></svg>')}`
}
  ,
  , bm = {
    en: {
        prefix: "This Website is Made with",
        suffix: ". You can also get one like this in minutes",
        button: "Get one for FREE"
    },
    zh: {
        prefix: "本网站来自",
        suffix: "你也可以在几分钟内拥有同样的页面",
        button: "立即免费拥有"
    }
}
  , mv = () => navigator.language?.toLowerCase().startsWith("zh") ?? !1
  , xo = () => mv() ? bm.zh : bm.en
  , gv = () => window.innerWidth > 768 && !("ontouchstart"in window)
  , pv = () => {
//     const u = window.location.hostname;
//     return ["readdy.ai", "dev.readdy.ai", "localhost"].some(s => u === s || u.endsWith(`.${s}`))
// }
;
function yv() {
    if (window.posthog)
        return;
    const u = document.createElement("script");
    u.src = Za.posthogCDN,
    u.async = !0,
    u.onload = () => {
        window.posthog?.init(hv, {
            api_host: "https://us.i.posthog.com",
            autocapture: !1,
            capture_pageview: !1,
            capture_pageleave: !1,
            disable_session_recording: !0,
            disable_scroll_properties: !0,
            capture_performance: {
                web_vitals: !1
            },
            rageclick: !1,
            loaded: function(a) {
                a.sessionRecording && a.sessionRecording.stopRecording()
            }
        })
    }
    ,
    document.head.appendChild(u)
}
function Em(u, a) {
    window.posthog?.capture(u, {
        ...a,
        version: 2
    })
}
function Gt(u, a) {
    Object.assign(u.style, a)
}
function So(u, a="0") {
    Gt(u, {
        color: Je.colors.text,
        fontFamily: Je.font.family,
        fontSize: Je.font.size.normal,
        lineHeight: Je.font.lineHeight,
        fontWeight: Je.font.weight,
        whiteSpace: "nowrap",
        marginRight: a
    })
}
function _u(u, a="row") {
    Gt(u, {
        display: "flex",
        flexDirection: a,
        alignItems: "center",
        justifyContent: "center"
    })
}
function vv() {
    if (pv())
        return;
    // const u = "https://readdy.ai/api/public/user/is_free"
      , a = "c2fa5269-5c21-4c26-baae-008002bb7662";
    async function s(S) {
        try {
            return !(await (await fetch(`${u}?projectId=${S}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })).json()).data.is_free
        } catch {
            return !0
        }
    }
    // function o() {
    //     document.querySelector('link[rel="icon"]')?.remove();
    //     const S = document.createElement("link");
    //     S.type = "image/png",
    //     S.rel = "icon",
    //     S.href = Za.readdyLogo,
    //     document.head.appendChild(S);
    //     const E = document.createElement("link");
    //     E.rel = "stylesheet",
    //     E.href = Za.fontStylesheet,
    //     document.head.appendChild(E)
    // }
    // function c(S) {
    //     Em(S),
    //     window.open(Za.readdyLink, "_blank")
    // }
    function f() {
        const S = document.createElement("div");
        S.id = "close-button",
        Gt(S, {
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: "32px",
            height: "32px",
            backgroundColor: Je.colors.white,
            borderRadius: "50%",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: Je.colors.border,
            cursor: "pointer",
            boxShadow: Je.shadow
        }),
        _u(S);
        const E = document.createElement("img");
        return E.src = Sm.close,
        Gt(E, {
            width: "24px",
            height: "24px"
        }),
        S.appendChild(E),
        S.addEventListener("click", O => {
            O.stopPropagation(),
            Em("watermark_close_button_click"),
            document.getElementById("watermark")?.remove()
        }
        ),
        S
    }
    function d(S) {
        const E = document.createElement("div");
        E.id = "generate-button",
        Gt(E, {
            padding: S ? "8px 16px" : "10px 20px",
            background: Je.button.gradient,
            borderRadius: "999px",
            border: "none",
            gap: "6px",
            cursor: "pointer",
            marginLeft: S ? "12px" : "0",
            whiteSpace: "nowrap",
            width: S ? "auto" : "100%"
        }),
        _u(E);
        const O = document.createElement("img");
        O.src = Sm.generate,
        Gt(O, {
            width: "16px",
            height: "16px",
            flexShrink: "0"
        });
        const w = document.createElement("span");
        return w.textContent = xo().button,
        Gt(w, {
            color: Je.colors.white,
            fontFamily: Je.font.family,
            fontSize: Je.font.size.button,
            fontWeight: Je.font.weight,
            lineHeight: Je.font.lineHeight
        }),
        E.append(O, w),
        E.addEventListener("click", D => {
            D.stopPropagation(),
            c("watermark_create_button_click")
        }
        ),
        E
    }
    function m() {
        const S = document.createElement("img");
        return S.src = Za.watermarkLogo,
        Gt(S, {
            width: "92px",
            height: "auto",
            paddingLeft: "8px",
            flexShrink: "0"
        }),
        S
    }
    function g(S) {
        const E = xo()
          , O = document.createElement("div");
        O.textContent = E.prefix,
        So(O);
        const w = m()
          , D = document.createElement("div");
        D.textContent = E.suffix,
        So(D, "12px"),
        S.append(O, w, D, d(!0))
    }
    function p(S, E) {
        const O = document.createElement("div");
        return O.textContent = S,
        So(O),
        E && Gt(O, E),
        O
    }
    function x(S) {
        const {prefix: E, suffix: O} = xo()
          , [w,D] = O.startsWith(".") ? [".", O.slice(1).trim()] : ["", O]
          , U = document.createElement("div");
        _u(U),
        U.style.marginBottom = "4px",
        U.append(p(E, {
            marginRight: "6px"
        }), m(), ...w ? [p(w)] : []),
        S.append(U, p(D, {
            textAlign: "center",
            marginBottom: "12px"
        }), d(!1))
    }
    function v() {
        const S = gv()
          , E = document.createElement("div");
        return E.id = "watermark",
        Gt(E, {
            zIndex: Je.zIndex,
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: S ? "fit-content" : "calc(100% - 32px)",
            maxWidth: S ? "none" : "100%",
            backgroundColor: Je.colors.white,
            borderStyle: "solid",
            borderWidth: "1px",
            borderRadius: S ? "999px" : "36px",
            borderColor: Je.colors.border,
            padding: S ? "12px 20px" : "16px",
            boxShadow: Je.shadow,
            cursor: "pointer"
        }),
        _u(E, S ? "row" : "column"),
        E.appendChild(f()),
        S ? g(E) : x(E),
        E.addEventListener("click", O => {
            O.target.closest("#generate-button, #close-button") || c("watermark_create_button_click")
        }
        ),
        E
    }
    function b(S) {
        const E = document.getElementById("watermark");
        !E && !S ? (document.body.appendChild(v()),
        o(),
        yv()) : S && E && E.remove()
    }
    s(a).then(b)
}
vv();
const ae = u => typeof u == "string"
  , Ya = () => {
    let u, a;
    const s = new Promise( (o, c) => {
        u = o,
        a = c
    }
    );
    return s.resolve = u,
    s.reject = a,
    s
}
  , _m = u => u == null ? "" : "" + u
  , xv = (u, a, s) => {
    u.forEach(o => {
        a[o] && (s[o] = a[o])
    }
    )
}
  , Sv = /###/g
  , wm = u => u && u.indexOf("###") > -1 ? u.replace(Sv, ".") : u
  , Am = u => !u || ae(u)
  , Ka = (u, a, s) => {
    const o = ae(a) ? a.split(".") : a;
    let c = 0;
    for (; c < o.length - 1; ) {
        if (Am(u))
            return {};
        const f = wm(o[c]);
        !u[f] && s && (u[f] = new s),
        Object.prototype.hasOwnProperty.call(u, f) ? u = u[f] : u = {},
        ++c
    }
    return Am(u) ? {} : {
        obj: u,
        k: wm(o[c])
    }
}
  , Cm = (u, a, s) => {
    const {obj: o, k: c} = Ka(u, a, Object);
    if (o !== void 0 || a.length === 1) {
        o[c] = s;
        return
    }
    let f = a[a.length - 1]
      , d = a.slice(0, a.length - 1)
      , m = Ka(u, d, Object);
    for (; m.obj === void 0 && d.length; )
        f = `${d[d.length - 1]}.${f}`,
        d = d.slice(0, d.length - 1),
        m = Ka(u, d, Object),
        m?.obj && typeof m.obj[`${m.k}.${f}`] < "u" && (m.obj = void 0);
    m.obj[`${m.k}.${f}`] = s
}
  , bv = (u, a, s, o) => {
    const {obj: c, k: f} = Ka(u, a, Object);
    c[f] = c[f] || [],
    c[f].push(s)
}
  , Ru = (u, a) => {
    const {obj: s, k: o} = Ka(u, a);
    if (s && Object.prototype.hasOwnProperty.call(s, o))
        return s[o]
}
  , Ev = (u, a, s) => {
    const o = Ru(u, s);
    return o !== void 0 ? o : Ru(a, s)
}
  , pg = (u, a, s) => {
    for (const o in a)
        o !== "__proto__" && o !== "constructor" && (o in u ? ae(u[o]) || u[o]instanceof String || ae(a[o]) || a[o]instanceof String ? s && (u[o] = a[o]) : pg(u[o], a[o], s) : u[o] = a[o]);
    return u
}
  , Gl = u => u.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var _v = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};
const wv = u => ae(u) ? u.replace(/[&<>"'\/]/g, a => _v[a]) : u;
class Av {
    constructor(a) {
        this.capacity = a,
        this.regExpMap = new Map,
        this.regExpQueue = []
    }
    getRegExp(a) {
        const s = this.regExpMap.get(a);
        if (s !== void 0)
            return s;
        const o = new RegExp(a);
        return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()),
        this.regExpMap.set(a, o),
        this.regExpQueue.push(a),
        o
    }
}
const Cv = [" ", ",", "?", "!", ";"]
  , Ov = new Av(20)
  , Tv = (u, a, s) => {
    a = a || "",
    s = s || "";
    const o = Cv.filter(d => a.indexOf(d) < 0 && s.indexOf(d) < 0);
    if (o.length === 0)
        return !0;
    const c = Ov.getRegExp(`(${o.map(d => d === "?" ? "\\?" : d).join("|")})`);
    let f = !c.test(u);
    if (!f) {
        const d = u.indexOf(s);
        d > 0 && !c.test(u.substring(0, d)) && (f = !0)
    }
    return f
}
  , Mo = (u, a, s=".") => {
    if (!u)
        return;
    if (u[a])
        return Object.prototype.hasOwnProperty.call(u, a) ? u[a] : void 0;
    const o = a.split(s);
    let c = u;
    for (let f = 0; f < o.length; ) {
        if (!c || typeof c != "object")
            return;
        let d, m = "";
        for (let g = f; g < o.length; ++g)
            if (g !== f && (m += s),
            m += o[g],
            d = c[m],
            d !== void 0) {
                if (["string", "number", "boolean"].indexOf(typeof d) > -1 && g < o.length - 1)
                    continue;
                f += g - f + 1;
                break
            }
        c = d
    }
    return c
}
  , Ja = u => u?.replace("_", "-")
  , Rv = {
    type: "logger",
    log(u) {
        this.output("log", u)
    },
    warn(u) {
        this.output("warn", u)
    },
    error(u) {
        this.output("error", u)
    },
    output(u, a) {
        console?.[u]?.apply?.(console, a)
    }
};
class Nu {
    constructor(a, s={}) {
        this.init(a, s)
    }
    init(a, s={}) {
        this.prefix = s.prefix || "i18next:",
        this.logger = a || Rv,
        this.options = s,
        this.debug = s.debug
    }
    log(...a) {
        return this.forward(a, "log", "", !0)
    }
    warn(...a) {
        return this.forward(a, "warn", "", !0)
    }
    error(...a) {
        return this.forward(a, "error", "")
    }
    deprecate(...a) {
        return this.forward(a, "warn", "WARNING DEPRECATED: ", !0)
    }
    forward(a, s, o, c) {
        return c && !this.debug ? null : (ae(a[0]) && (a[0] = `${o}${this.prefix} ${a[0]}`),
        this.logger[s](a))
    }
    create(a) {
        return new Nu(this.logger,{
            prefix: `${this.prefix}:${a}:`,
            ...this.options
        })
    }
    clone(a) {
        return a = a || this.options,
        a.prefix = a.prefix || this.prefix,
        new Nu(this.logger,a)
    }
}
var Yt = new Nu;
class Lu {
    constructor() {
        this.observers = {}
    }
    on(a, s) {
        return a.split(" ").forEach(o => {
            this.observers[o] || (this.observers[o] = new Map);
            const c = this.observers[o].get(s) || 0;
            this.observers[o].set(s, c + 1)
        }
        ),
        this
    }
    off(a, s) {
        if (this.observers[a]) {
            if (!s) {
                delete this.observers[a];
                return
            }
            this.observers[a].delete(s)
        }
    }
    emit(a, ...s) {
        this.observers[a] && Array.from(this.observers[a].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c(...s)
        }
        ),
        this.observers["*"] && Array.from(this.observers["*"].entries()).forEach( ([c,f]) => {
            for (let d = 0; d < f; d++)
                c.apply(c, [a, ...s])
        }
        )
    }
}
class Om extends Lu {
    constructor(a, s={
        ns: ["translation"],
        defaultNS: "translation"
    }) {
        super(),
        this.data = a || {},
        this.options = s,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
    }
    addNamespaces(a) {
        this.options.ns.indexOf(a) < 0 && this.options.ns.push(a)
    }
    removeNamespaces(a) {
        const s = this.options.ns.indexOf(a);
        s > -1 && this.options.ns.splice(s, 1)
    }
    getResource(a, s, o, c={}) {
        const f = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , d = c.ignoreJSONStructure !== void 0 ? c.ignoreJSONStructure : this.options.ignoreJSONStructure;
        let m;
        a.indexOf(".") > -1 ? m = a.split(".") : (m = [a, s],
        o && (Array.isArray(o) ? m.push(...o) : ae(o) && f ? m.push(...o.split(f)) : m.push(o)));
        const g = Ru(this.data, m);
        return !g && !s && !o && a.indexOf(".") > -1 && (a = m[0],
        s = m[1],
        o = m.slice(2).join(".")),
        g || !d || !ae(o) ? g : Mo(this.data?.[a]?.[s], o, f)
    }
    addResource(a, s, o, c, f={
        silent: !1
    }) {
        const d = f.keySeparator !== void 0 ? f.keySeparator : this.options.keySeparator;
        let m = [a, s];
        o && (m = m.concat(d ? o.split(d) : o)),
        a.indexOf(".") > -1 && (m = a.split("."),
        c = s,
        s = m[1]),
        this.addNamespaces(s),
        Cm(this.data, m, c),
        f.silent || this.emit("added", a, s, o, c)
    }
    addResources(a, s, o, c={
        silent: !1
    }) {
        for (const f in o)
            (ae(o[f]) || Array.isArray(o[f])) && this.addResource(a, s, f, o[f], {
                silent: !0
            });
        c.silent || this.emit("added", a, s, o)
    }
    addResourceBundle(a, s, o, c, f, d={
        silent: !1,
        skipCopy: !1
    }) {
        let m = [a, s];
        a.indexOf(".") > -1 && (m = a.split("."),
        c = o,
        o = s,
        s = m[1]),
        this.addNamespaces(s);
        let g = Ru(this.data, m) || {};
        d.skipCopy || (o = JSON.parse(JSON.stringify(o))),
        c ? pg(g, o, f) : g = {
            ...g,
            ...o
        },
        Cm(this.data, m, g),
        d.silent || this.emit("added", a, s, o)
    }
    removeResourceBundle(a, s) {
        this.hasResourceBundle(a, s) && delete this.data[a][s],
        this.removeNamespaces(s),
        this.emit("removed", a, s)
    }
    hasResourceBundle(a, s) {
        return this.getResource(a, s) !== void 0
    }
    getResourceBundle(a, s) {
        return s || (s = this.options.defaultNS),
        this.getResource(a, s)
    }
    getDataByLanguage(a) {
        return this.data[a]
    }
    hasLanguageSomeTranslations(a) {
        const s = this.getDataByLanguage(a);
        return !!(s && Object.keys(s) || []).find(c => s[c] && Object.keys(s[c]).length > 0)
    }
    toJSON() {
        return this.data
    }
}
var yg = {
    processors: {},
    addPostProcessor(u) {
        this.processors[u.name] = u
    },
    handle(u, a, s, o, c) {
        return u.forEach(f => {
            a = this.processors[f]?.process(a, s, o, c) ?? a
        }
        ),
        a
    }
};
const vg = Symbol("i18next/PATH_KEY");
function Nv() {
    const u = []
      , a = Object.create(null);
    let s;
    return a.get = (o, c) => (s?.revoke?.(),
    c === vg ? u : (u.push(c),
    s = Proxy.revocable(o, a),
    s.proxy)),
    Proxy.revocable(Object.create(null), a).proxy
}
function zo(u, a) {
    const {[vg]: s} = u(Nv());
    return s.join(a?.keySeparator ?? ".")
}
const Tm = {}
  , Rm = u => !ae(u) && typeof u != "boolean" && typeof u != "number";
class Mu extends Lu {
    constructor(a, s={}) {
        super(),
        xv(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], a, this),
        this.options = s,
        this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
        this.logger = Yt.create("translator")
    }
    changeLanguage(a) {
        a && (this.language = a)
    }
    exists(a, s={
        interpolation: {}
    }) {
        const o = {
            ...s
        };
        return a == null ? !1 : this.resolve(a, o)?.res !== void 0
    }
    extractFromKey(a, s) {
        let o = s.nsSeparator !== void 0 ? s.nsSeparator : this.options.nsSeparator;
        o === void 0 && (o = ":");
        const c = s.keySeparator !== void 0 ? s.keySeparator : this.options.keySeparator;
        let f = s.ns || this.options.defaultNS || [];
        const d = o && a.indexOf(o) > -1
          , m = !this.options.userDefinedKeySeparator && !s.keySeparator && !this.options.userDefinedNsSeparator && !s.nsSeparator && !Tv(a, o, c);
        if (d && !m) {
            const g = a.match(this.interpolator.nestingRegexp);
            if (g && g.length > 0)
                return {
                    key: a,
                    namespaces: ae(f) ? [f] : f
                };
            const p = a.split(o);
            (o !== c || o === c && this.options.ns.indexOf(p[0]) > -1) && (f = p.shift()),
            a = p.join(c)
        }
        return {
            key: a,
            namespaces: ae(f) ? [f] : f
        }
    }
    translate(a, s, o) {
        let c = typeof s == "object" ? {
            ...s
        } : s;
        if (typeof c != "object" && this.options.overloadTranslationOptionHandler && (c = this.options.overloadTranslationOptionHandler(arguments)),
        typeof options == "object" && (c = {
            ...c
        }),
        c || (c = {}),
        a == null)
            return "";
        typeof a == "function" && (a = zo(a, c)),
        Array.isArray(a) || (a = [String(a)]);
        const f = c.returnDetails !== void 0 ? c.returnDetails : this.options.returnDetails
          , d = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator
          , {key: m, namespaces: g} = this.extractFromKey(a[a.length - 1], c)
          , p = g[g.length - 1];
        let x = c.nsSeparator !== void 0 ? c.nsSeparator : this.options.nsSeparator;
        x === void 0 && (x = ":");
        const v = c.lng || this.language
          , b = c.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
        if (v?.toLowerCase() === "cimode")
            return b ? f ? {
                res: `${p}${x}${m}`,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : `${p}${x}${m}` : f ? {
                res: m,
                usedKey: m,
                exactUsedKey: m,
                usedLng: v,
                usedNS: p,
                usedParams: this.getUsedParamsDetails(c)
            } : m;
        const S = this.resolve(a, c);
        let E = S?.res;
        const O = S?.usedKey || m
          , w = S?.exactUsedKey || m
          , D = ["[object Number]", "[object Function]", "[object RegExp]"]
          , U = c.joinArrays !== void 0 ? c.joinArrays : this.options.joinArrays
          , V = !this.i18nFormat || this.i18nFormat.handleAsObject
          , J = c.count !== void 0 && !ae(c.count)
          , W = Mu.hasDefaultValue(c)
          , oe = J ? this.pluralResolver.getSuffix(v, c.count, c) : ""
          , P = c.ordinal && J ? this.pluralResolver.getSuffix(v, c.count, {
            ordinal: !1
        }) : ""
          , pe = J && !c.ordinal && c.count === 0
          , Ee = pe && c[`defaultValue${this.options.pluralSeparator}zero`] || c[`defaultValue${oe}`] || c[`defaultValue${P}`] || c.defaultValue;
        let Q = E;
        V && !E && W && (Q = Ee);
        const Z = Rm(Q)
          , K = Object.prototype.toString.apply(Q);
        if (V && Q && Z && D.indexOf(K) < 0 && !(ae(U) && Array.isArray(Q))) {
            if (!c.returnObjects && !this.options.returnObjects) {
                this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                const le = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(O, Q, {
                    ...c,
                    ns: g
                }) : `key '${m} (${this.language})' returned an object instead of string.`;
                return f ? (S.res = le,
                S.usedParams = this.getUsedParamsDetails(c),
                S) : le
            }
            if (d) {
                const le = Array.isArray(Q)
                  , ce = le ? [] : {}
                  , Ae = le ? w : O;
                for (const j in Q)
                    if (Object.prototype.hasOwnProperty.call(Q, j)) {
                        const X = `${Ae}${d}${j}`;
                        W && !E ? ce[j] = this.translate(X, {
                            ...c,
                            defaultValue: Rm(Ee) ? Ee[j] : void 0,
                            joinArrays: !1,
                            ns: g
                        }) : ce[j] = this.translate(X, {
                            ...c,
                            joinArrays: !1,
                            ns: g
                        }),
                        ce[j] === X && (ce[j] = Q[j])
                    }
                E = ce
            }
        } else if (V && ae(U) && Array.isArray(E))
            E = E.join(U),
            E && (E = this.extendTranslation(E, a, c, o));
        else {
            let le = !1
              , ce = !1;
            !this.isValidLookup(E) && W && (le = !0,
            E = Ee),
            this.isValidLookup(E) || (ce = !0,
            E = m);
            const j = (c.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && ce ? void 0 : E
              , X = W && Ee !== E && this.options.updateMissing;
            if (ce || le || X) {
                if (this.logger.log(X ? "updateKey" : "missingKey", v, p, m, X ? Ee : E),
                d) {
                    const A = this.resolve(m, {
                        ...c,
                        keySeparator: !1
                    });
                    A && A.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                }
                let te = [];
                const ve = this.languageUtils.getFallbackCodes(this.options.fallbackLng, c.lng || this.language);
                if (this.options.saveMissingTo === "fallback" && ve && ve[0])
                    for (let A = 0; A < ve.length; A++)
                        te.push(ve[A]);
                else
                    this.options.saveMissingTo === "all" ? te = this.languageUtils.toResolveHierarchy(c.lng || this.language) : te.push(c.lng || this.language);
                const _e = (A, q, k) => {
                    const $ = W && k !== E ? k : j;
                    this.options.missingKeyHandler ? this.options.missingKeyHandler(A, p, q, $, X, c) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(A, p, q, $, X, c),
                    this.emit("missingKey", A, p, q, E)
                }
                ;
                this.options.saveMissing && (this.options.saveMissingPlurals && J ? te.forEach(A => {
                    const q = this.pluralResolver.getSuffixes(A, c);
                    pe && c[`defaultValue${this.options.pluralSeparator}zero`] && q.indexOf(`${this.options.pluralSeparator}zero`) < 0 && q.push(`${this.options.pluralSeparator}zero`),
                    q.forEach(k => {
                        _e([A], m + k, c[`defaultValue${k}`] || Ee)
                    }
                    )
                }
                ) : _e(te, m, Ee))
            }
            E = this.extendTranslation(E, a, c, S, o),
            ce && E === m && this.options.appendNamespaceToMissingKey && (E = `${p}${x}${m}`),
            (ce || le) && this.options.parseMissingKeyHandler && (E = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${p}${x}${m}` : m, le ? E : void 0, c))
        }
        return f ? (S.res = E,
        S.usedParams = this.getUsedParamsDetails(c),
        S) : E
    }
    extendTranslation(a, s, o, c, f) {
        if (this.i18nFormat?.parse)
            a = this.i18nFormat.parse(a, {
                ...this.options.interpolation.defaultVariables,
                ...o
            }, o.lng || this.language || c.usedLng, c.usedNS, c.usedKey, {
                resolved: c
            });
        else if (!o.skipInterpolation) {
            o.interpolation && this.interpolator.init({
                ...o,
                interpolation: {
                    ...this.options.interpolation,
                    ...o.interpolation
                }
            });
            const g = ae(a) && (o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let p;
            if (g) {
                const v = a.match(this.interpolator.nestingRegexp);
                p = v && v.length
            }
            let x = o.replace && !ae(o.replace) ? o.replace : o;
            if (this.options.interpolation.defaultVariables && (x = {
                ...this.options.interpolation.defaultVariables,
                ...x
            }),
            a = this.interpolator.interpolate(a, x, o.lng || this.language || c.usedLng, o),
            g) {
                const v = a.match(this.interpolator.nestingRegexp)
                  , b = v && v.length;
                p < b && (o.nest = !1)
            }
            !o.lng && c && c.res && (o.lng = this.language || c.usedLng),
            o.nest !== !1 && (a = this.interpolator.nest(a, (...v) => f?.[0] === v[0] && !o.context ? (this.logger.warn(`It seems you are nesting recursively key: ${v[0]} in key: ${s[0]}`),
            null) : this.translate(...v, s), o)),
            o.interpolation && this.interpolator.reset()
        }
        const d = o.postProcess || this.options.postProcess
          , m = ae(d) ? [d] : d;
        return a != null && m?.length && o.applyPostProcessor !== !1 && (a = yg.handle(m, a, s, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: {
                ...c,
                usedParams: this.getUsedParamsDetails(o)
            },
            ...o
        } : o, this)),
        a
    }
    resolve(a, s={}) {
        let o, c, f, d, m;
        return ae(a) && (a = [a]),
        a.forEach(g => {
            if (this.isValidLookup(o))
                return;
            const p = this.extractFromKey(g, s)
              , x = p.key;
            c = x;
            let v = p.namespaces;
            this.options.fallbackNS && (v = v.concat(this.options.fallbackNS));
            const b = s.count !== void 0 && !ae(s.count)
              , S = b && !s.ordinal && s.count === 0
              , E = s.context !== void 0 && (ae(s.context) || typeof s.context == "number") && s.context !== ""
              , O = s.lngs ? s.lngs : this.languageUtils.toResolveHierarchy(s.lng || this.language, s.fallbackLng);
            v.forEach(w => {
                this.isValidLookup(o) || (m = w,
                !Tm[`${O[0]}-${w}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(m) && (Tm[`${O[0]}-${w}`] = !0,
                this.logger.warn(`key "${c}" for languages "${O.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),
                O.forEach(D => {
                    if (this.isValidLookup(o))
                        return;
                    d = D;
                    const U = [x];
                    if (this.i18nFormat?.addLookupKeys)
                        this.i18nFormat.addLookupKeys(U, x, D, w, s);
                    else {
                        let J;
                        b && (J = this.pluralResolver.getSuffix(D, s.count, s));
                        const W = `${this.options.pluralSeparator}zero`
                          , oe = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                        if (b && (s.ordinal && J.indexOf(oe) === 0 && U.push(x + J.replace(oe, this.options.pluralSeparator)),
                        U.push(x + J),
                        S && U.push(x + W)),
                        E) {
                            const P = `${x}${this.options.contextSeparator || "_"}${s.context}`;
                            U.push(P),
                            b && (s.ordinal && J.indexOf(oe) === 0 && U.push(P + J.replace(oe, this.options.pluralSeparator)),
                            U.push(P + J),
                            S && U.push(P + W))
                        }
                    }
                    let V;
                    for (; V = U.pop(); )
                        this.isValidLookup(o) || (f = V,
                        o = this.getResource(D, w, V, s))
                }
                ))
            }
            )
        }
        ),
        {
            res: o,
            usedKey: c,
            exactUsedKey: f,
            usedLng: d,
            usedNS: m
        }
    }
    isValidLookup(a) {
        return a !== void 0 && !(!this.options.returnNull && a === null) && !(!this.options.returnEmptyString && a === "")
    }
    getResource(a, s, o, c={}) {
        return this.i18nFormat?.getResource ? this.i18nFormat.getResource(a, s, o, c) : this.resourceStore.getResource(a, s, o, c)
    }
    getUsedParamsDetails(a={}) {
        const s = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"]
          , o = a.replace && !ae(a.replace);
        let c = o ? a.replace : a;
        if (o && typeof a.count < "u" && (c.count = a.count),
        this.options.interpolation.defaultVariables && (c = {
            ...this.options.interpolation.defaultVariables,
            ...c
        }),
        !o) {
            c = {
                ...c
            };
            for (const f of s)
                delete c[f]
        }
        return c
    }
    static hasDefaultValue(a) {
        const s = "defaultValue";
        for (const o in a)
            if (Object.prototype.hasOwnProperty.call(a, o) && s === o.substring(0, s.length) && a[o] !== void 0)
                return !0;
        return !1
    }
}
class Nm {
    constructor(a) {
        this.options = a,
        this.supportedLngs = this.options.supportedLngs || !1,
        this.logger = Yt.create("languageUtils")
    }
    getScriptPartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return null;
        const s = a.split("-");
        return s.length === 2 || (s.pop(),
        s[s.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(s.join("-"))
    }
    getLanguagePartFromCode(a) {
        if (a = Ja(a),
        !a || a.indexOf("-") < 0)
            return a;
        const s = a.split("-");
        return this.formatLanguageCode(s[0])
    }
    formatLanguageCode(a) {
        if (ae(a) && a.indexOf("-") > -1) {
            let s;
            try {
                s = Intl.getCanonicalLocales(a)[0]
            } catch {}
            return s && this.options.lowerCaseLng && (s = s.toLowerCase()),
            s || (this.options.lowerCaseLng ? a.toLowerCase() : a)
        }
        return this.options.cleanCode || this.options.lowerCaseLng ? a.toLowerCase() : a
    }
    isSupportedCode(a) {
        return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (a = this.getLanguagePartFromCode(a)),
        !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(a) > -1
    }
    getBestMatchFromCodes(a) {
        if (!a)
            return null;
        let s;
        return a.forEach(o => {
            if (s)
                return;
            const c = this.formatLanguageCode(o);
            (!this.options.supportedLngs || this.isSupportedCode(c)) && (s = c)
        }
        ),
        !s && this.options.supportedLngs && a.forEach(o => {
            if (s)
                return;
            const c = this.getScriptPartFromCode(o);
            if (this.isSupportedCode(c))
                return s = c;
            const f = this.getLanguagePartFromCode(o);
            if (this.isSupportedCode(f))
                return s = f;
            s = this.options.supportedLngs.find(d => {
                if (d === f)
                    return d;
                if (!(d.indexOf("-") < 0 && f.indexOf("-") < 0) && (d.indexOf("-") > 0 && f.indexOf("-") < 0 && d.substring(0, d.indexOf("-")) === f || d.indexOf(f) === 0 && f.length > 1))
                    return d
            }
            )
        }
        ),
        s || (s = this.getFallbackCodes(this.options.fallbackLng)[0]),
        s
    }
    getFallbackCodes(a, s) {
        if (!a)
            return [];
        if (typeof a == "function" && (a = a(s)),
        ae(a) && (a = [a]),
        Array.isArray(a))
            return a;
        if (!s)
            return a.default || [];
        let o = a[s];
        return o || (o = a[this.getScriptPartFromCode(s)]),
        o || (o = a[this.formatLanguageCode(s)]),
        o || (o = a[this.getLanguagePartFromCode(s)]),
        o || (o = a.default),
        o || []
    }
    toResolveHierarchy(a, s) {
        const o = this.getFallbackCodes((s === !1 ? [] : s) || this.options.fallbackLng || [], a)
          , c = []
          , f = d => {
            d && (this.isSupportedCode(d) ? c.push(d) : this.logger.warn(`rejecting language code not found in supportedLngs: ${d}`))
        }
        ;
        return ae(a) && (a.indexOf("-") > -1 || a.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && f(this.formatLanguageCode(a)),
        this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && f(this.getScriptPartFromCode(a)),
        this.options.load !== "currentOnly" && f(this.getLanguagePartFromCode(a))) : ae(a) && f(this.formatLanguageCode(a)),
        o.forEach(d => {
            c.indexOf(d) < 0 && f(this.formatLanguageCode(d))
        }
        ),
        c
    }
}
const Mm = {
    zero: 0,
    one: 1,
    two: 2,
    few: 3,
    many: 4,
    other: 5
}
  , zm = {
    select: u => u === 1 ? "one" : "other",
    resolvedOptions: () => ({
        pluralCategories: ["one", "other"]
    })
};
class Mv {
    constructor(a, s={}) {
        this.languageUtils = a,
        this.options = s,
        this.logger = Yt.create("pluralResolver"),
        this.pluralRulesCache = {}
    }
    addRule(a, s) {
        this.rules[a] = s
    }
    clearCache() {
        this.pluralRulesCache = {}
    }
    getRule(a, s={}) {
        const o = Ja(a === "dev" ? "en" : a)
          , c = s.ordinal ? "ordinal" : "cardinal"
          , f = JSON.stringify({
            cleanedCode: o,
            type: c
        });
        if (f in this.pluralRulesCache)
            return this.pluralRulesCache[f];
        let d;
        try {
            d = new Intl.PluralRules(o,{
                type: c
            })
        } catch {
            if (!Intl)
                return this.logger.error("No Intl support, please use an Intl polyfill!"),
                zm;
            if (!a.match(/-|_/))
                return zm;
            const g = this.languageUtils.getLanguagePartFromCode(a);
            d = this.getRule(g, s)
        }
        return this.pluralRulesCache[f] = d,
        d
    }
    needsPlural(a, s={}) {
        let o = this.getRule(a, s);
        return o || (o = this.getRule("dev", s)),
        o?.resolvedOptions().pluralCategories.length > 1
    }
    getPluralFormsOfKey(a, s, o={}) {
        return this.getSuffixes(a, o).map(c => `${s}${c}`)
    }
    getSuffixes(a, s={}) {
        let o = this.getRule(a, s);
        return o || (o = this.getRule("dev", s)),
        o ? o.resolvedOptions().pluralCategories.sort( (c, f) => Mm[c] - Mm[f]).map(c => `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""}${c}`) : []
    }
    getSuffix(a, s, o={}) {
        const c = this.getRule(a, o);
        return c ? `${this.options.prepend}${o.ordinal ? `ordinal${this.options.prepend}` : ""}${c.select(s)}` : (this.logger.warn(`no plural rule found for: ${a}`),
        this.getSuffix("dev", s, o))
    }
}
const Dm = (u, a, s, o=".", c=!0) => {
    let f = Ev(u, a, s);
    return !f && c && ae(s) && (f = Mo(u, s, o),
    f === void 0 && (f = Mo(a, s, o))),
    f
}
  , bo = u => u.replace(/\$/g, "$$$$");
class zv {
    constructor(a={}) {
        this.logger = Yt.create("interpolator"),
        this.options = a,
        this.format = a?.interpolation?.format || (s => s),
        this.init(a)
    }
    init(a={}) {
        a.interpolation || (a.interpolation = {
            escapeValue: !0
        });
        const {escape: s, escapeValue: o, useRawValueToEscape: c, prefix: f, prefixEscaped: d, suffix: m, suffixEscaped: g, formatSeparator: p, unescapeSuffix: x, unescapePrefix: v, nestingPrefix: b, nestingPrefixEscaped: S, nestingSuffix: E, nestingSuffixEscaped: O, nestingOptionsSeparator: w, maxReplaces: D, alwaysFormat: U} = a.interpolation;
        this.escape = s !== void 0 ? s : wv,
        this.escapeValue = o !== void 0 ? o : !0,
        this.useRawValueToEscape = c !== void 0 ? c : !1,
        this.prefix = f ? Gl(f) : d || "{{",
        this.suffix = m ? Gl(m) : g || "}}",
        this.formatSeparator = p || ",",
        this.unescapePrefix = x ? "" : v || "-",
        this.unescapeSuffix = this.unescapePrefix ? "" : x || "",
        this.nestingPrefix = b ? Gl(b) : S || Gl("$t("),
        this.nestingSuffix = E ? Gl(E) : O || Gl(")"),
        this.nestingOptionsSeparator = w || ",",
        this.maxReplaces = D || 1e3,
        this.alwaysFormat = U !== void 0 ? U : !1,
        this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        const a = (s, o) => s?.source === o ? (s.lastIndex = 0,
        s) : new RegExp(o,"g");
        this.regexp = a(this.regexp, `${this.prefix}(.+?)${this.suffix}`),
        this.regexpUnescape = a(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),
        this.nestingRegexp = a(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)
    }
    interpolate(a, s, o, c) {
        let f, d, m;
        const g = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}
          , p = S => {
            if (S.indexOf(this.formatSeparator) < 0) {
                const D = Dm(s, g, S, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(D, void 0, o, {
                    ...c,
                    ...s,
                    interpolationkey: S
                }) : D
            }
            const E = S.split(this.formatSeparator)
              , O = E.shift().trim()
              , w = E.join(this.formatSeparator).trim();
            return this.format(Dm(s, g, O, this.options.keySeparator, this.options.ignoreJSONStructure), w, o, {
                ...c,
                ...s,
                interpolationkey: O
            })
        }
        ;
        this.resetRegExp();
        const x = c?.missingInterpolationHandler || this.options.missingInterpolationHandler
          , v = c?.interpolation?.skipOnVariables !== void 0 ? c.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: S => bo(S)
        }, {
            regex: this.regexp,
            safeValue: S => this.escapeValue ? bo(this.escape(S)) : bo(S)
        }].forEach(S => {
            for (m = 0; f = S.regex.exec(a); ) {
                const E = f[1].trim();
                if (d = p(E),
                d === void 0)
                    if (typeof x == "function") {
                        const w = x(a, f, c);
                        d = ae(w) ? w : ""
                    } else if (c && Object.prototype.hasOwnProperty.call(c, E))
                        d = "";
                    else if (v) {
                        d = f[0];
                        continue
                    } else
                        this.logger.warn(`missed to pass in variable ${E} for interpolating ${a}`),
                        d = "";
                else
                    !ae(d) && !this.useRawValueToEscape && (d = _m(d));
                const O = S.safeValue(d);
                if (a = a.replace(f[0], O),
                v ? (S.regex.lastIndex += d.length,
                S.regex.lastIndex -= f[0].length) : S.regex.lastIndex = 0,
                m++,
                m >= this.maxReplaces)
                    break
            }
        }
        ),
        a
    }
    nest(a, s, o={}) {
        let c, f, d;
        const m = (g, p) => {
            const x = this.nestingOptionsSeparator;
            if (g.indexOf(x) < 0)
                return g;
            const v = g.split(new RegExp(`${x}[ ]*{`));
            let b = `{${v[1]}`;
            g = v[0],
            b = this.interpolate(b, d);
            const S = b.match(/'/g)
              , E = b.match(/"/g);
            ((S?.length ?? 0) % 2 === 0 && !E || E.length % 2 !== 0) && (b = b.replace(/'/g, '"'));
            try {
                d = JSON.parse(b),
                p && (d = {
                    ...p,
                    ...d
                })
            } catch (O) {
                return this.logger.warn(`failed parsing options string in nesting for key ${g}`, O),
                `${g}${x}${b}`
            }
            return d.defaultValue && d.defaultValue.indexOf(this.prefix) > -1 && delete d.defaultValue,
            g
        }
        ;
        for (; c = this.nestingRegexp.exec(a); ) {
            let g = [];
            d = {
                ...o
            },
            d = d.replace && !ae(d.replace) ? d.replace : d,
            d.applyPostProcessor = !1,
            delete d.defaultValue;
            const p = /{.*}/.test(c[1]) ? c[1].lastIndexOf("}") + 1 : c[1].indexOf(this.formatSeparator);
            if (p !== -1 && (g = c[1].slice(p).split(this.formatSeparator).map(x => x.trim()).filter(Boolean),
            c[1] = c[1].slice(0, p)),
            f = s(m.call(this, c[1].trim(), d), d),
            f && c[0] === a && !ae(f))
                return f;
            ae(f) || (f = _m(f)),
            f || (this.logger.warn(`missed to resolve ${c[1]} for nesting ${a}`),
            f = ""),
            g.length && (f = g.reduce( (x, v) => this.format(x, v, o.lng, {
                ...o,
                interpolationkey: c[1].trim()
            }), f.trim())),
            a = a.replace(c[0], f),
            this.regexp.lastIndex = 0
        }
        return a
    }
}
const Dv = u => {
    let a = u.toLowerCase().trim();
    const s = {};
    if (u.indexOf("(") > -1) {
        const o = u.split("(");
        a = o[0].toLowerCase().trim();
        const c = o[1].substring(0, o[1].length - 1);
        a === "currency" && c.indexOf(":") < 0 ? s.currency || (s.currency = c.trim()) : a === "relativetime" && c.indexOf(":") < 0 ? s.range || (s.range = c.trim()) : c.split(";").forEach(d => {
            if (d) {
                const [m,...g] = d.split(":")
                  , p = g.join(":").trim().replace(/^'+|'+$/g, "")
                  , x = m.trim();
                s[x] || (s[x] = p),
                p === "false" && (s[x] = !1),
                p === "true" && (s[x] = !0),
                isNaN(p) || (s[x] = parseInt(p, 10))
            }
        }
        )
    }
    return {
        formatName: a,
        formatOptions: s
    }
}
  , Lm = u => {
    const a = {};
    return (s, o, c) => {
        let f = c;
        c && c.interpolationkey && c.formatParams && c.formatParams[c.interpolationkey] && c[c.interpolationkey] && (f = {
            ...f,
            [c.interpolationkey]: void 0
        });
        const d = o + JSON.stringify(f);
        let m = a[d];
        return m || (m = u(Ja(o), c),
        a[d] = m),
        m(s)
    }
}
  , Lv = u => (a, s, o) => u(Ja(s), o)(a);
class jv {
    constructor(a={}) {
        this.logger = Yt.create("formatter"),
        this.options = a,
        this.init(a)
    }
    init(a, s={
        interpolation: {}
    }) {
        this.formatSeparator = s.interpolation.formatSeparator || ",";
        const o = s.cacheInBuiltFormats ? Lm : Lv;
        this.formats = {
            number: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            currency: o( (c, f) => {
                const d = new Intl.NumberFormat(c,{
                    ...f,
                    style: "currency"
                });
                return m => d.format(m)
            }
            ),
            datetime: o( (c, f) => {
                const d = new Intl.DateTimeFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            ),
            relativetime: o( (c, f) => {
                const d = new Intl.RelativeTimeFormat(c,{
                    ...f
                });
                return m => d.format(m, f.range || "day")
            }
            ),
            list: o( (c, f) => {
                const d = new Intl.ListFormat(c,{
                    ...f
                });
                return m => d.format(m)
            }
            )
        }
    }
    add(a, s) {
        this.formats[a.toLowerCase().trim()] = s
    }
    addCached(a, s) {
        this.formats[a.toLowerCase().trim()] = Lm(s)
    }
    format(a, s, o, c={}) {
        const f = s.split(this.formatSeparator);
        if (f.length > 1 && f[0].indexOf("(") > 1 && f[0].indexOf(")") < 0 && f.find(m => m.indexOf(")") > -1)) {
            const m = f.findIndex(g => g.indexOf(")") > -1);
            f[0] = [f[0], ...f.splice(1, m)].join(this.formatSeparator)
        }
        return f.reduce( (m, g) => {
            const {formatName: p, formatOptions: x} = Dv(g);
            if (this.formats[p]) {
                let v = m;
                try {
                    const b = c?.formatParams?.[c.interpolationkey] || {}
                      , S = b.locale || b.lng || c.locale || c.lng || o;
                    v = this.formats[p](m, S, {
                        ...x,
                        ...c,
                        ...b
                    })
                } catch (b) {
                    this.logger.warn(b)
                }
                return v
            } else
                this.logger.warn(`there was no format function for ${p}`);
            return m
        }
        , a)
    }
}
const Uv = (u, a) => {
    u.pending[a] !== void 0 && (delete u.pending[a],
    u.pendingCount--)
}
;
class Bv extends Lu {
    constructor(a, s, o, c={}) {
        super(),
        this.backend = a,
        this.store = s,
        this.services = o,
        this.languageUtils = o.languageUtils,
        this.options = c,
        this.logger = Yt.create("backendConnector"),
        this.waitingReads = [],
        this.maxParallelReads = c.maxParallelReads || 10,
        this.readingCalls = 0,
        this.maxRetries = c.maxRetries >= 0 ? c.maxRetries : 5,
        this.retryTimeout = c.retryTimeout >= 1 ? c.retryTimeout : 350,
        this.state = {},
        this.queue = [],
        this.backend?.init?.(o, c.backend, c)
    }
    queueLoad(a, s, o, c) {
        const f = {}
          , d = {}
          , m = {}
          , g = {};
        return a.forEach(p => {
            let x = !0;
            s.forEach(v => {
                const b = `${p}|${v}`;
                !o.reload && this.store.hasResourceBundle(p, v) ? this.state[b] = 2 : this.state[b] < 0 || (this.state[b] === 1 ? d[b] === void 0 && (d[b] = !0) : (this.state[b] = 1,
                x = !1,
                d[b] === void 0 && (d[b] = !0),
                f[b] === void 0 && (f[b] = !0),
                g[v] === void 0 && (g[v] = !0)))
            }
            ),
            x || (m[p] = !0)
        }
        ),
        (Object.keys(f).length || Object.keys(d).length) && this.queue.push({
            pending: d,
            pendingCount: Object.keys(d).length,
            loaded: {},
            errors: [],
            callback: c
        }),
        {
            toLoad: Object.keys(f),
            pending: Object.keys(d),
            toLoadLanguages: Object.keys(m),
            toLoadNamespaces: Object.keys(g)
        }
    }
    loaded(a, s, o) {
        const c = a.split("|")
          , f = c[0]
          , d = c[1];
        s && this.emit("failedLoading", f, d, s),
        !s && o && this.store.addResourceBundle(f, d, o, void 0, void 0, {
            skipCopy: !0
        }),
        this.state[a] = s ? -1 : 2,
        s && o && (this.state[a] = 0);
        const m = {};
        this.queue.forEach(g => {
            bv(g.loaded, [f], d),
            Uv(g, a),
            s && g.errors.push(s),
            g.pendingCount === 0 && !g.done && (Object.keys(g.loaded).forEach(p => {
                m[p] || (m[p] = {});
                const x = g.loaded[p];
                x.length && x.forEach(v => {
                    m[p][v] === void 0 && (m[p][v] = !0)
                }
                )
            }
            ),
            g.done = !0,
            g.errors.length ? g.callback(g.errors) : g.callback())
        }
        ),
        this.emit("loaded", m),
        this.queue = this.queue.filter(g => !g.done)
    }
    read(a, s, o, c=0, f=this.retryTimeout, d) {
        if (!a.length)
            return d(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: a,
                ns: s,
                fcName: o,
                tried: c,
                wait: f,
                callback: d
            });
            return
        }
        this.readingCalls++;
        const m = (p, x) => {
            if (this.readingCalls--,
            this.waitingReads.length > 0) {
                const v = this.waitingReads.shift();
                this.read(v.lng, v.ns, v.fcName, v.tried, v.wait, v.callback)
            }
            if (p && x && c < this.maxRetries) {
                setTimeout( () => {
                    this.read.call(this, a, s, o, c + 1, f * 2, d)
                }
                , f);
                return
            }
            d(p, x)
        }
          , g = this.backend[o].bind(this.backend);
        if (g.length === 2) {
            try {
                const p = g(a, s);
                p && typeof p.then == "function" ? p.then(x => m(null, x)).catch(m) : m(null, p)
            } catch (p) {
                m(p)
            }
            return
        }
        return g(a, s, m)
    }
    prepareLoading(a, s, o={}, c) {
        if (!this.backend)
            return this.logger.warn("No backend was added via i18next.use. Will not load resources."),
            c && c();
        ae(a) && (a = this.languageUtils.toResolveHierarchy(a)),
        ae(s) && (s = [s]);
        const f = this.queueLoad(a, s, o, c);
        if (!f.toLoad.length)
            return f.pending.length || c(),
            null;
        f.toLoad.forEach(d => {
            this.loadOne(d)
        }
        )
    }
    load(a, s, o) {
        this.prepareLoading(a, s, {}, o)
    }
    reload(a, s, o) {
        this.prepareLoading(a, s, {
            reload: !0
        }, o)
    }
    loadOne(a, s="") {
        const o = a.split("|")
          , c = o[0]
          , f = o[1];
        this.read(c, f, "read", void 0, void 0, (d, m) => {
            d && this.logger.warn(`${s}loading namespace ${f} for language ${c} failed`, d),
            !d && m && this.logger.log(`${s}loaded namespace ${f} for language ${c}`, m),
            this.loaded(a, d, m)
        }
        )
    }
    saveMissing(a, s, o, c, f, d={}, m= () => {}
    ) {
        if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(s)) {
            this.logger.warn(`did not save key "${o}" as the namespace "${s}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(o == null || o === "")) {
            if (this.backend?.create) {
                const g = {
                    ...d,
                    isUpdate: f
                }
                  , p = this.backend.create.bind(this.backend);
                if (p.length < 6)
                    try {
                        let x;
                        p.length === 5 ? x = p(a, s, o, c, g) : x = p(a, s, o, c),
                        x && typeof x.then == "function" ? x.then(v => m(null, v)).catch(m) : m(null, x)
                    } catch (x) {
                        m(x)
                    }
                else
                    p(a, s, o, c, m, g)
            }
            !a || !a[0] || this.store.addResource(a[0], s, o, c)
        }
    }
}
const jm = () => ({
    debug: !1,
    initAsync: !0,
    ns: ["translation"],
    defaultNS: ["translation"],
    fallbackLng: ["dev"],
    fallbackNS: !1,
    supportedLngs: !1,
    nonExplicitSupportedLngs: !1,
    load: "all",
    preload: !1,
    simplifyPluralSuffix: !0,
    keySeparator: ".",
    nsSeparator: ":",
    pluralSeparator: "_",
    contextSeparator: "_",
    partialBundledLanguages: !1,
    saveMissing: !1,
    updateMissing: !1,
    saveMissingTo: "fallback",
    saveMissingPlurals: !0,
    missingKeyHandler: !1,
    missingInterpolationHandler: !1,
    postProcess: !1,
    postProcessPassResolved: !1,
    returnNull: !1,
    returnEmptyString: !0,
    returnObjects: !1,
    joinArrays: !1,
    returnedObjectHandler: !1,
    parseMissingKeyHandler: !1,
    appendNamespaceToMissingKey: !1,
    appendNamespaceToCIMode: !1,
    overloadTranslationOptionHandler: u => {
        let a = {};
        if (typeof u[1] == "object" && (a = u[1]),
        ae(u[1]) && (a.defaultValue = u[1]),
        ae(u[2]) && (a.tDescription = u[2]),
        typeof u[2] == "object" || typeof u[3] == "object") {
            const s = u[3] || u[2];
            Object.keys(s).forEach(o => {
                a[o] = s[o]
            }
            )
        }
        return a
    }
    ,
    interpolation: {
        escapeValue: !0,
        format: u => u,
        prefix: "{{",
        suffix: "}}",
        formatSeparator: ",",
        unescapePrefix: "-",
        nestingPrefix: "$t(",
        nestingSuffix: ")",
        nestingOptionsSeparator: ",",
        maxReplaces: 1e3,
        skipOnVariables: !0
    },
    cacheInBuiltFormats: !0
})
  , Um = u => (ae(u.ns) && (u.ns = [u.ns]),
ae(u.fallbackLng) && (u.fallbackLng = [u.fallbackLng]),
ae(u.fallbackNS) && (u.fallbackNS = [u.fallbackNS]),
u.supportedLngs?.indexOf?.("cimode") < 0 && (u.supportedLngs = u.supportedLngs.concat(["cimode"])),
typeof u.initImmediate == "boolean" && (u.initAsync = u.initImmediate),
u)
  , wu = () => {}
  , Hv = u => {
    Object.getOwnPropertyNames(Object.getPrototypeOf(u)).forEach(s => {
        typeof u[s] == "function" && (u[s] = u[s].bind(u))
    }
    )
}
;
class $a extends Lu {
    constructor(a={}, s) {
        if (super(),
        this.options = Um(a),
        this.services = {},
        this.logger = Yt,
        this.modules = {
            external: []
        },
        Hv(this),
        s && !this.isInitialized && !a.isClone) {
            if (!this.options.initAsync)
                return this.init(a, s),
                this;
            setTimeout( () => {
                this.init(a, s)
            }
            , 0)
        }
    }
    init(a={}, s) {
        this.isInitializing = !0,
        typeof a == "function" && (s = a,
        a = {}),
        a.defaultNS == null && a.ns && (ae(a.ns) ? a.defaultNS = a.ns : a.ns.indexOf("translation") < 0 && (a.defaultNS = a.ns[0]));
        const o = jm();
        this.options = {
            ...o,
            ...this.options,
            ...Um(a)
        },
        this.options.interpolation = {
            ...o.interpolation,
            ...this.options.interpolation
        },
        a.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = a.keySeparator),
        a.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = a.nsSeparator);
        const c = p => p ? typeof p == "function" ? new p : p : null;
        if (!this.options.isClone) {
            this.modules.logger ? Yt.init(c(this.modules.logger), this.options) : Yt.init(null, this.options);
            let p;
            this.modules.formatter ? p = this.modules.formatter : p = jv;
            const x = new Nm(this.options);
            this.store = new Om(this.options.resources,this.options);
            const v = this.services;
            v.logger = Yt,
            v.resourceStore = this.store,
            v.languageUtils = x,
            v.pluralResolver = new Mv(x,{
                prepend: this.options.pluralSeparator,
                simplifyPluralSuffix: this.options.simplifyPluralSuffix
            }),
            this.options.interpolation.format && this.options.interpolation.format !== o.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),
            p && (!this.options.interpolation.format || this.options.interpolation.format === o.interpolation.format) && (v.formatter = c(p),
            v.formatter.init && v.formatter.init(v, this.options),
            this.options.interpolation.format = v.formatter.format.bind(v.formatter)),
            v.interpolator = new zv(this.options),
            v.utils = {
                hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            },
            v.backendConnector = new Bv(c(this.modules.backend),v.resourceStore,v,this.options),
            v.backendConnector.on("*", (S, ...E) => {
                this.emit(S, ...E)
            }
            ),
            this.modules.languageDetector && (v.languageDetector = c(this.modules.languageDetector),
            v.languageDetector.init && v.languageDetector.init(v, this.options.detection, this.options)),
            this.modules.i18nFormat && (v.i18nFormat = c(this.modules.i18nFormat),
            v.i18nFormat.init && v.i18nFormat.init(this)),
            this.translator = new Mu(this.services,this.options),
            this.translator.on("*", (S, ...E) => {
                this.emit(S, ...E)
            }
            ),
            this.modules.external.forEach(S => {
                S.init && S.init(this)
            }
            )
        }
        if (this.format = this.options.interpolation.format,
        s || (s = wu),
        this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const p = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            p.length > 0 && p[0] !== "dev" && (this.options.lng = p[0])
        }
        !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"),
        ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(p => {
            this[p] = (...x) => this.store[p](...x)
        }
        ),
        ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(p => {
            this[p] = (...x) => (this.store[p](...x),
            this)
        }
        );
        const m = Ya()
          , g = () => {
            const p = (x, v) => {
                this.isInitializing = !1,
                this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"),
                this.isInitialized = !0,
                this.options.isClone || this.logger.log("initialized", this.options),
                this.emit("initialized", this.options),
                m.resolve(v),
                s(x, v)
            }
            ;
            if (this.languages && !this.isInitialized)
                return p(null, this.t.bind(this));
            this.changeLanguage(this.options.lng, p)
        }
        ;
        return this.options.resources || !this.options.initAsync ? g() : setTimeout(g, 0),
        m
    }
    loadResources(a, s=wu) {
        let o = s;
        const c = ae(a) ? a : this.language;
        if (typeof a == "function" && (o = a),
        !this.options.resources || this.options.partialBundledLanguages) {
            if (c?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0))
                return o();
            const f = []
              , d = m => {
                if (!m || m === "cimode")
                    return;
                this.services.languageUtils.toResolveHierarchy(m).forEach(p => {
                    p !== "cimode" && f.indexOf(p) < 0 && f.push(p)
                }
                )
            }
            ;
            c ? d(c) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(g => d(g)),
            this.options.preload?.forEach?.(m => d(m)),
            this.services.backendConnector.load(f, this.options.ns, m => {
                !m && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language),
                o(m)
            }
            )
        } else
            o(null)
    }
    reloadResources(a, s, o) {
        const c = Ya();
        return typeof a == "function" && (o = a,
        a = void 0),
        typeof s == "function" && (o = s,
        s = void 0),
        a || (a = this.languages),
        s || (s = this.options.ns),
        o || (o = wu),
        this.services.backendConnector.reload(a, s, f => {
            c.resolve(),
            o(f)
        }
        ),
        c
    }
    use(a) {
        if (!a)
            throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
        if (!a.type)
            throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
        return a.type === "backend" && (this.modules.backend = a),
        (a.type === "logger" || a.log && a.warn && a.error) && (this.modules.logger = a),
        a.type === "languageDetector" && (this.modules.languageDetector = a),
        a.type === "i18nFormat" && (this.modules.i18nFormat = a),
        a.type === "postProcessor" && yg.addPostProcessor(a),
        a.type === "formatter" && (this.modules.formatter = a),
        a.type === "3rdParty" && this.modules.external.push(a),
        this
    }
    setResolvedLanguage(a) {
        if (!(!a || !this.languages) && !(["cimode", "dev"].indexOf(a) > -1)) {
            for (let s = 0; s < this.languages.length; s++) {
                const o = this.languages[s];
                if (!(["cimode", "dev"].indexOf(o) > -1) && this.store.hasLanguageSomeTranslations(o)) {
                    this.resolvedLanguage = o;
                    break
                }
            }
            !this.resolvedLanguage && this.languages.indexOf(a) < 0 && this.store.hasLanguageSomeTranslations(a) && (this.resolvedLanguage = a,
            this.languages.unshift(a))
        }
    }
    changeLanguage(a, s) {
        this.isLanguageChangingTo = a;
        const o = Ya();
        this.emit("languageChanging", a);
        const c = m => {
            this.language = m,
            this.languages = this.services.languageUtils.toResolveHierarchy(m),
            this.resolvedLanguage = void 0,
            this.setResolvedLanguage(m)
        }
          , f = (m, g) => {
            g ? this.isLanguageChangingTo === a && (c(g),
            this.translator.changeLanguage(g),
            this.isLanguageChangingTo = void 0,
            this.emit("languageChanged", g),
            this.logger.log("languageChanged", g)) : this.isLanguageChangingTo = void 0,
            o.resolve( (...p) => this.t(...p)),
            s && s(m, (...p) => this.t(...p))
        }
          , d = m => {
            !a && !m && this.services.languageDetector && (m = []);
            const g = ae(m) ? m : m && m[0]
              , p = this.store.hasLanguageSomeTranslations(g) ? g : this.services.languageUtils.getBestMatchFromCodes(ae(m) ? [m] : m);
            p && (this.language || c(p),
            this.translator.language || this.translator.changeLanguage(p),
            this.services.languageDetector?.cacheUserLanguage?.(p)),
            this.loadResources(p, x => {
                f(x, p)
            }
            )
        }
        ;
        return !a && this.services.languageDetector && !this.services.languageDetector.async ? d(this.services.languageDetector.detect()) : !a && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(d) : this.services.languageDetector.detect(d) : d(a),
        o
    }
    getFixedT(a, s, o) {
        const c = (f, d, ...m) => {
            let g;
            typeof d != "object" ? g = this.options.overloadTranslationOptionHandler([f, d].concat(m)) : g = {
                ...d
            },
            g.lng = g.lng || c.lng,
            g.lngs = g.lngs || c.lngs,
            g.ns = g.ns || c.ns,
            g.keyPrefix !== "" && (g.keyPrefix = g.keyPrefix || o || c.keyPrefix);
            const p = this.options.keySeparator || ".";
            let x;
            return g.keyPrefix && Array.isArray(f) ? x = f.map(v => (typeof v == "function" && (v = zo(v, d)),
            `${g.keyPrefix}${p}${v}`)) : (typeof f == "function" && (f = zo(f, d)),
            x = g.keyPrefix ? `${g.keyPrefix}${p}${f}` : f),
            this.t(x, g)
        }
        ;
        return ae(a) ? c.lng = a : c.lngs = a,
        c.ns = s,
        c.keyPrefix = o,
        c
    }
    t(...a) {
        return this.translator?.translate(...a)
    }
    exists(...a) {
        return this.translator?.exists(...a)
    }
    setDefaultNamespace(a) {
        this.options.defaultNS = a
    }
    hasLoadedNamespace(a, s={}) {
        if (!this.isInitialized)
            return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages),
            !1;
        if (!this.languages || !this.languages.length)
            return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages),
            !1;
        const o = s.lng || this.resolvedLanguage || this.languages[0]
          , c = this.options ? this.options.fallbackLng : !1
          , f = this.languages[this.languages.length - 1];
        if (o.toLowerCase() === "cimode")
            return !0;
        const d = (m, g) => {
            const p = this.services.backendConnector.state[`${m}|${g}`];
            return p === -1 || p === 0 || p === 2
        }
        ;
        if (s.precheck) {
            const m = s.precheck(this, d);
            if (m !== void 0)
                return m
        }
        return !!(this.hasResourceBundle(o, a) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || d(o, a) && (!c || d(f, a)))
    }
    loadNamespaces(a, s) {
        const o = Ya();
        return this.options.ns ? (ae(a) && (a = [a]),
        a.forEach(c => {
            this.options.ns.indexOf(c) < 0 && this.options.ns.push(c)
        }
        ),
        this.loadResources(c => {
            o.resolve(),
            s && s(c)
        }
        ),
        o) : (s && s(),
        Promise.resolve())
    }
    loadLanguages(a, s) {
        const o = Ya();
        ae(a) && (a = [a]);
        const c = this.options.preload || []
          , f = a.filter(d => c.indexOf(d) < 0 && this.services.languageUtils.isSupportedCode(d));
        return f.length ? (this.options.preload = c.concat(f),
        this.loadResources(d => {
            o.resolve(),
            s && s(d)
        }
        ),
        o) : (s && s(),
        Promise.resolve())
    }
    dir(a) {
        if (a || (a = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)),
        !a)
            return "rtl";
        try {
            const c = new Intl.Locale(a);
            if (c && c.getTextInfo) {
                const f = c.getTextInfo();
                if (f && f.direction)
                    return f.direction
            }
        } catch {}
        const s = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"]
          , o = this.services?.languageUtils || new Nm(jm());
        return a.toLowerCase().indexOf("-latn") > 1 ? "ltr" : s.indexOf(o.getLanguagePartFromCode(a)) > -1 || a.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
    }
    static createInstance(a={}, s) {
        return new $a(a,s)
    }
    cloneInstance(a={}, s=wu) {
        const o = a.forkResourceStore;
        o && delete a.forkResourceStore;
        const c = {
            ...this.options,
            ...a,
            isClone: !0
        }
          , f = new $a(c);
        if ((a.debug !== void 0 || a.prefix !== void 0) && (f.logger = f.logger.clone(a)),
        ["store", "services", "language"].forEach(m => {
            f[m] = this[m]
        }
        ),
        f.services = {
            ...this.services
        },
        f.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        o) {
            const m = Object.keys(this.store.data).reduce( (g, p) => (g[p] = {
                ...this.store.data[p]
            },
            g[p] = Object.keys(g[p]).reduce( (x, v) => (x[v] = {
                ...g[p][v]
            },
            x), g[p]),
            g), {});
            f.store = new Om(m,c),
            f.services.resourceStore = f.store
        }
        return f.translator = new Mu(f.services,c),
        f.translator.on("*", (m, ...g) => {
            f.emit(m, ...g)
        }
        ),
        f.init(c, s),
        f.translator.options = c,
        f.translator.backendConnector.services.utils = {
            hasLoadedNamespace: f.hasLoadedNamespace.bind(f)
        },
        f
    }
    toJSON() {
        return {
            options: this.options,
            store: this.store,
            language: this.language,
            languages: this.languages,
            resolvedLanguage: this.resolvedLanguage
        }
    }
}
const et = $a.createInstance();
et.createInstance = $a.createInstance;
et.createInstance;
et.dir;
et.init;
et.loadResources;
et.reloadResources;
et.use;
et.changeLanguage;
et.getFixedT;
et.t;
et.exists;
et.setDefaultNamespace;
et.hasLoadedNamespace;
et.loadNamespaces;
et.loadLanguages;
const qv = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g
  , Gv = {
    "&amp;": "&",
    "&#38;": "&",
    "&lt;": "<",
    "&#60;": "<",
    "&gt;": ">",
    "&#62;": ">",
    "&apos;": "'",
    "&#39;": "'",
    "&quot;": '"',
    "&#34;": '"',
    "&nbsp;": " ",
    "&#160;": " ",
    "&copy;": "©",
    "&#169;": "©",
    "&reg;": "®",
    "&#174;": "®",
    "&hellip;": "…",
    "&#8230;": "…",
    "&#x2F;": "/",
    "&#47;": "/"
}
  , Yv = u => Gv[u]
  , Vv = u => u.replace(qv, Yv);
let Bm = {
    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
    useSuspense: !0,
    unescape: Vv
};
const Qv = (u={}) => {
    Bm = {
        ...Bm,
        ...u
    }
}
  , Xv = {
    type: "3rdParty",
    init(u) {
        Qv(u.options.react)
    }
}
  , Zv = H.createContext();
function kv({i18n: u, defaultNS: a, children: s}) {
    const o = H.useMemo( () => ({
        i18n: u,
        defaultNS: a
    }), [u, a]);
    return H.createElement(Zv.Provider, {
        value: o
    }, s)
}
const {slice: Kv, forEach: Jv} = [];
function $v(u) {
    return Jv.call(Kv.call(arguments, 1), a => {
        if (a)
            for (const s in a)
                u[s] === void 0 && (u[s] = a[s])
    }
    ),
    u
}
function Fv(u) {
    return typeof u != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some(s => s.test(u))
}
const Hm = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/
  , Wv = function(u, a) {
    const o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        path: "/"
    }
      , c = encodeURIComponent(a);
    let f = `${u}=${c}`;
    if (o.maxAge > 0) {
        const d = o.maxAge - 0;
        if (Number.isNaN(d))
            throw new Error("maxAge should be a Number");
        f += `; Max-Age=${Math.floor(d)}`
    }
    if (o.domain) {
        if (!Hm.test(o.domain))
            throw new TypeError("option domain is invalid");
        f += `; Domain=${o.domain}`
    }
    if (o.path) {
        if (!Hm.test(o.path))
            throw new TypeError("option path is invalid");
        f += `; Path=${o.path}`
    }
    if (o.expires) {
        if (typeof o.expires.toUTCString != "function")
            throw new TypeError("option expires is invalid");
        f += `; Expires=${o.expires.toUTCString()}`
    }
    if (o.httpOnly && (f += "; HttpOnly"),
    o.secure && (f += "; Secure"),
    o.sameSite)
        switch (typeof o.sameSite == "string" ? o.sameSite.toLowerCase() : o.sameSite) {
        case !0:
            f += "; SameSite=Strict";
            break;
        case "lax":
            f += "; SameSite=Lax";
            break;
        case "strict":
            f += "; SameSite=Strict";
            break;
        case "none":
            f += "; SameSite=None";
            break;
        default:
            throw new TypeError("option sameSite is invalid")
        }
    return o.partitioned && (f += "; Partitioned"),
    f
}
  , qm = {
    create(u, a, s, o) {
        let c = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
            path: "/",
            sameSite: "strict"
        };
        s && (c.expires = new Date,
        c.expires.setTime(c.expires.getTime() + s * 60 * 1e3)),
        o && (c.domain = o),
        document.cookie = Wv(u, a, c)
    },
    read(u) {
        const a = `${u}=`
          , s = document.cookie.split(";");
        for (let o = 0; o < s.length; o++) {
            let c = s[o];
            for (; c.charAt(0) === " "; )
                c = c.substring(1, c.length);
            if (c.indexOf(a) === 0)
                return c.substring(a.length, c.length)
        }
        return null
    },
    remove(u, a) {
        this.create(u, "", -1, a)
    }
};
var Pv = {
    name: "cookie",
    lookup(u) {
        let {lookupCookie: a} = u;
        if (a && typeof document < "u")
            return qm.read(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupCookie: s, cookieMinutes: o, cookieDomain: c, cookieOptions: f} = a;
        s && typeof document < "u" && qm.create(s, u, o, c, f)
    }
}
  , Iv = {
    name: "querystring",
    lookup(u) {
        let {lookupQuerystring: a} = u, s;
        if (typeof window < "u") {
            let {search: o} = window.location;
            !window.location.search && window.location.hash?.indexOf("?") > -1 && (o = window.location.hash.substring(window.location.hash.indexOf("?")));
            const f = o.substring(1).split("&");
            for (let d = 0; d < f.length; d++) {
                const m = f[d].indexOf("=");
                m > 0 && f[d].substring(0, m) === a && (s = f[d].substring(m + 1))
            }
        }
        return s
    }
}
  , e1 = {
    name: "hash",
    lookup(u) {
        let {lookupHash: a, lookupFromHashIndex: s} = u, o;
        if (typeof window < "u") {
            const {hash: c} = window.location;
            if (c && c.length > 2) {
                const f = c.substring(1);
                if (a) {
                    const d = f.split("&");
                    for (let m = 0; m < d.length; m++) {
                        const g = d[m].indexOf("=");
                        g > 0 && d[m].substring(0, g) === a && (o = d[m].substring(g + 1))
                    }
                }
                if (o)
                    return o;
                if (!o && s > -1) {
                    const d = c.match(/\/([a-zA-Z-]*)/g);
                    return Array.isArray(d) ? d[typeof s == "number" ? s : 0]?.replace("/", "") : void 0
                }
            }
        }
        return o
    }
};
let Yl = null;
const Gm = () => {
    if (Yl !== null)
        return Yl;
    try {
        if (Yl = typeof window < "u" && window.localStorage !== null,
        !Yl)
            return !1;
        const u = "i18next.translate.boo";
        window.localStorage.setItem(u, "foo"),
        window.localStorage.removeItem(u)
    } catch {
        Yl = !1
    }
    return Yl
}
;
var t1 = {
    name: "localStorage",
    lookup(u) {
        let {lookupLocalStorage: a} = u;
        if (a && Gm())
            return window.localStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupLocalStorage: s} = a;
        s && Gm() && window.localStorage.setItem(s, u)
    }
};
let Vl = null;
const Ym = () => {
    if (Vl !== null)
        return Vl;
    try {
        if (Vl = typeof window < "u" && window.sessionStorage !== null,
        !Vl)
            return !1;
        const u = "i18next.translate.boo";
        window.sessionStorage.setItem(u, "foo"),
        window.sessionStorage.removeItem(u)
    } catch {
        Vl = !1
    }
    return Vl
}
;
var n1 = {
    name: "sessionStorage",
    lookup(u) {
        let {lookupSessionStorage: a} = u;
        if (a && Ym())
            return window.sessionStorage.getItem(a) || void 0
    },
    cacheUserLanguage(u, a) {
        let {lookupSessionStorage: s} = a;
        s && Ym() && window.sessionStorage.setItem(s, u)
    }
}
  , l1 = {
    name: "navigator",
    lookup(u) {
        const a = [];
        if (typeof navigator < "u") {
            const {languages: s, userLanguage: o, language: c} = navigator;
            if (s)
                for (let f = 0; f < s.length; f++)
                    a.push(s[f]);
            o && a.push(o),
            c && a.push(c)
        }
        return a.length > 0 ? a : void 0
    }
}
  , a1 = {
    name: "htmlTag",
    lookup(u) {
        let {htmlTag: a} = u, s;
        const o = a || (typeof document < "u" ? document.documentElement : null);
        return o && typeof o.getAttribute == "function" && (s = o.getAttribute("lang")),
        s
    }
}
  , i1 = {
    name: "path",
    lookup(u) {
        let {lookupFromPathIndex: a} = u;
        if (typeof window > "u")
            return;
        const s = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
        return Array.isArray(s) ? s[typeof a == "number" ? a : 0]?.replace("/", "") : void 0
    }
}
  , u1 = {
    name: "subdomain",
    lookup(u) {
        let {lookupFromSubdomainIndex: a} = u;
        const s = typeof a == "number" ? a + 1 : 1
          , o = typeof window < "u" && window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
        if (o)
            return o[s]
    }
};
let xg = !1;
try {
    document.cookie,
    xg = !0
} catch {}
const Sg = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
xg || Sg.splice(1, 1);
const r1 = () => ({
    order: Sg,
    lookupQuerystring: "lng",
    lookupCookie: "i18next",
    lookupLocalStorage: "i18nextLng",
    lookupSessionStorage: "i18nextLng",
    caches: ["localStorage"],
    excludeCacheFor: ["cimode"],
    convertDetectedLanguage: u => u
});
class bg {
    constructor(a) {
        let s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.type = "languageDetector",
        this.detectors = {},
        this.init(a, s)
    }
    init() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
            languageUtils: {}
        }
          , s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
          , o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        this.services = a,
        this.options = $v(s, this.options || {}, r1()),
        typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = c => c.replace("-", "_")),
        this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex),
        this.i18nOptions = o,
        this.addDetector(Pv),
        this.addDetector(Iv),
        this.addDetector(t1),
        this.addDetector(n1),
        this.addDetector(l1),
        this.addDetector(a1),
        this.addDetector(i1),
        this.addDetector(u1),
        this.addDetector(e1)
    }
    addDetector(a) {
        return this.detectors[a.name] = a,
        this
    }
    detect() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order
          , s = [];
        return a.forEach(o => {
            if (this.detectors[o]) {
                let c = this.detectors[o].lookup(this.options);
                c && typeof c == "string" && (c = [c]),
                c && (s = s.concat(c))
            }
        }
        ),
        s = s.filter(o => o != null && !Fv(o)).map(o => this.options.convertDetectedLanguage(o)),
        this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? s : s.length > 0 ? s[0] : null
    }
    cacheUserLanguage(a) {
        let s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
        s && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(a) > -1 || s.forEach(o => {
            this.detectors[o] && this.detectors[o].cacheUserLanguage(a, this.options)
        }
        ))
    }
}
bg.type = "languageDetector";
const Vm = Object.assign({})
  , ka = {};
Object.keys(Vm).forEach(u => {
    const a = u.match(/\.\/([^/]+)\/([^/]+)\.ts$/);
    if (a) {
        const [,s] = a
          , o = Vm[u];
        ka[s] || (ka[s] = {
            translation: {}
        }),
        o.default && (ka[s].translation = {
            ...ka[s].translation,
            ...o.default
        })
    }
}
);
et.use(bg).use(Xv).init({
    lng: "en",
    fallbackLng: "en",
    debug: !1,
    resources: ka,
    interpolation: {
        escapeValue: !1
    }
});
var Eo = {
    exports: {}
}
  , Va = {}
  , _o = {
    exports: {}
}
  , wo = {};
var Qm;
function s1() {
    return Qm || (Qm = 1,
    (function(u) {
        function a(j, X) {
            var te = j.length;
            j.push(X);
            e: for (; 0 < te; ) {
                var ve = te - 1 >>> 1
                  , _e = j[ve];
                if (0 < c(_e, X))
                    j[ve] = X,
                    j[te] = _e,
                    te = ve;
                else
                    break e
            }
        }
        function s(j) {
            return j.length === 0 ? null : j[0]
        }
        function o(j) {
            if (j.length === 0)
                return null;
            var X = j[0]
              , te = j.pop();
            if (te !== X) {
                j[0] = te;
                e: for (var ve = 0, _e = j.length, A = _e >>> 1; ve < A; ) {
                    var q = 2 * (ve + 1) - 1
                      , k = j[q]
                      , $ = q + 1
                      , ue = j[$];
                    if (0 > c(k, te))
                        $ < _e && 0 > c(ue, k) ? (j[ve] = ue,
                        j[$] = te,
                        ve = $) : (j[ve] = k,
                        j[q] = te,
                        ve = q);
                    else if ($ < _e && 0 > c(ue, te))
                        j[ve] = ue,
                        j[$] = te,
                        ve = $;
                    else
                        break e
                }
            }
            return X
        }
        function c(j, X) {
            var te = j.sortIndex - X.sortIndex;
            return te !== 0 ? te : j.id - X.id
        }
        if (u.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            u.unstable_now = function() {
                return f.now()
            }
        } else {
            var d = Date
              , m = d.now();
            u.unstable_now = function() {
                return d.now() - m
            }
        }
        var g = []
          , p = []
          , x = 1
          , v = null
          , b = 3
          , S = !1
          , E = !1
          , O = !1
          , w = !1
          , D = typeof setTimeout == "function" ? setTimeout : null
          , U = typeof clearTimeout == "function" ? clearTimeout : null
          , V = typeof setImmediate < "u" ? setImmediate : null;
        function J(j) {
            for (var X = s(p); X !== null; ) {
                if (X.callback === null)
                    o(p);
                else if (X.startTime <= j)
                    o(p),
                    X.sortIndex = X.expirationTime,
                    a(g, X);
                else
                    break;
                X = s(p)
            }
        }
        function W(j) {
            if (O = !1,
            J(j),
            !E)
                if (s(g) !== null)
                    E = !0,
                    oe || (oe = !0,
                    K());
                else {
                    var X = s(p);
                    X !== null && Ae(W, X.startTime - j)
                }
        }
        var oe = !1
          , P = -1
          , pe = 5
          , Ee = -1;
        function Q() {
            return w ? !0 : !(u.unstable_now() - Ee < pe)
        }
        function Z() {
            if (w = !1,
            oe) {
                var j = u.unstable_now();
                Ee = j;
                var X = !0;
                try {
                    e: {
                        E = !1,
                        O && (O = !1,
                        U(P),
                        P = -1),
                        S = !0;
                        var te = b;
                        try {
                            t: {
                                for (J(j),
                                v = s(g); v !== null && !(v.expirationTime > j && Q()); ) {
                                    var ve = v.callback;
                                    if (typeof ve == "function") {
                                        v.callback = null,
                                        b = v.priorityLevel;
                                        var _e = ve(v.expirationTime <= j);
                                        if (j = u.unstable_now(),
                                        typeof _e == "function") {
                                            v.callback = _e,
                                            J(j),
                                            X = !0;
                                            break t
                                        }
                                        v === s(g) && o(g),
                                        J(j)
                                    } else
                                        o(g);
                                    v = s(g)
                                }
                                if (v !== null)
                                    X = !0;
                                else {
                                    var A = s(p);
                                    A !== null && Ae(W, A.startTime - j),
                                    X = !1
                                }
                            }
                            break e
                        } finally {
                            v = null,
                            b = te,
                            S = !1
                        }
                        X = void 0
                    }
                } finally {
                    X ? K() : oe = !1
                }
            }
        }
        var K;
        if (typeof V == "function")
            K = function() {
                V(Z)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var le = new MessageChannel
              , ce = le.port2;
            le.port1.onmessage = Z,
            K = function() {
                ce.postMessage(null)
            }
        } else
            K = function() {
                D(Z, 0)
            }
            ;
        function Ae(j, X) {
            P = D(function() {
                j(u.unstable_now())
            }, X)
        }
        u.unstable_IdlePriority = 5,
        u.unstable_ImmediatePriority = 1,
        u.unstable_LowPriority = 4,
        u.unstable_NormalPriority = 3,
        u.unstable_Profiling = null,
        u.unstable_UserBlockingPriority = 2,
        u.unstable_cancelCallback = function(j) {
            j.callback = null
        }
        ,
        u.unstable_forceFrameRate = function(j) {
            0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : pe = 0 < j ? Math.floor(1e3 / j) : 5
        }
        ,
        u.unstable_getCurrentPriorityLevel = function() {
            return b
        }
        ,
        u.unstable_next = function(j) {
            switch (b) {
            case 1:
            case 2:
            case 3:
                var X = 3;
                break;
            default:
                X = b
            }
            var te = b;
            b = X;
            try {
                return j()
            } finally {
                b = te
            }
        }
        ,
        u.unstable_requestPaint = function() {
            w = !0
        }
        ,
        u.unstable_runWithPriority = function(j, X) {
            switch (j) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                j = 3
            }
            var te = b;
            b = j;
            try {
                return X()
            } finally {
                b = te
            }
        }
        ,
        u.unstable_scheduleCallback = function(j, X, te) {
            var ve = u.unstable_now();
            switch (typeof te == "object" && te !== null ? (te = te.delay,
            te = typeof te == "number" && 0 < te ? ve + te : ve) : te = ve,
            j) {
            case 1:
                var _e = -1;
                break;
            case 2:
                _e = 250;
                break;
            case 5:
                _e = 1073741823;
                break;
            case 4:
                _e = 1e4;
                break;
            default:
                _e = 5e3
            }
            return _e = te + _e,
            j = {
                id: x++,
                callback: X,
                priorityLevel: j,
                startTime: te,
                expirationTime: _e,
                sortIndex: -1
            },
            te > ve ? (j.sortIndex = te,
            a(p, j),
            s(g) === null && j === s(p) && (O ? (U(P),
            P = -1) : O = !0,
            Ae(W, te - ve))) : (j.sortIndex = _e,
            a(g, j),
            E || S || (E = !0,
            oe || (oe = !0,
            K()))),
            j
        }
        ,
        u.unstable_shouldYield = Q,
        u.unstable_wrapCallback = function(j) {
            var X = b;
            return function() {
                var te = b;
                b = X;
                try {
                    return j.apply(this, arguments)
                } finally {
                    b = te
                }
            }
        }
    }
    )(wo)),
    wo
}
var Xm;
function o1() {
    return Xm || (Xm = 1,
    _o.exports = s1()),
    _o.exports
}
var Ao = {
    exports: {}
}
  , tt = {};
var Zm;
function c1() {
    if (Zm)
        return tt;
    Zm = 1;
    var u = Bo();
    function a(g) {
        var p = "https://react.dev/errors/" + g;
        if (1 < arguments.length) {
            p += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var x = 2; x < arguments.length; x++)
                p += "&args[]=" + encodeURIComponent(arguments[x])
        }
        return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function s() {}
    var o = {
        d: {
            f: s,
            r: function() {
                throw Error(a(522))
            },
            D: s,
            C: s,
            L: s,
            m: s,
            X: s,
            S: s,
            M: s
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function f(g, p, x) {
        var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: v == null ? null : "" + v,
            children: g,
            containerInfo: p,
            implementation: x
        }
    }
    var d = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function m(g, p) {
        if (g === "font")
            return "";
        if (typeof p == "string")
            return p === "use-credentials" ? p : ""
    }
    return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    tt.createPortal = function(g, p) {
        var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
            throw Error(a(299));
        return f(g, p, null, x)
    }
    ,
    tt.flushSync = function(g) {
        var p = d.T
          , x = o.p;
        try {
            if (d.T = null,
            o.p = 2,
            g)
                return g()
        } finally {
            d.T = p,
            o.p = x,
            o.d.f()
        }
    }
    ,
    tt.preconnect = function(g, p) {
        typeof g == "string" && (p ? (p = p.crossOrigin,
        p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null,
        o.d.C(g, p))
    }
    ,
    tt.prefetchDNS = function(g) {
        typeof g == "string" && o.d.D(g)
    }
    ,
    tt.preinit = function(g, p) {
        if (typeof g == "string" && p && typeof p.as == "string") {
            var x = p.as
              , v = m(x, p.crossOrigin)
              , b = typeof p.integrity == "string" ? p.integrity : void 0
              , S = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
            x === "style" ? o.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
                crossOrigin: v,
                integrity: b,
                fetchPriority: S
            }) : x === "script" && o.d.X(g, {
                crossOrigin: v,
                integrity: b,
                fetchPriority: S,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0
            })
        }
    }
    ,
    tt.preinitModule = function(g, p) {
        if (typeof g == "string")
            if (typeof p == "object" && p !== null) {
                if (p.as == null || p.as === "script") {
                    var x = m(p.as, p.crossOrigin);
                    o.d.M(g, {
                        crossOrigin: x,
                        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                        nonce: typeof p.nonce == "string" ? p.nonce : void 0
                    })
                }
            } else
                p == null && o.d.M(g)
    }
    ,
    tt.preload = function(g, p) {
        if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
            var x = p.as
              , v = m(x, p.crossOrigin);
            o.d.L(g, x, {
                crossOrigin: v,
                integrity: typeof p.integrity == "string" ? p.integrity : void 0,
                nonce: typeof p.nonce == "string" ? p.nonce : void 0,
                type: typeof p.type == "string" ? p.type : void 0,
                fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
                referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
                imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
                imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
                media: typeof p.media == "string" ? p.media : void 0
            })
        }
    }
    ,
    tt.preloadModule = function(g, p) {
        if (typeof g == "string")
            if (p) {
                var x = m(p.as, p.crossOrigin);
                o.d.m(g, {
                    as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
                    crossOrigin: x,
                    integrity: typeof p.integrity == "string" ? p.integrity : void 0
                })
            } else
                o.d.m(g)
    }
    ,
    tt.requestFormReset = function(g) {
        o.d.r(g)
    }
    ,
    tt.unstable_batchedUpdates = function(g, p) {
        return g(p)
    }
    ,
    tt.useFormState = function(g, p, x) {
        return d.H.useFormState(g, p, x)
    }
    ,
    tt.useFormStatus = function() {
        return d.H.useHostTransitionStatus()
    }
    ,
    tt.version = "19.2.4",
    tt
}
var km;
function f1() {
    if (km)
        return Ao.exports;
    km = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    Ao.exports = c1(),
    Ao.exports
}
var Km;
function d1() {
    if (Km)
        return Va;
    Km = 1;
    var u = o1()
      , a = Bo()
      , s = f1();
    function o(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                t += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function f(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function d(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function m(e) {
        if (e.tag === 31) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function g(e) {
        if (f(e) !== e)
            throw Error(o(188))
    }
    function p(e) {
        var t = e.alternate;
        if (!t) {
            if (t = f(e),
            t === null)
                throw Error(o(188));
            return t !== e ? null : e
        }
        for (var n = e, l = t; ; ) {
            var i = n.return;
            if (i === null)
                break;
            var r = i.alternate;
            if (r === null) {
                if (l = i.return,
                l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (i.child === r.child) {
                for (r = i.child; r; ) {
                    if (r === n)
                        return g(i),
                        e;
                    if (r === l)
                        return g(i),
                        t;
                    r = r.sibling
                }
                throw Error(o(188))
            }
            if (n.return !== l.return)
                n = i,
                l = r;
            else {
                for (var h = !1, y = i.child; y; ) {
                    if (y === n) {
                        h = !0,
                        n = i,
                        l = r;
                        break
                    }
                    if (y === l) {
                        h = !0,
                        l = i,
                        n = r;
                        break
                    }
                    y = y.sibling
                }
                if (!h) {
                    for (y = r.child; y; ) {
                        if (y === n) {
                            h = !0,
                            n = r,
                            l = i;
                            break
                        }
                        if (y === l) {
                            h = !0,
                            l = r,
                            n = i;
                            break
                        }
                        y = y.sibling
                    }
                    if (!h)
                        throw Error(o(189))
                }
            }
            if (n.alternate !== l)
                throw Error(o(190))
        }
        if (n.tag !== 3)
            throw Error(o(188));
        return n.stateNode.current === n ? e : t
    }
    function x(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = x(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var v = Object.assign
      , b = Symbol.for("react.element")
      , S = Symbol.for("react.transitional.element")
      , E = Symbol.for("react.portal")
      , O = Symbol.for("react.fragment")
      , w = Symbol.for("react.strict_mode")
      , D = Symbol.for("react.profiler")
      , U = Symbol.for("react.consumer")
      , V = Symbol.for("react.context")
      , J = Symbol.for("react.forward_ref")
      , W = Symbol.for("react.suspense")
      , oe = Symbol.for("react.suspense_list")
      , P = Symbol.for("react.memo")
      , pe = Symbol.for("react.lazy")
      , Ee = Symbol.for("react.activity")
      , Q = Symbol.for("react.memo_cache_sentinel")
      , Z = Symbol.iterator;
    function K(e) {
        return e === null || typeof e != "object" ? null : (e = Z && e[Z] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var le = Symbol.for("react.client.reference");
    function ce(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === le ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case O:
            return "Fragment";
        case D:
            return "Profiler";
        case w:
            return "StrictMode";
        case W:
            return "Suspense";
        case oe:
            return "SuspenseList";
        case Ee:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case E:
                return "Portal";
            case V:
                return e.displayName || "Context";
            case U:
                return (e._context.displayName || "Context") + ".Consumer";
            case J:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case P:
                return t = e.displayName || null,
                t !== null ? t : ce(e.type) || "Memo";
            case pe:
                t = e._payload,
                e = e._init;
                try {
                    return ce(e(t))
                } catch {}
            }
        return null
    }
    var Ae = Array.isArray
      , j = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , te = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ve = []
      , _e = -1;
    function A(e) {
        return {
            current: e
        }
    }
    function q(e) {
        0 > _e || (e.current = ve[_e],
        ve[_e] = null,
        _e--)
    }
    function k(e, t) {
        _e++,
        ve[_e] = e.current,
        e.current = t
    }
    var $ = A(null)
      , ue = A(null)
      , fe = A(null)
      , we = A(null);
    function nt(e, t) {
        switch (k(fe, t),
        k(ue, e),
        k($, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? mh(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = mh(t),
                e = gh(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        q($),
        k($, e)
    }
    function Be() {
        q($),
        q(ue),
        q(fe)
    }
    function Zl(e) {
        e.memoizedState !== null && k(we, e);
        var t = $.current
          , n = gh(t, e.type);
        t !== n && (k(ue, e),
        k($, n))
    }
    function ti(e) {
        ue.current === e && (q($),
        q(ue)),
        we.current === e && (q(we),
        La._currentValue = te)
    }
    var Hu, Qo;
    function Bn(e) {
        if (Hu === void 0)
            try {
                throw Error()
            } catch (n) {
                var t = n.stack.trim().match(/\n( *(at )?)/);
                Hu = t && t[1] || "",
                Qo = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Hu + e + Qo
    }
    var qu = !1;
    function Gu(e, t) {
        if (!e || qu)
            return "";
        qu = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var Y = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(Y.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(Y, [])
                                } catch (L) {
                                    var z = L
                                }
                                Reflect.construct(e, [], Y)
                            } else {
                                try {
                                    Y.call()
                                } catch (L) {
                                    z = L
                                }
                                e.call(Y.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (L) {
                                z = L
                            }
                            (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {})
                        }
                    } catch (L) {
                        if (L && z && typeof L.stack == "string")
                            return [L.stack, z.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var r = l.DetermineComponentFrameRoot()
              , h = r[0]
              , y = r[1];
            if (h && y) {
                var _ = h.split(`
`)
                  , M = y.split(`
`);
                for (i = l = 0; l < _.length && !_[l].includes("DetermineComponentFrameRoot"); )
                    l++;
                for (; i < M.length && !M[i].includes("DetermineComponentFrameRoot"); )
                    i++;
                if (l === _.length || i === M.length)
                    for (l = _.length - 1,
                    i = M.length - 1; 1 <= l && 0 <= i && _[l] !== M[i]; )
                        i--;
                for (; 1 <= l && 0 <= i; l--,
                i--)
                    if (_[l] !== M[i]) {
                        if (l !== 1 || i !== 1)
                            do
                                if (l--,
                                i--,
                                0 > i || _[l] !== M[i]) {
                                    var B = `
` + _[l].replace(" at new ", " at ");
                                    return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)),
                                    B
                                }
                            while (1 <= l && 0 <= i);
                        break
                    }
            }
        } finally {
            qu = !1,
            Error.prepareStackTrace = n
        }
        return (n = e ? e.displayName || e.name : "") ? Bn(n) : ""
    }
    function kg(e, t) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return Bn(e.type);
        case 16:
            return Bn("Lazy");
        case 13:
            return e.child !== t && t !== null ? Bn("Suspense Fallback") : Bn("Suspense");
        case 19:
            return Bn("SuspenseList");
        case 0:
        case 15:
            return Gu(e.type, !1);
        case 11:
            return Gu(e.type.render, !1);
        case 1:
            return Gu(e.type, !0);
        case 31:
            return Bn("Activity");
        default:
            return ""
        }
    }
    function Xo(e) {
        try {
            var t = ""
              , n = null;
            do
                t += kg(e, n),
                n = e,
                e = e.return;
            while (e);
            return t
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var Yu = Object.prototype.hasOwnProperty
      , Vu = u.unstable_scheduleCallback
      , Qu = u.unstable_cancelCallback
      , Kg = u.unstable_shouldYield
      , Jg = u.unstable_requestPaint
      , ft = u.unstable_now
      , $g = u.unstable_getCurrentPriorityLevel
      , Zo = u.unstable_ImmediatePriority
      , ko = u.unstable_UserBlockingPriority
      , ni = u.unstable_NormalPriority
      , Fg = u.unstable_LowPriority
      , Ko = u.unstable_IdlePriority
      , Wg = u.log
      , Pg = u.unstable_setDisableYieldValue
      , kl = null
      , dt = null;
    function fn(e) {
        if (typeof Wg == "function" && Pg(e),
        dt && typeof dt.setStrictMode == "function")
            try {
                dt.setStrictMode(kl, e)
            } catch {}
    }
    var ht = Math.clz32 ? Math.clz32 : tp
      , Ig = Math.log
      , ep = Math.LN2;
    function tp(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Ig(e) / ep | 0) | 0
    }
    var li = 256
      , ai = 262144
      , ii = 4194304;
    function Hn(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function ui(e, t, n) {
        var l = e.pendingLanes;
        if (l === 0)
            return 0;
        var i = 0
          , r = e.suspendedLanes
          , h = e.pingedLanes;
        e = e.warmLanes;
        var y = l & 134217727;
        return y !== 0 ? (l = y & ~r,
        l !== 0 ? i = Hn(l) : (h &= y,
        h !== 0 ? i = Hn(h) : n || (n = y & ~e,
        n !== 0 && (i = Hn(n))))) : (y = l & ~r,
        y !== 0 ? i = Hn(y) : h !== 0 ? i = Hn(h) : n || (n = l & ~e,
        n !== 0 && (i = Hn(n)))),
        i === 0 ? 0 : t !== 0 && t !== i && (t & r) === 0 && (r = i & -i,
        n = t & -t,
        r >= n || r === 32 && (n & 4194048) !== 0) ? t : i
    }
    function Kl(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function np(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Jo() {
        var e = ii;
        return ii <<= 1,
        (ii & 62914560) === 0 && (ii = 4194304),
        e
    }
    function Xu(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function Jl(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function lp(e, t, n, l, i, r) {
        var h = e.pendingLanes;
        e.pendingLanes = n,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= n,
        e.entangledLanes &= n,
        e.errorRecoveryDisabledLanes &= n,
        e.shellSuspendCounter = 0;
        var y = e.entanglements
          , _ = e.expirationTimes
          , M = e.hiddenUpdates;
        for (n = h & ~n; 0 < n; ) {
            var B = 31 - ht(n)
              , Y = 1 << B;
            y[B] = 0,
            _[B] = -1;
            var z = M[B];
            if (z !== null)
                for (M[B] = null,
                B = 0; B < z.length; B++) {
                    var L = z[B];
                    L !== null && (L.lane &= -536870913)
                }
            n &= ~Y
        }
        l !== 0 && $o(e, l, 0),
        r !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= r & ~(h & ~t))
    }
    function $o(e, t, n) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var l = 31 - ht(t);
        e.entangledLanes |= t,
        e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930
    }
    function Fo(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var l = 31 - ht(n)
              , i = 1 << l;
            i & t | e[l] & t && (e[l] |= t),
            n &= ~i
        }
    }
    function Wo(e, t) {
        var n = t & -t;
        return n = (n & 42) !== 0 ? 1 : Zu(n),
        (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    }
    function Zu(e) {
        switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function ku(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Po() {
        var e = X.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : Hh(e.type))
    }
    function Io(e, t) {
        var n = X.p;
        try {
            return X.p = e,
            t()
        } finally {
            X.p = n
        }
    }
    var dn = Math.random().toString(36).slice(2)
      , $e = "__reactFiber$" + dn
      , at = "__reactProps$" + dn
      , nl = "__reactContainer$" + dn
      , Ku = "__reactEvents$" + dn
      , ap = "__reactListeners$" + dn
      , ip = "__reactHandles$" + dn
      , ec = "__reactResources$" + dn
      , $l = "__reactMarker$" + dn;
    function Ju(e) {
        delete e[$e],
        delete e[at],
        delete e[Ku],
        delete e[ap],
        delete e[ip]
    }
    function ll(e) {
        var t = e[$e];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[nl] || n[$e]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = Eh(e); e !== null; ) {
                        if (n = e[$e])
                            return n;
                        e = Eh(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function al(e) {
        if (e = e[$e] || e[nl]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function Fl(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(o(33))
    }
    function il(e) {
        var t = e[ec];
        return t || (t = e[ec] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function ke(e) {
        e[$l] = !0
    }
    var tc = new Set
      , nc = {};
    function qn(e, t) {
        ul(e, t),
        ul(e + "Capture", t)
    }
    function ul(e, t) {
        for (nc[e] = t,
        e = 0; e < t.length; e++)
            tc.add(t[e])
    }
    var up = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , lc = {}
      , ac = {};
    function rp(e) {
        return Yu.call(ac, e) ? !0 : Yu.call(lc, e) ? !1 : up.test(e) ? ac[e] = !0 : (lc[e] = !0,
        !1)
    }
    function ri(e, t, n) {
        if (rp(t))
            if (n === null)
                e.removeAttribute(t);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var l = t.toLowerCase().slice(0, 5);
                    if (l !== "data-" && l !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + n)
            }
    }
    function si(e, t, n) {
        if (n === null)
            e.removeAttribute(t);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + n)
        }
    }
    function Qt(e, t, n, l) {
        if (l === null)
            e.removeAttribute(n);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(n);
                return
            }
            e.setAttributeNS(t, n, "" + l)
        }
    }
    function bt(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function ic(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function sp(e, t, n) {
        var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
        if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var i = l.get
              , r = l.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(h) {
                    n = "" + h,
                    r.call(this, h)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(h) {
                    n = "" + h
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function $u(e) {
        if (!e._valueTracker) {
            var t = ic(e) ? "checked" : "value";
            e._valueTracker = sp(e, t, "" + e[t])
        }
    }
    function uc(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , l = "";
        return e && (l = ic(e) ? e.checked ? "true" : "false" : e.value),
        e = l,
        e !== n ? (t.setValue(e),
        !0) : !1
    }
    function oi(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var op = /[\n"\\]/g;
    function Et(e) {
        return e.replace(op, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function Fu(e, t, n, l, i, r, h, y) {
        e.name = "",
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"),
        t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + bt(t)) : e.value !== "" + bt(t) && (e.value = "" + bt(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"),
        t != null ? Wu(e, h, bt(t)) : n != null ? Wu(e, h, bt(n)) : l != null && e.removeAttribute("value"),
        i == null && r != null && (e.defaultChecked = !!r),
        i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"),
        y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + bt(y) : e.removeAttribute("name")
    }
    function rc(e, t, n, l, i, r, h, y) {
        if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.type = r),
        t != null || n != null) {
            if (!(r !== "submit" && r !== "reset" || t != null)) {
                $u(e);
                return
            }
            n = n != null ? "" + bt(n) : "",
            t = t != null ? "" + bt(t) : n,
            y || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        l = l ?? i,
        l = typeof l != "function" && typeof l != "symbol" && !!l,
        e.checked = y ? e.checked : !!l,
        e.defaultChecked = !!l,
        h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h),
        $u(e)
    }
    function Wu(e, t, n) {
        t === "number" && oi(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }
    function rl(e, t, n, l) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t["$" + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty("$" + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && l && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + bt(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    l && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function sc(e, t, n) {
        if (t != null && (t = "" + bt(t),
        t !== e.value && (e.value = t),
        n == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = n != null ? "" + bt(n) : ""
    }
    function oc(e, t, n, l) {
        if (t == null) {
            if (l != null) {
                if (n != null)
                    throw Error(o(92));
                if (Ae(l)) {
                    if (1 < l.length)
                        throw Error(o(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""),
            t = n
        }
        n = bt(t),
        e.defaultValue = n,
        l = e.textContent,
        l === n && l !== "" && l !== null && (e.value = l),
        $u(e)
    }
    function sl(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var cp = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function cc(e, t, n) {
        var l = t.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || cp.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }
    function fc(e, t, n) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (e = e.style,
        n != null) {
            for (var l in n)
                !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
            for (var i in t)
                l = t[i],
                t.hasOwnProperty(i) && n[i] !== l && cc(e, i, l)
        } else
            for (var r in t)
                t.hasOwnProperty(r) && cc(e, r, t[r])
    }
    function Pu(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var fp = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , dp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ci(e) {
        return dp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    function Xt() {}
    var Iu = null;
    function er(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var ol = null
      , cl = null;
    function dc(e) {
        var t = al(e);
        if (t && (e = t.stateNode)) {
            var n = e[at] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (Fu(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                t = n.name,
                n.type === "radio" && t != null) {
                    for (n = e; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + Et("" + t) + '"][type="radio"]'),
                    t = 0; t < n.length; t++) {
                        var l = n[t];
                        if (l !== e && l.form === e.form) {
                            var i = l[at] || null;
                            if (!i)
                                throw Error(o(90));
                            Fu(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                        }
                    }
                    for (t = 0; t < n.length; t++)
                        l = n[t],
                        l.form === e.form && uc(l)
                }
                break e;
            case "textarea":
                sc(e, n.value, n.defaultValue);
                break e;
            case "select":
                t = n.value,
                t != null && rl(e, !!n.multiple, t, !1)
            }
        }
    }
    var tr = !1;
    function hc(e, t, n) {
        if (tr)
            return e(t, n);
        tr = !0;
        try {
            var l = e(t);
            return l
        } finally {
            if (tr = !1,
            (ol !== null || cl !== null) && (Wi(),
            ol && (t = ol,
            e = cl,
            cl = ol = null,
            dc(t),
            e)))
                for (t = 0; t < e.length; t++)
                    dc(e[t])
        }
    }
    function Wl(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var l = n[at] || null;
        if (l === null)
            return null;
        n = l[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (e = e.type,
            l = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !l;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != "function")
            throw Error(o(231, t, typeof n));
        return n
    }
    var Zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , nr = !1;
    if (Zt)
        try {
            var Pl = {};
            Object.defineProperty(Pl, "passive", {
                get: function() {
                    nr = !0
                }
            }),
            window.addEventListener("test", Pl, Pl),
            window.removeEventListener("test", Pl, Pl)
        } catch {
            nr = !1
        }
    var hn = null
      , lr = null
      , fi = null;
    function mc() {
        if (fi)
            return fi;
        var e, t = lr, n = t.length, l, i = "value"in hn ? hn.value : hn.textContent, r = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var h = n - e;
        for (l = 1; l <= h && t[n - l] === i[r - l]; l++)
            ;
        return fi = i.slice(e, 1 < l ? 1 - l : void 0)
    }
    function di(e) {
        var t = e.keyCode;
        return "charCode"in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function hi() {
        return !0
    }
    function gc() {
        return !1
    }
    function it(e) {
        function t(n, l, i, r, h) {
            this._reactName = n,
            this._targetInst = i,
            this.type = l,
            this.nativeEvent = r,
            this.target = h,
            this.currentTarget = null;
            for (var y in e)
                e.hasOwnProperty(y) && (n = e[y],
                this[y] = n ? n(r) : r[y]);
            return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? hi : gc,
            this.isPropagationStopped = gc,
            this
        }
        return v(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = hi)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = hi)
            },
            persist: function() {},
            isPersistent: hi
        }),
        t
    }
    var Gn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, mi = it(Gn), Il = v({}, Gn, {
        view: 0,
        detail: 0
    }), hp = it(Il), ar, ir, ea, gi = v({}, Il, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: rr,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX"in e ? e.movementX : (e !== ea && (ea && e.type === "mousemove" ? (ar = e.screenX - ea.screenX,
            ir = e.screenY - ea.screenY) : ir = ar = 0,
            ea = e),
            ar)
        },
        movementY: function(e) {
            return "movementY"in e ? e.movementY : ir
        }
    }), pc = it(gi), mp = v({}, gi, {
        dataTransfer: 0
    }), gp = it(mp), pp = v({}, Il, {
        relatedTarget: 0
    }), ur = it(pp), yp = v({}, Gn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), vp = it(yp), xp = v({}, Gn, {
        clipboardData: function(e) {
            return "clipboardData"in e ? e.clipboardData : window.clipboardData
        }
    }), Sp = it(xp), bp = v({}, Gn, {
        data: 0
    }), yc = it(bp), Ep = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, _p = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, wp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function Ap(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = wp[e]) ? !!t[e] : !1
    }
    function rr() {
        return Ap
    }
    var Cp = v({}, Il, {
        key: function(e) {
            if (e.key) {
                var t = Ep[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = di(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? _p[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: rr,
        charCode: function(e) {
            return e.type === "keypress" ? di(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , Op = it(Cp)
      , Tp = v({}, gi, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , vc = it(Tp)
      , Rp = v({}, Il, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: rr
    })
      , Np = it(Rp)
      , Mp = v({}, Gn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , zp = it(Mp)
      , Dp = v({}, gi, {
        deltaX: function(e) {
            return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , Lp = it(Dp)
      , jp = v({}, Gn, {
        newState: 0,
        oldState: 0
    })
      , Up = it(jp)
      , Bp = [9, 13, 27, 32]
      , sr = Zt && "CompositionEvent"in window
      , ta = null;
    Zt && "documentMode"in document && (ta = document.documentMode);
    var Hp = Zt && "TextEvent"in window && !ta
      , xc = Zt && (!sr || ta && 8 < ta && 11 >= ta)
      , Sc = " "
      , bc = !1;
    function Ec(e, t) {
        switch (e) {
        case "keyup":
            return Bp.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function _c(e) {
        return e = e.detail,
        typeof e == "object" && "data"in e ? e.data : null
    }
    var fl = !1;
    function qp(e, t) {
        switch (e) {
        case "compositionend":
            return _c(t);
        case "keypress":
            return t.which !== 32 ? null : (bc = !0,
            Sc);
        case "textInput":
            return e = t.data,
            e === Sc && bc ? null : e;
        default:
            return null
        }
    }
    function Gp(e, t) {
        if (fl)
            return e === "compositionend" || !sr && Ec(e, t) ? (e = mc(),
            fi = lr = hn = null,
            fl = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return xc && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var Yp = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function wc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!Yp[e.type] : t === "textarea"
    }
    function Ac(e, t, n, l) {
        ol ? cl ? cl.push(l) : cl = [l] : ol = l,
        t = au(t, "onChange"),
        0 < t.length && (n = new mi("onChange","change",null,n,l),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var na = null
      , la = null;
    function Vp(e) {
        sh(e, 0)
    }
    function pi(e) {
        var t = Fl(e);
        if (uc(t))
            return e
    }
    function Cc(e, t) {
        if (e === "change")
            return t
    }
    var Oc = !1;
    if (Zt) {
        var or;
        if (Zt) {
            var cr = "oninput"in document;
            if (!cr) {
                var Tc = document.createElement("div");
                Tc.setAttribute("oninput", "return;"),
                cr = typeof Tc.oninput == "function"
            }
            or = cr
        } else
            or = !1;
        Oc = or && (!document.documentMode || 9 < document.documentMode)
    }
    function Rc() {
        na && (na.detachEvent("onpropertychange", Nc),
        la = na = null)
    }
    function Nc(e) {
        if (e.propertyName === "value" && pi(la)) {
            var t = [];
            Ac(t, la, e, er(e)),
            hc(Vp, t)
        }
    }
    function Qp(e, t, n) {
        e === "focusin" ? (Rc(),
        na = t,
        la = n,
        na.attachEvent("onpropertychange", Nc)) : e === "focusout" && Rc()
    }
    function Xp(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return pi(la)
    }
    function Zp(e, t) {
        if (e === "click")
            return pi(t)
    }
    function kp(e, t) {
        if (e === "input" || e === "change")
            return pi(t)
    }
    function Kp(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var mt = typeof Object.is == "function" ? Object.is : Kp;
    function aa(e, t) {
        if (mt(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var n = Object.keys(e)
          , l = Object.keys(t);
        if (n.length !== l.length)
            return !1;
        for (l = 0; l < n.length; l++) {
            var i = n[l];
            if (!Yu.call(t, i) || !mt(e[i], t[i]))
                return !1
        }
        return !0
    }
    function Mc(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function zc(e, t) {
        var n = Mc(e);
        e = 0;
        for (var l; n; ) {
            if (n.nodeType === 3) {
                if (l = e + n.textContent.length,
                e <= t && l >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = l
            }
            e: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Mc(n)
        }
    }
    function Dc(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Dc(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function Lc(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = oi(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = oi(e.document)
        }
        return t
    }
    function fr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var Jp = Zt && "documentMode"in document && 11 >= document.documentMode
      , dl = null
      , dr = null
      , ia = null
      , hr = !1;
    function jc(e, t, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        hr || dl == null || dl !== oi(l) || (l = dl,
        "selectionStart"in l && fr(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        ia && aa(ia, l) || (ia = l,
        l = au(dr, "onSelect"),
        0 < l.length && (t = new mi("onSelect","select",null,t,n),
        e.push({
            event: t,
            listeners: l
        }),
        t.target = dl)))
    }
    function Yn(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
    }
    var hl = {
        animationend: Yn("Animation", "AnimationEnd"),
        animationiteration: Yn("Animation", "AnimationIteration"),
        animationstart: Yn("Animation", "AnimationStart"),
        transitionrun: Yn("Transition", "TransitionRun"),
        transitionstart: Yn("Transition", "TransitionStart"),
        transitioncancel: Yn("Transition", "TransitionCancel"),
        transitionend: Yn("Transition", "TransitionEnd")
    }
      , mr = {}
      , Uc = {};
    Zt && (Uc = document.createElement("div").style,
    "AnimationEvent"in window || (delete hl.animationend.animation,
    delete hl.animationiteration.animation,
    delete hl.animationstart.animation),
    "TransitionEvent"in window || delete hl.transitionend.transition);
    function Vn(e) {
        if (mr[e])
            return mr[e];
        if (!hl[e])
            return e;
        var t = hl[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Uc)
                return mr[e] = t[n];
        return e
    }
    var Bc = Vn("animationend")
      , Hc = Vn("animationiteration")
      , qc = Vn("animationstart")
      , $p = Vn("transitionrun")
      , Fp = Vn("transitionstart")
      , Wp = Vn("transitioncancel")
      , Gc = Vn("transitionend")
      , Yc = new Map
      , gr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    gr.push("scrollEnd");
    function zt(e, t) {
        Yc.set(e, t),
        qn(t, [e])
    }
    var yi = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
      , _t = []
      , ml = 0
      , pr = 0;
    function vi() {
        for (var e = ml, t = pr = ml = 0; t < e; ) {
            var n = _t[t];
            _t[t++] = null;
            var l = _t[t];
            _t[t++] = null;
            var i = _t[t];
            _t[t++] = null;
            var r = _t[t];
            if (_t[t++] = null,
            l !== null && i !== null) {
                var h = l.pending;
                h === null ? i.next = i : (i.next = h.next,
                h.next = i),
                l.pending = i
            }
            r !== 0 && Vc(n, i, r)
        }
    }
    function xi(e, t, n, l) {
        _t[ml++] = e,
        _t[ml++] = t,
        _t[ml++] = n,
        _t[ml++] = l,
        pr |= l,
        e.lanes |= l,
        e = e.alternate,
        e !== null && (e.lanes |= l)
    }
    function yr(e, t, n, l) {
        return xi(e, t, n, l),
        Si(e)
    }
    function Qn(e, t) {
        return xi(e, null, null, t),
        Si(e)
    }
    function Vc(e, t, n) {
        e.lanes |= n;
        var l = e.alternate;
        l !== null && (l.lanes |= n);
        for (var i = !1, r = e.return; r !== null; )
            r.childLanes |= n,
            l = r.alternate,
            l !== null && (l.childLanes |= n),
            r.tag === 22 && (e = r.stateNode,
            e === null || e._visibility & 1 || (i = !0)),
            e = r,
            r = r.return;
        return e.tag === 3 ? (r = e.stateNode,
        i && t !== null && (i = 31 - ht(n),
        e = r.hiddenUpdates,
        l = e[i],
        l === null ? e[i] = [t] : l.push(t),
        t.lane = n | 536870912),
        r) : null
    }
    function Si(e) {
        if (50 < Oa)
            throw Oa = 0,
            Cs = null,
            Error(o(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var gl = {};
    function Pp(e, t, n, l) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function gt(e, t, n, l) {
        return new Pp(e,t,n,l)
    }
    function vr(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function kt(e, t) {
        var n = e.alternate;
        return n === null ? (n = gt(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 65011712,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n.refCleanup = e.refCleanup,
        n
    }
    function Qc(e, t) {
        e.flags &= 65011714;
        var n = e.alternate;
        return n === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = n.childLanes,
        e.lanes = n.lanes,
        e.child = n.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = n.memoizedProps,
        e.memoizedState = n.memoizedState,
        e.updateQueue = n.updateQueue,
        e.type = n.type,
        t = n.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function bi(e, t, n, l, i, r) {
        var h = 0;
        if (l = e,
        typeof e == "function")
            vr(e) && (h = 1);
        else if (typeof e == "string")
            h = ly(e, n, $.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case Ee:
                return e = gt(31, n, t, i),
                e.elementType = Ee,
                e.lanes = r,
                e;
            case O:
                return Xn(n.children, i, r, t);
            case w:
                h = 8,
                i |= 24;
                break;
            case D:
                return e = gt(12, n, t, i | 2),
                e.elementType = D,
                e.lanes = r,
                e;
            case W:
                return e = gt(13, n, t, i),
                e.elementType = W,
                e.lanes = r,
                e;
            case oe:
                return e = gt(19, n, t, i),
                e.elementType = oe,
                e.lanes = r,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case V:
                        h = 10;
                        break e;
                    case U:
                        h = 9;
                        break e;
                    case J:
                        h = 11;
                        break e;
                    case P:
                        h = 14;
                        break e;
                    case pe:
                        h = 16,
                        l = null;
                        break e
                    }
                h = 29,
                n = Error(o(130, e === null ? "null" : typeof e, "")),
                l = null
            }
        return t = gt(h, n, t, i),
        t.elementType = e,
        t.type = l,
        t.lanes = r,
        t
    }
    function Xn(e, t, n, l) {
        return e = gt(7, e, l, t),
        e.lanes = n,
        e
    }
    function xr(e, t, n) {
        return e = gt(6, e, null, t),
        e.lanes = n,
        e
    }
    function Xc(e) {
        var t = gt(18, null, null, 0);
        return t.stateNode = e,
        t
    }
    function Sr(e, t, n) {
        return t = gt(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var Zc = new WeakMap;
    function wt(e, t) {
        if (typeof e == "object" && e !== null) {
            var n = Zc.get(e);
            return n !== void 0 ? n : (t = {
                value: e,
                source: t,
                stack: Xo(t)
            },
            Zc.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: Xo(t)
        }
    }
    var pl = []
      , yl = 0
      , Ei = null
      , ua = 0
      , At = []
      , Ct = 0
      , mn = null
      , Ut = 1
      , Bt = "";
    function Kt(e, t) {
        pl[yl++] = ua,
        pl[yl++] = Ei,
        Ei = e,
        ua = t
    }
    function kc(e, t, n) {
        At[Ct++] = Ut,
        At[Ct++] = Bt,
        At[Ct++] = mn,
        mn = e;
        var l = Ut;
        e = Bt;
        var i = 32 - ht(l) - 1;
        l &= ~(1 << i),
        n += 1;
        var r = 32 - ht(t) + i;
        if (30 < r) {
            var h = i - i % 5;
            r = (l & (1 << h) - 1).toString(32),
            l >>= h,
            i -= h,
            Ut = 1 << 32 - ht(t) + i | n << i | l,
            Bt = r + e
        } else
            Ut = 1 << r | n << i | l,
            Bt = e
    }
    function br(e) {
        e.return !== null && (Kt(e, 1),
        kc(e, 1, 0))
    }
    function Er(e) {
        for (; e === Ei; )
            Ei = pl[--yl],
            pl[yl] = null,
            ua = pl[--yl],
            pl[yl] = null;
        for (; e === mn; )
            mn = At[--Ct],
            At[Ct] = null,
            Bt = At[--Ct],
            At[Ct] = null,
            Ut = At[--Ct],
            At[Ct] = null
    }
    function Kc(e, t) {
        At[Ct++] = Ut,
        At[Ct++] = Bt,
        At[Ct++] = mn,
        Ut = t.id,
        Bt = t.overflow,
        mn = e
    }
    var Fe = null
      , ze = null
      , ye = !1
      , gn = null
      , Ot = !1
      , _r = Error(o(519));
    function pn(e) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw ra(wt(t, e)),
        _r
    }
    function Jc(e) {
        var t = e.stateNode
          , n = e.type
          , l = e.memoizedProps;
        switch (t[$e] = e,
        t[at] = l,
        n) {
        case "dialog":
            he("cancel", t),
            he("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            he("load", t);
            break;
        case "video":
        case "audio":
            for (n = 0; n < Ra.length; n++)
                he(Ra[n], t);
            break;
        case "source":
            he("error", t);
            break;
        case "img":
        case "image":
        case "link":
            he("error", t),
            he("load", t);
            break;
        case "details":
            he("toggle", t);
            break;
        case "input":
            he("invalid", t),
            rc(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
            break;
        case "select":
            he("invalid", t);
            break;
        case "textarea":
            he("invalid", t),
            oc(t, l.value, l.defaultValue, l.children)
        }
        n = l.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || dh(t.textContent, n) ? (l.popover != null && (he("beforetoggle", t),
        he("toggle", t)),
        l.onScroll != null && he("scroll", t),
        l.onScrollEnd != null && he("scrollend", t),
        l.onClick != null && (t.onclick = Xt),
        t = !0) : t = !1,
        t || pn(e, !0)
    }
    function $c(e) {
        for (Fe = e.return; Fe; )
            switch (Fe.tag) {
            case 5:
            case 31:
            case 13:
                Ot = !1;
                return;
            case 27:
            case 3:
                Ot = !0;
                return;
            default:
                Fe = Fe.return
            }
    }
    function vl(e) {
        if (e !== Fe)
            return !1;
        if (!ye)
            return $c(e),
            ye = !0,
            !1;
        var t = e.tag, n;
        if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type,
        n = !(n !== "form" && n !== "button") || Ys(e.type, e.memoizedProps)),
        n = !n),
        n && ze && pn(e),
        $c(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            ze = bh(e)
        } else if (t === 31) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            ze = bh(e)
        } else
            t === 27 ? (t = ze,
            Nn(e.type) ? (e = ks,
            ks = null,
            ze = e) : ze = t) : ze = Fe ? Rt(e.stateNode.nextSibling) : null;
        return !0
    }
    function Zn() {
        ze = Fe = null,
        ye = !1
    }
    function wr() {
        var e = gn;
        return e !== null && (ot === null ? ot = e : ot.push.apply(ot, e),
        gn = null),
        e
    }
    function ra(e) {
        gn === null ? gn = [e] : gn.push(e)
    }
    var Ar = A(null)
      , kn = null
      , Jt = null;
    function yn(e, t, n) {
        k(Ar, t._currentValue),
        t._currentValue = n
    }
    function $t(e) {
        e._currentValue = Ar.current,
        q(Ar)
    }
    function Cr(e, t, n) {
        for (; e !== null; ) {
            var l = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
            e === n)
                break;
            e = e.return
        }
    }
    function Or(e, t, n, l) {
        var i = e.child;
        for (i !== null && (i.return = e); i !== null; ) {
            var r = i.dependencies;
            if (r !== null) {
                var h = i.child;
                r = r.firstContext;
                e: for (; r !== null; ) {
                    var y = r;
                    r = i;
                    for (var _ = 0; _ < t.length; _++)
                        if (y.context === t[_]) {
                            r.lanes |= n,
                            y = r.alternate,
                            y !== null && (y.lanes |= n),
                            Cr(r.return, n, e),
                            l || (h = null);
                            break e
                        }
                    r = y.next
                }
            } else if (i.tag === 18) {
                if (h = i.return,
                h === null)
                    throw Error(o(341));
                h.lanes |= n,
                r = h.alternate,
                r !== null && (r.lanes |= n),
                Cr(h, n, e),
                h = null
            } else
                h = i.child;
            if (h !== null)
                h.return = i;
            else
                for (h = i; h !== null; ) {
                    if (h === e) {
                        h = null;
                        break
                    }
                    if (i = h.sibling,
                    i !== null) {
                        i.return = h.return,
                        h = i;
                        break
                    }
                    h = h.return
                }
            i = h
        }
    }
    function xl(e, t, n, l) {
        e = null;
        for (var i = t, r = !1; i !== null; ) {
            if (!r) {
                if ((i.flags & 524288) !== 0)
                    r = !0;
                else if ((i.flags & 262144) !== 0)
                    break
            }
            if (i.tag === 10) {
                var h = i.alternate;
                if (h === null)
                    throw Error(o(387));
                if (h = h.memoizedProps,
                h !== null) {
                    var y = i.type;
                    mt(i.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y])
                }
            } else if (i === we.current) {
                if (h = i.alternate,
                h === null)
                    throw Error(o(387));
                h.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(La) : e = [La])
            }
            i = i.return
        }
        e !== null && Or(t, e, n, l),
        t.flags |= 262144
    }
    function _i(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!mt(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function Kn(e) {
        kn = e,
        Jt = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function We(e) {
        return Fc(kn, e)
    }
    function wi(e, t) {
        return kn === null && Kn(e),
        Fc(e, t)
    }
    function Fc(e, t) {
        var n = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: n,
            next: null
        },
        Jt === null) {
            if (e === null)
                throw Error(o(308));
            Jt = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            Jt = Jt.next = t;
        return n
    }
    var Ip = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
                e.push(l)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(n) {
                return n()
            })
        }
    }
      , e0 = u.unstable_scheduleCallback
      , t0 = u.unstable_NormalPriority
      , Ge = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Tr() {
        return {
            controller: new Ip,
            data: new Map,
            refCount: 0
        }
    }
    function sa(e) {
        e.refCount--,
        e.refCount === 0 && e0(t0, function() {
            e.controller.abort()
        })
    }
    var oa = null
      , Rr = 0
      , Sl = 0
      , bl = null;
    function n0(e, t) {
        if (oa === null) {
            var n = oa = [];
            Rr = 0,
            Sl = zs(),
            bl = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return Rr++,
        t.then(Wc, Wc),
        t
    }
    function Wc() {
        if (--Rr === 0 && oa !== null) {
            bl !== null && (bl.status = "fulfilled");
            var e = oa;
            oa = null,
            Sl = 0,
            bl = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function l0(e, t) {
        var n = []
          , l = {
            status: "pending",
            value: null,
            reason: null,
            then: function(i) {
                n.push(i)
            }
        };
        return e.then(function() {
            l.status = "fulfilled",
            l.value = t;
            for (var i = 0; i < n.length; i++)
                (0,
                n[i])(t)
        }, function(i) {
            for (l.status = "rejected",
            l.reason = i,
            i = 0; i < n.length; i++)
                (0,
                n[i])(void 0)
        }),
        l
    }
    var Pc = j.S;
    j.S = function(e, t) {
        Ud = ft(),
        typeof t == "object" && t !== null && typeof t.then == "function" && n0(e, t),
        Pc !== null && Pc(e, t)
    }
    ;
    var Jn = A(null);
    function Nr() {
        var e = Jn.current;
        return e !== null ? e : Me.pooledCache
    }
    function Ai(e, t) {
        t === null ? k(Jn, Jn.current) : k(Jn, t.pool)
    }
    function Ic() {
        var e = Nr();
        return e === null ? null : {
            parent: Ge._currentValue,
            pool: e
        }
    }
    var El = Error(o(460))
      , Mr = Error(o(474))
      , Ci = Error(o(542))
      , Oi = {
        then: function() {}
    };
    function ef(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function tf(e, t, n) {
        switch (n = e[n],
        n === void 0 ? e.push(t) : n !== t && (t.then(Xt, Xt),
        t = n),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            lf(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(Xt, Xt);
            else {
                if (e = Me,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(o(482));
                e = t,
                e.status = "pending",
                e.then(function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "fulfilled",
                        i.value = l
                    }
                }, function(l) {
                    if (t.status === "pending") {
                        var i = t;
                        i.status = "rejected",
                        i.reason = l
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                lf(e),
                e
            }
            throw Fn = t,
            El
        }
    }
    function $n(e) {
        try {
            var t = e._init;
            return t(e._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Fn = n,
            El) : n
        }
    }
    var Fn = null;
    function nf() {
        if (Fn === null)
            throw Error(o(459));
        var e = Fn;
        return Fn = null,
        e
    }
    function lf(e) {
        if (e === El || e === Ci)
            throw Error(o(483))
    }
    var _l = null
      , ca = 0;
    function Ti(e) {
        var t = ca;
        return ca += 1,
        _l === null && (_l = []),
        tf(_l, e, t)
    }
    function fa(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function Ri(e, t) {
        throw t.$$typeof === b ? Error(o(525)) : (e = Object.prototype.toString.call(t),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function af(e) {
        function t(R, C) {
            if (e) {
                var N = R.deletions;
                N === null ? (R.deletions = [C],
                R.flags |= 16) : N.push(C)
            }
        }
        function n(R, C) {
            if (!e)
                return null;
            for (; C !== null; )
                t(R, C),
                C = C.sibling;
            return null
        }
        function l(R) {
            for (var C = new Map; R !== null; )
                R.key !== null ? C.set(R.key, R) : C.set(R.index, R),
                R = R.sibling;
            return C
        }
        function i(R, C) {
            return R = kt(R, C),
            R.index = 0,
            R.sibling = null,
            R
        }
        function r(R, C, N) {
            return R.index = N,
            e ? (N = R.alternate,
            N !== null ? (N = N.index,
            N < C ? (R.flags |= 67108866,
            C) : N) : (R.flags |= 67108866,
            C)) : (R.flags |= 1048576,
            C)
        }
        function h(R) {
            return e && R.alternate === null && (R.flags |= 67108866),
            R
        }
        function y(R, C, N, G) {
            return C === null || C.tag !== 6 ? (C = xr(N, R.mode, G),
            C.return = R,
            C) : (C = i(C, N),
            C.return = R,
            C)
        }
        function _(R, C, N, G) {
            var ee = N.type;
            return ee === O ? B(R, C, N.props.children, G, N.key) : C !== null && (C.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === C.type) ? (C = i(C, N.props),
            fa(C, N),
            C.return = R,
            C) : (C = bi(N.type, N.key, N.props, null, R.mode, G),
            fa(C, N),
            C.return = R,
            C)
        }
        function M(R, C, N, G) {
            return C === null || C.tag !== 4 || C.stateNode.containerInfo !== N.containerInfo || C.stateNode.implementation !== N.implementation ? (C = Sr(N, R.mode, G),
            C.return = R,
            C) : (C = i(C, N.children || []),
            C.return = R,
            C)
        }
        function B(R, C, N, G, ee) {
            return C === null || C.tag !== 7 ? (C = Xn(N, R.mode, G, ee),
            C.return = R,
            C) : (C = i(C, N),
            C.return = R,
            C)
        }
        function Y(R, C, N) {
            if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
                return C = xr("" + C, R.mode, N),
                C.return = R,
                C;
            if (typeof C == "object" && C !== null) {
                switch (C.$$typeof) {
                case S:
                    return N = bi(C.type, C.key, C.props, null, R.mode, N),
                    fa(N, C),
                    N.return = R,
                    N;
                case E:
                    return C = Sr(C, R.mode, N),
                    C.return = R,
                    C;
                case pe:
                    return C = $n(C),
                    Y(R, C, N)
                }
                if (Ae(C) || K(C))
                    return C = Xn(C, R.mode, N, null),
                    C.return = R,
                    C;
                if (typeof C.then == "function")
                    return Y(R, Ti(C), N);
                if (C.$$typeof === V)
                    return Y(R, wi(R, C), N);
                Ri(R, C)
            }
            return null
        }
        function z(R, C, N, G) {
            var ee = C !== null ? C.key : null;
            if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
                return ee !== null ? null : y(R, C, "" + N, G);
            if (typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case S:
                    return N.key === ee ? _(R, C, N, G) : null;
                case E:
                    return N.key === ee ? M(R, C, N, G) : null;
                case pe:
                    return N = $n(N),
                    z(R, C, N, G)
                }
                if (Ae(N) || K(N))
                    return ee !== null ? null : B(R, C, N, G, null);
                if (typeof N.then == "function")
                    return z(R, C, Ti(N), G);
                if (N.$$typeof === V)
                    return z(R, C, wi(R, N), G);
                Ri(R, N)
            }
            return null
        }
        function L(R, C, N, G, ee) {
            if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
                return R = R.get(N) || null,
                y(C, R, "" + G, ee);
            if (typeof G == "object" && G !== null) {
                switch (G.$$typeof) {
                case S:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    _(C, R, G, ee);
                case E:
                    return R = R.get(G.key === null ? N : G.key) || null,
                    M(C, R, G, ee);
                case pe:
                    return G = $n(G),
                    L(R, C, N, G, ee)
                }
                if (Ae(G) || K(G))
                    return R = R.get(N) || null,
                    B(C, R, G, ee, null);
                if (typeof G.then == "function")
                    return L(R, C, N, Ti(G), ee);
                if (G.$$typeof === V)
                    return L(R, C, N, wi(C, G), ee);
                Ri(C, G)
            }
            return null
        }
        function F(R, C, N, G) {
            for (var ee = null, xe = null, I = C, se = C = 0, ge = null; I !== null && se < N.length; se++) {
                I.index > se ? (ge = I,
                I = null) : ge = I.sibling;
                var Se = z(R, I, N[se], G);
                if (Se === null) {
                    I === null && (I = ge);
                    break
                }
                e && I && Se.alternate === null && t(R, I),
                C = r(Se, C, se),
                xe === null ? ee = Se : xe.sibling = Se,
                xe = Se,
                I = ge
            }
            if (se === N.length)
                return n(R, I),
                ye && Kt(R, se),
                ee;
            if (I === null) {
                for (; se < N.length; se++)
                    I = Y(R, N[se], G),
                    I !== null && (C = r(I, C, se),
                    xe === null ? ee = I : xe.sibling = I,
                    xe = I);
                return ye && Kt(R, se),
                ee
            }
            for (I = l(I); se < N.length; se++)
                ge = L(I, R, se, N[se], G),
                ge !== null && (e && ge.alternate !== null && I.delete(ge.key === null ? se : ge.key),
                C = r(ge, C, se),
                xe === null ? ee = ge : xe.sibling = ge,
                xe = ge);
            return e && I.forEach(function(jn) {
                return t(R, jn)
            }),
            ye && Kt(R, se),
            ee
        }
        function ne(R, C, N, G) {
            if (N == null)
                throw Error(o(151));
            for (var ee = null, xe = null, I = C, se = C = 0, ge = null, Se = N.next(); I !== null && !Se.done; se++,
            Se = N.next()) {
                I.index > se ? (ge = I,
                I = null) : ge = I.sibling;
                var jn = z(R, I, Se.value, G);
                if (jn === null) {
                    I === null && (I = ge);
                    break
                }
                e && I && jn.alternate === null && t(R, I),
                C = r(jn, C, se),
                xe === null ? ee = jn : xe.sibling = jn,
                xe = jn,
                I = ge
            }
            if (Se.done)
                return n(R, I),
                ye && Kt(R, se),
                ee;
            if (I === null) {
                for (; !Se.done; se++,
                Se = N.next())
                    Se = Y(R, Se.value, G),
                    Se !== null && (C = r(Se, C, se),
                    xe === null ? ee = Se : xe.sibling = Se,
                    xe = Se);
                return ye && Kt(R, se),
                ee
            }
            for (I = l(I); !Se.done; se++,
            Se = N.next())
                Se = L(I, R, se, Se.value, G),
                Se !== null && (e && Se.alternate !== null && I.delete(Se.key === null ? se : Se.key),
                C = r(Se, C, se),
                xe === null ? ee = Se : xe.sibling = Se,
                xe = Se);
            return e && I.forEach(function(my) {
                return t(R, my)
            }),
            ye && Kt(R, se),
            ee
        }
        function Ne(R, C, N, G) {
            if (typeof N == "object" && N !== null && N.type === O && N.key === null && (N = N.props.children),
            typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                case S:
                    e: {
                        for (var ee = N.key; C !== null; ) {
                            if (C.key === ee) {
                                if (ee = N.type,
                                ee === O) {
                                    if (C.tag === 7) {
                                        n(R, C.sibling),
                                        G = i(C, N.props.children),
                                        G.return = R,
                                        R = G;
                                        break e
                                    }
                                } else if (C.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === pe && $n(ee) === C.type) {
                                    n(R, C.sibling),
                                    G = i(C, N.props),
                                    fa(G, N),
                                    G.return = R,
                                    R = G;
                                    break e
                                }
                                n(R, C);
                                break
                            } else
                                t(R, C);
                            C = C.sibling
                        }
                        N.type === O ? (G = Xn(N.props.children, R.mode, G, N.key),
                        G.return = R,
                        R = G) : (G = bi(N.type, N.key, N.props, null, R.mode, G),
                        fa(G, N),
                        G.return = R,
                        R = G)
                    }
                    return h(R);
                case E:
                    e: {
                        for (ee = N.key; C !== null; ) {
                            if (C.key === ee)
                                if (C.tag === 4 && C.stateNode.containerInfo === N.containerInfo && C.stateNode.implementation === N.implementation) {
                                    n(R, C.sibling),
                                    G = i(C, N.children || []),
                                    G.return = R,
                                    R = G;
                                    break e
                                } else {
                                    n(R, C);
                                    break
                                }
                            else
                                t(R, C);
                            C = C.sibling
                        }
                        G = Sr(N, R.mode, G),
                        G.return = R,
                        R = G
                    }
                    return h(R);
                case pe:
                    return N = $n(N),
                    Ne(R, C, N, G)
                }
                if (Ae(N))
                    return F(R, C, N, G);
                if (K(N)) {
                    if (ee = K(N),
                    typeof ee != "function")
                        throw Error(o(150));
                    return N = ee.call(N),
                    ne(R, C, N, G)
                }
                if (typeof N.then == "function")
                    return Ne(R, C, Ti(N), G);
                if (N.$$typeof === V)
                    return Ne(R, C, wi(R, N), G);
                Ri(R, N)
            }
            return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N,
            C !== null && C.tag === 6 ? (n(R, C.sibling),
            G = i(C, N),
            G.return = R,
            R = G) : (n(R, C),
            G = xr(N, R.mode, G),
            G.return = R,
            R = G),
            h(R)) : n(R, C)
        }
        return function(R, C, N, G) {
            try {
                ca = 0;
                var ee = Ne(R, C, N, G);
                return _l = null,
                ee
            } catch (I) {
                if (I === El || I === Ci)
                    throw I;
                var xe = gt(29, I, null, R.mode);
                return xe.lanes = G,
                xe.return = R,
                xe
            }
        }
    }
    var Wn = af(!0)
      , uf = af(!1)
      , vn = !1;
    function zr(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Dr(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function xn(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function Sn(e, t, n) {
        var l = e.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (be & 2) !== 0) {
            var i = l.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            l.pending = t,
            t = Si(e),
            Vc(e, null, n),
            t
        }
        return xi(e, l, t, n),
        Si(e)
    }
    function da(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (n & 4194048) !== 0)) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    function Lr(e, t) {
        var n = e.updateQueue
          , l = e.alternate;
        if (l !== null && (l = l.updateQueue,
        n === l)) {
            var i = null
              , r = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var h = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    r === null ? i = r = h : r = r.next = h,
                    n = n.next
                } while (n !== null);
                r === null ? i = r = t : r = r.next = t
            } else
                i = r = t;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: r,
                shared: l.shared,
                callbacks: l.callbacks
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    var jr = !1;
    function ha() {
        if (jr) {
            var e = bl;
            if (e !== null)
                throw e
        }
    }
    function ma(e, t, n, l) {
        jr = !1;
        var i = e.updateQueue;
        vn = !1;
        var r = i.firstBaseUpdate
          , h = i.lastBaseUpdate
          , y = i.shared.pending;
        if (y !== null) {
            i.shared.pending = null;
            var _ = y
              , M = _.next;
            _.next = null,
            h === null ? r = M : h.next = M,
            h = _;
            var B = e.alternate;
            B !== null && (B = B.updateQueue,
            y = B.lastBaseUpdate,
            y !== h && (y === null ? B.firstBaseUpdate = M : y.next = M,
            B.lastBaseUpdate = _))
        }
        if (r !== null) {
            var Y = i.baseState;
            h = 0,
            B = M = _ = null,
            y = r;
            do {
                var z = y.lane & -536870913
                  , L = z !== y.lane;
                if (L ? (me & z) === z : (l & z) === z) {
                    z !== 0 && z === Sl && (jr = !0),
                    B !== null && (B = B.next = {
                        lane: 0,
                        tag: y.tag,
                        payload: y.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var F = e
                          , ne = y;
                        z = t;
                        var Ne = n;
                        switch (ne.tag) {
                        case 1:
                            if (F = ne.payload,
                            typeof F == "function") {
                                Y = F.call(Ne, Y, z);
                                break e
                            }
                            Y = F;
                            break e;
                        case 3:
                            F.flags = F.flags & -65537 | 128;
                        case 0:
                            if (F = ne.payload,
                            z = typeof F == "function" ? F.call(Ne, Y, z) : F,
                            z == null)
                                break e;
                            Y = v({}, Y, z);
                            break e;
                        case 2:
                            vn = !0
                        }
                    }
                    z = y.callback,
                    z !== null && (e.flags |= 64,
                    L && (e.flags |= 8192),
                    L = i.callbacks,
                    L === null ? i.callbacks = [z] : L.push(z))
                } else
                    L = {
                        lane: z,
                        tag: y.tag,
                        payload: y.payload,
                        callback: y.callback,
                        next: null
                    },
                    B === null ? (M = B = L,
                    _ = Y) : B = B.next = L,
                    h |= z;
                if (y = y.next,
                y === null) {
                    if (y = i.shared.pending,
                    y === null)
                        break;
                    L = y,
                    y = L.next,
                    L.next = null,
                    i.lastBaseUpdate = L,
                    i.shared.pending = null
                }
            } while (!0);
            B === null && (_ = Y),
            i.baseState = _,
            i.firstBaseUpdate = M,
            i.lastBaseUpdate = B,
            r === null && (i.shared.lanes = 0),
            An |= h,
            e.lanes = h,
            e.memoizedState = Y
        }
    }
    function rf(e, t) {
        if (typeof e != "function")
            throw Error(o(191, e));
        e.call(t)
    }
    function sf(e, t) {
        var n = e.callbacks;
        if (n !== null)
            for (e.callbacks = null,
            e = 0; e < n.length; e++)
                rf(n[e], t)
    }
    var wl = A(null)
      , Ni = A(0);
    function of(e, t) {
        e = an,
        k(Ni, e),
        k(wl, t),
        an = e | t.baseLanes
    }
    function Ur() {
        k(Ni, an),
        k(wl, wl.current)
    }
    function Br() {
        an = Ni.current,
        q(wl),
        q(Ni)
    }
    var pt = A(null)
      , Tt = null;
    function bn(e) {
        var t = e.alternate;
        k(He, He.current & 1),
        k(pt, e),
        Tt === null && (t === null || wl.current !== null || t.memoizedState !== null) && (Tt = e)
    }
    function Hr(e) {
        k(He, He.current),
        k(pt, e),
        Tt === null && (Tt = e)
    }
    function cf(e) {
        e.tag === 22 ? (k(He, He.current),
        k(pt, e),
        Tt === null && (Tt = e)) : En()
    }
    function En() {
        k(He, He.current),
        k(pt, pt.current)
    }
    function yt(e) {
        q(pt),
        Tt === e && (Tt = null),
        q(He)
    }
    var He = A(0);
    function Mi(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || Xs(n) || Zs(n)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Ft = 0
      , re = null
      , Te = null
      , Ye = null
      , zi = !1
      , Al = !1
      , Pn = !1
      , Di = 0
      , ga = 0
      , Cl = null
      , a0 = 0;
    function je() {
        throw Error(o(321))
    }
    function qr(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!mt(e[n], t[n]))
                return !1;
        return !0
    }
    function Gr(e, t, n, l, i, r) {
        return Ft = r,
        re = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        j.H = e === null || e.memoizedState === null ? Kf : ts,
        Pn = !1,
        r = n(l, i),
        Pn = !1,
        Al && (r = df(t, n, l, i)),
        ff(e),
        r
    }
    function ff(e) {
        j.H = va;
        var t = Te !== null && Te.next !== null;
        if (Ft = 0,
        Ye = Te = re = null,
        zi = !1,
        ga = 0,
        Cl = null,
        t)
            throw Error(o(300));
        e === null || Ve || (e = e.dependencies,
        e !== null && _i(e) && (Ve = !0))
    }
    function df(e, t, n, l) {
        re = e;
        var i = 0;
        do {
            if (Al && (Cl = null),
            ga = 0,
            Al = !1,
            25 <= i)
                throw Error(o(301));
            if (i += 1,
            Ye = Te = null,
            e.updateQueue != null) {
                var r = e.updateQueue;
                r.lastEffect = null,
                r.events = null,
                r.stores = null,
                r.memoCache != null && (r.memoCache.index = 0)
            }
            j.H = Jf,
            r = t(n, l)
        } while (Al);
        return r
    }
    function i0() {
        var e = j.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? pa(t) : t,
        e = e.useState()[0],
        (Te !== null ? Te.memoizedState : null) !== e && (re.flags |= 1024),
        t
    }
    function Yr() {
        var e = Di !== 0;
        return Di = 0,
        e
    }
    function Vr(e, t, n) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~n
    }
    function Qr(e) {
        if (zi) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            zi = !1
        }
        Ft = 0,
        Ye = Te = re = null,
        Al = !1,
        ga = Di = 0,
        Cl = null
    }
    function lt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e,
        Ye
    }
    function qe() {
        if (Te === null) {
            var e = re.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = Te.next;
        var t = Ye === null ? re.memoizedState : Ye.next;
        if (t !== null)
            Ye = t,
            Te = e;
        else {
            if (e === null)
                throw re.alternate === null ? Error(o(467)) : Error(o(310));
            Te = e,
            e = {
                memoizedState: Te.memoizedState,
                baseState: Te.baseState,
                baseQueue: Te.baseQueue,
                queue: Te.queue,
                next: null
            },
            Ye === null ? re.memoizedState = Ye = e : Ye = Ye.next = e
        }
        return Ye
    }
    function Li() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function pa(e) {
        var t = ga;
        return ga += 1,
        Cl === null && (Cl = []),
        e = tf(Cl, e, t),
        t = re,
        (Ye === null ? t.memoizedState : Ye.next) === null && (t = t.alternate,
        j.H = t === null || t.memoizedState === null ? Kf : ts),
        e
    }
    function ji(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return pa(e);
            if (e.$$typeof === V)
                return We(e)
        }
        throw Error(o(438, String(e)))
    }
    function Xr(e) {
        var t = null
          , n = re.updateQueue;
        if (n !== null && (t = n.memoCache),
        t == null) {
            var l = re.alternate;
            l !== null && (l = l.updateQueue,
            l !== null && (l = l.memoCache,
            l != null && (t = {
                data: l.data.map(function(i) {
                    return i.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        n === null && (n = Li(),
        re.updateQueue = n),
        n.memoCache = t,
        n = t.data[t.index],
        n === void 0)
            for (n = t.data[t.index] = Array(e),
            l = 0; l < e; l++)
                n[l] = Q;
        return t.index++,
        n
    }
    function Wt(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Ui(e) {
        var t = qe();
        return Zr(t, Te, e)
    }
    function Zr(e, t, n) {
        var l = e.queue;
        if (l === null)
            throw Error(o(311));
        l.lastRenderedReducer = n;
        var i = e.baseQueue
          , r = l.pending;
        if (r !== null) {
            if (i !== null) {
                var h = i.next;
                i.next = r.next,
                r.next = h
            }
            t.baseQueue = i = r,
            l.pending = null
        }
        if (r = e.baseState,
        i === null)
            e.memoizedState = r;
        else {
            t = i.next;
            var y = h = null
              , _ = null
              , M = t
              , B = !1;
            do {
                var Y = M.lane & -536870913;
                if (Y !== M.lane ? (me & Y) === Y : (Ft & Y) === Y) {
                    var z = M.revertLane;
                    if (z === 0)
                        _ !== null && (_ = _.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        }),
                        Y === Sl && (B = !0);
                    else if ((Ft & z) === z) {
                        M = M.next,
                        z === Sl && (B = !0);
                        continue
                    } else
                        Y = {
                            lane: 0,
                            revertLane: M.revertLane,
                            gesture: null,
                            action: M.action,
                            hasEagerState: M.hasEagerState,
                            eagerState: M.eagerState,
                            next: null
                        },
                        _ === null ? (y = _ = Y,
                        h = r) : _ = _.next = Y,
                        re.lanes |= z,
                        An |= z;
                    Y = M.action,
                    Pn && n(r, Y),
                    r = M.hasEagerState ? M.eagerState : n(r, Y)
                } else
                    z = {
                        lane: Y,
                        revertLane: M.revertLane,
                        gesture: M.gesture,
                        action: M.action,
                        hasEagerState: M.hasEagerState,
                        eagerState: M.eagerState,
                        next: null
                    },
                    _ === null ? (y = _ = z,
                    h = r) : _ = _.next = z,
                    re.lanes |= Y,
                    An |= Y;
                M = M.next
            } while (M !== null && M !== t);
            if (_ === null ? h = r : _.next = y,
            !mt(r, e.memoizedState) && (Ve = !0,
            B && (n = bl,
            n !== null)))
                throw n;
            e.memoizedState = r,
            e.baseState = h,
            e.baseQueue = _,
            l.lastRenderedState = r
        }
        return i === null && (l.lanes = 0),
        [e.memoizedState, l.dispatch]
    }
    function kr(e) {
        var t = qe()
          , n = t.queue;
        if (n === null)
            throw Error(o(311));
        n.lastRenderedReducer = e;
        var l = n.dispatch
          , i = n.pending
          , r = t.memoizedState;
        if (i !== null) {
            n.pending = null;
            var h = i = i.next;
            do
                r = e(r, h.action),
                h = h.next;
            while (h !== i);
            mt(r, t.memoizedState) || (Ve = !0),
            t.memoizedState = r,
            t.baseQueue === null && (t.baseState = r),
            n.lastRenderedState = r
        }
        return [r, l]
    }
    function hf(e, t, n) {
        var l = re
          , i = qe()
          , r = ye;
        if (r) {
            if (n === void 0)
                throw Error(o(407));
            n = n()
        } else
            n = t();
        var h = !mt((Te || i).memoizedState, n);
        if (h && (i.memoizedState = n,
        Ve = !0),
        i = i.queue,
        $r(pf.bind(null, l, i, e), [e]),
        i.getSnapshot !== t || h || Ye !== null && Ye.memoizedState.tag & 1) {
            if (l.flags |= 2048,
            Ol(9, {
                destroy: void 0
            }, gf.bind(null, l, i, n, t), null),
            Me === null)
                throw Error(o(349));
            r || (Ft & 127) !== 0 || mf(l, t, n)
        }
        return n
    }
    function mf(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = re.updateQueue,
        t === null ? (t = Li(),
        re.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function gf(e, t, n, l) {
        t.value = n,
        t.getSnapshot = l,
        yf(t) && vf(e)
    }
    function pf(e, t, n) {
        return n(function() {
            yf(t) && vf(e)
        })
    }
    function yf(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !mt(e, n)
        } catch {
            return !0
        }
    }
    function vf(e) {
        var t = Qn(e, 2);
        t !== null && ct(t, e, 2)
    }
    function Kr(e) {
        var t = lt();
        if (typeof e == "function") {
            var n = e;
            if (e = n(),
            Pn) {
                fn(!0);
                try {
                    n()
                } finally {
                    fn(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Wt,
            lastRenderedState: e
        },
        t
    }
    function xf(e, t, n, l) {
        return e.baseState = n,
        Zr(e, Te, typeof l == "function" ? l : Wt)
    }
    function u0(e, t, n, l, i) {
        if (qi(e))
            throw Error(o(485));
        if (e = t.action,
        e !== null) {
            var r = {
                payload: i,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(h) {
                    r.listeners.push(h)
                }
            };
            j.T !== null ? n(!0) : r.isTransition = !1,
            l(r),
            n = t.pending,
            n === null ? (r.next = t.pending = r,
            Sf(t, r)) : (r.next = n.next,
            t.pending = n.next = r)
        }
    }
    function Sf(e, t) {
        var n = t.action
          , l = t.payload
          , i = e.state;
        if (t.isTransition) {
            var r = j.T
              , h = {};
            j.T = h;
            try {
                var y = n(i, l)
                  , _ = j.S;
                _ !== null && _(h, y),
                bf(e, t, y)
            } catch (M) {
                Jr(e, t, M)
            } finally {
                r !== null && h.types !== null && (r.types = h.types),
                j.T = r
            }
        } else
            try {
                r = n(i, l),
                bf(e, t, r)
            } catch (M) {
                Jr(e, t, M)
            }
    }
    function bf(e, t, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            Ef(e, t, l)
        }, function(l) {
            return Jr(e, t, l)
        }) : Ef(e, t, n)
    }
    function Ef(e, t, n) {
        t.status = "fulfilled",
        t.value = n,
        _f(t),
        e.state = n,
        t = e.pending,
        t !== null && (n = t.next,
        n === t ? e.pending = null : (n = n.next,
        t.next = n,
        Sf(e, n)))
    }
    function Jr(e, t, n) {
        var l = e.pending;
        if (e.pending = null,
        l !== null) {
            l = l.next;
            do
                t.status = "rejected",
                t.reason = n,
                _f(t),
                t = t.next;
            while (t !== l)
        }
        e.action = null
    }
    function _f(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function wf(e, t) {
        return t
    }
    function Af(e, t) {
        if (ye) {
            var n = Me.formState;
            if (n !== null) {
                e: {
                    var l = re;
                    if (ye) {
                        if (ze) {
                            t: {
                                for (var i = ze, r = Ot; i.nodeType !== 8; ) {
                                    if (!r) {
                                        i = null;
                                        break t
                                    }
                                    if (i = Rt(i.nextSibling),
                                    i === null) {
                                        i = null;
                                        break t
                                    }
                                }
                                r = i.data,
                                i = r === "F!" || r === "F" ? i : null
                            }
                            if (i) {
                                ze = Rt(i.nextSibling),
                                l = i.data === "F!";
                                break e
                            }
                        }
                        pn(l)
                    }
                    l = !1
                }
                l && (t = n[0])
            }
        }
        return n = lt(),
        n.memoizedState = n.baseState = t,
        l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: wf,
            lastRenderedState: t
        },
        n.queue = l,
        n = Xf.bind(null, re, l),
        l.dispatch = n,
        l = Kr(!1),
        r = es.bind(null, re, !1, l.queue),
        l = lt(),
        i = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        l.queue = i,
        n = u0.bind(null, re, i, r, n),
        i.dispatch = n,
        l.memoizedState = e,
        [t, n, !1]
    }
    function Cf(e) {
        var t = qe();
        return Of(t, Te, e)
    }
    function Of(e, t, n) {
        if (t = Zr(e, t, wf)[0],
        e = Ui(Wt)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var l = pa(t)
            } catch (h) {
                throw h === El ? Ci : h
            }
        else
            l = t;
        t = qe();
        var i = t.queue
          , r = i.dispatch;
        return n !== t.memoizedState && (re.flags |= 2048,
        Ol(9, {
            destroy: void 0
        }, r0.bind(null, i, n), null)),
        [l, r, e]
    }
    function r0(e, t) {
        e.action = t
    }
    function Tf(e) {
        var t = qe()
          , n = Te;
        if (n !== null)
            return Of(t, n, e);
        qe(),
        t = t.memoizedState,
        n = qe();
        var l = n.queue.dispatch;
        return n.memoizedState = e,
        [t, l, !1]
    }
    function Ol(e, t, n, l) {
        return e = {
            tag: e,
            create: n,
            deps: l,
            inst: t,
            next: null
        },
        t = re.updateQueue,
        t === null && (t = Li(),
        re.updateQueue = t),
        n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (l = n.next,
        n.next = e,
        e.next = l,
        t.lastEffect = e),
        e
    }
    function Rf() {
        return qe().memoizedState
    }
    function Bi(e, t, n, l) {
        var i = lt();
        re.flags |= e,
        i.memoizedState = Ol(1 | t, {
            destroy: void 0
        }, n, l === void 0 ? null : l)
    }
    function Hi(e, t, n, l) {
        var i = qe();
        l = l === void 0 ? null : l;
        var r = i.memoizedState.inst;
        Te !== null && l !== null && qr(l, Te.memoizedState.deps) ? i.memoizedState = Ol(t, r, n, l) : (re.flags |= e,
        i.memoizedState = Ol(1 | t, r, n, l))
    }
    function Nf(e, t) {
        Bi(8390656, 8, e, t)
    }
    function $r(e, t) {
        Hi(2048, 8, e, t)
    }
    function s0(e) {
        re.flags |= 4;
        var t = re.updateQueue;
        if (t === null)
            t = Li(),
            re.updateQueue = t,
            t.events = [e];
        else {
            var n = t.events;
            n === null ? t.events = [e] : n.push(e)
        }
    }
    function Mf(e) {
        var t = qe().memoizedState;
        return s0({
            ref: t,
            nextImpl: e
        }),
        function() {
            if ((be & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function zf(e, t) {
        return Hi(4, 2, e, t)
    }
    function Df(e, t) {
        return Hi(4, 4, e, t)
    }
    function Lf(e, t) {
        if (typeof t == "function") {
            e = e();
            var n = t(e);
            return function() {
                typeof n == "function" ? n() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function jf(e, t, n) {
        n = n != null ? n.concat([e]) : null,
        Hi(4, 4, Lf.bind(null, t, e), n)
    }
    function Fr() {}
    function Uf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        return t !== null && qr(t, l[1]) ? l[0] : (n.memoizedState = [e, t],
        e)
    }
    function Bf(e, t) {
        var n = qe();
        t = t === void 0 ? null : t;
        var l = n.memoizedState;
        if (t !== null && qr(t, l[1]))
            return l[0];
        if (l = e(),
        Pn) {
            fn(!0);
            try {
                e()
            } finally {
                fn(!1)
            }
        }
        return n.memoizedState = [l, t],
        l
    }
    function Wr(e, t, n) {
        return n === void 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n,
        e = Hd(),
        re.lanes |= e,
        An |= e,
        n)
    }
    function Hf(e, t, n, l) {
        return mt(n, t) ? n : wl.current !== null ? (e = Wr(e, n, l),
        mt(e, t) || (Ve = !0),
        e) : (Ft & 42) === 0 || (Ft & 1073741824) !== 0 && (me & 261930) === 0 ? (Ve = !0,
        e.memoizedState = n) : (e = Hd(),
        re.lanes |= e,
        An |= e,
        t)
    }
    function qf(e, t, n, l, i) {
        var r = X.p;
        X.p = r !== 0 && 8 > r ? r : 8;
        var h = j.T
          , y = {};
        j.T = y,
        es(e, !1, t, n);
        try {
            var _ = i()
              , M = j.S;
            if (M !== null && M(y, _),
            _ !== null && typeof _ == "object" && typeof _.then == "function") {
                var B = l0(_, l);
                ya(e, t, B, St(e))
            } else
                ya(e, t, l, St(e))
        } catch (Y) {
            ya(e, t, {
                then: function() {},
                status: "rejected",
                reason: Y
            }, St())
        } finally {
            X.p = r,
            h !== null && y.types !== null && (h.types = y.types),
            j.T = h
        }
    }
    function o0() {}
    function Pr(e, t, n, l) {
        if (e.tag !== 5)
            throw Error(o(476));
        var i = Gf(e).queue;
        qf(e, i, t, te, n === null ? o0 : function() {
            return Yf(e),
            n(l)
        }
        )
    }
    function Gf(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: te,
            baseState: te,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: te
            },
            next: null
        };
        var n = {};
        return t.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Wt,
                lastRenderedState: n
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function Yf(e) {
        var t = Gf(e);
        t.next === null && (t = e.alternate.memoizedState),
        ya(e, t.next.queue, {}, St())
    }
    function Ir() {
        return We(La)
    }
    function Vf() {
        return qe().memoizedState
    }
    function Qf() {
        return qe().memoizedState
    }
    function c0(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var n = St();
                e = xn(n);
                var l = Sn(t, e, n);
                l !== null && (ct(l, t, n),
                da(l, t, n)),
                t = {
                    cache: Tr()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function f0(e, t, n) {
        var l = St();
        n = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e) ? Zf(t, n) : (n = yr(e, t, n, l),
        n !== null && (ct(n, e, l),
        kf(n, t, l)))
    }
    function Xf(e, t, n) {
        var l = St();
        ya(e, t, n, l)
    }
    function ya(e, t, n, l) {
        var i = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (qi(e))
            Zf(t, i);
        else {
            var r = e.alternate;
            if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer,
            r !== null))
                try {
                    var h = t.lastRenderedState
                      , y = r(h, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = y,
                    mt(y, h))
                        return xi(e, t, i, 0),
                        Me === null && vi(),
                        !1
                } catch {}
            if (n = yr(e, t, i, l),
            n !== null)
                return ct(n, e, l),
                kf(n, t, l),
                !0
        }
        return !1
    }
    function es(e, t, n, l) {
        if (l = {
            lane: 2,
            revertLane: zs(),
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        qi(e)) {
            if (t)
                throw Error(o(479))
        } else
            t = yr(e, n, l, 2),
            t !== null && ct(t, e, 2)
    }
    function qi(e) {
        var t = e.alternate;
        return e === re || t !== null && t === re
    }
    function Zf(e, t) {
        Al = zi = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function kf(e, t, n) {
        if ((n & 4194048) !== 0) {
            var l = t.lanes;
            l &= e.pendingLanes,
            n |= l,
            t.lanes = n,
            Fo(e, n)
        }
    }
    var va = {
        readContext: We,
        use: ji,
        useCallback: je,
        useContext: je,
        useEffect: je,
        useImperativeHandle: je,
        useLayoutEffect: je,
        useInsertionEffect: je,
        useMemo: je,
        useReducer: je,
        useRef: je,
        useState: je,
        useDebugValue: je,
        useDeferredValue: je,
        useTransition: je,
        useSyncExternalStore: je,
        useId: je,
        useHostTransitionStatus: je,
        useFormState: je,
        useActionState: je,
        useOptimistic: je,
        useMemoCache: je,
        useCacheRefresh: je
    };
    va.useEffectEvent = je;
    var Kf = {
        readContext: We,
        use: ji,
        useCallback: function(e, t) {
            return lt().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: We,
        useEffect: Nf,
        useImperativeHandle: function(e, t, n) {
            n = n != null ? n.concat([e]) : null,
            Bi(4194308, 4, Lf.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Bi(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            Bi(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = lt();
            t = t === void 0 ? null : t;
            var l = e();
            if (Pn) {
                fn(!0);
                try {
                    e()
                } finally {
                    fn(!1)
                }
            }
            return n.memoizedState = [l, t],
            l
        },
        useReducer: function(e, t, n) {
            var l = lt();
            if (n !== void 0) {
                var i = n(t);
                if (Pn) {
                    fn(!0);
                    try {
                        n(t)
                    } finally {
                        fn(!1)
                    }
                }
            } else
                i = t;
            return l.memoizedState = l.baseState = i,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: i
            },
            l.queue = e,
            e = e.dispatch = f0.bind(null, re, e),
            [l.memoizedState, e]
        },
        useRef: function(e) {
            var t = lt();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = Kr(e);
            var t = e.queue
              , n = Xf.bind(null, re, t);
            return t.dispatch = n,
            [e.memoizedState, n]
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = lt();
            return Wr(n, e, t)
        },
        useTransition: function() {
            var e = Kr(!1);
            return e = qf.bind(null, re, e.queue, !0, !1),
            lt().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, n) {
            var l = re
              , i = lt();
            if (ye) {
                if (n === void 0)
                    throw Error(o(407));
                n = n()
            } else {
                if (n = t(),
                Me === null)
                    throw Error(o(349));
                (me & 127) !== 0 || mf(l, t, n)
            }
            i.memoizedState = n;
            var r = {
                value: n,
                getSnapshot: t
            };
            return i.queue = r,
            Nf(pf.bind(null, l, r, e), [e]),
            l.flags |= 2048,
            Ol(9, {
                destroy: void 0
            }, gf.bind(null, l, r, n, t), null),
            n
        },
        useId: function() {
            var e = lt()
              , t = Me.identifierPrefix;
            if (ye) {
                var n = Bt
                  , l = Ut;
                n = (l & ~(1 << 32 - ht(l) - 1)).toString(32) + n,
                t = "_" + t + "R_" + n,
                n = Di++,
                0 < n && (t += "H" + n.toString(32)),
                t += "_"
            } else
                n = a0++,
                t = "_" + t + "r_" + n.toString(32) + "_";
            return e.memoizedState = t
        },
        useHostTransitionStatus: Ir,
        useFormState: Af,
        useActionState: Af,
        useOptimistic: function(e) {
            var t = lt();
            t.memoizedState = t.baseState = e;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = n,
            t = es.bind(null, re, !0, n),
            n.dispatch = t,
            [e, t]
        },
        useMemoCache: Xr,
        useCacheRefresh: function() {
            return lt().memoizedState = c0.bind(null, re)
        },
        useEffectEvent: function(e) {
            var t = lt()
              , n = {
                impl: e
            };
            return t.memoizedState = n,
            function() {
                if ((be & 2) !== 0)
                    throw Error(o(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , ts = {
        readContext: We,
        use: ji,
        useCallback: Uf,
        useContext: We,
        useEffect: $r,
        useImperativeHandle: jf,
        useInsertionEffect: zf,
        useLayoutEffect: Df,
        useMemo: Bf,
        useReducer: Ui,
        useRef: Rf,
        useState: function() {
            return Ui(Wt)
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Hf(n, Te.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Ui(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Ir,
        useFormState: Cf,
        useActionState: Cf,
        useOptimistic: function(e, t) {
            var n = qe();
            return xf(n, Te, e, t)
        },
        useMemoCache: Xr,
        useCacheRefresh: Qf
    };
    ts.useEffectEvent = Mf;
    var Jf = {
        readContext: We,
        use: ji,
        useCallback: Uf,
        useContext: We,
        useEffect: $r,
        useImperativeHandle: jf,
        useInsertionEffect: zf,
        useLayoutEffect: Df,
        useMemo: Bf,
        useReducer: kr,
        useRef: Rf,
        useState: function() {
            return kr(Wt)
        },
        useDebugValue: Fr,
        useDeferredValue: function(e, t) {
            var n = qe();
            return Te === null ? Wr(n, e, t) : Hf(n, Te.memoizedState, e, t)
        },
        useTransition: function() {
            var e = kr(Wt)[0]
              , t = qe().memoizedState;
            return [typeof e == "boolean" ? e : pa(e), t]
        },
        useSyncExternalStore: hf,
        useId: Vf,
        useHostTransitionStatus: Ir,
        useFormState: Tf,
        useActionState: Tf,
        useOptimistic: function(e, t) {
            var n = qe();
            return Te !== null ? xf(n, Te, e, t) : (n.baseState = e,
            [e, n.queue.dispatch])
        },
        useMemoCache: Xr,
        useCacheRefresh: Qf
    };
    Jf.useEffectEvent = Mf;
    function ns(e, t, n, l) {
        t = e.memoizedState,
        n = n(l, t),
        n = n == null ? t : v({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var ls = {
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var l = St()
              , i = xn(l);
            i.payload = t,
            n != null && (i.callback = n),
            t = Sn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var l = St()
              , i = xn(l);
            i.tag = 1,
            i.payload = t,
            n != null && (i.callback = n),
            t = Sn(e, i, l),
            t !== null && (ct(t, e, l),
            da(t, e, l))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = St()
              , l = xn(n);
            l.tag = 2,
            t != null && (l.callback = t),
            t = Sn(e, l, n),
            t !== null && (ct(t, e, n),
            da(t, e, n))
        }
    };
    function $f(e, t, n, l, i, r, h) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, r, h) : t.prototype && t.prototype.isPureReactComponent ? !aa(n, l) || !aa(i, r) : !0
    }
    function Ff(e, t, n, l) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l),
        t.state !== e && ls.enqueueReplaceState(t, t.state, null)
    }
    function In(e, t) {
        var n = t;
        if ("ref"in t) {
            n = {};
            for (var l in t)
                l !== "ref" && (n[l] = t[l])
        }
        if (e = e.defaultProps) {
            n === t && (n = v({}, n));
            for (var i in e)
                n[i] === void 0 && (n[i] = e[i])
        }
        return n
    }
    function Wf(e) {
        yi(e)
    }
    function Pf(e) {
        console.error(e)
    }
    function If(e) {
        yi(e)
    }
    function Gi(e, t) {
        try {
            var n = e.onUncaughtError;
            n(t.value, {
                componentStack: t.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }
    function ed(e, t, n) {
        try {
            var l = e.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (i) {
            setTimeout(function() {
                throw i
            })
        }
    }
    function as(e, t, n) {
        return n = xn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            Gi(e, t)
        }
        ,
        n
    }
    function td(e) {
        return e = xn(e),
        e.tag = 3,
        e
    }
    function nd(e, t, n, l) {
        var i = n.type.getDerivedStateFromError;
        if (typeof i == "function") {
            var r = l.value;
            e.payload = function() {
                return i(r)
            }
            ,
            e.callback = function() {
                ed(t, n, l)
            }
        }
        var h = n.stateNode;
        h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
            ed(t, n, l),
            typeof i != "function" && (Cn === null ? Cn = new Set([this]) : Cn.add(this));
            var y = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: y !== null ? y : ""
            })
        }
        )
    }
    function d0(e, t, n, l, i) {
        if (n.flags |= 32768,
        l !== null && typeof l == "object" && typeof l.then == "function") {
            if (t = n.alternate,
            t !== null && xl(t, n, i, !0),
            n = pt.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return Tt === null ? Pi() : n.alternate === null && Ue === 0 && (Ue = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = i,
                    l === Oi ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? n.updateQueue = new Set([l]) : t.add(l),
                    Rs(e, l, i)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    l === Oi ? n.flags |= 16384 : (t = n.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l])
                    },
                    n.updateQueue = t) : (n = t.retryQueue,
                    n === null ? t.retryQueue = new Set([l]) : n.add(l)),
                    Rs(e, l, i)),
                    !1
                }
                throw Error(o(435, n.tag))
            }
            return Rs(e, l, i),
            Pi(),
            !1
        }
        if (ye)
            return t = pt.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = i,
            l !== _r && (e = Error(o(422), {
                cause: l
            }),
            ra(wt(e, n)))) : (l !== _r && (t = Error(o(423), {
                cause: l
            }),
            ra(wt(t, n))),
            e = e.current.alternate,
            e.flags |= 65536,
            i &= -i,
            e.lanes |= i,
            l = wt(l, n),
            i = as(e.stateNode, l, i),
            Lr(e, i),
            Ue !== 4 && (Ue = 2)),
            !1;
        var r = Error(o(520), {
            cause: l
        });
        if (r = wt(r, n),
        Ca === null ? Ca = [r] : Ca.push(r),
        Ue !== 4 && (Ue = 2),
        t === null)
            return !0;
        l = wt(l, n),
        n = t;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                e = i & -i,
                n.lanes |= e,
                e = as(n.stateNode, l, e),
                Lr(n, e),
                !1;
            case 1:
                if (t = n.type,
                r = n.stateNode,
                (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (Cn === null || !Cn.has(r))))
                    return n.flags |= 65536,
                    i &= -i,
                    n.lanes |= i,
                    i = td(i),
                    nd(i, e, n, l),
                    Lr(n, i),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var is = Error(o(461))
      , Ve = !1;
    function Pe(e, t, n, l) {
        t.child = e === null ? uf(t, null, n, l) : Wn(t, e.child, n, l)
    }
    function ld(e, t, n, l, i) {
        n = n.render;
        var r = t.ref;
        if ("ref"in l) {
            var h = {};
            for (var y in l)
                y !== "ref" && (h[y] = l[y])
        } else
            h = l;
        return Kn(t),
        l = Gr(e, t, n, h, r, i),
        y = Yr(),
        e !== null && !Ve ? (Vr(e, t, i),
        Pt(e, t, i)) : (ye && y && br(t),
        t.flags |= 1,
        Pe(e, t, l, i),
        t.child)
    }
    function ad(e, t, n, l, i) {
        if (e === null) {
            var r = n.type;
            return typeof r == "function" && !vr(r) && r.defaultProps === void 0 && n.compare === null ? (t.tag = 15,
            t.type = r,
            id(e, t, r, l, i)) : (e = bi(n.type, null, l, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (r = e.child,
        !hs(e, i)) {
            var h = r.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : aa,
            n(h, l) && e.ref === t.ref)
                return Pt(e, t, i)
        }
        return t.flags |= 1,
        e = kt(r, l),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function id(e, t, n, l, i) {
        if (e !== null) {
            var r = e.memoizedProps;
            if (aa(r, l) && e.ref === t.ref)
                if (Ve = !1,
                t.pendingProps = l = r,
                hs(e, i))
                    (e.flags & 131072) !== 0 && (Ve = !0);
                else
                    return t.lanes = e.lanes,
                    Pt(e, t, i)
        }
        return us(e, t, n, l, i)
    }
    function ud(e, t, n, l) {
        var i = l.children
          , r = e !== null ? e.memoizedState : null;
        if (e === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (r = r !== null ? r.baseLanes | n : n,
                e !== null) {
                    for (l = t.child = e.child,
                    i = 0; l !== null; )
                        i = i | l.lanes | l.childLanes,
                        l = l.sibling;
                    l = i & ~r
                } else
                    l = 0,
                    t.child = null;
                return rd(e, t, r, n, l)
            }
            if ((n & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && Ai(t, r !== null ? r.cachePool : null),
                r !== null ? of(t, r) : Ur(),
                cf(t);
            else
                return l = t.lanes = 536870912,
                rd(e, t, r !== null ? r.baseLanes | n : n, n, l)
        } else
            r !== null ? (Ai(t, r.cachePool),
            of(t, r),
            En(),
            t.memoizedState = null) : (e !== null && Ai(t, null),
            Ur(),
            En());
        return Pe(e, t, i, n),
        t.child
    }
    function xa(e, t) {
        return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function rd(e, t, n, l, i) {
        var r = Nr();
        return r = r === null ? null : {
            parent: Ge._currentValue,
            pool: r
        },
        t.memoizedState = {
            baseLanes: n,
            cachePool: r
        },
        e !== null && Ai(t, null),
        Ur(),
        cf(t),
        e !== null && xl(e, t, l, !0),
        t.childLanes = i,
        null
    }
    function Yi(e, t) {
        return t = Qi({
            mode: t.mode,
            children: t.children
        }, e.mode),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function sd(e, t, n) {
        return Wn(t, e.child, null, n),
        e = Yi(t, t.pendingProps),
        e.flags |= 2,
        yt(t),
        t.memoizedState = null,
        e
    }
    function h0(e, t, n) {
        var l = t.pendingProps
          , i = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        e === null) {
            if (ye) {
                if (l.mode === "hidden")
                    return e = Yi(t, l),
                    t.lanes = 536870912,
                    xa(null, e);
                if (Hr(t),
                (e = ze) ? (e = Sh(e, Ot),
                e = e !== null && e.data === "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                ze = null)) : e = null,
                e === null)
                    throw pn(t);
                return t.lanes = 536870912,
                null
            }
            return Yi(t, l)
        }
        var r = e.memoizedState;
        if (r !== null) {
            var h = r.dehydrated;
            if (Hr(t),
            i)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = sd(e, t, n);
                else if (t.memoizedState !== null)
                    t.child = e.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (Ve || xl(e, t, n, !1),
            i = (n & e.childLanes) !== 0,
            Ve || i) {
                if (l = Me,
                l !== null && (h = Wo(l, n),
                h !== 0 && h !== r.retryLane))
                    throw r.retryLane = h,
                    Qn(e, h),
                    ct(l, e, h),
                    is;
                Pi(),
                t = sd(e, t, n)
            } else
                e = r.treeContext,
                ze = Rt(h.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                Ot = !1,
                e !== null && Kc(t, e),
                t = Yi(t, l),
                t.flags |= 4096;
            return t
        }
        return e = kt(e.child, {
            mode: l.mode,
            children: l.children
        }),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Vi(e, t) {
        var n = t.ref;
        if (n === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(o(284));
            (e === null || e.ref !== n) && (t.flags |= 4194816)
        }
    }
    function us(e, t, n, l, i) {
        return Kn(t),
        n = Gr(e, t, n, l, void 0, i),
        l = Yr(),
        e !== null && !Ve ? (Vr(e, t, i),
        Pt(e, t, i)) : (ye && l && br(t),
        t.flags |= 1,
        Pe(e, t, n, i),
        t.child)
    }
    function od(e, t, n, l, i, r) {
        return Kn(t),
        t.updateQueue = null,
        n = df(t, l, n, i),
        ff(e),
        l = Yr(),
        e !== null && !Ve ? (Vr(e, t, r),
        Pt(e, t, r)) : (ye && l && br(t),
        t.flags |= 1,
        Pe(e, t, n, r),
        t.child)
    }
    function cd(e, t, n, l, i) {
        if (Kn(t),
        t.stateNode === null) {
            var r = gl
              , h = n.contextType;
            typeof h == "object" && h !== null && (r = We(h)),
            r = new n(l,r),
            t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null,
            r.updater = ls,
            t.stateNode = r,
            r._reactInternals = t,
            r = t.stateNode,
            r.props = l,
            r.state = t.memoizedState,
            r.refs = {},
            zr(t),
            h = n.contextType,
            r.context = typeof h == "object" && h !== null ? We(h) : gl,
            r.state = t.memoizedState,
            h = n.getDerivedStateFromProps,
            typeof h == "function" && (ns(t, n, h, l),
            r.state = t.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (h = r.state,
            typeof r.componentWillMount == "function" && r.componentWillMount(),
            typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(),
            h !== r.state && ls.enqueueReplaceState(r, r.state, null),
            ma(t, l, r, i),
            ha(),
            r.state = t.memoizedState),
            typeof r.componentDidMount == "function" && (t.flags |= 4194308),
            l = !0
        } else if (e === null) {
            r = t.stateNode;
            var y = t.memoizedProps
              , _ = In(n, y);
            r.props = _;
            var M = r.context
              , B = n.contextType;
            h = gl,
            typeof B == "object" && B !== null && (h = We(B));
            var Y = n.getDerivedStateFromProps;
            B = typeof Y == "function" || typeof r.getSnapshotBeforeUpdate == "function",
            y = t.pendingProps !== y,
            B || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (y || M !== h) && Ff(t, r, l, h),
            vn = !1;
            var z = t.memoizedState;
            r.state = z,
            ma(t, l, r, i),
            ha(),
            M = t.memoizedState,
            y || z !== M || vn ? (typeof Y == "function" && (ns(t, n, Y, l),
            M = t.memoizedState),
            (_ = vn || $f(t, n, _, l, z, M, h)) ? (B || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(),
            typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()),
            typeof r.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = l,
            t.memoizedState = M),
            r.props = l,
            r.state = M,
            r.context = h,
            l = _) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308),
            l = !1)
        } else {
            r = t.stateNode,
            Dr(e, t),
            h = t.memoizedProps,
            B = In(n, h),
            r.props = B,
            Y = t.pendingProps,
            z = r.context,
            M = n.contextType,
            _ = gl,
            typeof M == "object" && M !== null && (_ = We(M)),
            y = n.getDerivedStateFromProps,
            (M = typeof y == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (h !== Y || z !== _) && Ff(t, r, l, _),
            vn = !1,
            z = t.memoizedState,
            r.state = z,
            ma(t, l, r, i),
            ha();
            var L = t.memoizedState;
            h !== Y || z !== L || vn || e !== null && e.dependencies !== null && _i(e.dependencies) ? (typeof y == "function" && (ns(t, n, y, l),
            L = t.memoizedState),
            (B = vn || $f(t, n, B, l, z, L, _) || e !== null && e.dependencies !== null && _i(e.dependencies)) ? (M || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(l, L, _),
            typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(l, L, _)),
            typeof r.componentDidUpdate == "function" && (t.flags |= 4),
            typeof r.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4),
            typeof r.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = l,
            t.memoizedState = L),
            r.props = l,
            r.state = L,
            r.context = _,
            l = B) : (typeof r.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4),
            typeof r.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024),
            l = !1)
        }
        return r = l,
        Vi(e, t),
        l = (t.flags & 128) !== 0,
        r || l ? (r = t.stateNode,
        n = l && typeof n.getDerivedStateFromError != "function" ? null : r.render(),
        t.flags |= 1,
        e !== null && l ? (t.child = Wn(t, e.child, null, i),
        t.child = Wn(t, null, n, i)) : Pe(e, t, n, i),
        t.memoizedState = r.state,
        e = t.child) : e = Pt(e, t, i),
        e
    }
    function fd(e, t, n, l) {
        return Zn(),
        t.flags |= 256,
        Pe(e, t, n, l),
        t.child
    }
    var rs = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function ss(e) {
        return {
            baseLanes: e,
            cachePool: Ic()
        }
    }
    function os(e, t, n) {
        return e = e !== null ? e.childLanes & ~n : 0,
        t && (e |= xt),
        e
    }
    function dd(e, t, n) {
        var l = t.pendingProps, i = !1, r = (t.flags & 128) !== 0, h;
        if ((h = r) || (h = e !== null && e.memoizedState === null ? !1 : (He.current & 2) !== 0),
        h && (i = !0,
        t.flags &= -129),
        h = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (ye) {
                if (i ? bn(t) : En(),
                (e = ze) ? (e = Sh(e, Ot),
                e = e !== null && e.data !== "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: mn !== null ? {
                        id: Ut,
                        overflow: Bt
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Xc(e),
                n.return = t,
                t.child = n,
                Fe = t,
                ze = null)) : e = null,
                e === null)
                    throw pn(t);
                return Zs(e) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var y = l.children;
            return l = l.fallback,
            i ? (En(),
            i = t.mode,
            y = Qi({
                mode: "hidden",
                children: y
            }, i),
            l = Xn(l, i, n, null),
            y.return = t,
            l.return = t,
            y.sibling = l,
            t.child = y,
            l = t.child,
            l.memoizedState = ss(n),
            l.childLanes = os(e, h, n),
            t.memoizedState = rs,
            xa(null, l)) : (bn(t),
            cs(t, y))
        }
        var _ = e.memoizedState;
        if (_ !== null && (y = _.dehydrated,
        y !== null)) {
            if (r)
                t.flags & 256 ? (bn(t),
                t.flags &= -257,
                t = fs(e, t, n)) : t.memoizedState !== null ? (En(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (En(),
                y = l.fallback,
                i = t.mode,
                l = Qi({
                    mode: "visible",
                    children: l.children
                }, i),
                y = Xn(y, i, n, null),
                y.flags |= 2,
                l.return = t,
                y.return = t,
                l.sibling = y,
                t.child = l,
                Wn(t, e.child, null, n),
                l = t.child,
                l.memoizedState = ss(n),
                l.childLanes = os(e, h, n),
                t.memoizedState = rs,
                t = xa(null, l));
            else if (bn(t),
            Zs(y)) {
                if (h = y.nextSibling && y.nextSibling.dataset,
                h)
                    var M = h.dgst;
                h = M,
                l = Error(o(419)),
                l.stack = "",
                l.digest = h,
                ra({
                    value: l,
                    source: null,
                    stack: null
                }),
                t = fs(e, t, n)
            } else if (Ve || xl(e, t, n, !1),
            h = (n & e.childLanes) !== 0,
            Ve || h) {
                if (h = Me,
                h !== null && (l = Wo(h, n),
                l !== 0 && l !== _.retryLane))
                    throw _.retryLane = l,
                    Qn(e, l),
                    ct(h, e, l),
                    is;
                Xs(y) || Pi(),
                t = fs(e, t, n)
            } else
                Xs(y) ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = _.treeContext,
                ze = Rt(y.nextSibling),
                Fe = t,
                ye = !0,
                gn = null,
                Ot = !1,
                e !== null && Kc(t, e),
                t = cs(t, l.children),
                t.flags |= 4096);
            return t
        }
        return i ? (En(),
        y = l.fallback,
        i = t.mode,
        _ = e.child,
        M = _.sibling,
        l = kt(_, {
            mode: "hidden",
            children: l.children
        }),
        l.subtreeFlags = _.subtreeFlags & 65011712,
        M !== null ? y = kt(M, y) : (y = Xn(y, i, n, null),
        y.flags |= 2),
        y.return = t,
        l.return = t,
        l.sibling = y,
        t.child = l,
        xa(null, l),
        l = t.child,
        y = e.child.memoizedState,
        y === null ? y = ss(n) : (i = y.cachePool,
        i !== null ? (_ = Ge._currentValue,
        i = i.parent !== _ ? {
            parent: _,
            pool: _
        } : i) : i = Ic(),
        y = {
            baseLanes: y.baseLanes | n,
            cachePool: i
        }),
        l.memoizedState = y,
        l.childLanes = os(e, h, n),
        t.memoizedState = rs,
        xa(e.child, l)) : (bn(t),
        n = e.child,
        e = n.sibling,
        n = kt(n, {
            mode: "visible",
            children: l.children
        }),
        n.return = t,
        n.sibling = null,
        e !== null && (h = t.deletions,
        h === null ? (t.deletions = [e],
        t.flags |= 16) : h.push(e)),
        t.child = n,
        t.memoizedState = null,
        n)
    }
    function cs(e, t) {
        return t = Qi({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Qi(e, t) {
        return e = gt(22, e, null, t),
        e.lanes = 0,
        e
    }
    function fs(e, t, n) {
        return Wn(t, e.child, null, n),
        e = cs(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function hd(e, t, n) {
        e.lanes |= t;
        var l = e.alternate;
        l !== null && (l.lanes |= t),
        Cr(e.return, t, n)
    }
    function ds(e, t, n, l, i, r) {
        var h = e.memoizedState;
        h === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: i,
            treeForkCount: r
        } : (h.isBackwards = t,
        h.rendering = null,
        h.renderingStartTime = 0,
        h.last = l,
        h.tail = n,
        h.tailMode = i,
        h.treeForkCount = r)
    }
    function md(e, t, n) {
        var l = t.pendingProps
          , i = l.revealOrder
          , r = l.tail;
        l = l.children;
        var h = He.current
          , y = (h & 2) !== 0;
        if (y ? (h = h & 1 | 2,
        t.flags |= 128) : h &= 1,
        k(He, h),
        Pe(e, t, l, n),
        l = ye ? ua : 0,
        !y && e !== null && (e.flags & 128) !== 0)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && hd(e, n, t);
                else if (e.tag === 19)
                    hd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && Mi(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            ds(t, !1, i, n, r, l);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && Mi(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            ds(t, !0, n, null, r, l);
            break;
        case "together":
            ds(t, !1, null, null, void 0, l);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function Pt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        An |= t.lanes,
        (n & t.childLanes) === 0)
            if (e !== null) {
                if (xl(e, t, n, !1),
                (n & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (e = t.child,
            n = kt(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = kt(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function hs(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && _i(e)))
    }
    function m0(e, t, n) {
        switch (t.tag) {
        case 3:
            nt(t, t.stateNode.containerInfo),
            yn(t, Ge, e.memoizedState.cache),
            Zn();
            break;
        case 27:
        case 5:
            Zl(t);
            break;
        case 4:
            nt(t, t.stateNode.containerInfo);
            break;
        case 10:
            yn(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                Hr(t),
                null;
            break;
        case 13:
            var l = t.memoizedState;
            if (l !== null)
                return l.dehydrated !== null ? (bn(t),
                t.flags |= 128,
                null) : (n & t.child.childLanes) !== 0 ? dd(e, t, n) : (bn(t),
                e = Pt(e, t, n),
                e !== null ? e.sibling : null);
            bn(t);
            break;
        case 19:
            var i = (e.flags & 128) !== 0;
            if (l = (n & t.childLanes) !== 0,
            l || (xl(e, t, n, !1),
            l = (n & t.childLanes) !== 0),
            i) {
                if (l)
                    return md(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            k(He, He.current),
            l)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            ud(e, t, n, t.pendingProps);
        case 24:
            yn(t, Ge, e.memoizedState.cache)
        }
        return Pt(e, t, n)
    }
    function gd(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                Ve = !0;
            else {
                if (!hs(e, n) && (t.flags & 128) === 0)
                    return Ve = !1,
                    m0(e, t, n);
                Ve = (e.flags & 131072) !== 0
            }
        else
            Ve = !1,
            ye && (t.flags & 1048576) !== 0 && kc(t, ua, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                var l = t.pendingProps;
                if (e = $n(t.elementType),
                t.type = e,
                typeof e == "function")
                    vr(e) ? (l = In(e, l),
                    t.tag = 1,
                    t = cd(null, t, e, l, n)) : (t.tag = 0,
                    t = us(null, t, e, l, n));
                else {
                    if (e != null) {
                        var i = e.$$typeof;
                        if (i === J) {
                            t.tag = 11,
                            t = ld(null, t, e, l, n);
                            break e
                        } else if (i === P) {
                            t.tag = 14,
                            t = ad(null, t, e, l, n);
                            break e
                        }
                    }
                    throw t = ce(e) || e,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return us(e, t, t.type, t.pendingProps, n);
        case 1:
            return l = t.type,
            i = In(l, t.pendingProps),
            cd(e, t, l, i, n);
        case 3:
            e: {
                if (nt(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(o(387));
                l = t.pendingProps;
                var r = t.memoizedState;
                i = r.element,
                Dr(e, t),
                ma(t, l, null, n);
                var h = t.memoizedState;
                if (l = h.cache,
                yn(t, Ge, l),
                l !== r.cache && Or(t, [Ge], n, !0),
                ha(),
                l = h.element,
                r.isDehydrated)
                    if (r = {
                        element: l,
                        isDehydrated: !1,
                        cache: h.cache
                    },
                    t.updateQueue.baseState = r,
                    t.memoizedState = r,
                    t.flags & 256) {
                        t = fd(e, t, l, n);
                        break e
                    } else if (l !== i) {
                        i = wt(Error(o(424)), t),
                        ra(i),
                        t = fd(e, t, l, n);
                        break e
                    } else
                        for (e = t.stateNode.containerInfo,
                        e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e,
                        ze = Rt(e.firstChild),
                        Fe = t,
                        ye = !0,
                        gn = null,
                        Ot = !0,
                        n = uf(t, null, l, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (Zn(),
                    l === i) {
                        t = Pt(e, t, n);
                        break e
                    }
                    Pe(e, t, l, n)
                }
                t = t.child
            }
            return t;
        case 26:
            return Vi(e, t),
            e === null ? (n = Ch(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ye || (n = t.type,
            e = t.pendingProps,
            l = iu(fe.current).createElement(n),
            l[$e] = t,
            l[at] = e,
            Ie(l, n, e),
            ke(l),
            t.stateNode = l) : t.memoizedState = Ch(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return Zl(t),
            e === null && ye && (l = t.stateNode = _h(t.type, t.pendingProps, fe.current),
            Fe = t,
            Ot = !0,
            i = ze,
            Nn(t.type) ? (ks = i,
            ze = Rt(l.firstChild)) : ze = i),
            Pe(e, t, t.pendingProps.children, n),
            Vi(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && ye && ((i = l = ze) && (l = X0(l, t.type, t.pendingProps, Ot),
            l !== null ? (t.stateNode = l,
            Fe = t,
            ze = Rt(l.firstChild),
            Ot = !1,
            i = !0) : i = !1),
            i || pn(t)),
            Zl(t),
            i = t.type,
            r = t.pendingProps,
            h = e !== null ? e.memoizedProps : null,
            l = r.children,
            Ys(i, r) ? l = null : h !== null && Ys(i, h) && (t.flags |= 32),
            t.memoizedState !== null && (i = Gr(e, t, i0, null, null, n),
            La._currentValue = i),
            Vi(e, t),
            Pe(e, t, l, n),
            t.child;
        case 6:
            return e === null && ye && ((e = n = ze) && (n = Z0(n, t.pendingProps, Ot),
            n !== null ? (t.stateNode = n,
            Fe = t,
            ze = null,
            e = !0) : e = !1),
            e || pn(t)),
            null;
        case 13:
            return dd(e, t, n);
        case 4:
            return nt(t, t.stateNode.containerInfo),
            l = t.pendingProps,
            e === null ? t.child = Wn(t, null, l, n) : Pe(e, t, l, n),
            t.child;
        case 11:
            return ld(e, t, t.type, t.pendingProps, n);
        case 7:
            return Pe(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            return l = t.pendingProps,
            yn(t, t.type, l.value),
            Pe(e, t, l.children, n),
            t.child;
        case 9:
            return i = t.type._context,
            l = t.pendingProps.children,
            Kn(t),
            i = We(i),
            l = l(i),
            t.flags |= 1,
            Pe(e, t, l, n),
            t.child;
        case 14:
            return ad(e, t, t.type, t.pendingProps, n);
        case 15:
            return id(e, t, t.type, t.pendingProps, n);
        case 19:
            return md(e, t, n);
        case 31:
            return h0(e, t, n);
        case 22:
            return ud(e, t, n, t.pendingProps);
        case 24:
            return Kn(t),
            l = We(Ge),
            e === null ? (i = Nr(),
            i === null && (i = Me,
            r = Tr(),
            i.pooledCache = r,
            r.refCount++,
            r !== null && (i.pooledCacheLanes |= n),
            i = r),
            t.memoizedState = {
                parent: l,
                cache: i
            },
            zr(t),
            yn(t, Ge, i)) : ((e.lanes & n) !== 0 && (Dr(e, t),
            ma(t, null, null, n),
            ha()),
            i = e.memoizedState,
            r = t.memoizedState,
            i.parent !== l ? (i = {
                parent: l,
                cache: l
            },
            t.memoizedState = i,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i),
            yn(t, Ge, l)) : (l = r.cache,
            yn(t, Ge, l),
            l !== i.cache && Or(t, [Ge], n, !0))),
            Pe(e, t, t.pendingProps.children, n),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function It(e) {
        e.flags |= 4
    }
    function ms(e, t, n, l, i) {
        if ((t = (e.mode & 32) !== 0) && (t = !1),
        t) {
            if (e.flags |= 16777216,
            (i & 335544128) === i)
                if (e.stateNode.complete)
                    e.flags |= 8192;
                else if (Vd())
                    e.flags |= 8192;
                else
                    throw Fn = Oi,
                    Mr
        } else
            e.flags &= -16777217
    }
    function pd(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !Mh(t))
            if (Vd())
                e.flags |= 8192;
            else
                throw Fn = Oi,
                Mr
    }
    function Xi(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? Jo() : 536870912,
        e.lanes |= t,
        Ml |= t)
    }
    function Sa(e, t) {
        if (!ye)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var l = null; n !== null; )
                    n.alternate !== null && (l = n),
                    n = n.sibling;
                l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
            }
    }
    function De(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , l = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags & 65011712,
                l |= i.flags & 65011712,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                l |= i.subtreeFlags,
                l |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= l,
        e.childLanes = n,
        t
    }
    function g0(e, t, n) {
        var l = t.pendingProps;
        switch (Er(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return De(t),
            null;
        case 1:
            return De(t),
            null;
        case 3:
            return n = t.stateNode,
            l = null,
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            $t(Ge),
            Be(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (e === null || e.child === null) && (vl(t) ? It(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            wr())),
            De(t),
            null;
        case 26:
            var i = t.type
              , r = t.memoizedState;
            return e === null ? (It(t),
            r !== null ? (De(t),
            pd(t, r)) : (De(t),
            ms(t, i, null, l, n))) : r ? r !== e.memoizedState ? (It(t),
            De(t),
            pd(t, r)) : (De(t),
            t.flags &= -16777217) : (e = e.memoizedProps,
            e !== l && It(t),
            De(t),
            ms(t, i, e, l, n)),
            null;
        case 27:
            if (ti(t),
            n = fe.current,
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return De(t),
                    null
                }
                e = $.current,
                vl(t) ? Jc(t) : (e = _h(i, l, n),
                t.stateNode = e,
                It(t))
            }
            return De(t),
            null;
        case 5:
            if (ti(t),
            i = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return De(t),
                    null
                }
                if (r = $.current,
                vl(t))
                    Jc(t);
                else {
                    var h = iu(fe.current);
                    switch (r) {
                    case 1:
                        r = h.createElementNS("http://www.w3.org/2000/svg", i);
                        break;
                    case 2:
                        r = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                        break;
                    default:
                        switch (i) {
                        case "svg":
                            r = h.createElementNS("http://www.w3.org/2000/svg", i);
                            break;
                        case "math":
                            r = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                            break;
                        case "script":
                            r = h.createElement("div"),
                            r.innerHTML = "<script><\/script>",
                            r = r.removeChild(r.firstChild);
                            break;
                        case "select":
                            r = typeof l.is == "string" ? h.createElement("select", {
                                is: l.is
                            }) : h.createElement("select"),
                            l.multiple ? r.multiple = !0 : l.size && (r.size = l.size);
                            break;
                        default:
                            r = typeof l.is == "string" ? h.createElement(i, {
                                is: l.is
                            }) : h.createElement(i)
                        }
                    }
                    r[$e] = t,
                    r[at] = l;
                    e: for (h = t.child; h !== null; ) {
                        if (h.tag === 5 || h.tag === 6)
                            r.appendChild(h.stateNode);
                        else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                            h.child.return = h,
                            h = h.child;
                            continue
                        }
                        if (h === t)
                            break e;
                        for (; h.sibling === null; ) {
                            if (h.return === null || h.return === t)
                                break e;
                            h = h.return
                        }
                        h.sibling.return = h.return,
                        h = h.sibling
                    }
                    t.stateNode = r;
                    e: switch (Ie(r, i, l),
                    i) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        l = !!l.autoFocus;
                        break e;
                    case "img":
                        l = !0;
                        break e;
                    default:
                        l = !1
                    }
                    l && It(t)
                }
            }
            return De(t),
            ms(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== l && It(t);
            else {
                if (typeof l != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (e = fe.current,
                vl(t)) {
                    if (e = t.stateNode,
                    n = t.memoizedProps,
                    l = null,
                    i = Fe,
                    i !== null)
                        switch (i.tag) {
                        case 27:
                        case 5:
                            l = i.memoizedProps
                        }
                    e[$e] = t,
                    e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || dh(e.nodeValue, n)),
                    e || pn(t, !0)
                } else
                    e = iu(e).createTextNode(l),
                    e[$e] = t,
                    t.stateNode = e
            }
            return De(t),
            null;
        case 31:
            if (n = t.memoizedState,
            e === null || e.memoizedState !== null) {
                if (l = vl(t),
                n !== null) {
                    if (e === null) {
                        if (!l)
                            throw Error(o(318));
                        if (e = t.memoizedState,
                        e = e !== null ? e.dehydrated : null,
                        !e)
                            throw Error(o(557));
                        e[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    De(t),
                    e = !1
                } else
                    n = wr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n),
                    e = !0;
                if (!e)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return De(t),
            null;
        case 13:
            if (l = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (i = vl(t),
                l !== null && l.dehydrated !== null) {
                    if (e === null) {
                        if (!i)
                            throw Error(o(318));
                        if (i = t.memoizedState,
                        i = i !== null ? i.dehydrated : null,
                        !i)
                            throw Error(o(317));
                        i[$e] = t
                    } else
                        Zn(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    De(t),
                    i = !1
                } else
                    i = wr(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i),
                    i = !0;
                if (!i)
                    return t.flags & 256 ? (yt(t),
                    t) : (yt(t),
                    null)
            }
            return yt(t),
            (t.flags & 128) !== 0 ? (t.lanes = n,
            t) : (n = l !== null,
            e = e !== null && e.memoizedState !== null,
            n && (l = t.child,
            i = null,
            l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool),
            r = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (r = l.memoizedState.cachePool.pool),
            r !== i && (l.flags |= 2048)),
            n !== e && n && (t.child.flags |= 8192),
            Xi(t, t.updateQueue),
            De(t),
            null);
        case 4:
            return Be(),
            e === null && Us(t.stateNode.containerInfo),
            De(t),
            null;
        case 10:
            return $t(t.type),
            De(t),
            null;
        case 19:
            if (q(He),
            l = t.memoizedState,
            l === null)
                return De(t),
                null;
            if (i = (t.flags & 128) !== 0,
            r = l.rendering,
            r === null)
                if (i)
                    Sa(l, !1);
                else {
                    if (Ue !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (r = Mi(e),
                            r !== null) {
                                for (t.flags |= 128,
                                Sa(l, !1),
                                e = r.updateQueue,
                                t.updateQueue = e,
                                Xi(t, e),
                                t.subtreeFlags = 0,
                                e = n,
                                n = t.child; n !== null; )
                                    Qc(n, e),
                                    n = n.sibling;
                                return k(He, He.current & 1 | 2),
                                ye && Kt(t, l.treeForkCount),
                                t.child
                            }
                            e = e.sibling
                        }
                    l.tail !== null && ft() > $i && (t.flags |= 128,
                    i = !0,
                    Sa(l, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = Mi(r),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        Xi(t, e),
                        Sa(l, !0),
                        l.tail === null && l.tailMode === "hidden" && !r.alternate && !ye)
                            return De(t),
                            null
                    } else
                        2 * ft() - l.renderingStartTime > $i && n !== 536870912 && (t.flags |= 128,
                        i = !0,
                        Sa(l, !1),
                        t.lanes = 4194304);
                l.isBackwards ? (r.sibling = t.child,
                t.child = r) : (e = l.last,
                e !== null ? e.sibling = r : t.child = r,
                l.last = r)
            }
            return l.tail !== null ? (e = l.tail,
            l.rendering = e,
            l.tail = e.sibling,
            l.renderingStartTime = ft(),
            e.sibling = null,
            n = He.current,
            k(He, i ? n & 1 | 2 : n & 1),
            ye && Kt(t, l.treeForkCount),
            e) : (De(t),
            null);
        case 22:
        case 23:
            return yt(t),
            Br(),
            l = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192),
            l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (De(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : De(t),
            n = t.updateQueue,
            n !== null && Xi(t, n.retryQueue),
            n = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
            l = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            l !== n && (t.flags |= 2048),
            e !== null && q(Jn),
            null;
        case 24:
            return n = null,
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            $t(Ge),
            De(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function p0(e, t) {
        switch (Er(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return $t(Ge),
            Be(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return ti(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (yt(t),
                t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 13:
            if (yt(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                Zn()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return q(He),
            null;
        case 4:
            return Be(),
            null;
        case 10:
            return $t(t.type),
            null;
        case 22:
        case 23:
            return yt(t),
            Br(),
            e !== null && q(Jn),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return $t(Ge),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function yd(e, t) {
        switch (Er(t),
        t.tag) {
        case 3:
            $t(Ge),
            Be();
            break;
        case 26:
        case 27:
        case 5:
            ti(t);
            break;
        case 4:
            Be();
            break;
        case 31:
            t.memoizedState !== null && yt(t);
            break;
        case 13:
            yt(t);
            break;
        case 19:
            q(He);
            break;
        case 10:
            $t(t.type);
            break;
        case 22:
        case 23:
            yt(t),
            Br(),
            e !== null && q(Jn);
            break;
        case 24:
            $t(Ge)
        }
    }
    function ba(e, t) {
        try {
            var n = t.updateQueue
              , l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var i = l.next;
                n = i;
                do {
                    if ((n.tag & e) === e) {
                        l = void 0;
                        var r = n.create
                          , h = n.inst;
                        l = r(),
                        h.destroy = l
                    }
                    n = n.next
                } while (n !== i)
            }
        } catch (y) {
            Oe(t, t.return, y)
        }
    }
    function _n(e, t, n) {
        try {
            var l = t.updateQueue
              , i = l !== null ? l.lastEffect : null;
            if (i !== null) {
                var r = i.next;
                l = r;
                do {
                    if ((l.tag & e) === e) {
                        var h = l.inst
                          , y = h.destroy;
                        if (y !== void 0) {
                            h.destroy = void 0,
                            i = t;
                            var _ = n
                              , M = y;
                            try {
                                M()
                            } catch (B) {
                                Oe(i, _, B)
                            }
                        }
                    }
                    l = l.next
                } while (l !== r)
            }
        } catch (B) {
            Oe(t, t.return, B)
        }
    }
    function vd(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var n = e.stateNode;
            try {
                sf(t, n)
            } catch (l) {
                Oe(e, e.return, l)
            }
        }
    }
    function xd(e, t, n) {
        n.props = In(e.type, e.memoizedProps),
        n.state = e.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            Oe(e, t, l)
        }
    }
    function Ea(e, t) {
        try {
            var n = e.ref;
            if (n !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var l = e.stateNode;
                    break;
                case 30:
                    l = e.stateNode;
                    break;
                default:
                    l = e.stateNode
                }
                typeof n == "function" ? e.refCleanup = n(l) : n.current = l
            }
        } catch (i) {
            Oe(e, t, i)
        }
    }
    function Ht(e, t) {
        var n = e.ref
          , l = e.refCleanup;
        if (n !== null)
            if (typeof l == "function")
                try {
                    l()
                } catch (i) {
                    Oe(e, t, i)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (i) {
                    Oe(e, t, i)
                }
            else
                n.current = null
    }
    function Sd(e) {
        var t = e.type
          , n = e.memoizedProps
          , l = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && l.focus();
                break e;
            case "img":
                n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        } catch (i) {
            Oe(e, e.return, i)
        }
    }
    function gs(e, t, n) {
        try {
            var l = e.stateNode;
            H0(l, e.type, n, t),
            l[at] = t
        } catch (i) {
            Oe(e, e.return, i)
        }
    }
    function bd(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Nn(e.type) || e.tag === 4
    }
    function ps(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || bd(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && Nn(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function ys(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            t.appendChild(e),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = Xt));
        else if (l !== 4 && (l === 27 && Nn(e.type) && (n = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (ys(e, t, n),
            e = e.sibling; e !== null; )
                ys(e, t, n),
                e = e.sibling
    }
    function Zi(e, t, n) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (l !== 4 && (l === 27 && Nn(e.type) && (n = e.stateNode),
        e = e.child,
        e !== null))
            for (Zi(e, t, n),
            e = e.sibling; e !== null; )
                Zi(e, t, n),
                e = e.sibling
    }
    function Ed(e) {
        var t = e.stateNode
          , n = e.memoizedProps;
        try {
            for (var l = e.type, i = t.attributes; i.length; )
                t.removeAttributeNode(i[0]);
            Ie(t, l, n),
            t[$e] = e,
            t[at] = n
        } catch (r) {
            Oe(e, e.return, r)
        }
    }
    var en = !1
      , Qe = !1
      , vs = !1
      , _d = typeof WeakSet == "function" ? WeakSet : Set
      , Ke = null;
    function y0(e, t) {
        if (e = e.containerInfo,
        qs = du,
        e = Lc(e),
        fr(e)) {
            if ("selectionStart"in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var l = n.getSelection && n.getSelection();
                    if (l && l.rangeCount !== 0) {
                        n = l.anchorNode;
                        var i = l.anchorOffset
                          , r = l.focusNode;
                        l = l.focusOffset;
                        try {
                            n.nodeType,
                            r.nodeType
                        } catch {
                            n = null;
                            break e
                        }
                        var h = 0
                          , y = -1
                          , _ = -1
                          , M = 0
                          , B = 0
                          , Y = e
                          , z = null;
                        t: for (; ; ) {
                            for (var L; Y !== n || i !== 0 && Y.nodeType !== 3 || (y = h + i),
                            Y !== r || l !== 0 && Y.nodeType !== 3 || (_ = h + l),
                            Y.nodeType === 3 && (h += Y.nodeValue.length),
                            (L = Y.firstChild) !== null; )
                                z = Y,
                                Y = L;
                            for (; ; ) {
                                if (Y === e)
                                    break t;
                                if (z === n && ++M === i && (y = h),
                                z === r && ++B === l && (_ = h),
                                (L = Y.nextSibling) !== null)
                                    break;
                                Y = z,
                                z = Y.parentNode
                            }
                            Y = L
                        }
                        n = y === -1 || _ === -1 ? null : {
                            start: y,
                            end: _
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (Gs = {
            focusedElem: e,
            selectionRange: n
        },
        du = !1,
        Ke = t; Ke !== null; )
            if (t = Ke,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                Ke = e;
            else
                for (; Ke !== null; ) {
                    switch (t = Ke,
                    r = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        if ((e & 4) !== 0 && (e = t.updateQueue,
                        e = e !== null ? e.events : null,
                        e !== null))
                            for (n = 0; n < e.length; n++)
                                i = e[n],
                                i.ref.impl = i.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && r !== null) {
                            e = void 0,
                            n = t,
                            i = r.memoizedProps,
                            r = r.memoizedState,
                            l = n.stateNode;
                            try {
                                var F = In(n.type, i);
                                e = l.getSnapshotBeforeUpdate(F, r),
                                l.__reactInternalSnapshotBeforeUpdate = e
                            } catch (ne) {
                                Oe(n, n.return, ne)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            n = e.nodeType,
                            n === 9)
                                Qs(e);
                            else if (n === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Qs(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        Ke = e;
                        break
                    }
                    Ke = t.return
                }
    }
    function wd(e, t, n) {
        var l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            nn(e, n),
            l & 4 && ba(5, n);
            break;
        case 1:
            if (nn(e, n),
            l & 4)
                if (e = n.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (h) {
                        Oe(n, n.return, h)
                    }
                else {
                    var i = In(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (h) {
                        Oe(n, n.return, h)
                    }
                }
            l & 64 && vd(n),
            l & 512 && Ea(n, n.return);
            break;
        case 3:
            if (nn(e, n),
            l & 64 && (e = n.updateQueue,
            e !== null)) {
                if (t = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        t = n.child.stateNode;
                        break;
                    case 1:
                        t = n.child.stateNode
                    }
                try {
                    sf(e, t)
                } catch (h) {
                    Oe(n, n.return, h)
                }
            }
            break;
        case 27:
            t === null && l & 4 && Ed(n);
        case 26:
        case 5:
            nn(e, n),
            t === null && l & 4 && Sd(n),
            l & 512 && Ea(n, n.return);
            break;
        case 12:
            nn(e, n);
            break;
        case 31:
            nn(e, n),
            l & 4 && Od(e, n);
            break;
        case 13:
            nn(e, n),
            l & 4 && Td(e, n),
            l & 64 && (e = n.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (n = C0.bind(null, n),
            k0(e, n))));
            break;
        case 22:
            if (l = n.memoizedState !== null || en,
            !l) {
                t = t !== null && t.memoizedState !== null || Qe,
                i = en;
                var r = Qe;
                en = l,
                (Qe = t) && !r ? ln(e, n, (n.subtreeFlags & 8772) !== 0) : nn(e, n),
                en = i,
                Qe = r
            }
            break;
        case 30:
            break;
        default:
            nn(e, n)
        }
    }
    function Ad(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        Ad(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && Ju(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var Le = null
      , ut = !1;
    function tn(e, t, n) {
        for (n = n.child; n !== null; )
            Cd(e, t, n),
            n = n.sibling
    }
    function Cd(e, t, n) {
        if (dt && typeof dt.onCommitFiberUnmount == "function")
            try {
                dt.onCommitFiberUnmount(kl, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Qe || Ht(n, t),
            tn(e, t, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Qe || Ht(n, t);
            var l = Le
              , i = ut;
            Nn(n.type) && (Le = n.stateNode,
            ut = !1),
            tn(e, t, n),
            Ma(n.stateNode),
            Le = l,
            ut = i;
            break;
        case 5:
            Qe || Ht(n, t);
        case 6:
            if (l = Le,
            i = ut,
            Le = null,
            tn(e, t, n),
            Le = l,
            ut = i,
            Le !== null)
                if (ut)
                    try {
                        (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(n.stateNode)
                    } catch (r) {
                        Oe(n, t, r)
                    }
                else
                    try {
                        Le.removeChild(n.stateNode)
                    } catch (r) {
                        Oe(n, t, r)
                    }
            break;
        case 18:
            Le !== null && (ut ? (e = Le,
            vh(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode),
            ql(e)) : vh(Le, n.stateNode));
            break;
        case 4:
            l = Le,
            i = ut,
            Le = n.stateNode.containerInfo,
            ut = !0,
            tn(e, t, n),
            Le = l,
            ut = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            _n(2, n, t),
            Qe || _n(4, n, t),
            tn(e, t, n);
            break;
        case 1:
            Qe || (Ht(n, t),
            l = n.stateNode,
            typeof l.componentWillUnmount == "function" && xd(n, t, l)),
            tn(e, t, n);
            break;
        case 21:
            tn(e, t, n);
            break;
        case 22:
            Qe = (l = Qe) || n.memoizedState !== null,
            tn(e, t, n),
            Qe = l;
            break;
        default:
            tn(e, t, n)
        }
    }
    function Od(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null))) {
            e = e.dehydrated;
            try {
                ql(e)
            } catch (n) {
                Oe(t, t.return, n)
            }
        }
    }
    function Td(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                ql(e)
            } catch (n) {
                Oe(t, t.return, n)
            }
    }
    function v0(e) {
        switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new _d),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new _d),
            t;
        default:
            throw Error(o(435, e.tag))
        }
    }
    function ki(e, t) {
        var n = v0(e);
        t.forEach(function(l) {
            if (!n.has(l)) {
                n.add(l);
                var i = O0.bind(null, e, l);
                l.then(i, i)
            }
        })
    }
    function rt(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var i = n[l]
                  , r = e
                  , h = t
                  , y = h;
                e: for (; y !== null; ) {
                    switch (y.tag) {
                    case 27:
                        if (Nn(y.type)) {
                            Le = y.stateNode,
                            ut = !1;
                            break e
                        }
                        break;
                    case 5:
                        Le = y.stateNode,
                        ut = !1;
                        break e;
                    case 3:
                    case 4:
                        Le = y.stateNode.containerInfo,
                        ut = !0;
                        break e
                    }
                    y = y.return
                }
                if (Le === null)
                    throw Error(o(160));
                Cd(r, h, i),
                Le = null,
                ut = !1,
                r = i.alternate,
                r !== null && (r.return = null),
                i.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                Rd(t, e),
                t = t.sibling
    }
    var Dt = null;
    function Rd(e, t) {
        var n = e.alternate
          , l = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            rt(t, e),
            st(e),
            l & 4 && (_n(3, e, e.return),
            ba(3, e),
            _n(5, e, e.return));
            break;
        case 1:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 64 && en && (e = e.updateQueue,
            e !== null && (l = e.callbacks,
            l !== null && (n = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
            break;
        case 26:
            var i = Dt;
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            l & 4) {
                var r = n !== null ? n.memoizedState : null;
                if (l = e.memoizedState,
                n === null)
                    if (l === null)
                        if (e.stateNode === null) {
                            e: {
                                l = e.type,
                                n = e.memoizedProps,
                                i = i.ownerDocument || i;
                                t: switch (l) {
                                case "title":
                                    r = i.getElementsByTagName("title")[0],
                                    (!r || r[$l] || r[$e] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(l),
                                    i.head.insertBefore(r, i.querySelector("head > title"))),
                                    Ie(r, l, n),
                                    r[$e] = e,
                                    ke(r),
                                    l = r;
                                    break e;
                                case "link":
                                    var h = Rh("link", "href", i).get(l + (n.href || ""));
                                    if (h) {
                                        for (var y = 0; y < h.length; y++)
                                            if (r = h[y],
                                            r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    r = i.createElement(l),
                                    Ie(r, l, n),
                                    i.head.appendChild(r);
                                    break;
                                case "meta":
                                    if (h = Rh("meta", "content", i).get(l + (n.content || ""))) {
                                        for (y = 0; y < h.length; y++)
                                            if (r = h[y],
                                            r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                h.splice(y, 1);
                                                break t
                                            }
                                    }
                                    r = i.createElement(l),
                                    Ie(r, l, n),
                                    i.head.appendChild(r);
                                    break;
                                default:
                                    throw Error(o(468, l))
                                }
                                r[$e] = e,
                                ke(r),
                                l = r
                            }
                            e.stateNode = l
                        } else
                            Nh(i, e.type, e.stateNode);
                    else
                        e.stateNode = Th(i, l, e.memoizedProps);
                else
                    r !== l ? (r === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : r.count--,
                    l === null ? Nh(i, e.type, e.stateNode) : Th(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && gs(e, e.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            n !== null && l & 4 && gs(e, e.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (rt(t, e),
            st(e),
            l & 512 && (Qe || n === null || Ht(n, n.return)),
            e.flags & 32) {
                i = e.stateNode;
                try {
                    sl(i, "")
                } catch (F) {
                    Oe(e, e.return, F)
                }
            }
            l & 4 && e.stateNode != null && (i = e.memoizedProps,
            gs(e, i, n !== null ? n.memoizedProps : i)),
            l & 1024 && (vs = !0);
            break;
        case 6:
            if (rt(t, e),
            st(e),
            l & 4) {
                if (e.stateNode === null)
                    throw Error(o(162));
                l = e.memoizedProps,
                n = e.stateNode;
                try {
                    n.nodeValue = l
                } catch (F) {
                    Oe(e, e.return, F)
                }
            }
            break;
        case 3:
            if (su = null,
            i = Dt,
            Dt = uu(t.containerInfo),
            rt(t, e),
            Dt = i,
            st(e),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    ql(t.containerInfo)
                } catch (F) {
                    Oe(e, e.return, F)
                }
            vs && (vs = !1,
            Nd(e));
            break;
        case 4:
            l = Dt,
            Dt = uu(e.stateNode.containerInfo),
            rt(t, e),
            st(e),
            Dt = l;
            break;
        case 12:
            rt(t, e),
            st(e);
            break;
        case 31:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 13:
            rt(t, e),
            st(e),
            e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Ji = ft()),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 22:
            i = e.memoizedState !== null;
            var _ = n !== null && n.memoizedState !== null
              , M = en
              , B = Qe;
            if (en = M || i,
            Qe = B || _,
            rt(t, e),
            Qe = B,
            en = M,
            st(e),
            l & 8192)
                e: for (t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || _ || en || Qe || el(e)),
                n = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (n === null) {
                            _ = n = t;
                            try {
                                if (r = _.stateNode,
                                i)
                                    h = r.style,
                                    typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                                else {
                                    y = _.stateNode;
                                    var Y = _.memoizedProps.style
                                      , z = Y != null && Y.hasOwnProperty("display") ? Y.display : null;
                                    y.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim()
                                }
                            } catch (F) {
                                Oe(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (n === null) {
                            _ = t;
                            try {
                                _.stateNode.nodeValue = i ? "" : _.memoizedProps
                            } catch (F) {
                                Oe(_, _.return, F)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (n === null) {
                            _ = t;
                            try {
                                var L = _.stateNode;
                                i ? xh(L, !0) : xh(_.stateNode, !1)
                            } catch (F) {
                                Oe(_, _.return, F)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        n === t && (n = null),
                        t = t.return
                    }
                    n === t && (n = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            l & 4 && (l = e.updateQueue,
            l !== null && (n = l.retryQueue,
            n !== null && (l.retryQueue = null,
            ki(e, n))));
            break;
        case 19:
            rt(t, e),
            st(e),
            l & 4 && (l = e.updateQueue,
            l !== null && (e.updateQueue = null,
            ki(e, l)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            rt(t, e),
            st(e)
        }
    }
    function st(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var n, l = e.return; l !== null; ) {
                    if (bd(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null)
                    throw Error(o(160));
                switch (n.tag) {
                case 27:
                    var i = n.stateNode
                      , r = ps(e);
                    Zi(e, r, i);
                    break;
                case 5:
                    var h = n.stateNode;
                    n.flags & 32 && (sl(h, ""),
                    n.flags &= -33);
                    var y = ps(e);
                    Zi(e, y, h);
                    break;
                case 3:
                case 4:
                    var _ = n.stateNode.containerInfo
                      , M = ps(e);
                    ys(e, M, _);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (B) {
                Oe(e, e.return, B)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Nd(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                Nd(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function nn(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                wd(e, t.alternate, t),
                t = t.sibling
    }
    function el(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                _n(4, t, t.return),
                el(t);
                break;
            case 1:
                Ht(t, t.return);
                var n = t.stateNode;
                typeof n.componentWillUnmount == "function" && xd(t, t.return, n),
                el(t);
                break;
            case 27:
                Ma(t.stateNode);
            case 26:
            case 5:
                Ht(t, t.return),
                el(t);
                break;
            case 22:
                t.memoizedState === null && el(t);
                break;
            case 30:
                el(t);
                break;
            default:
                el(t)
            }
            e = e.sibling
        }
    }
    function ln(e, t, n) {
        for (n = n && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var l = t.alternate
              , i = e
              , r = t
              , h = r.flags;
            switch (r.tag) {
            case 0:
            case 11:
            case 15:
                ln(i, r, n),
                ba(4, r);
                break;
            case 1:
                if (ln(i, r, n),
                l = r,
                i = l.stateNode,
                typeof i.componentDidMount == "function")
                    try {
                        i.componentDidMount()
                    } catch (M) {
                        Oe(l, l.return, M)
                    }
                if (l = r,
                i = l.updateQueue,
                i !== null) {
                    var y = l.stateNode;
                    try {
                        var _ = i.shared.hiddenCallbacks;
                        if (_ !== null)
                            for (i.shared.hiddenCallbacks = null,
                            i = 0; i < _.length; i++)
                                rf(_[i], y)
                    } catch (M) {
                        Oe(l, l.return, M)
                    }
                }
                n && h & 64 && vd(r),
                Ea(r, r.return);
                break;
            case 27:
                Ed(r);
            case 26:
            case 5:
                ln(i, r, n),
                n && l === null && h & 4 && Sd(r),
                Ea(r, r.return);
                break;
            case 12:
                ln(i, r, n);
                break;
            case 31:
                ln(i, r, n),
                n && h & 4 && Od(i, r);
                break;
            case 13:
                ln(i, r, n),
                n && h & 4 && Td(i, r);
                break;
            case 22:
                r.memoizedState === null && ln(i, r, n),
                Ea(r, r.return);
                break;
            case 30:
                break;
            default:
                ln(i, r, n)
            }
            t = t.sibling
        }
    }
    function xs(e, t) {
        var n = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++,
        n != null && sa(n))
    }
    function Ss(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && sa(e))
    }
    function Lt(e, t, n, l) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                Md(e, t, n, l),
                t = t.sibling
    }
    function Md(e, t, n, l) {
        var i = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Lt(e, t, n, l),
            i & 2048 && ba(9, t);
            break;
        case 1:
            Lt(e, t, n, l);
            break;
        case 3:
            Lt(e, t, n, l),
            i & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && sa(e)));
            break;
        case 12:
            if (i & 2048) {
                Lt(e, t, n, l),
                e = t.stateNode;
                try {
                    var r = t.memoizedProps
                      , h = r.id
                      , y = r.onPostCommit;
                    typeof y == "function" && y(h, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (_) {
                    Oe(t, t.return, _)
                }
            } else
                Lt(e, t, n, l);
            break;
        case 31:
            Lt(e, t, n, l);
            break;
        case 13:
            Lt(e, t, n, l);
            break;
        case 23:
            break;
        case 22:
            r = t.stateNode,
            h = t.alternate,
            t.memoizedState !== null ? r._visibility & 2 ? Lt(e, t, n, l) : _a(e, t) : r._visibility & 2 ? Lt(e, t, n, l) : (r._visibility |= 2,
            Tl(e, t, n, l, (t.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && xs(h, t);
            break;
        case 24:
            Lt(e, t, n, l),
            i & 2048 && Ss(t.alternate, t);
            break;
        default:
            Lt(e, t, n, l)
        }
    }
    function Tl(e, t, n, l, i) {
        for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var r = e
              , h = t
              , y = n
              , _ = l
              , M = h.flags;
            switch (h.tag) {
            case 0:
            case 11:
            case 15:
                Tl(r, h, y, _, i),
                ba(8, h);
                break;
            case 23:
                break;
            case 22:
                var B = h.stateNode;
                h.memoizedState !== null ? B._visibility & 2 ? Tl(r, h, y, _, i) : _a(r, h) : (B._visibility |= 2,
                Tl(r, h, y, _, i)),
                i && M & 2048 && xs(h.alternate, h);
                break;
            case 24:
                Tl(r, h, y, _, i),
                i && M & 2048 && Ss(h.alternate, h);
                break;
            default:
                Tl(r, h, y, _, i)
            }
            t = t.sibling
        }
    }
    function _a(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var n = e
                  , l = t
                  , i = l.flags;
                switch (l.tag) {
                case 22:
                    _a(n, l),
                    i & 2048 && xs(l.alternate, l);
                    break;
                case 24:
                    _a(n, l),
                    i & 2048 && Ss(l.alternate, l);
                    break;
                default:
                    _a(n, l)
                }
                t = t.sibling
            }
    }
    var wa = 8192;
    function Rl(e, t, n) {
        if (e.subtreeFlags & wa)
            for (e = e.child; e !== null; )
                zd(e, t, n),
                e = e.sibling
    }
    function zd(e, t, n) {
        switch (e.tag) {
        case 26:
            Rl(e, t, n),
            e.flags & wa && e.memoizedState !== null && ay(n, Dt, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            Rl(e, t, n);
            break;
        case 3:
        case 4:
            var l = Dt;
            Dt = uu(e.stateNode.containerInfo),
            Rl(e, t, n),
            Dt = l;
            break;
        case 22:
            e.memoizedState === null && (l = e.alternate,
            l !== null && l.memoizedState !== null ? (l = wa,
            wa = 16777216,
            Rl(e, t, n),
            wa = l) : Rl(e, t, n));
            break;
        default:
            Rl(e, t, n)
        }
    }
    function Dd(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function Aa(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    jd(l, e)
                }
            Dd(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                Ld(e),
                e = e.sibling
    }
    function Ld(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Aa(e),
            e.flags & 2048 && _n(9, e, e.return);
            break;
        case 3:
            Aa(e);
            break;
        case 12:
            Aa(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            Ki(e)) : Aa(e);
            break;
        default:
            Aa(e)
        }
    }
    function Ki(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var n = 0; n < t.length; n++) {
                    var l = t[n];
                    Ke = l,
                    jd(l, e)
                }
            Dd(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                _n(8, t, t.return),
                Ki(t);
                break;
            case 22:
                n = t.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                Ki(t));
                break;
            default:
                Ki(t)
            }
            e = e.sibling
        }
    }
    function jd(e, t) {
        for (; Ke !== null; ) {
            var n = Ke;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                _n(8, n, t);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var l = n.memoizedState.cachePool.pool;
                    l != null && l.refCount++
                }
                break;
            case 24:
                sa(n.memoizedState.cache)
            }
            if (l = n.child,
            l !== null)
                l.return = n,
                Ke = l;
            else
                e: for (n = e; Ke !== null; ) {
                    l = Ke;
                    var i = l.sibling
                      , r = l.return;
                    if (Ad(l),
                    l === n) {
                        Ke = null;
                        break e
                    }
                    if (i !== null) {
                        i.return = r,
                        Ke = i;
                        break e
                    }
                    Ke = r
                }
        }
    }
    var x0 = {
        getCacheForType: function(e) {
            var t = We(Ge)
              , n = t.data.get(e);
            return n === void 0 && (n = e(),
            t.data.set(e, n)),
            n
        },
        cacheSignal: function() {
            return We(Ge).controller.signal
        }
    }
      , S0 = typeof WeakMap == "function" ? WeakMap : Map
      , be = 0
      , Me = null
      , de = null
      , me = 0
      , Ce = 0
      , vt = null
      , wn = !1
      , Nl = !1
      , bs = !1
      , an = 0
      , Ue = 0
      , An = 0
      , tl = 0
      , Es = 0
      , xt = 0
      , Ml = 0
      , Ca = null
      , ot = null
      , _s = !1
      , Ji = 0
      , Ud = 0
      , $i = 1 / 0
      , Fi = null
      , Cn = null
      , Xe = 0
      , On = null
      , zl = null
      , un = 0
      , ws = 0
      , As = null
      , Bd = null
      , Oa = 0
      , Cs = null;
    function St() {
        return (be & 2) !== 0 && me !== 0 ? me & -me : j.T !== null ? zs() : Po()
    }
    function Hd() {
        if (xt === 0)
            if ((me & 536870912) === 0 || ye) {
                var e = ai;
                ai <<= 1,
                (ai & 3932160) === 0 && (ai = 262144),
                xt = e
            } else
                xt = 536870912;
        return e = pt.current,
        e !== null && (e.flags |= 32),
        xt
    }
    function ct(e, t, n) {
        (e === Me && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null) && (Dl(e, 0),
        Tn(e, me, xt, !1)),
        Jl(e, n),
        ((be & 2) === 0 || e !== Me) && (e === Me && ((be & 2) === 0 && (tl |= n),
        Ue === 4 && Tn(e, me, xt, !1)),
        qt(e))
    }
    function qd(e, t, n) {
        if ((be & 6) !== 0)
            throw Error(o(327));
        var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Kl(e, t)
          , i = l ? _0(e, t) : Ts(e, t, !0)
          , r = l;
        do {
            if (i === 0) {
                Nl && !l && Tn(e, t, 0, !1);
                break
            } else {
                if (n = e.current.alternate,
                r && !b0(n)) {
                    i = Ts(e, t, !1),
                    r = !1;
                    continue
                }
                if (i === 2) {
                    if (r = t,
                    e.errorRecoveryDisabledLanes & r)
                        var h = 0;
                    else
                        h = e.pendingLanes & -536870913,
                        h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
                    if (h !== 0) {
                        t = h;
                        e: {
                            var y = e;
                            i = Ca;
                            var _ = y.current.memoizedState.isDehydrated;
                            if (_ && (Dl(y, h).flags |= 256),
                            h = Ts(y, h, !1),
                            h !== 2) {
                                if (bs && !_) {
                                    y.errorRecoveryDisabledLanes |= r,
                                    tl |= r,
                                    i = 4;
                                    break e
                                }
                                r = ot,
                                ot = i,
                                r !== null && (ot === null ? ot = r : ot.push.apply(ot, r))
                            }
                            i = h
                        }
                        if (r = !1,
                        i !== 2)
                            continue
                    }
                }
                if (i === 1) {
                    Dl(e, 0),
                    Tn(e, t, 0, !0);
                    break
                }
                e: {
                    switch (l = e,
                    r = i,
                    r) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        Tn(l, t, xt, !wn);
                        break e;
                    case 2:
                        ot = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (i = Ji + 300 - ft(),
                    10 < i)) {
                        if (Tn(l, t, xt, !wn),
                        ui(l, 0, !0) !== 0)
                            break e;
                        un = t,
                        l.timeoutHandle = ph(Gd.bind(null, l, n, ot, Fi, _s, t, xt, tl, Ml, wn, r, "Throttled", -0, 0), i);
                        break e
                    }
                    Gd(l, n, ot, Fi, _s, t, xt, tl, Ml, wn, r, null, -0, 0)
                }
            }
            break
        } while (!0);
        qt(e)
    }
    function Gd(e, t, n, l, i, r, h, y, _, M, B, Y, z, L) {
        if (e.timeoutHandle = -1,
        Y = t.subtreeFlags,
        Y & 8192 || (Y & 16785408) === 16785408) {
            Y = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Xt
            },
            zd(t, r, Y);
            var F = (r & 62914560) === r ? Ji - ft() : (r & 4194048) === r ? Ud - ft() : 0;
            if (F = iy(Y, F),
            F !== null) {
                un = r,
                e.cancelPendingCommit = F(Jd.bind(null, e, t, r, n, l, i, h, y, _, B, Y, null, z, L)),
                Tn(e, r, h, !M);
                return
            }
        }
        Jd(e, t, r, n, l, i, h, y, _)
    }
    function b0(e) {
        for (var t = e; ; ) {
            var n = t.tag;
            if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var i = n[l]
                      , r = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!mt(r(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function Tn(e, t, n, l) {
        t &= ~Es,
        t &= ~tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        l && (e.warmLanes |= t),
        l = e.expirationTimes;
        for (var i = t; 0 < i; ) {
            var r = 31 - ht(i)
              , h = 1 << r;
            l[r] = -1,
            i &= ~h
        }
        n !== 0 && $o(e, n, t)
    }
    function Wi() {
        return (be & 6) === 0 ? (Ta(0),
        !1) : !0
    }
    function Os() {
        if (de !== null) {
            if (Ce === 0)
                var e = de.return;
            else
                e = de,
                Jt = kn = null,
                Qr(e),
                _l = null,
                ca = 0,
                e = de;
            for (; e !== null; )
                yd(e.alternate, e),
                e = e.return;
            de = null
        }
    }
    function Dl(e, t) {
        var n = e.timeoutHandle;
        n !== -1 && (e.timeoutHandle = -1,
        Y0(n)),
        n = e.cancelPendingCommit,
        n !== null && (e.cancelPendingCommit = null,
        n()),
        un = 0,
        Os(),
        Me = e,
        de = n = kt(e.current, null),
        me = t,
        Ce = 0,
        vt = null,
        wn = !1,
        Nl = Kl(e, t),
        bs = !1,
        Ml = xt = Es = tl = An = Ue = 0,
        ot = Ca = null,
        _s = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var l = e.entangledLanes;
        if (l !== 0)
            for (e = e.entanglements,
            l &= t; 0 < l; ) {
                var i = 31 - ht(l)
                  , r = 1 << i;
                t |= e[i],
                l &= ~r
            }
        return an = t,
        vi(),
        n
    }
    function Yd(e, t) {
        re = null,
        j.H = va,
        t === El || t === Ci ? (t = nf(),
        Ce = 3) : t === Mr ? (t = nf(),
        Ce = 4) : Ce = t === is ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        vt = t,
        de === null && (Ue = 1,
        Gi(e, wt(t, e.current)))
    }
    function Vd() {
        var e = pt.current;
        return e === null ? !0 : (me & 4194048) === me ? Tt === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === Tt : !1
    }
    function Qd() {
        var e = j.H;
        return j.H = va,
        e === null ? va : e
    }
    function Xd() {
        var e = j.A;
        return j.A = x0,
        e
    }
    function Pi() {
        Ue = 4,
        wn || (me & 4194048) !== me && pt.current !== null || (Nl = !0),
        (An & 134217727) === 0 && (tl & 134217727) === 0 || Me === null || Tn(Me, me, xt, !1)
    }
    function Ts(e, t, n) {
        var l = be;
        be |= 2;
        var i = Qd()
          , r = Xd();
        (Me !== e || me !== t) && (Fi = null,
        Dl(e, t)),
        t = !1;
        var h = Ue;
        e: do
            try {
                if (Ce !== 0 && de !== null) {
                    var y = de
                      , _ = vt;
                    switch (Ce) {
                    case 8:
                        Os(),
                        h = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        pt.current === null && (t = !0);
                        var M = Ce;
                        if (Ce = 0,
                        vt = null,
                        Ll(e, y, _, M),
                        n && Nl) {
                            h = 0;
                            break e
                        }
                        break;
                    default:
                        M = Ce,
                        Ce = 0,
                        vt = null,
                        Ll(e, y, _, M)
                    }
                }
                E0(),
                h = Ue;
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        Jt = kn = null,
        be = l,
        j.H = i,
        j.A = r,
        de === null && (Me = null,
        me = 0,
        vi()),
        h
    }
    function E0() {
        for (; de !== null; )
            Zd(de)
    }
    function _0(e, t) {
        var n = be;
        be |= 2;
        var l = Qd()
          , i = Xd();
        Me !== e || me !== t ? (Fi = null,
        $i = ft() + 500,
        Dl(e, t)) : Nl = Kl(e, t);
        e: do
            try {
                if (Ce !== 0 && de !== null) {
                    t = de;
                    var r = vt;
                    t: switch (Ce) {
                    case 1:
                        Ce = 0,
                        vt = null,
                        Ll(e, t, r, 1);
                        break;
                    case 2:
                    case 9:
                        if (ef(r)) {
                            Ce = 0,
                            vt = null,
                            kd(t);
                            break
                        }
                        t = function() {
                            Ce !== 2 && Ce !== 9 || Me !== e || (Ce = 7),
                            qt(e)
                        }
                        ,
                        r.then(t, t);
                        break e;
                    case 3:
                        Ce = 7;
                        break e;
                    case 4:
                        Ce = 5;
                        break e;
                    case 7:
                        ef(r) ? (Ce = 0,
                        vt = null,
                        kd(t)) : (Ce = 0,
                        vt = null,
                        Ll(e, t, r, 7));
                        break;
                    case 5:
                        var h = null;
                        switch (de.tag) {
                        case 26:
                            h = de.memoizedState;
                        case 5:
                        case 27:
                            var y = de;
                            if (h ? Mh(h) : y.stateNode.complete) {
                                Ce = 0,
                                vt = null;
                                var _ = y.sibling;
                                if (_ !== null)
                                    de = _;
                                else {
                                    var M = y.return;
                                    M !== null ? (de = M,
                                    Ii(M)) : de = null
                                }
                                break t
                            }
                        }
                        Ce = 0,
                        vt = null,
                        Ll(e, t, r, 5);
                        break;
                    case 6:
                        Ce = 0,
                        vt = null,
                        Ll(e, t, r, 6);
                        break;
                    case 8:
                        Os(),
                        Ue = 6;
                        break e;
                    default:
                        throw Error(o(462))
                    }
                }
                w0();
                break
            } catch (B) {
                Yd(e, B)
            }
        while (!0);
        return Jt = kn = null,
        j.H = l,
        j.A = i,
        be = n,
        de !== null ? 0 : (Me = null,
        me = 0,
        vi(),
        Ue)
    }
    function w0() {
        for (; de !== null && !Kg(); )
            Zd(de)
    }
    function Zd(e) {
        var t = gd(e.alternate, e, an);
        e.memoizedProps = e.pendingProps,
        t === null ? Ii(e) : de = t
    }
    function kd(e) {
        var t = e
          , n = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = od(n, t, t.pendingProps, t.type, void 0, me);
            break;
        case 11:
            t = od(n, t, t.pendingProps, t.type.render, t.ref, me);
            break;
        case 5:
            Qr(t);
        default:
            yd(n, t),
            t = de = Qc(t, an),
            t = gd(n, t, an)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? Ii(e) : de = t
    }
    function Ll(e, t, n, l) {
        Jt = kn = null,
        Qr(t),
        _l = null,
        ca = 0;
        var i = t.return;
        try {
            if (d0(e, i, t, n, me)) {
                Ue = 1,
                Gi(e, wt(n, e.current)),
                de = null;
                return
            }
        } catch (r) {
            if (i !== null)
                throw de = i,
                r;
            Ue = 1,
            Gi(e, wt(n, e.current)),
            de = null;
            return
        }
        t.flags & 32768 ? (ye || l === 1 ? e = !0 : Nl || (me & 536870912) !== 0 ? e = !1 : (wn = e = !0,
        (l === 2 || l === 9 || l === 3 || l === 6) && (l = pt.current,
        l !== null && l.tag === 13 && (l.flags |= 16384))),
        Kd(t, e)) : Ii(t)
    }
    function Ii(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                Kd(t, wn);
                return
            }
            e = t.return;
            var n = g0(t.alternate, t, an);
            if (n !== null) {
                de = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                de = t;
                return
            }
            de = t = e
        } while (t !== null);
        Ue === 0 && (Ue = 5)
    }
    function Kd(e, t) {
        do {
            var n = p0(e.alternate, e);
            if (n !== null) {
                n.flags &= 32767,
                de = n;
                return
            }
            if (n = e.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                de = e;
                return
            }
            de = e = n
        } while (e !== null);
        Ue = 6,
        de = null
    }
    function Jd(e, t, n, l, i, r, h, y, _) {
        e.cancelPendingCommit = null;
        do
            eu();
        while (Xe !== 0);
        if ((be & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(o(177));
            if (r = t.lanes | t.childLanes,
            r |= pr,
            lp(e, n, r, h, y, _),
            e === Me && (de = Me = null,
            me = 0),
            zl = t,
            On = e,
            un = n,
            ws = r,
            As = i,
            Bd = l,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            T0(ni, function() {
                return Id(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            l = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || l) {
                l = j.T,
                j.T = null,
                i = X.p,
                X.p = 2,
                h = be,
                be |= 4;
                try {
                    y0(e, t, n)
                } finally {
                    be = h,
                    X.p = i,
                    j.T = l
                }
            }
            Xe = 1,
            $d(),
            Fd(),
            Wd()
        }
    }
    function $d() {
        if (Xe === 1) {
            Xe = 0;
            var e = On
              , t = zl
              , n = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || n) {
                n = j.T,
                j.T = null;
                var l = X.p;
                X.p = 2;
                var i = be;
                be |= 4;
                try {
                    Rd(t, e);
                    var r = Gs
                      , h = Lc(e.containerInfo)
                      , y = r.focusedElem
                      , _ = r.selectionRange;
                    if (h !== y && y && y.ownerDocument && Dc(y.ownerDocument.documentElement, y)) {
                        if (_ !== null && fr(y)) {
                            var M = _.start
                              , B = _.end;
                            if (B === void 0 && (B = M),
                            "selectionStart"in y)
                                y.selectionStart = M,
                                y.selectionEnd = Math.min(B, y.value.length);
                            else {
                                var Y = y.ownerDocument || document
                                  , z = Y && Y.defaultView || window;
                                if (z.getSelection) {
                                    var L = z.getSelection()
                                      , F = y.textContent.length
                                      , ne = Math.min(_.start, F)
                                      , Ne = _.end === void 0 ? ne : Math.min(_.end, F);
                                    !L.extend && ne > Ne && (h = Ne,
                                    Ne = ne,
                                    ne = h);
                                    var R = zc(y, ne)
                                      , C = zc(y, Ne);
                                    if (R && C && (L.rangeCount !== 1 || L.anchorNode !== R.node || L.anchorOffset !== R.offset || L.focusNode !== C.node || L.focusOffset !== C.offset)) {
                                        var N = Y.createRange();
                                        N.setStart(R.node, R.offset),
                                        L.removeAllRanges(),
                                        ne > Ne ? (L.addRange(N),
                                        L.extend(C.node, C.offset)) : (N.setEnd(C.node, C.offset),
                                        L.addRange(N))
                                    }
                                }
                            }
                        }
                        for (Y = [],
                        L = y; L = L.parentNode; )
                            L.nodeType === 1 && Y.push({
                                element: L,
                                left: L.scrollLeft,
                                top: L.scrollTop
                            });
                        for (typeof y.focus == "function" && y.focus(),
                        y = 0; y < Y.length; y++) {
                            var G = Y[y];
                            G.element.scrollLeft = G.left,
                            G.element.scrollTop = G.top
                        }
                    }
                    du = !!qs,
                    Gs = qs = null
                } finally {
                    be = i,
                    X.p = l,
                    j.T = n
                }
            }
            e.current = t,
            Xe = 2
        }
    }
    function Fd() {
        if (Xe === 2) {
            Xe = 0;
            var e = On
              , t = zl
              , n = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || n) {
                n = j.T,
                j.T = null;
                var l = X.p;
                X.p = 2;
                var i = be;
                be |= 4;
                try {
                    wd(e, t.alternate, t)
                } finally {
                    be = i,
                    X.p = l,
                    j.T = n
                }
            }
            Xe = 3
        }
    }
    function Wd() {
        if (Xe === 4 || Xe === 3) {
            Xe = 0,
            Jg();
            var e = On
              , t = zl
              , n = un
              , l = Bd;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0,
            zl = On = null,
            Pd(e, e.pendingLanes));
            var i = e.pendingLanes;
            if (i === 0 && (Cn = null),
            ku(n),
            t = t.stateNode,
            dt && typeof dt.onCommitFiberRoot == "function")
                try {
                    dt.onCommitFiberRoot(kl, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (l !== null) {
                t = j.T,
                i = X.p,
                X.p = 2,
                j.T = null;
                try {
                    for (var r = e.onRecoverableError, h = 0; h < l.length; h++) {
                        var y = l[h];
                        r(y.value, {
                            componentStack: y.stack
                        })
                    }
                } finally {
                    j.T = t,
                    X.p = i
                }
            }
            (un & 3) !== 0 && eu(),
            qt(e),
            i = e.pendingLanes,
            (n & 261930) !== 0 && (i & 42) !== 0 ? e === Cs ? Oa++ : (Oa = 0,
            Cs = e) : Oa = 0,
            Ta(0)
        }
    }
    function Pd(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        sa(t)))
    }
    function eu() {
        return $d(),
        Fd(),
        Wd(),
        Id()
    }
    function Id() {
        if (Xe !== 5)
            return !1;
        var e = On
          , t = ws;
        ws = 0;
        var n = ku(un)
          , l = j.T
          , i = X.p;
        try {
            X.p = 32 > n ? 32 : n,
            j.T = null,
            n = As,
            As = null;
            var r = On
              , h = un;
            if (Xe = 0,
            zl = On = null,
            un = 0,
            (be & 6) !== 0)
                throw Error(o(331));
            var y = be;
            if (be |= 4,
            Ld(r.current),
            Md(r, r.current, h, n),
            be = y,
            Ta(0, !1),
            dt && typeof dt.onPostCommitFiberRoot == "function")
                try {
                    dt.onPostCommitFiberRoot(kl, r)
                } catch {}
            return !0
        } finally {
            X.p = i,
            j.T = l,
            Pd(e, t)
        }
    }
    function eh(e, t, n) {
        t = wt(n, t),
        t = as(e.stateNode, t, 2),
        e = Sn(e, t, 2),
        e !== null && (Jl(e, 2),
        qt(e))
    }
    function Oe(e, t, n) {
        if (e.tag === 3)
            eh(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    eh(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var l = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Cn === null || !Cn.has(l))) {
                        e = wt(n, e),
                        n = td(2),
                        l = Sn(t, n, 2),
                        l !== null && (nd(n, l, t, e),
                        Jl(l, 2),
                        qt(l));
                        break
                    }
                }
                t = t.return
            }
    }
    function Rs(e, t, n) {
        var l = e.pingCache;
        if (l === null) {
            l = e.pingCache = new S0;
            var i = new Set;
            l.set(t, i)
        } else
            i = l.get(t),
            i === void 0 && (i = new Set,
            l.set(t, i));
        i.has(n) || (bs = !0,
        i.add(n),
        e = A0.bind(null, e, t, n),
        t.then(e, e))
    }
    function A0(e, t, n) {
        var l = e.pingCache;
        l !== null && l.delete(t),
        e.pingedLanes |= e.suspendedLanes & n,
        e.warmLanes &= ~n,
        Me === e && (me & n) === n && (Ue === 4 || Ue === 3 && (me & 62914560) === me && 300 > ft() - Ji ? (be & 2) === 0 && Dl(e, 0) : Es |= n,
        Ml === me && (Ml = 0)),
        qt(e)
    }
    function th(e, t) {
        t === 0 && (t = Jo()),
        e = Qn(e, t),
        e !== null && (Jl(e, t),
        qt(e))
    }
    function C0(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        th(e, n)
    }
    function O0(e, t) {
        var n = 0;
        switch (e.tag) {
        case 31:
        case 13:
            var l = e.stateNode
              , i = e.memoizedState;
            i !== null && (n = i.retryLane);
            break;
        case 19:
            l = e.stateNode;
            break;
        case 22:
            l = e.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        l !== null && l.delete(t),
        th(e, n)
    }
    function T0(e, t) {
        return Vu(e, t)
    }
    var tu = null
      , jl = null
      , Ns = !1
      , nu = !1
      , Ms = !1
      , Rn = 0;
    function qt(e) {
        e !== jl && e.next === null && (jl === null ? tu = jl = e : jl = jl.next = e),
        nu = !0,
        Ns || (Ns = !0,
        N0())
    }
    function Ta(e, t) {
        if (!Ms && nu) {
            Ms = !0;
            do
                for (var n = !1, l = tu; l !== null; ) {
                    if (e !== 0) {
                        var i = l.pendingLanes;
                        if (i === 0)
                            var r = 0;
                        else {
                            var h = l.suspendedLanes
                              , y = l.pingedLanes;
                            r = (1 << 31 - ht(42 | e) + 1) - 1,
                            r &= i & ~(h & ~y),
                            r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0
                        }
                        r !== 0 && (n = !0,
                        ih(l, r))
                    } else
                        r = me,
                        r = ui(l, l === Me ? r : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
                        (r & 3) === 0 || Kl(l, r) || (n = !0,
                        ih(l, r));
                    l = l.next
                }
            while (n);
            Ms = !1
        }
    }
    function R0() {
        nh()
    }
    function nh() {
        nu = Ns = !1;
        var e = 0;
        Rn !== 0 && G0() && (e = Rn);
        for (var t = ft(), n = null, l = tu; l !== null; ) {
            var i = l.next
              , r = lh(l, t);
            r === 0 ? (l.next = null,
            n === null ? tu = i : n.next = i,
            i === null && (jl = n)) : (n = l,
            (e !== 0 || (r & 3) !== 0) && (nu = !0)),
            l = i
        }
        Xe !== 0 && Xe !== 5 || Ta(e),
        Rn !== 0 && (Rn = 0)
    }
    function lh(e, t) {
        for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, r = e.pendingLanes & -62914561; 0 < r; ) {
            var h = 31 - ht(r)
              , y = 1 << h
              , _ = i[h];
            _ === -1 ? ((y & n) === 0 || (y & l) !== 0) && (i[h] = np(y, t)) : _ <= t && (e.expiredLanes |= y),
            r &= ~y
        }
        if (t = Me,
        n = me,
        n = ui(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l = e.callbackNode,
        n === 0 || e === t && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null)
            return l !== null && l !== null && Qu(l),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((n & 3) === 0 || Kl(e, n)) {
            if (t = n & -n,
            t === e.callbackPriority)
                return t;
            switch (l !== null && Qu(l),
            ku(n)) {
            case 2:
            case 8:
                n = ko;
                break;
            case 32:
                n = ni;
                break;
            case 268435456:
                n = Ko;
                break;
            default:
                n = ni
            }
            return l = ah.bind(null, e),
            n = Vu(n, l),
            e.callbackPriority = t,
            e.callbackNode = n,
            t
        }
        return l !== null && l !== null && Qu(l),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function ah(e, t) {
        if (Xe !== 0 && Xe !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var n = e.callbackNode;
        if (eu() && e.callbackNode !== n)
            return null;
        var l = me;
        return l = ui(e, e === Me ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        l === 0 ? null : (qd(e, l, t),
        lh(e, ft()),
        e.callbackNode != null && e.callbackNode === n ? ah.bind(null, e) : null)
    }
    function ih(e, t) {
        if (eu())
            return null;
        qd(e, t, !0)
    }
    function N0() {
        V0(function() {
            (be & 6) !== 0 ? Vu(Zo, R0) : nh()
        })
    }
    function zs() {
        if (Rn === 0) {
            var e = Sl;
            e === 0 && (e = li,
            li <<= 1,
            (li & 261888) === 0 && (li = 256)),
            Rn = e
        }
        return Rn
    }
    function uh(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ci("" + e)
    }
    function rh(e, t) {
        var n = t.ownerDocument.createElement("input");
        return n.name = t.name,
        n.value = t.value,
        e.id && n.setAttribute("form", e.id),
        t.parentNode.insertBefore(n, t),
        e = new FormData(e),
        n.parentNode.removeChild(n),
        e
    }
    function M0(e, t, n, l, i) {
        if (t === "submit" && n && n.stateNode === i) {
            var r = uh((i[at] || null).action)
              , h = l.submitter;
            h && (t = (t = h[at] || null) ? uh(t.formAction) : h.getAttribute("formAction"),
            t !== null && (r = t,
            h = null));
            var y = new mi("action","action",null,l,i);
            e.push({
                event: y,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (Rn !== 0) {
                                var _ = h ? rh(i, h) : new FormData(i);
                                Pr(n, {
                                    pending: !0,
                                    data: _,
                                    method: i.method,
                                    action: r
                                }, null, _)
                            }
                        } else
                            typeof r == "function" && (y.preventDefault(),
                            _ = h ? rh(i, h) : new FormData(i),
                            Pr(n, {
                                pending: !0,
                                data: _,
                                method: i.method,
                                action: r
                            }, r, _))
                    },
                    currentTarget: i
                }]
            })
        }
    }
    for (var Ds = 0; Ds < gr.length; Ds++) {
        var Ls = gr[Ds]
          , z0 = Ls.toLowerCase()
          , D0 = Ls[0].toUpperCase() + Ls.slice(1);
        zt(z0, "on" + D0)
    }
    zt(Bc, "onAnimationEnd"),
    zt(Hc, "onAnimationIteration"),
    zt(qc, "onAnimationStart"),
    zt("dblclick", "onDoubleClick"),
    zt("focusin", "onFocus"),
    zt("focusout", "onBlur"),
    zt($p, "onTransitionRun"),
    zt(Fp, "onTransitionStart"),
    zt(Wp, "onTransitionCancel"),
    zt(Gc, "onTransitionEnd"),
    ul("onMouseEnter", ["mouseout", "mouseover"]),
    ul("onMouseLeave", ["mouseout", "mouseover"]),
    ul("onPointerEnter", ["pointerout", "pointerover"]),
    ul("onPointerLeave", ["pointerout", "pointerover"]),
    qn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    qn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    qn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    qn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    qn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Ra = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , L0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ra));
    function sh(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var l = e[n]
              , i = l.event;
            l = l.listeners;
            e: {
                var r = void 0;
                if (t)
                    for (var h = l.length - 1; 0 <= h; h--) {
                        var y = l[h]
                          , _ = y.instance
                          , M = y.currentTarget;
                        if (y = y.listener,
                        _ !== r && i.isPropagationStopped())
                            break e;
                        r = y,
                        i.currentTarget = M;
                        try {
                            r(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        r = _
                    }
                else
                    for (h = 0; h < l.length; h++) {
                        if (y = l[h],
                        _ = y.instance,
                        M = y.currentTarget,
                        y = y.listener,
                        _ !== r && i.isPropagationStopped())
                            break e;
                        r = y,
                        i.currentTarget = M;
                        try {
                            r(i)
                        } catch (B) {
                            yi(B)
                        }
                        i.currentTarget = null,
                        r = _
                    }
            }
        }
    }
    function he(e, t) {
        var n = t[Ku];
        n === void 0 && (n = t[Ku] = new Set);
        var l = e + "__bubble";
        n.has(l) || (oh(t, e, 2, !1),
        n.add(l))
    }
    function js(e, t, n) {
        var l = 0;
        t && (l |= 4),
        oh(n, e, l, t)
    }
    var lu = "_reactListening" + Math.random().toString(36).slice(2);
    function Us(e) {
        if (!e[lu]) {
            e[lu] = !0,
            tc.forEach(function(n) {
                n !== "selectionchange" && (L0.has(n) || js(n, !1, e),
                js(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[lu] || (t[lu] = !0,
            js("selectionchange", !1, t))
        }
    }
    function oh(e, t, n, l) {
        switch (Hh(t)) {
        case 2:
            var i = sy;
            break;
        case 8:
            i = oy;
            break;
        default:
            i = Ws
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !nr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
        l ? i !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
            passive: i
        }) : e.addEventListener(t, n, !1)
    }
    function Bs(e, t, n, l, i) {
        var r = l;
        if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var h = l.tag;
                if (h === 3 || h === 4) {
                    var y = l.stateNode.containerInfo;
                    if (y === i)
                        break;
                    if (h === 4)
                        for (h = l.return; h !== null; ) {
                            var _ = h.tag;
                            if ((_ === 3 || _ === 4) && h.stateNode.containerInfo === i)
                                return;
                            h = h.return
                        }
                    for (; y !== null; ) {
                        if (h = ll(y),
                        h === null)
                            return;
                        if (_ = h.tag,
                        _ === 5 || _ === 6 || _ === 26 || _ === 27) {
                            l = r = h;
                            continue e
                        }
                        y = y.parentNode
                    }
                }
                l = l.return
            }
        hc(function() {
            var M = r
              , B = er(n)
              , Y = [];
            e: {
                var z = Yc.get(e);
                if (z !== void 0) {
                    var L = mi
                      , F = e;
                    switch (e) {
                    case "keypress":
                        if (di(n) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        L = Op;
                        break;
                    case "focusin":
                        F = "focus",
                        L = ur;
                        break;
                    case "focusout":
                        F = "blur",
                        L = ur;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        L = ur;
                        break;
                    case "click":
                        if (n.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        L = pc;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        L = gp;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        L = Np;
                        break;
                    case Bc:
                    case Hc:
                    case qc:
                        L = vp;
                        break;
                    case Gc:
                        L = zp;
                        break;
                    case "scroll":
                    case "scrollend":
                        L = hp;
                        break;
                    case "wheel":
                        L = Lp;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        L = Sp;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        L = vc;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        L = Up
                    }
                    var ne = (t & 4) !== 0
                      , Ne = !ne && (e === "scroll" || e === "scrollend")
                      , R = ne ? z !== null ? z + "Capture" : null : z;
                    ne = [];
                    for (var C = M, N; C !== null; ) {
                        var G = C;
                        if (N = G.stateNode,
                        G = G.tag,
                        G !== 5 && G !== 26 && G !== 27 || N === null || R === null || (G = Wl(C, R),
                        G != null && ne.push(Na(C, G, N))),
                        Ne)
                            break;
                        C = C.return
                    }
                    0 < ne.length && (z = new L(z,F,null,n,B),
                    Y.push({
                        event: z,
                        listeners: ne
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (z = e === "mouseover" || e === "pointerover",
                    L = e === "mouseout" || e === "pointerout",
                    z && n !== Iu && (F = n.relatedTarget || n.fromElement) && (ll(F) || F[nl]))
                        break e;
                    if ((L || z) && (z = B.window === B ? B : (z = B.ownerDocument) ? z.defaultView || z.parentWindow : window,
                    L ? (F = n.relatedTarget || n.toElement,
                    L = M,
                    F = F ? ll(F) : null,
                    F !== null && (Ne = f(F),
                    ne = F.tag,
                    F !== Ne || ne !== 5 && ne !== 27 && ne !== 6) && (F = null)) : (L = null,
                    F = M),
                    L !== F)) {
                        if (ne = pc,
                        G = "onMouseLeave",
                        R = "onMouseEnter",
                        C = "mouse",
                        (e === "pointerout" || e === "pointerover") && (ne = vc,
                        G = "onPointerLeave",
                        R = "onPointerEnter",
                        C = "pointer"),
                        Ne = L == null ? z : Fl(L),
                        N = F == null ? z : Fl(F),
                        z = new ne(G,C + "leave",L,n,B),
                        z.target = Ne,
                        z.relatedTarget = N,
                        G = null,
                        ll(B) === M && (ne = new ne(R,C + "enter",F,n,B),
                        ne.target = N,
                        ne.relatedTarget = Ne,
                        G = ne),
                        Ne = G,
                        L && F)
                            t: {
                                for (ne = j0,
                                R = L,
                                C = F,
                                N = 0,
                                G = R; G; G = ne(G))
                                    N++;
                                G = 0;
                                for (var ee = C; ee; ee = ne(ee))
                                    G++;
                                for (; 0 < N - G; )
                                    R = ne(R),
                                    N--;
                                for (; 0 < G - N; )
                                    C = ne(C),
                                    G--;
                                for (; N--; ) {
                                    if (R === C || C !== null && R === C.alternate) {
                                        ne = R;
                                        break t
                                    }
                                    R = ne(R),
                                    C = ne(C)
                                }
                                ne = null
                            }
                        else
                            ne = null;
                        L !== null && ch(Y, z, L, ne, !1),
                        F !== null && Ne !== null && ch(Y, Ne, F, ne, !0)
                    }
                }
                e: {
                    if (z = M ? Fl(M) : window,
                    L = z.nodeName && z.nodeName.toLowerCase(),
                    L === "select" || L === "input" && z.type === "file")
                        var xe = Cc;
                    else if (wc(z))
                        if (Oc)
                            xe = kp;
                        else {
                            xe = Xp;
                            var I = Qp
                        }
                    else
                        L = z.nodeName,
                        !L || L.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Pu(M.elementType) && (xe = Cc) : xe = Zp;
                    if (xe && (xe = xe(e, M))) {
                        Ac(Y, xe, n, B);
                        break e
                    }
                    I && I(e, z, M),
                    e === "focusout" && M && z.type === "number" && M.memoizedProps.value != null && Wu(z, "number", z.value)
                }
                switch (I = M ? Fl(M) : window,
                e) {
                case "focusin":
                    (wc(I) || I.contentEditable === "true") && (dl = I,
                    dr = M,
                    ia = null);
                    break;
                case "focusout":
                    ia = dr = dl = null;
                    break;
                case "mousedown":
                    hr = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    hr = !1,
                    jc(Y, n, B);
                    break;
                case "selectionchange":
                    if (Jp)
                        break;
                case "keydown":
                case "keyup":
                    jc(Y, n, B)
                }
                var se;
                if (sr)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var ge = "onCompositionStart";
                            break e;
                        case "compositionend":
                            ge = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            ge = "onCompositionUpdate";
                            break e
                        }
                        ge = void 0
                    }
                else
                    fl ? Ec(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
                ge && (xc && n.locale !== "ko" && (fl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && fl && (se = mc()) : (hn = B,
                lr = "value"in hn ? hn.value : hn.textContent,
                fl = !0)),
                I = au(M, ge),
                0 < I.length && (ge = new yc(ge,e,null,n,B),
                Y.push({
                    event: ge,
                    listeners: I
                }),
                se ? ge.data = se : (se = _c(n),
                se !== null && (ge.data = se)))),
                (se = Hp ? qp(e, n) : Gp(e, n)) && (ge = au(M, "onBeforeInput"),
                0 < ge.length && (I = new yc("onBeforeInput","beforeinput",null,n,B),
                Y.push({
                    event: I,
                    listeners: ge
                }),
                I.data = se)),
                M0(Y, e, M, n, B)
            }
            sh(Y, t)
        })
    }
    function Na(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function au(e, t) {
        for (var n = t + "Capture", l = []; e !== null; ) {
            var i = e
              , r = i.stateNode;
            if (i = i.tag,
            i !== 5 && i !== 26 && i !== 27 || r === null || (i = Wl(e, n),
            i != null && l.unshift(Na(e, i, r)),
            i = Wl(e, t),
            i != null && l.push(Na(e, i, r))),
            e.tag === 3)
                return l;
            e = e.return
        }
        return []
    }
    function j0(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function ch(e, t, n, l, i) {
        for (var r = t._reactName, h = []; n !== null && n !== l; ) {
            var y = n
              , _ = y.alternate
              , M = y.stateNode;
            if (y = y.tag,
            _ !== null && _ === l)
                break;
            y !== 5 && y !== 26 && y !== 27 || M === null || (_ = M,
            i ? (M = Wl(n, r),
            M != null && h.unshift(Na(n, M, _))) : i || (M = Wl(n, r),
            M != null && h.push(Na(n, M, _)))),
            n = n.return
        }
        h.length !== 0 && e.push({
            event: t,
            listeners: h
        })
    }
    var U0 = /\r\n?/g
      , B0 = /\u0000|\uFFFD/g;
    function fh(e) {
        return (typeof e == "string" ? e : "" + e).replace(U0, `
`).replace(B0, "")
    }
    function dh(e, t) {
        return t = fh(t),
        fh(e) === t
    }
    function Re(e, t, n, l, i, r) {
        switch (n) {
        case "children":
            typeof l == "string" ? t === "body" || t === "textarea" && l === "" || sl(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && sl(e, "" + l);
            break;
        case "className":
            si(e, "class", l);
            break;
        case "tabIndex":
            si(e, "tabindex", l);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            si(e, n, l);
            break;
        case "style":
            fc(e, l, r);
            break;
        case "data":
            if (t !== "object") {
                si(e, "data", l);
                break
            }
        case "src":
        case "href":
            if (l === "" && (t !== "a" || n !== "href")) {
                e.removeAttribute(n);
                break
            }
            if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "action":
        case "formAction":
            if (typeof l == "function") {
                e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof r == "function" && (n === "formAction" ? (t !== "input" && Re(e, t, "name", i.name, i, null),
                Re(e, t, "formEncType", i.formEncType, i, null),
                Re(e, t, "formMethod", i.formMethod, i, null),
                Re(e, t, "formTarget", i.formTarget, i, null)) : (Re(e, t, "encType", i.encType, i, null),
                Re(e, t, "method", i.method, i, null),
                Re(e, t, "target", i.target, i, null)));
            if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                e.removeAttribute(n);
                break
            }
            l = ci("" + l),
            e.setAttribute(n, l);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "multiple":
            e.multiple = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "muted":
            e.muted = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            n = ci("" + l),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
            break;
        case "capture":
        case "download":
            l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
            break;
        case "popover":
            he("beforetoggle", e),
            he("toggle", e),
            ri(e, "popover", l);
            break;
        case "xlinkActuate":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
            break;
        case "xlinkArcrole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
            break;
        case "xlinkRole":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
            break;
        case "xlinkShow":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
            break;
        case "xlinkTitle":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
            break;
        case "xlinkType":
            Qt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
            break;
        case "xmlBase":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
            break;
        case "xmlLang":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
            break;
        case "xmlSpace":
            Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
            break;
        case "is":
            ri(e, "is", l);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = fp.get(n) || n,
            ri(e, n, l))
        }
    }
    function Hs(e, t, n, l, i, r) {
        switch (n) {
        case "style":
            fc(e, l, r);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(o(61));
                if (n = l.__html,
                n != null) {
                    if (i.children != null)
                        throw Error(o(60));
                    e.innerHTML = n
                }
            }
            break;
        case "children":
            typeof l == "string" ? sl(e, l) : (typeof l == "number" || typeof l == "bigint") && sl(e, "" + l);
            break;
        case "onScroll":
            l != null && he("scroll", e);
            break;
        case "onScrollEnd":
            l != null && he("scrollend", e);
            break;
        case "onClick":
            l != null && (e.onclick = Xt);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!nc.hasOwnProperty(n))
                e: {
                    if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"),
                    t = n.slice(2, i ? n.length - 7 : void 0),
                    r = e[at] || null,
                    r = r != null ? r[n] : null,
                    typeof r == "function" && e.removeEventListener(t, r, i),
                    typeof l == "function")) {
                        typeof r != "function" && r !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                        e.addEventListener(t, l, i);
                        break e
                    }
                    n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : ri(e, n, l)
                }
        }
    }
    function Ie(e, t, n) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            he("error", e),
            he("load", e);
            var l = !1, i = !1, r;
            for (r in n)
                if (n.hasOwnProperty(r)) {
                    var h = n[r];
                    if (h != null)
                        switch (r) {
                        case "src":
                            l = !0;
                            break;
                        case "srcSet":
                            i = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            Re(e, t, r, h, n, null)
                        }
                }
            i && Re(e, t, "srcSet", n.srcSet, n, null),
            l && Re(e, t, "src", n.src, n, null);
            return;
        case "input":
            he("invalid", e);
            var y = r = h = i = null
              , _ = null
              , M = null;
            for (l in n)
                if (n.hasOwnProperty(l)) {
                    var B = n[l];
                    if (B != null)
                        switch (l) {
                        case "name":
                            i = B;
                            break;
                        case "type":
                            h = B;
                            break;
                        case "checked":
                            _ = B;
                            break;
                        case "defaultChecked":
                            M = B;
                            break;
                        case "value":
                            r = B;
                            break;
                        case "defaultValue":
                            y = B;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (B != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            Re(e, t, l, B, n, null)
                        }
                }
            rc(e, r, y, _, M, h, i, !1);
            return;
        case "select":
            he("invalid", e),
            l = h = r = null;
            for (i in n)
                if (n.hasOwnProperty(i) && (y = n[i],
                y != null))
                    switch (i) {
                    case "value":
                        r = y;
                        break;
                    case "defaultValue":
                        h = y;
                        break;
                    case "multiple":
                        l = y;
                    default:
                        Re(e, t, i, y, n, null)
                    }
            t = r,
            n = h,
            e.multiple = !!l,
            t != null ? rl(e, !!l, t, !1) : n != null && rl(e, !!l, n, !0);
            return;
        case "textarea":
            he("invalid", e),
            r = i = l = null;
            for (h in n)
                if (n.hasOwnProperty(h) && (y = n[h],
                y != null))
                    switch (h) {
                    case "value":
                        l = y;
                        break;
                    case "defaultValue":
                        i = y;
                        break;
                    case "children":
                        r = y;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (y != null)
                            throw Error(o(91));
                        break;
                    default:
                        Re(e, t, h, y, n, null)
                    }
            oc(e, l, i, r);
            return;
        case "option":
            for (_ in n)
                n.hasOwnProperty(_) && (l = n[_],
                l != null) && (_ === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Re(e, t, _, l, n, null));
            return;
        case "dialog":
            he("beforetoggle", e),
            he("toggle", e),
            he("cancel", e),
            he("close", e);
            break;
        case "iframe":
        case "object":
            he("load", e);
            break;
        case "video":
        case "audio":
            for (l = 0; l < Ra.length; l++)
                he(Ra[l], e);
            break;
        case "image":
            he("error", e),
            he("load", e);
            break;
        case "details":
            he("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            he("error", e),
            he("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (M in n)
                if (n.hasOwnProperty(M) && (l = n[M],
                l != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        Re(e, t, M, l, n, null)
                    }
            return;
        default:
            if (Pu(t)) {
                for (B in n)
                    n.hasOwnProperty(B) && (l = n[B],
                    l !== void 0 && Hs(e, t, B, l, n, void 0));
                return
            }
        }
        for (y in n)
            n.hasOwnProperty(y) && (l = n[y],
            l != null && Re(e, t, y, l, n, null))
    }
    function H0(e, t, n, l) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var i = null
              , r = null
              , h = null
              , y = null
              , _ = null
              , M = null
              , B = null;
            for (L in n) {
                var Y = n[L];
                if (n.hasOwnProperty(L) && Y != null)
                    switch (L) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        _ = Y;
                    default:
                        l.hasOwnProperty(L) || Re(e, t, L, null, l, Y)
                    }
            }
            for (var z in l) {
                var L = l[z];
                if (Y = n[z],
                l.hasOwnProperty(z) && (L != null || Y != null))
                    switch (z) {
                    case "type":
                        r = L;
                        break;
                    case "name":
                        i = L;
                        break;
                    case "checked":
                        M = L;
                        break;
                    case "defaultChecked":
                        B = L;
                        break;
                    case "value":
                        h = L;
                        break;
                    case "defaultValue":
                        y = L;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (L != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        L !== Y && Re(e, t, z, L, l, Y)
                    }
            }
            Fu(e, h, y, _, M, B, r, i);
            return;
        case "select":
            L = h = y = z = null;
            for (r in n)
                if (_ = n[r],
                n.hasOwnProperty(r) && _ != null)
                    switch (r) {
                    case "value":
                        break;
                    case "multiple":
                        L = _;
                    default:
                        l.hasOwnProperty(r) || Re(e, t, r, null, l, _)
                    }
            for (i in l)
                if (r = l[i],
                _ = n[i],
                l.hasOwnProperty(i) && (r != null || _ != null))
                    switch (i) {
                    case "value":
                        z = r;
                        break;
                    case "defaultValue":
                        y = r;
                        break;
                    case "multiple":
                        h = r;
                    default:
                        r !== _ && Re(e, t, i, r, l, _)
                    }
            t = y,
            n = h,
            l = L,
            z != null ? rl(e, !!n, z, !1) : !!l != !!n && (t != null ? rl(e, !!n, t, !0) : rl(e, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            L = z = null;
            for (y in n)
                if (i = n[y],
                n.hasOwnProperty(y) && i != null && !l.hasOwnProperty(y))
                    switch (y) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Re(e, t, y, null, l, i)
                    }
            for (h in l)
                if (i = l[h],
                r = n[h],
                l.hasOwnProperty(h) && (i != null || r != null))
                    switch (h) {
                    case "value":
                        z = i;
                        break;
                    case "defaultValue":
                        L = i;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (i != null)
                            throw Error(o(91));
                        break;
                    default:
                        i !== r && Re(e, t, h, i, l, r)
                    }
            sc(e, z, L);
            return;
        case "option":
            for (var F in n)
                z = n[F],
                n.hasOwnProperty(F) && z != null && !l.hasOwnProperty(F) && (F === "selected" ? e.selected = !1 : Re(e, t, F, null, l, z));
            for (_ in l)
                z = l[_],
                L = n[_],
                l.hasOwnProperty(_) && z !== L && (z != null || L != null) && (_ === "selected" ? e.selected = z && typeof z != "function" && typeof z != "symbol" : Re(e, t, _, z, l, L));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var ne in n)
                z = n[ne],
                n.hasOwnProperty(ne) && z != null && !l.hasOwnProperty(ne) && Re(e, t, ne, null, l, z);
            for (M in l)
                if (z = l[M],
                L = n[M],
                l.hasOwnProperty(M) && z !== L && (z != null || L != null))
                    switch (M) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (z != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        Re(e, t, M, z, l, L)
                    }
            return;
        default:
            if (Pu(t)) {
                for (var Ne in n)
                    z = n[Ne],
                    n.hasOwnProperty(Ne) && z !== void 0 && !l.hasOwnProperty(Ne) && Hs(e, t, Ne, void 0, l, z);
                for (B in l)
                    z = l[B],
                    L = n[B],
                    !l.hasOwnProperty(B) || z === L || z === void 0 && L === void 0 || Hs(e, t, B, z, l, L);
                return
            }
        }
        for (var R in n)
            z = n[R],
            n.hasOwnProperty(R) && z != null && !l.hasOwnProperty(R) && Re(e, t, R, null, l, z);
        for (Y in l)
            z = l[Y],
            L = n[Y],
            !l.hasOwnProperty(Y) || z === L || z == null && L == null || Re(e, t, Y, z, l, L)
    }
    function hh(e) {
        switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function q0() {
        if (typeof performance.getEntriesByType == "function") {
            for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
                var i = n[l]
                  , r = i.transferSize
                  , h = i.initiatorType
                  , y = i.duration;
                if (r && y && hh(h)) {
                    for (h = 0,
                    y = i.responseEnd,
                    l += 1; l < n.length; l++) {
                        var _ = n[l]
                          , M = _.startTime;
                        if (M > y)
                            break;
                        var B = _.transferSize
                          , Y = _.initiatorType;
                        B && hh(Y) && (_ = _.responseEnd,
                        h += B * (_ < y ? 1 : (y - M) / (_ - M)))
                    }
                    if (--l,
                    t += 8 * (r + h) / (i.duration / 1e3),
                    e++,
                    10 < e)
                        break
                }
            }
            if (0 < e)
                return t / e / 1e6
        }
        return navigator.connection && (e = navigator.connection.downlink,
        typeof e == "number") ? e : 5
    }
    var qs = null
      , Gs = null;
    function iu(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function mh(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function gh(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function Ys(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Vs = null;
    function G0() {
        var e = window.event;
        return e && e.type === "popstate" ? e === Vs ? !1 : (Vs = e,
        !0) : (Vs = null,
        !1)
    }
    var ph = typeof setTimeout == "function" ? setTimeout : void 0
      , Y0 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , yh = typeof Promise == "function" ? Promise : void 0
      , V0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof yh < "u" ? function(e) {
        return yh.resolve(null).then(e).catch(Q0)
    }
    : ph;
    function Q0(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Nn(e) {
        return e === "head"
    }
    function vh(e, t) {
        var n = t
          , l = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === "/$" || n === "/&") {
                    if (l === 0) {
                        e.removeChild(i),
                        ql(t);
                        return
                    }
                    l--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    l++;
                else if (n === "html")
                    Ma(e.ownerDocument.documentElement);
                else if (n === "head") {
                    n = e.ownerDocument.head,
                    Ma(n);
                    for (var r = n.firstChild; r; ) {
                        var h = r.nextSibling
                          , y = r.nodeName;
                        r[$l] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && r.rel.toLowerCase() === "stylesheet" || n.removeChild(r),
                        r = h
                    }
                } else
                    n === "body" && Ma(e.ownerDocument.body);
            n = i
        } while (n);
        ql(t)
    }
    function xh(e, t) {
        var n = e;
        e = 0;
        do {
            var l = n.nextSibling;
            if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            l && l.nodeType === 8)
                if (n = l.data,
                n === "/$") {
                    if (e === 0)
                        break;
                    e--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
            n = l
        } while (n)
    }
    function Qs(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var n = t;
            switch (t = t.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Qs(n),
                Ju(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(n)
        }
    }
    function X0(e, t, n, l) {
        for (; e.nodeType === 1; ) {
            var i = n;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (l) {
                if (!e[$l])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (r = e.getAttribute("rel"),
                        r === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (r !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (r = e.getAttribute("src"),
                        (r !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && r && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var r = i.name == null ? null : "" + i.name;
                if (i.type === "hidden" && e.getAttribute("name") === r)
                    return e
            } else
                return e;
            if (e = Rt(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function Z0(e, t, n) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Sh(e, t) {
        for (; e.nodeType !== 8; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Rt(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Xs(e) {
        return e.data === "$?" || e.data === "$~"
    }
    function Zs(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }
    function k0(e, t) {
        var n = e.ownerDocument;
        if (e.data === "$~")
            e._reactRetry = t;
        else if (e.data !== "$?" || n.readyState !== "loading")
            t();
        else {
            var l = function() {
                t(),
                n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l),
            e._reactRetry = l
        }
    }
    function Rt(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return e
    }
    var ks = null;
    function bh(e) {
        e = e.nextSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "/$" || n === "/&") {
                    if (t === 0)
                        return Rt(e.nextSibling);
                    t--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++
            }
            e = e.nextSibling
        }
        return null
    }
    function Eh(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n !== "/$" && n !== "/&" || t++
            }
            e = e.previousSibling
        }
        return null
    }
    function _h(e, t, n) {
        switch (t = iu(n),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(o(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(o(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(o(454));
            return e;
        default:
            throw Error(o(451))
        }
    }
    function Ma(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        Ju(e)
    }
    var Nt = new Map
      , wh = new Set;
    function uu(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var rn = X.d;
    X.d = {
        f: K0,
        r: J0,
        D: $0,
        C: F0,
        L: W0,
        m: P0,
        X: ey,
        S: I0,
        M: ty
    };
    function K0() {
        var e = rn.f()
          , t = Wi();
        return e || t
    }
    function J0(e) {
        var t = al(e);
        t !== null && t.tag === 5 && t.type === "form" ? Yf(t) : rn.r(e)
    }
    var Ul = typeof document > "u" ? null : document;
    function Ah(e, t, n) {
        var l = Ul;
        if (l && typeof t == "string" && t) {
            var i = Et(t);
            i = 'link[rel="' + e + '"][href="' + i + '"]',
            typeof n == "string" && (i += '[crossorigin="' + n + '"]'),
            wh.has(i) || (wh.add(i),
            e = {
                rel: e,
                crossOrigin: n,
                href: t
            },
            l.querySelector(i) === null && (t = l.createElement("link"),
            Ie(t, "link", e),
            ke(t),
            l.head.appendChild(t)))
        }
    }
    function $0(e) {
        rn.D(e),
        Ah("dns-prefetch", e, null)
    }
    function F0(e, t) {
        rn.C(e, t),
        Ah("preconnect", e, t)
    }
    function W0(e, t, n) {
        rn.L(e, t, n);
        var l = Ul;
        if (l && e && t) {
            var i = 'link[rel="preload"][as="' + Et(t) + '"]';
            t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Et(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (i += '[imagesizes="' + Et(n.imageSizes) + '"]')) : i += '[href="' + Et(e) + '"]';
            var r = i;
            switch (t) {
            case "style":
                r = Bl(e);
                break;
            case "script":
                r = Hl(e)
            }
            Nt.has(r) || (e = v({
                rel: "preload",
                href: t === "image" && n && n.imageSrcSet ? void 0 : e,
                as: t
            }, n),
            Nt.set(r, e),
            l.querySelector(i) !== null || t === "style" && l.querySelector(za(r)) || t === "script" && l.querySelector(Da(r)) || (t = l.createElement("link"),
            Ie(t, "link", e),
            ke(t),
            l.head.appendChild(t)))
        }
    }
    function P0(e, t) {
        rn.m(e, t);
        var n = Ul;
        if (n && e) {
            var l = t && typeof t.as == "string" ? t.as : "script"
              , i = 'link[rel="modulepreload"][as="' + Et(l) + '"][href="' + Et(e) + '"]'
              , r = i;
            switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                r = Hl(e)
            }
            if (!Nt.has(r) && (e = v({
                rel: "modulepreload",
                href: e
            }, t),
            Nt.set(r, e),
            n.querySelector(i) === null)) {
                switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(Da(r)))
                        return
                }
                l = n.createElement("link"),
                Ie(l, "link", e),
                ke(l),
                n.head.appendChild(l)
            }
        }
    }
    function I0(e, t, n) {
        rn.S(e, t, n);
        var l = Ul;
        if (l && e) {
            var i = il(l).hoistableStyles
              , r = Bl(e);
            t = t || "default";
            var h = i.get(r);
            if (!h) {
                var y = {
                    loading: 0,
                    preload: null
                };
                if (h = l.querySelector(za(r)))
                    y.loading = 5;
                else {
                    e = v({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, n),
                    (n = Nt.get(r)) && Ks(e, n);
                    var _ = h = l.createElement("link");
                    ke(_),
                    Ie(_, "link", e),
                    _._p = new Promise(function(M, B) {
                        _.onload = M,
                        _.onerror = B
                    }
                    ),
                    _.addEventListener("load", function() {
                        y.loading |= 1
                    }),
                    _.addEventListener("error", function() {
                        y.loading |= 2
                    }),
                    y.loading |= 4,
                    ru(h, t, l)
                }
                h = {
                    type: "stylesheet",
                    instance: h,
                    count: 1,
                    state: y
                },
                i.set(r, h)
            }
        }
    }
    function ey(e, t) {
        rn.X(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , r = l.get(i);
            r || (r = n.querySelector(Da(i)),
            r || (e = v({
                src: e,
                async: !0
            }, t),
            (t = Nt.get(i)) && Js(e, t),
            r = n.createElement("script"),
            ke(r),
            Ie(r, "link", e),
            n.head.appendChild(r)),
            r = {
                type: "script",
                instance: r,
                count: 1,
                state: null
            },
            l.set(i, r))
        }
    }
    function ty(e, t) {
        rn.M(e, t);
        var n = Ul;
        if (n && e) {
            var l = il(n).hoistableScripts
              , i = Hl(e)
              , r = l.get(i);
            r || (r = n.querySelector(Da(i)),
            r || (e = v({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = Nt.get(i)) && Js(e, t),
            r = n.createElement("script"),
            ke(r),
            Ie(r, "link", e),
            n.head.appendChild(r)),
            r = {
                type: "script",
                instance: r,
                count: 1,
                state: null
            },
            l.set(i, r))
        }
    }
    function Ch(e, t, n, l) {
        var i = (i = fe.current) ? uu(i) : null;
        if (!i)
            throw Error(o(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Bl(n.href),
            n = il(i).hoistableStyles,
            l = n.get(t),
            l || (l = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                e = Bl(n.href);
                var r = il(i).hoistableStyles
                  , h = r.get(e);
                if (h || (i = i.ownerDocument || i,
                h = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                r.set(e, h),
                (r = i.querySelector(za(e))) && !r._p && (h.instance = r,
                h.state.loading = 5),
                Nt.has(e) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                Nt.set(e, n),
                r || ny(i, e, n, h.state))),
                t && l === null)
                    throw Error(o(528, ""));
                return h
            }
            if (t && l !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = n.async,
            n = n.src,
            typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Hl(n),
            n = il(i).hoistableScripts,
            l = n.get(t),
            l || (l = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(t, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, e))
        }
    }
    function Bl(e) {
        return 'href="' + Et(e) + '"'
    }
    function za(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function Oh(e) {
        return v({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function ny(e, t, n, l) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"),
        l.preload = t,
        t.addEventListener("load", function() {
            return l.loading |= 1
        }),
        t.addEventListener("error", function() {
            return l.loading |= 2
        }),
        Ie(t, "link", n),
        ke(t),
        e.head.appendChild(t))
    }
    function Hl(e) {
        return '[src="' + Et(e) + '"]'
    }
    function Da(e) {
        return "script[async]" + e
    }
    function Th(e, t, n) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var l = e.querySelector('style[data-href~="' + Et(n.href) + '"]');
                if (l)
                    return t.instance = l,
                    ke(l),
                    l;
                var i = v({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (e.ownerDocument || e).createElement("style"),
                ke(l),
                Ie(l, "style", i),
                ru(l, n.precedence, e),
                t.instance = l;
            case "stylesheet":
                i = Bl(n.href);
                var r = e.querySelector(za(i));
                if (r)
                    return t.state.loading |= 4,
                    t.instance = r,
                    ke(r),
                    r;
                l = Oh(n),
                (i = Nt.get(i)) && Ks(l, i),
                r = (e.ownerDocument || e).createElement("link"),
                ke(r);
                var h = r;
                return h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Ie(r, "link", l),
                t.state.loading |= 4,
                ru(r, n.precedence, e),
                t.instance = r;
            case "script":
                return r = Hl(n.src),
                (i = e.querySelector(Da(r))) ? (t.instance = i,
                ke(i),
                i) : (l = n,
                (i = Nt.get(r)) && (l = v({}, n),
                Js(l, i)),
                e = e.ownerDocument || e,
                i = e.createElement("script"),
                ke(i),
                Ie(i, "link", l),
                e.head.appendChild(i),
                t.instance = i);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance,
            t.state.loading |= 4,
            ru(l, n.precedence, e));
        return t.instance
    }
    function ru(e, t, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, r = i, h = 0; h < l.length; h++) {
            var y = l[h];
            if (y.dataset.precedence === t)
                r = y;
            else if (r !== i)
                break
        }
        r ? r.parentNode.insertBefore(e, r.nextSibling) : (t = n.nodeType === 9 ? n.head : n,
        t.insertBefore(e, t.firstChild))
    }
    function Ks(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function Js(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var su = null;
    function Rh(e, t, n) {
        if (su === null) {
            var l = new Map
              , i = su = new Map;
            i.set(n, l)
        } else
            i = su,
            l = i.get(n),
            l || (l = new Map,
            i.set(n, l));
        if (l.has(e))
            return l;
        for (l.set(e, null),
        n = n.getElementsByTagName(e),
        i = 0; i < n.length; i++) {
            var r = n[i];
            if (!(r[$l] || r[$e] || e === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
                var h = r.getAttribute(t) || "";
                h = e + h;
                var y = l.get(h);
                y ? y.push(r) : l.set(h, [r])
            }
        }
        return l
    }
    function Nh(e, t, n) {
        e = e.ownerDocument || e,
        e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
    }
    function ly(e, t, n) {
        if (n === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            return t.rel === "stylesheet" ? (e = t.disabled,
            typeof t.precedence == "string" && e == null) : !0;
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function Mh(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    function ay(e, t, n, l) {
        if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var i = Bl(l.href)
                  , r = t.querySelector(za(i));
                if (r) {
                    t = r._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++,
                    e = ou.bind(e),
                    t.then(e, e)),
                    n.state.loading |= 4,
                    n.instance = r,
                    ke(r);
                    return
                }
                r = t.ownerDocument || t,
                l = Oh(l),
                (i = Nt.get(i)) && Ks(l, i),
                r = r.createElement("link"),
                ke(r);
                var h = r;
                h._p = new Promise(function(y, _) {
                    h.onload = y,
                    h.onerror = _
                }
                ),
                Ie(r, "link", l),
                n.instance = r
            }
            e.stylesheets === null && (e.stylesheets = new Map),
            e.stylesheets.set(n, t),
            (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++,
            n = ou.bind(e),
            t.addEventListener("load", n),
            t.addEventListener("error", n))
        }
    }
    var $s = 0;
    function iy(e, t) {
        return e.stylesheets && e.count === 0 && fu(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount ? function(n) {
            var l = setTimeout(function() {
                if (e.stylesheets && fu(e, e.stylesheets),
                e.unsuspend) {
                    var r = e.unsuspend;
                    e.unsuspend = null,
                    r()
                }
            }, 6e4 + t);
            0 < e.imgBytes && $s === 0 && ($s = 62500 * q0());
            var i = setTimeout(function() {
                if (e.waitingForImages = !1,
                e.count === 0 && (e.stylesheets && fu(e, e.stylesheets),
                e.unsuspend)) {
                    var r = e.unsuspend;
                    e.unsuspend = null,
                    r()
                }
            }, (e.imgBytes > $s ? 50 : 800) + t);
            return e.unsuspend = n,
            function() {
                e.unsuspend = null,
                clearTimeout(l),
                clearTimeout(i)
            }
        }
        : null
    }
    function ou() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                fu(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var cu = null;
    function fu(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        cu = new Map,
        t.forEach(uy, e),
        cu = null,
        ou.call(e))
    }
    function uy(e, t) {
        if (!(t.state.loading & 4)) {
            var n = cu.get(e);
            if (n)
                var l = n.get(null);
            else {
                n = new Map,
                cu.set(e, n);
                for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), r = 0; r < i.length; r++) {
                    var h = i[r];
                    (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h),
                    l = h)
                }
                l && n.set(null, l)
            }
            i = t.instance,
            h = i.getAttribute("data-precedence"),
            r = n.get(h) || l,
            r === l && n.set(null, i),
            n.set(h, i),
            this.count++,
            l = ou.bind(this),
            i.addEventListener("load", l),
            i.addEventListener("error", l),
            r ? r.parentNode.insertBefore(i, r.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(i, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var La = {
        $$typeof: V,
        Provider: null,
        Consumer: null,
        _currentValue: te,
        _currentValue2: te,
        _threadCount: 0
    };
    function ry(e, t, n, l, i, r, h, y, _) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = Xu(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Xu(0),
        this.hiddenUpdates = Xu(null),
        this.identifierPrefix = l,
        this.onUncaughtError = i,
        this.onCaughtError = r,
        this.onRecoverableError = h,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = _,
        this.incompleteTransitions = new Map
    }
    function zh(e, t, n, l, i, r, h, y, _, M, B, Y) {
        return e = new ry(e,t,n,h,_,M,B,Y,y),
        t = 1,
        r === !0 && (t |= 24),
        r = gt(3, null, null, t),
        e.current = r,
        r.stateNode = e,
        t = Tr(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        r.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: t
        },
        zr(r),
        e
    }
    function Dh(e) {
        return e ? (e = gl,
        e) : gl
    }
    function Lh(e, t, n, l, i, r) {
        i = Dh(i),
        l.context === null ? l.context = i : l.pendingContext = i,
        l = xn(t),
        l.payload = {
            element: n
        },
        r = r === void 0 ? null : r,
        r !== null && (l.callback = r),
        n = Sn(e, l, t),
        n !== null && (ct(n, e, t),
        da(n, e, t))
    }
    function jh(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function Fs(e, t) {
        jh(e, t),
        (e = e.alternate) && jh(e, t)
    }
    function Uh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = Qn(e, 67108864);
            t !== null && ct(t, e, 67108864),
            Fs(e, 67108864)
        }
    }
    function Bh(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = St();
            t = Zu(t);
            var n = Qn(e, t);
            n !== null && ct(n, e, t),
            Fs(e, t)
        }
    }
    var du = !0;
    function sy(e, t, n, l) {
        var i = j.T;
        j.T = null;
        var r = X.p;
        try {
            X.p = 2,
            Ws(e, t, n, l)
        } finally {
            X.p = r,
            j.T = i
        }
    }
    function oy(e, t, n, l) {
        var i = j.T;
        j.T = null;
        var r = X.p;
        try {
            X.p = 8,
            Ws(e, t, n, l)
        } finally {
            X.p = r,
            j.T = i
        }
    }
    function Ws(e, t, n, l) {
        if (du) {
            var i = Ps(l);
            if (i === null)
                Bs(e, t, l, hu, n),
                qh(e, l);
            else if (fy(i, e, t, n, l))
                l.stopPropagation();
            else if (qh(e, l),
            t & 4 && -1 < cy.indexOf(e)) {
                for (; i !== null; ) {
                    var r = al(i);
                    if (r !== null)
                        switch (r.tag) {
                        case 3:
                            if (r = r.stateNode,
                            r.current.memoizedState.isDehydrated) {
                                var h = Hn(r.pendingLanes);
                                if (h !== 0) {
                                    var y = r;
                                    for (y.pendingLanes |= 2,
                                    y.entangledLanes |= 2; h; ) {
                                        var _ = 1 << 31 - ht(h);
                                        y.entanglements[1] |= _,
                                        h &= ~_
                                    }
                                    qt(r),
                                    (be & 6) === 0 && ($i = ft() + 500,
                                    Ta(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            y = Qn(r, 2),
                            y !== null && ct(y, r, 2),
                            Wi(),
                            Fs(r, 2)
                        }
                    if (r = Ps(l),
                    r === null && Bs(e, t, l, hu, n),
                    r === i)
                        break;
                    i = r
                }
                i !== null && l.stopPropagation()
            } else
                Bs(e, t, l, null, n)
        }
    }
    function Ps(e) {
        return e = er(e),
        Is(e)
    }
    var hu = null;
    function Is(e) {
        if (hu = null,
        e = ll(e),
        e !== null) {
            var t = f(e);
            if (t === null)
                e = null;
            else {
                var n = t.tag;
                if (n === 13) {
                    if (e = d(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 31) {
                    if (e = m(t),
                    e !== null)
                        return e;
                    e = null
                } else if (n === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return hu = e,
        null
    }
    function Hh(e) {
        switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch ($g()) {
            case Zo:
                return 2;
            case ko:
                return 8;
            case ni:
            case Fg:
                return 32;
            case Ko:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var eo = !1
      , Mn = null
      , zn = null
      , Dn = null
      , ja = new Map
      , Ua = new Map
      , Ln = []
      , cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function qh(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Mn = null;
            break;
        case "dragenter":
        case "dragleave":
            zn = null;
            break;
        case "mouseover":
        case "mouseout":
            Dn = null;
            break;
        case "pointerover":
        case "pointerout":
            ja.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ua.delete(t.pointerId)
        }
    }
    function Ba(e, t, n, l, i, r) {
        return e === null || e.nativeEvent !== r ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: r,
            targetContainers: [i]
        },
        t !== null && (t = al(t),
        t !== null && Uh(t)),
        e) : (e.eventSystemFlags |= l,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function fy(e, t, n, l, i) {
        switch (t) {
        case "focusin":
            return Mn = Ba(Mn, e, t, n, l, i),
            !0;
        case "dragenter":
            return zn = Ba(zn, e, t, n, l, i),
            !0;
        case "mouseover":
            return Dn = Ba(Dn, e, t, n, l, i),
            !0;
        case "pointerover":
            var r = i.pointerId;
            return ja.set(r, Ba(ja.get(r) || null, e, t, n, l, i)),
            !0;
        case "gotpointercapture":
            return r = i.pointerId,
            Ua.set(r, Ba(Ua.get(r) || null, e, t, n, l, i)),
            !0
        }
        return !1
    }
    function Gh(e) {
        var t = ll(e.target);
        if (t !== null) {
            var n = f(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = d(n),
                    t !== null) {
                        e.blockedOn = t,
                        Io(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = m(n),
                    t !== null) {
                        e.blockedOn = t,
                        Io(e.priority, function() {
                            Bh(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function mu(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Ps(e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var l = new n.constructor(n.type,n);
                Iu = l,
                n.target.dispatchEvent(l),
                Iu = null
            } else
                return t = al(n),
                t !== null && Uh(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function Yh(e, t, n) {
        mu(e) && n.delete(t)
    }
    function dy() {
        eo = !1,
        Mn !== null && mu(Mn) && (Mn = null),
        zn !== null && mu(zn) && (zn = null),
        Dn !== null && mu(Dn) && (Dn = null),
        ja.forEach(Yh),
        Ua.forEach(Yh)
    }
    function gu(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        eo || (eo = !0,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, dy)))
    }
    var pu = null;
    function Vh(e) {
        pu !== e && (pu = e,
        u.unstable_scheduleCallback(u.unstable_NormalPriority, function() {
            pu === e && (pu = null);
            for (var t = 0; t < e.length; t += 3) {
                var n = e[t]
                  , l = e[t + 1]
                  , i = e[t + 2];
                if (typeof l != "function") {
                    if (Is(l || n) === null)
                        continue;
                    break
                }
                var r = al(n);
                r !== null && (e.splice(t, 3),
                t -= 3,
                Pr(r, {
                    pending: !0,
                    data: i,
                    method: n.method,
                    action: l
                }, l, i))
            }
        }))
    }
    function ql(e) {
        function t(_) {
            return gu(_, e)
        }
        Mn !== null && gu(Mn, e),
        zn !== null && gu(zn, e),
        Dn !== null && gu(Dn, e),
        ja.forEach(t),
        Ua.forEach(t);
        for (var n = 0; n < Ln.length; n++) {
            var l = Ln[n];
            l.blockedOn === e && (l.blockedOn = null)
        }
        for (; 0 < Ln.length && (n = Ln[0],
        n.blockedOn === null); )
            Gh(n),
            n.blockedOn === null && Ln.shift();
        if (n = (e.ownerDocument || e).$$reactFormReplay,
        n != null)
            for (l = 0; l < n.length; l += 3) {
                var i = n[l]
                  , r = n[l + 1]
                  , h = i[at] || null;
                if (typeof r == "function")
                    h || Vh(n);
                else if (h) {
                    var y = null;
                    if (r && r.hasAttribute("formAction")) {
                        if (i = r,
                        h = r[at] || null)
                            y = h.formAction;
                        else if (Is(i) !== null)
                            continue
                    } else
                        y = h.action;
                    typeof y == "function" ? n[l + 1] = y : (n.splice(l, 3),
                    l -= 3),
                    Vh(n)
                }
            }
    }
    function Qh() {
        function e(r) {
            r.canIntercept && r.info === "react-transition" && r.intercept({
                handler: function() {
                    return new Promise(function(h) {
                        return i = h
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            i !== null && (i(),
            i = null),
            l || setTimeout(n, 20)
        }
        function n() {
            if (!l && !navigation.transition) {
                var r = navigation.currentEntry;
                r && r.url != null && navigation.navigate(r.url, {
                    state: r.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1
              , i = null;
            return navigation.addEventListener("navigate", e),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(n, 100),
            function() {
                l = !0,
                navigation.removeEventListener("navigate", e),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                i !== null && (i(),
                i = null)
            }
        }
    }
    function to(e) {
        this._internalRoot = e
    }
    yu.prototype.render = to.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var n = t.current
          , l = St();
        Lh(n, l, e, t, null, null)
    }
    ,
    yu.prototype.unmount = to.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            Lh(e.current, 2, null, e, null, null),
            Wi(),
            t[nl] = null
        }
    }
    ;
    function yu(e) {
        this._internalRoot = e
    }
    yu.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Po();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < Ln.length && t !== 0 && t < Ln[n].priority; n++)
                ;
            Ln.splice(n, 0, e),
            n === 0 && Gh(e)
        }
    }
    ;
    var Xh = a.version;
    if (Xh !== "19.2.4")
        throw Error(o(527, Xh, "19.2.4"));
    X.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","),
            Error(o(268, e)));
        return e = p(t),
        e = e !== null ? x(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var hy = {
        bundleType: 0,
        version: "19.2.4",
        rendererPackageName: "react-dom",
        currentDispatcherRef: j,
        reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var vu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vu.isDisabled && vu.supportsFiber)
            try {
                kl = vu.inject(hy),
                dt = vu
            } catch {}
    }
    return Va.createRoot = function(e, t) {
        if (!c(e))
            throw Error(o(299));
        var n = !1
          , l = ""
          , i = Wf
          , r = Pf
          , h = If;
        return t != null && (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
        t.onCaughtError !== void 0 && (r = t.onCaughtError),
        t.onRecoverableError !== void 0 && (h = t.onRecoverableError)),
        t = zh(e, 1, !1, null, null, n, l, null, i, r, h, Qh),
        e[nl] = t.current,
        Us(e),
        new to(t)
    }
    ,
    Va.hydrateRoot = function(e, t, n) {
        if (!c(e))
            throw Error(o(299));
        var l = !1
          , i = ""
          , r = Wf
          , h = Pf
          , y = If
          , _ = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0),
        n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (r = n.onUncaughtError),
        n.onCaughtError !== void 0 && (h = n.onCaughtError),
        n.onRecoverableError !== void 0 && (y = n.onRecoverableError),
        n.formState !== void 0 && (_ = n.formState)),
        t = zh(e, 1, !0, t, n ?? null, l, i, _, r, h, y, Qh),
        t.context = Dh(null),
        n = t.current,
        l = St(),
        l = Zu(l),
        i = xn(l),
        i.callback = null,
        Sn(n, i, l),
        n = l,
        t.current.lanes = n,
        Jl(t, n),
        qt(t),
        e[nl] = t.current,
        Us(e),
        new yu(t)
    }
    ,
    Va.version = "19.2.4",
    Va
}
var Jm;
function h1() {
    if (Jm)
        return Eo.exports;
    Jm = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (a) {
                console.error(a)
            }
    }
    return u(),
    Eo.exports = d1(),
    Eo.exports
}
var m1 = h1();
var $m = "popstate";
function g1(u={}) {
    function a(o, c) {
        let {pathname: f, search: d, hash: m} = o.location;
        return Do("", {
            pathname: f,
            search: d,
            hash: m
        }, c.state && c.state.usr || null, c.state && c.state.key || "default")
    }
    function s(o, c) {
        return typeof c == "string" ? c : Fa(c)
    }
    return y1(a, s, null, u)
}
function Ze(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function Vt(u, a) {
    if (!u) {
        typeof console < "u" && console.warn(a);
        try {
            throw new Error(a)
        } catch {}
    }
}
function p1() {
    return Math.random().toString(36).substring(2, 10)
}
function Fm(u, a) {
    return {
        usr: u.state,
        key: u.key,
        idx: a
    }
}
function Do(u, a, s=null, o) {
    return {
        pathname: typeof u == "string" ? u : u.pathname,
        search: "",
        hash: "",
        ...typeof a == "string" ? Pa(a) : a,
        state: s,
        key: a && a.key || o || p1()
    }
}
function Fa({pathname: u="/", search: a="", hash: s=""}) {
    return a && a !== "?" && (u += a.charAt(0) === "?" ? a : "?" + a),
    s && s !== "#" && (u += s.charAt(0) === "#" ? s : "#" + s),
    u
}
function Pa(u) {
    let a = {};
    if (u) {
        let s = u.indexOf("#");
        s >= 0 && (a.hash = u.substring(s),
        u = u.substring(0, s));
        let o = u.indexOf("?");
        o >= 0 && (a.search = u.substring(o),
        u = u.substring(0, o)),
        u && (a.pathname = u)
    }
    return a
}
function y1(u, a, s, o={}) {
    let {window: c=document.defaultView, v5Compat: f=!1} = o
      , d = c.history
      , m = "POP"
      , g = null
      , p = x();
    p == null && (p = 0,
    d.replaceState({
        ...d.state,
        idx: p
    }, ""));
    function x() {
        return (d.state || {
            idx: null
        }).idx
    }
    function v() {
        m = "POP";
        let w = x()
          , D = w == null ? null : w - p;
        p = w,
        g && g({
            action: m,
            location: O.location,
            delta: D
        })
    }
    function b(w, D) {
        m = "PUSH";
        let U = Do(O.location, w, D);
        p = x() + 1;
        let V = Fm(U, p)
          , J = O.createHref(U);
        try {
            d.pushState(V, "", J)
        } catch (W) {
            if (W instanceof DOMException && W.name === "DataCloneError")
                throw W;
            c.location.assign(J)
        }
        f && g && g({
            action: m,
            location: O.location,
            delta: 1
        })
    }
    function S(w, D) {
        m = "REPLACE";
        let U = Do(O.location, w, D);
        p = x();
        let V = Fm(U, p)
          , J = O.createHref(U);
        d.replaceState(V, "", J),
        f && g && g({
            action: m,
            location: O.location,
            delta: 0
        })
    }
    function E(w) {
        return v1(w)
    }
    let O = {
        get action() {
            return m
        },
        get location() {
            return u(c, d)
        },
        listen(w) {
            if (g)
                throw new Error("A history only accepts one active listener");
            return c.addEventListener($m, v),
            g = w,
            () => {
                c.removeEventListener($m, v),
                g = null
            }
        },
        createHref(w) {
            return a(c, w)
        },
        createURL: E,
        encodeLocation(w) {
            let D = E(w);
            return {
                pathname: D.pathname,
                search: D.search,
                hash: D.hash
            }
        },
        push: b,
        replace: S,
        go(w) {
            return d.go(w)
        }
    };
    return O
}
function v1(u, a=!1) {
    let s = "http://localhost";
    typeof window < "u" && (s = window.location.origin !== "null" ? window.location.origin : window.location.href),
    Ze(s, "No window.location.(origin|href) available to create URL");
    let o = typeof u == "string" ? u : Fa(u);
    return o = o.replace(/ $/, "%20"),
    !a && o.startsWith("//") && (o = s + o),
    new URL(o,s)
}
function Eg(u, a, s="/") {
    return x1(u, a, s, !1)
}
function x1(u, a, s, o) {
    let c = typeof a == "string" ? Pa(a) : a
      , f = on(c.pathname || "/", s);
    if (f == null)
        return null;
    let d = _g(u);
    S1(d);
    let m = null;
    for (let g = 0; m == null && g < d.length; ++g) {
        let p = M1(f);
        m = R1(d[g], p, o)
    }
    return m
}
function _g(u, a=[], s=[], o="", c=!1) {
    let f = (d, m, g=c, p) => {
        let x = {
            relativePath: p === void 0 ? d.path || "" : p,
            caseSensitive: d.caseSensitive === !0,
            childrenIndex: m,
            route: d
        };
        if (x.relativePath.startsWith("/")) {
            if (!x.relativePath.startsWith(o) && g)
                return;
            Ze(x.relativePath.startsWith(o), `Absolute route path "${x.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            x.relativePath = x.relativePath.slice(o.length)
        }
        let v = sn([o, x.relativePath])
          , b = s.concat(x);
        d.children && d.children.length > 0 && (Ze(d.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${v}".`),
        _g(d.children, a, b, v, g)),
        !(d.path == null && !d.index) && a.push({
            path: v,
            score: O1(v, d.index),
            routesMeta: b
        })
    }
    ;
    return u.forEach( (d, m) => {
        if (d.path === "" || !d.path?.includes("?"))
            f(d, m);
        else
            for (let g of wg(d.path))
                f(d, m, !0, g)
    }
    ),
    a
}
function wg(u) {
    let a = u.split("/");
    if (a.length === 0)
        return [];
    let[s,...o] = a
      , c = s.endsWith("?")
      , f = s.replace(/\?$/, "");
    if (o.length === 0)
        return c ? [f, ""] : [f];
    let d = wg(o.join("/"))
      , m = [];
    return m.push(...d.map(g => g === "" ? f : [f, g].join("/"))),
    c && m.push(...d),
    m.map(g => u.startsWith("/") && g === "" ? "/" : g)
}
function S1(u) {
    u.sort( (a, s) => a.score !== s.score ? s.score - a.score : T1(a.routesMeta.map(o => o.childrenIndex), s.routesMeta.map(o => o.childrenIndex)))
}
var b1 = /^:[\w-]+$/
  , E1 = 3
  , _1 = 2
  , w1 = 1
  , A1 = 10
  , C1 = -2
  , Wm = u => u === "*";
function O1(u, a) {
    let s = u.split("/")
      , o = s.length;
    return s.some(Wm) && (o += C1),
    a && (o += _1),
    s.filter(c => !Wm(c)).reduce( (c, f) => c + (b1.test(f) ? E1 : f === "" ? w1 : A1), o)
}
function T1(u, a) {
    return u.length === a.length && u.slice(0, -1).every( (o, c) => o === a[c]) ? u[u.length - 1] - a[a.length - 1] : 0
}
function R1(u, a, s=!1) {
    let {routesMeta: o} = u
      , c = {}
      , f = "/"
      , d = [];
    for (let m = 0; m < o.length; ++m) {
        let g = o[m]
          , p = m === o.length - 1
          , x = f === "/" ? a : a.slice(f.length) || "/"
          , v = zu({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: p
        }, x)
          , b = g.route;
        if (!v && p && s && !o[o.length - 1].route.index && (v = zu({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: !1
        }, x)),
        !v)
            return null;
        Object.assign(c, v.params),
        d.push({
            params: c,
            pathname: sn([f, v.pathname]),
            pathnameBase: j1(sn([f, v.pathnameBase])),
            route: b
        }),
        v.pathnameBase !== "/" && (f = sn([f, v.pathnameBase]))
    }
    return d
}
function zu(u, a) {
    typeof u == "string" && (u = {
        path: u,
        caseSensitive: !1,
        end: !0
    });
    let[s,o] = N1(u.path, u.caseSensitive, u.end)
      , c = a.match(s);
    if (!c)
        return null;
    let f = c[0]
      , d = f.replace(/(.)\/+$/, "$1")
      , m = c.slice(1);
    return {
        params: o.reduce( (p, {paramName: x, isOptional: v}, b) => {
            if (x === "*") {
                let E = m[b] || "";
                d = f.slice(0, f.length - E.length).replace(/(.)\/+$/, "$1")
            }
            const S = m[b];
            return v && !S ? p[x] = void 0 : p[x] = (S || "").replace(/%2F/g, "/"),
            p
        }
        , {}),
        pathname: f,
        pathnameBase: d,
        pattern: u
    }
}
function N1(u, a=!1, s=!0) {
    Vt(u === "*" || !u.endsWith("*") || u.endsWith("/*"), `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`);
    let o = []
      , c = "^" + u.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (d, m, g) => (o.push({
        paramName: m,
        isOptional: g != null
    }),
    g ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return u.endsWith("*") ? (o.push({
        paramName: "*"
    }),
    c += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : s ? c += "\\/*$" : u !== "" && u !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c,a ? void 0 : "i"), o]
}
function M1(u) {
    try {
        return u.split("/").map(a => decodeURIComponent(a).replace(/\//g, "%2F")).join("/")
    } catch (a) {
        return Vt(!1, `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),
        u
    }
}
function on(u, a) {
    if (a === "/")
        return u;
    if (!u.toLowerCase().startsWith(a.toLowerCase()))
        return null;
    let s = a.endsWith("/") ? a.length - 1 : a.length
      , o = u.charAt(s);
    return o && o !== "/" ? null : u.slice(s) || "/"
}
var z1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function D1(u, a="/") {
    let {pathname: s, search: o="", hash: c=""} = typeof u == "string" ? Pa(u) : u, f;
    return s ? (s = s.replace(/\/\/+/g, "/"),
    s.startsWith("/") ? f = Pm(s.substring(1), "/") : f = Pm(s, a)) : f = a,
    {
        pathname: f,
        search: U1(o),
        hash: B1(c)
    }
}
function Pm(u, a) {
    let s = a.replace(/\/+$/, "").split("/");
    return u.split("/").forEach(c => {
        c === ".." ? s.length > 1 && s.pop() : c !== "." && s.push(c)
    }
    ),
    s.length > 1 ? s.join("/") : "/"
}
function Co(u, a, s, o) {
    return `Cannot include a '${u}' character in a manually specified \`to.${a}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function L1(u) {
    return u.filter( (a, s) => s === 0 || a.route.path && a.route.path.length > 0)
}
function Ag(u) {
    let a = L1(u);
    return a.map( (s, o) => o === a.length - 1 ? s.pathname : s.pathnameBase)
}
function Cg(u, a, s, o=!1) {
    let c;
    typeof u == "string" ? c = Pa(u) : (c = {
        ...u
    },
    Ze(!c.pathname || !c.pathname.includes("?"), Co("?", "pathname", "search", c)),
    Ze(!c.pathname || !c.pathname.includes("#"), Co("#", "pathname", "hash", c)),
    Ze(!c.search || !c.search.includes("#"), Co("#", "search", "hash", c)));
    let f = u === "" || c.pathname === "", d = f ? "/" : c.pathname, m;
    if (d == null)
        m = s;
    else {
        let v = a.length - 1;
        if (!o && d.startsWith("..")) {
            let b = d.split("/");
            for (; b[0] === ".."; )
                b.shift(),
                v -= 1;
            c.pathname = b.join("/")
        }
        m = v >= 0 ? a[v] : "/"
    }
    let g = D1(c, m)
      , p = d && d !== "/" && d.endsWith("/")
      , x = (f || d === ".") && s.endsWith("/");
    return !g.pathname.endsWith("/") && (p || x) && (g.pathname += "/"),
    g
}
var sn = u => u.join("/").replace(/\/\/+/g, "/")
  , j1 = u => u.replace(/\/+$/, "").replace(/^\/*/, "/")
  , U1 = u => !u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u
  , B1 = u => !u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u
  , H1 = class {
    constructor(u, a, s, o=!1) {
        this.status = u,
        this.statusText = a || "",
        this.internal = o,
        s instanceof Error ? (this.data = s.toString(),
        this.error = s) : this.data = s
    }
}
;
function q1(u) {
    return u != null && typeof u.status == "number" && typeof u.statusText == "string" && typeof u.internal == "boolean" && "data"in u
}
function G1(u) {
    return u.map(a => a.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var Og = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Tg(u, a) {
    let s = u;
    if (typeof s != "string" || !z1.test(s))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: s
        };
    let o = s
      , c = !1;
    if (Og)
        try {
            let f = new URL(window.location.href)
              , d = s.startsWith("//") ? new URL(f.protocol + s) : new URL(s)
              , m = on(d.pathname, a);
            d.origin === f.origin && m != null ? s = m + d.search + d.hash : c = !0
        } catch {
            Vt(!1, `<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: o,
        isExternal: c,
        to: s
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Rg = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Rg);
var Y1 = ["GET", ...Rg];
new Set(Y1);
var Xl = H.createContext(null);
Xl.displayName = "DataRouter";
var ju = H.createContext(null);
ju.displayName = "DataRouterState";
var V1 = H.createContext(!1)
  , Ng = H.createContext({
    isTransitioning: !1
});
Ng.displayName = "ViewTransition";
var Q1 = H.createContext(new Map);
Q1.displayName = "Fetchers";
var X1 = H.createContext(null);
X1.displayName = "Await";
var Mt = H.createContext(null);
Mt.displayName = "Navigation";
var Uu = H.createContext(null);
Uu.displayName = "Location";
var cn = H.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
cn.displayName = "Route";
var Ho = H.createContext(null);
Ho.displayName = "RouteError";
var Mg = "REACT_ROUTER_ERROR"
  , Z1 = "REDIRECT"
  , k1 = "ROUTE_ERROR_RESPONSE";
function K1(u) {
    if (u.startsWith(`${Mg}:${Z1}:{`))
        try {
            let a = JSON.parse(u.slice(28));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
                return a
        } catch {}
}
function J1(u) {
    if (u.startsWith(`${Mg}:${k1}:{`))
        try {
            let a = JSON.parse(u.slice(40));
            if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
                return new H1(a.status,a.statusText,a.data)
        } catch {}
}
function $1(u, {relative: a}={}) {
    Ze(Ia(), "useHref() may be used only in the context of a <Router> component.");
    let {basename: s, navigator: o} = H.useContext(Mt)
      , {hash: c, pathname: f, search: d} = ei(u, {
        relative: a
    })
      , m = f;
    return s !== "/" && (m = f === "/" ? s : sn([s, f])),
    o.createHref({
        pathname: m,
        search: d,
        hash: c
    })
}
function Ia() {
    return H.useContext(Uu) != null
}
function Un() {
    return Ze(Ia(), "useLocation() may be used only in the context of a <Router> component."),
    H.useContext(Uu).location
}
var zg = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Dg(u) {
    H.useContext(Mt).static || H.useLayoutEffect(u)
}
function Lg() {
    let {isDataRoute: u} = H.useContext(cn);
    return u ? sx() : F1()
}
function F1() {
    Ze(Ia(), "useNavigate() may be used only in the context of a <Router> component.");
    let u = H.useContext(Xl)
      , {basename: a, navigator: s} = H.useContext(Mt)
      , {matches: o} = H.useContext(cn)
      , {pathname: c} = Un()
      , f = JSON.stringify(Ag(o))
      , d = H.useRef(!1);
    return Dg( () => {
        d.current = !0
    }
    ),
    H.useCallback( (g, p={}) => {
        if (Vt(d.current, zg),
        !d.current)
            return;
        if (typeof g == "number") {
            s.go(g);
            return
        }
        let x = Cg(g, JSON.parse(f), c, p.relative === "path");
        u == null && a !== "/" && (x.pathname = x.pathname === "/" ? a : sn([a, x.pathname])),
        (p.replace ? s.replace : s.push)(x, p.state, p)
    }
    , [a, s, f, c, u])
}
H.createContext(null);
function ei(u, {relative: a}={}) {
    let {matches: s} = H.useContext(cn)
      , {pathname: o} = Un()
      , c = JSON.stringify(Ag(s));
    return H.useMemo( () => Cg(u, JSON.parse(c), o, a === "path"), [u, c, o, a])
}
function W1(u, a) {
    return jg(u)
}
function jg(u, a, s, o, c) {
    Ze(Ia(), "useRoutes() may be used only in the context of a <Router> component.");
    let {navigator: f} = H.useContext(Mt)
      , {matches: d} = H.useContext(cn)
      , m = d[d.length - 1]
      , g = m ? m.params : {}
      , p = m ? m.pathname : "/"
      , x = m ? m.pathnameBase : "/"
      , v = m && m.route;
    {
        let U = v && v.path || "";
        Bg(p, !v || U.endsWith("*") || U.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U === "/" ? "*" : `${U}/*`}">.`)
    }
    let b = Un(), S;
    S = b;
    let E = S.pathname || "/"
      , O = E;
    if (x !== "/") {
        let U = x.replace(/^\//, "").split("/");
        O = "/" + E.replace(/^\//, "").split("/").slice(U.length).join("/")
    }
    let w = Eg(u, {
        pathname: O
    });
    return Vt(v || w != null, `No routes matched location "${S.pathname}${S.search}${S.hash}" `),
    Vt(w == null || w[w.length - 1].route.element !== void 0 || w[w.length - 1].route.Component !== void 0 || w[w.length - 1].route.lazy !== void 0, `Matched leaf route at location "${S.pathname}${S.search}${S.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),
    nx(w && w.map(U => Object.assign({}, U, {
        params: Object.assign({}, g, U.params),
        pathname: sn([x, f.encodeLocation ? f.encodeLocation(U.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathname]),
        pathnameBase: U.pathnameBase === "/" ? x : sn([x, f.encodeLocation ? f.encodeLocation(U.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : U.pathnameBase])
    })), d, s, o, c)
}
function P1() {
    let u = rx()
      , a = q1(u) ? `${u.status} ${u.statusText}` : u instanceof Error ? u.message : JSON.stringify(u)
      , s = u instanceof Error ? u.stack : null
      , o = "rgba(200,200,200, 0.5)"
      , c = {
        padding: "0.5rem",
        backgroundColor: o
    }
      , f = {
        padding: "2px 4px",
        backgroundColor: o
    }
      , d = null;
    return console.error("Error handled by React Router default ErrorBoundary:", u),
    d = H.createElement(H.Fragment, null, H.createElement("p", null, "💿 Hey developer 👋"), H.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", H.createElement("code", {
        style: f
    }, "ErrorBoundary"), " or", " ", H.createElement("code", {
        style: f
    }, "errorElement"), " prop on your route.")),
    H.createElement(H.Fragment, null, H.createElement("h2", null, "Unexpected Application Error!"), H.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, a), s ? H.createElement("pre", {
        style: c
    }, s) : null, d)
}
var I1 = H.createElement(P1, null)
  , Ug = class extends H.Component {
    constructor(u) {
        super(u),
        this.state = {
            location: u.location,
            revalidation: u.revalidation,
            error: u.error
        }
    }
    static getDerivedStateFromError(u) {
        return {
            error: u
        }
    }
    static getDerivedStateFromProps(u, a) {
        return a.location !== u.location || a.revalidation !== "idle" && u.revalidation === "idle" ? {
            error: u.error,
            location: u.location,
            revalidation: u.revalidation
        } : {
            error: u.error !== void 0 ? u.error : a.error,
            location: a.location,
            revalidation: u.revalidation || a.revalidation
        }
    }
    componentDidCatch(u, a) {
        this.props.onError ? this.props.onError(u, a) : console.error("React Router caught the following error during render", u)
    }
    render() {
        let u = this.state.error;
        if (this.context && typeof u == "object" && u && "digest"in u && typeof u.digest == "string") {
            const s = J1(u.digest);
            s && (u = s)
        }
        let a = u !== void 0 ? H.createElement(cn.Provider, {
            value: this.props.routeContext
        }, H.createElement(Ho.Provider, {
            value: u,
            children: this.props.component
        })) : this.props.children;
        return this.context ? H.createElement(ex, {
            error: u
        }, a) : a
    }
}
;
Ug.contextType = V1;
var Oo = new WeakMap;
function ex({children: u, error: a}) {
    let {basename: s} = H.useContext(Mt);
    if (typeof a == "object" && a && "digest"in a && typeof a.digest == "string") {
        let o = K1(a.digest);
        if (o) {
            let c = Oo.get(a);
            if (c)
                throw c;
            let f = Tg(o.location, s);
            if (Og && !Oo.get(a))
                if (f.isExternal || o.reloadDocument)
                    window.location.href = f.absoluteURL || f.to;
                else {
                    const d = Promise.resolve().then( () => window.__reactRouterDataRouter.navigate(f.to, {
                        replace: o.replace
                    }));
                    throw Oo.set(a, d),
                    d
                }
            return H.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${f.absoluteURL || f.to}`
            })
        }
    }
    return u
}
function tx({routeContext: u, match: a, children: s}) {
    let o = H.useContext(Xl);
    return o && o.static && o.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = a.route.id),
    H.createElement(cn.Provider, {
        value: u
    }, s)
}
function nx(u, a=[], s=null, o=null, c=null) {
    if (u == null) {
        if (!s)
            return null;
        if (s.errors)
            u = s.matches;
        else if (a.length === 0 && !s.initialized && s.matches.length > 0)
            u = s.matches;
        else
            return null
    }
    let f = u
      , d = s?.errors;
    if (d != null) {
        let x = f.findIndex(v => v.route.id && d?.[v.route.id] !== void 0);
        Ze(x >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),
        f = f.slice(0, Math.min(f.length, x + 1))
    }
    let m = !1
      , g = -1;
    if (s)
        for (let x = 0; x < f.length; x++) {
            let v = f[x];
            if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (g = x),
            v.route.id) {
                let {loaderData: b, errors: S} = s
                  , E = v.route.loader && !b.hasOwnProperty(v.route.id) && (!S || S[v.route.id] === void 0);
                if (v.route.lazy || E) {
                    m = !0,
                    g >= 0 ? f = f.slice(0, g + 1) : f = [f[0]];
                    break
                }
            }
        }
    let p = s && o ? (x, v) => {
        o(x, {
            location: s.location,
            params: s.matches?.[0]?.params ?? {},
            unstable_pattern: G1(s.matches),
            errorInfo: v
        })
    }
    : void 0;
    return f.reduceRight( (x, v, b) => {
        let S, E = !1, O = null, w = null;
        s && (S = d && v.route.id ? d[v.route.id] : void 0,
        O = v.route.errorElement || I1,
        m && (g < 0 && b === 0 ? (Bg("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
        E = !0,
        w = null) : g === b && (E = !0,
        w = v.route.hydrateFallbackElement || null)));
        let D = a.concat(f.slice(0, b + 1))
          , U = () => {
            let V;
            return S ? V = O : E ? V = w : v.route.Component ? V = H.createElement(v.route.Component, null) : v.route.element ? V = v.route.element : V = x,
            H.createElement(tx, {
                match: v,
                routeContext: {
                    outlet: x,
                    matches: D,
                    isDataRoute: s != null
                },
                children: V
            })
        }
        ;
        return s && (v.route.ErrorBoundary || v.route.errorElement || b === 0) ? H.createElement(Ug, {
            location: s.location,
            revalidation: s.revalidation,
            component: O,
            error: S,
            children: U(),
            routeContext: {
                outlet: null,
                matches: D,
                isDataRoute: !0
            },
            onError: p
        }) : U()
    }
    , null)
}
function qo(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function lx(u) {
    let a = H.useContext(Xl);
    return Ze(a, qo(u)),
    a
}
function ax(u) {
    let a = H.useContext(ju);
    return Ze(a, qo(u)),
    a
}
function ix(u) {
    let a = H.useContext(cn);
    return Ze(a, qo(u)),
    a
}
function Go(u) {
    let a = ix(u)
      , s = a.matches[a.matches.length - 1];
    return Ze(s.route.id, `${u} can only be used on routes that contain a unique "id"`),
    s.route.id
}
function ux() {
    return Go("useRouteId")
}
function rx() {
    let u = H.useContext(Ho)
      , a = ax("useRouteError")
      , s = Go("useRouteError");
    return u !== void 0 ? u : a.errors?.[s]
}
function sx() {
    let {router: u} = lx("useNavigate")
      , a = Go("useNavigate")
      , s = H.useRef(!1);
    return Dg( () => {
        s.current = !0
    }
    ),
    H.useCallback(async (c, f={}) => {
        Vt(s.current, zg),
        s.current && (typeof c == "number" ? await u.navigate(c) : await u.navigate(c, {
            fromRouteId: a,
            ...f
        }))
    }
    , [u, a])
}
var Im = {};
function Bg(u, a, s) {
    !a && !Im[u] && (Im[u] = !0,
    Vt(!1, s))
}
H.memo(ox);
function ox({routes: u, future: a, state: s, onError: o}) {
    return jg(u, void 0, s, o, a)
}
function cx({basename: u="/", children: a=null, location: s, navigationType: o="POP", navigator: c, static: f=!1, unstable_useTransitions: d}) {
    Ze(!Ia(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let m = u.replace(/^\/*/, "/")
      , g = H.useMemo( () => ({
        basename: m,
        navigator: c,
        static: f,
        unstable_useTransitions: d,
        future: {}
    }), [m, c, f, d]);
    typeof s == "string" && (s = Pa(s));
    let {pathname: p="/", search: x="", hash: v="", state: b=null, key: S="default"} = s
      , E = H.useMemo( () => {
        let O = on(p, m);
        return O == null ? null : {
            location: {
                pathname: O,
                search: x,
                hash: v,
                state: b,
                key: S
            },
            navigationType: o
        }
    }
    , [m, p, x, v, b, S, o]);
    return Vt(E != null, `<Router basename="${m}"> is not able to match the URL "${p}${x}${v}" because it does not start with the basename, so the <Router> won't render anything.`),
    E == null ? null : H.createElement(Mt.Provider, {
        value: g
    }, H.createElement(Uu.Provider, {
        children: a,
        value: E
    }))
}
var Cu = "get"
  , Ou = "application/x-www-form-urlencoded";
function Bu(u) {
    return typeof HTMLElement < "u" && u instanceof HTMLElement
}
function fx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "button"
}
function dx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "form"
}
function hx(u) {
    return Bu(u) && u.tagName.toLowerCase() === "input"
}
function mx(u) {
    return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey)
}
function gx(u, a) {
    return u.button === 0 && (!a || a === "_self") && !mx(u)
}
var Au = null;
function px() {
    if (Au === null)
        try {
            new FormData(document.createElement("form"),0),
            Au = !1
        } catch {
            Au = !0
        }
    return Au
}
var yx = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function To(u) {
    return u != null && !yx.has(u) ? (Vt(!1, `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ou}"`),
    null) : u
}
function vx(u, a) {
    let s, o, c, f, d;
    if (dx(u)) {
        let m = u.getAttribute("action");
        o = m ? on(m, a) : null,
        s = u.getAttribute("method") || Cu,
        c = To(u.getAttribute("enctype")) || Ou,
        f = new FormData(u)
    } else if (fx(u) || hx(u) && (u.type === "submit" || u.type === "image")) {
        let m = u.form;
        if (m == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let g = u.getAttribute("formaction") || m.getAttribute("action");
        if (o = g ? on(g, a) : null,
        s = u.getAttribute("formmethod") || m.getAttribute("method") || Cu,
        c = To(u.getAttribute("formenctype")) || To(m.getAttribute("enctype")) || Ou,
        f = new FormData(m,u),
        !px()) {
            let {name: p, type: x, value: v} = u;
            if (x === "image") {
                let b = p ? `${p}.` : "";
                f.append(`${b}x`, "0"),
                f.append(`${b}y`, "0")
            } else
                p && f.append(p, v)
        }
    } else {
        if (Bu(u))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        s = Cu,
        o = null,
        c = Ou,
        d = u
    }
    return f && c === "text/plain" && (d = f,
    f = void 0),
    {
        action: o,
        method: s.toLowerCase(),
        encType: c,
        formData: f,
        body: d
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Yo(u, a) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(a)
}
function xx(u, a, s, o) {
    let c = typeof u == "string" ? new URL(u,typeof window > "u" ? "server://singlefetch/" : window.location.origin) : u;
    return s ? c.pathname.endsWith("/") ? c.pathname = `${c.pathname}_.${o}` : c.pathname = `${c.pathname}.${o}` : c.pathname === "/" ? c.pathname = `_root.${o}` : a && on(c.pathname, a) === "/" ? c.pathname = `${a.replace(/\/$/, "")}/_root.${o}` : c.pathname = `${c.pathname.replace(/\/$/, "")}.${o}`,
    c
}
async function Sx(u, a) {
    if (u.id in a)
        return a[u.id];
    try {
        let s = await import(u.module);
        return a[u.id] = s,
        s
    } catch (s) {
        return console.error(`Error loading route module \`${u.module}\`, reloading page...`),
        console.error(s),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function bx(u) {
    return u == null ? !1 : u.href == null ? u.rel === "preload" && typeof u.imageSrcSet == "string" && typeof u.imageSizes == "string" : typeof u.rel == "string" && typeof u.href == "string"
}
async function Ex(u, a, s) {
    let o = await Promise.all(u.map(async c => {
        let f = a.routes[c.route.id];
        if (f) {
            let d = await Sx(f, s);
            return d.links ? d.links() : []
        }
        return []
    }
    ));
    return Cx(o.flat(1).filter(bx).filter(c => c.rel === "stylesheet" || c.rel === "preload").map(c => c.rel === "stylesheet" ? {
        ...c,
        rel: "prefetch",
        as: "style"
    } : {
        ...c,
        rel: "prefetch"
    }))
}
function eg(u, a, s, o, c, f) {
    let d = (g, p) => s[p] ? g.route.id !== s[p].route.id : !0
      , m = (g, p) => s[p].pathname !== g.pathname || s[p].route.path?.endsWith("*") && s[p].params["*"] !== g.params["*"];
    return f === "assets" ? a.filter( (g, p) => d(g, p) || m(g, p)) : f === "data" ? a.filter( (g, p) => {
        let x = o.routes[g.route.id];
        if (!x || !x.hasLoader)
            return !1;
        if (d(g, p) || m(g, p))
            return !0;
        if (g.route.shouldRevalidate) {
            let v = g.route.shouldRevalidate({
                currentUrl: new URL(c.pathname + c.search + c.hash,window.origin),
                currentParams: s[0]?.params || {},
                nextUrl: new URL(u,window.origin),
                nextParams: g.params,
                defaultShouldRevalidate: !0
            });
            if (typeof v == "boolean")
                return v
        }
        return !0
    }
    ) : []
}
function _x(u, a, {includeHydrateFallback: s}={}) {
    return wx(u.map(o => {
        let c = a.routes[o.route.id];
        if (!c)
            return [];
        let f = [c.module];
        return c.clientActionModule && (f = f.concat(c.clientActionModule)),
        c.clientLoaderModule && (f = f.concat(c.clientLoaderModule)),
        s && c.hydrateFallbackModule && (f = f.concat(c.hydrateFallbackModule)),
        c.imports && (f = f.concat(c.imports)),
        f
    }
    ).flat(1))
}
function wx(u) {
    return [...new Set(u)]
}
function Ax(u) {
    let a = {}
      , s = Object.keys(u).sort();
    for (let o of s)
        a[o] = u[o];
    return a
}
function Cx(u, a) {
    let s = new Set;
    return new Set(a),
    u.reduce( (o, c) => {
        let f = JSON.stringify(Ax(c));
        return s.has(f) || (s.add(f),
        o.push({
            key: f,
            link: c
        })),
        o
    }
    , [])
}
function Hg() {
    let u = H.useContext(Xl);
    return Yo(u, "You must render this element inside a <DataRouterContext.Provider> element"),
    u
}
function Ox() {
    let u = H.useContext(ju);
    return Yo(u, "You must render this element inside a <DataRouterStateContext.Provider> element"),
    u
}
var Vo = H.createContext(void 0);
Vo.displayName = "FrameworkContext";
function qg() {
    let u = H.useContext(Vo);
    return Yo(u, "You must render this element inside a <HydratedRouter> element"),
    u
}
function Tx(u, a) {
    let s = H.useContext(Vo)
      , [o,c] = H.useState(!1)
      , [f,d] = H.useState(!1)
      , {onFocus: m, onBlur: g, onMouseEnter: p, onMouseLeave: x, onTouchStart: v} = a
      , b = H.useRef(null);
    H.useEffect( () => {
        if (u === "render" && d(!0),
        u === "viewport") {
            let O = D => {
                D.forEach(U => {
                    d(U.isIntersecting)
                }
                )
            }
              , w = new IntersectionObserver(O,{
                threshold: .5
            });
            return b.current && w.observe(b.current),
            () => {
                w.disconnect()
            }
        }
    }
    , [u]),
    H.useEffect( () => {
        if (o) {
            let O = setTimeout( () => {
                d(!0)
            }
            , 100);
            return () => {
                clearTimeout(O)
            }
        }
    }
    , [o]);
    let S = () => {
        c(!0)
    }
      , E = () => {
        c(!1),
        d(!1)
    }
    ;
    return s ? u !== "intent" ? [f, b, {}] : [f, b, {
        onFocus: Qa(m, S),
        onBlur: Qa(g, E),
        onMouseEnter: Qa(p, S),
        onMouseLeave: Qa(x, E),
        onTouchStart: Qa(v, S)
    }] : [!1, b, {}]
}
function Qa(u, a) {
    return s => {
        u && u(s),
        s.defaultPrevented || a(s)
    }
}
function Rx({page: u, ...a}) {
    let {router: s} = Hg()
      , o = H.useMemo( () => Eg(s.routes, u, s.basename), [s.routes, u, s.basename]);
    return o ? H.createElement(Mx, {
        page: u,
        matches: o,
        ...a
    }) : null
}
function Nx(u) {
    let {manifest: a, routeModules: s} = qg()
      , [o,c] = H.useState([]);
    return H.useEffect( () => {
        let f = !1;
        return Ex(u, a, s).then(d => {
            f || c(d)
        }
        ),
        () => {
            f = !0
        }
    }
    , [u, a, s]),
    o
}
function Mx({page: u, matches: a, ...s}) {
    let o = Un()
      , {future: c, manifest: f, routeModules: d} = qg()
      , {basename: m} = Hg()
      , {loaderData: g, matches: p} = Ox()
      , x = H.useMemo( () => eg(u, a, p, f, o, "data"), [u, a, p, f, o])
      , v = H.useMemo( () => eg(u, a, p, f, o, "assets"), [u, a, p, f, o])
      , b = H.useMemo( () => {
        if (u === o.pathname + o.search + o.hash)
            return [];
        let O = new Set
          , w = !1;
        if (a.forEach(U => {
            let V = f.routes[U.route.id];
            !V || !V.hasLoader || (!x.some(J => J.route.id === U.route.id) && U.route.id in g && d[U.route.id]?.shouldRevalidate || V.hasClientLoader ? w = !0 : O.add(U.route.id))
        }
        ),
        O.size === 0)
            return [];
        let D = xx(u, m, c.unstable_trailingSlashAwareDataRequests, "data");
        return w && O.size > 0 && D.searchParams.set("_routes", a.filter(U => O.has(U.route.id)).map(U => U.route.id).join(",")),
        [D.pathname + D.search]
    }
    , [m, c.unstable_trailingSlashAwareDataRequests, g, o, f, x, a, u, d])
      , S = H.useMemo( () => _x(v, f), [v, f])
      , E = Nx(v);
    return H.createElement(H.Fragment, null, b.map(O => H.createElement("link", {
        key: O,
        rel: "prefetch",
        as: "fetch",
        href: O,
        ...s
    })), S.map(O => H.createElement("link", {
        key: O,
        rel: "modulepreload",
        href: O,
        ...s
    })), E.map( ({key: O, link: w}) => H.createElement("link", {
        key: O,
        nonce: s.nonce,
        ...w,
        crossOrigin: w.crossOrigin ?? s.crossOrigin
    })))
}
function zx(...u) {
    return a => {
        u.forEach(s => {
            typeof s == "function" ? s(a) : s != null && (s.current = a)
        }
        )
    }
}
var Dx = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    Dx && (window.__reactRouterVersion = "7.13.0")
} catch {}
function Lx({basename: u, children: a, unstable_useTransitions: s, window: o}) {
    let c = H.useRef();
    c.current == null && (c.current = g1({
        window: o,
        v5Compat: !0
    }));
    let f = c.current
      , [d,m] = H.useState({
        action: f.action,
        location: f.location
    })
      , g = H.useCallback(p => {
        s === !1 ? m(p) : H.startTransition( () => m(p))
    }
    , [s]);
    return H.useLayoutEffect( () => f.listen(g), [f, g]),
    H.createElement(cx, {
        basename: u,
        children: a,
        location: d.location,
        navigationType: d.action,
        navigator: f,
        unstable_useTransitions: s
    })
}
var Gg = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Yg = H.forwardRef(function({onClick: a, discover: s="render", prefetch: o="none", relative: c, reloadDocument: f, replace: d, state: m, target: g, to: p, preventScrollReset: x, viewTransition: v, unstable_defaultShouldRevalidate: b, ...S}, E) {
    let {basename: O, unstable_useTransitions: w} = H.useContext(Mt)
      , D = typeof p == "string" && Gg.test(p)
      , U = Tg(p, O);
    p = U.to;
    let V = $1(p, {
        relative: c
    })
      , [J,W,oe] = Tx(o, S)
      , P = Hx(p, {
        replace: d,
        state: m,
        target: g,
        preventScrollReset: x,
        relative: c,
        viewTransition: v,
        unstable_defaultShouldRevalidate: b,
        unstable_useTransitions: w
    });
    function pe(Q) {
        a && a(Q),
        Q.defaultPrevented || P(Q)
    }
    let Ee = H.createElement("a", {
        ...S,
        ...oe,
        href: U.absoluteURL || V,
        onClick: U.isExternal || f ? a : pe,
        ref: zx(E, W),
        target: g,
        "data-discover": !D && s === "render" ? "true" : void 0
    });
    return J && !D ? H.createElement(H.Fragment, null, Ee, H.createElement(Rx, {
        page: V
    })) : Ee
});
Yg.displayName = "Link";
var jx = H.forwardRef(function({"aria-current": a="page", caseSensitive: s=!1, className: o="", end: c=!1, style: f, to: d, viewTransition: m, children: g, ...p}, x) {
    let v = ei(d, {
        relative: p.relative
    })
      , b = Un()
      , S = H.useContext(ju)
      , {navigator: E, basename: O} = H.useContext(Mt)
      , w = S != null && Qx(v) && m === !0
      , D = E.encodeLocation ? E.encodeLocation(v).pathname : v.pathname
      , U = b.pathname
      , V = S && S.navigation && S.navigation.location ? S.navigation.location.pathname : null;
    s || (U = U.toLowerCase(),
    V = V ? V.toLowerCase() : null,
    D = D.toLowerCase()),
    V && O && (V = on(V, O) || V);
    const J = D !== "/" && D.endsWith("/") ? D.length - 1 : D.length;
    let W = U === D || !c && U.startsWith(D) && U.charAt(J) === "/", oe = V != null && (V === D || !c && V.startsWith(D) && V.charAt(D.length) === "/"), P = {
        isActive: W,
        isPending: oe,
        isTransitioning: w
    }, pe = W ? a : void 0, Ee;
    typeof o == "function" ? Ee = o(P) : Ee = [o, W ? "active" : null, oe ? "pending" : null, w ? "transitioning" : null].filter(Boolean).join(" ");
    let Q = typeof f == "function" ? f(P) : f;
    return H.createElement(Yg, {
        ...p,
        "aria-current": pe,
        className: Ee,
        ref: x,
        style: Q,
        to: d,
        viewTransition: m
    }, typeof g == "function" ? g(P) : g)
});
jx.displayName = "NavLink";
var Ux = H.forwardRef( ({discover: u="render", fetcherKey: a, navigate: s, reloadDocument: o, replace: c, state: f, method: d=Cu, action: m, onSubmit: g, relative: p, preventScrollReset: x, viewTransition: v, unstable_defaultShouldRevalidate: b, ...S}, E) => {
    let {unstable_useTransitions: O} = H.useContext(Mt)
      , w = Yx()
      , D = Vx(m, {
        relative: p
    })
      , U = d.toLowerCase() === "get" ? "get" : "post"
      , V = typeof m == "string" && Gg.test(m)
      , J = W => {
        if (g && g(W),
        W.defaultPrevented)
            return;
        W.preventDefault();
        let oe = W.nativeEvent.submitter
          , P = oe?.getAttribute("formmethod") || d
          , pe = () => w(oe || W.currentTarget, {
            fetcherKey: a,
            method: P,
            navigate: s,
            replace: c,
            state: f,
            relative: p,
            preventScrollReset: x,
            viewTransition: v,
            unstable_defaultShouldRevalidate: b
        });
        O && s !== !1 ? H.startTransition( () => pe()) : pe()
    }
    ;
    return H.createElement("form", {
        ref: E,
        method: U,
        action: D,
        onSubmit: o ? g : J,
        ...S,
        "data-discover": !V && u === "render" ? "true" : void 0
    })
}
);
Ux.displayName = "Form";
function Bx(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Vg(u) {
    let a = H.useContext(Xl);
    return Ze(a, Bx(u)),
    a
}
function Hx(u, {target: a, replace: s, state: o, preventScrollReset: c, relative: f, viewTransition: d, unstable_defaultShouldRevalidate: m, unstable_useTransitions: g}={}) {
    let p = Lg()
      , x = Un()
      , v = ei(u, {
        relative: f
    });
    return H.useCallback(b => {
        if (gx(b, a)) {
            b.preventDefault();
            let S = s !== void 0 ? s : Fa(x) === Fa(v)
              , E = () => p(u, {
                replace: S,
                state: o,
                preventScrollReset: c,
                relative: f,
                viewTransition: d,
                unstable_defaultShouldRevalidate: m
            });
            g ? H.startTransition( () => E()) : E()
        }
    }
    , [x, p, v, s, o, a, u, c, f, d, m, g])
}
var qx = 0
  , Gx = () => `__${String(++qx)}__`;
function Yx() {
    let {router: u} = Vg("useSubmit")
      , {basename: a} = H.useContext(Mt)
      , s = ux()
      , o = u.fetch
      , c = u.navigate;
    return H.useCallback(async (f, d={}) => {
        let {action: m, method: g, encType: p, formData: x, body: v} = vx(f, a);
        if (d.navigate === !1) {
            let b = d.fetcherKey || Gx();
            await o(b, s, d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: x,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                flushSync: d.flushSync
            })
        } else
            await c(d.action || m, {
                unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
                preventScrollReset: d.preventScrollReset,
                formData: x,
                body: v,
                formMethod: d.method || g,
                formEncType: d.encType || p,
                replace: d.replace,
                state: d.state,
                fromRouteId: s,
                flushSync: d.flushSync,
                viewTransition: d.viewTransition
            })
    }
    , [o, c, a, s])
}
function Vx(u, {relative: a}={}) {
    let {basename: s} = H.useContext(Mt)
      , o = H.useContext(cn);
    Ze(o, "useFormAction must be used inside a RouteContext");
    let[c] = o.matches.slice(-1)
      , f = {
        ...ei(u || ".", {
            relative: a
        })
    }
      , d = Un();
    if (u == null) {
        f.search = d.search;
        let m = new URLSearchParams(f.search)
          , g = m.getAll("index");
        if (g.some(x => x === "")) {
            m.delete("index"),
            g.filter(v => v).forEach(v => m.append("index", v));
            let x = m.toString();
            f.search = x ? `?${x}` : ""
        }
    }
    return (!u || u === ".") && c.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    s !== "/" && (f.pathname = f.pathname === "/" ? s : sn([s, f.pathname])),
    Fa(f)
}
function Qx(u, {relative: a}={}) {
    let s = H.useContext(Ng);
    Ze(s != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: o} = Vg("useViewTransitionState")
      , c = ei(u, {
        relative: a
    });
    if (!s.isTransitioning)
        return !1;
    let f = on(s.currentLocation.pathname, o) || s.currentLocation.pathname
      , d = on(s.nextLocation.pathname, o) || s.nextLocation.pathname;
    return zu(c.pathname, d) != null || zu(c.pathname, f) != null
}
function Xx() {
    const u = Un();
    return T.jsxs("div", {
        className: "relative flex flex-col items-center justify-center h-screen text-center px-4",
        children: [T.jsx("h1", {
            className: "absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0",
            children: "404"
        }), T.jsxs("div", {
            className: "relative z-10",
            children: [T.jsx("h1", {
                className: "text-xl md:text-2xl font-semibold mt-6",
                children: "This page has not been generated"
            }), T.jsx("p", {
                className: "mt-2 text-base text-gray-400 font-mono",
                children: u.pathname
            }), T.jsx("p", {
                className: "mt-4 text-lg md:text-xl text-gray-500",
                children: "Tell me more about this page, so I can generate it"
            })]
        })]
    })
}
function Zx() {
    return T.jsx("div", {
        className: "w-full bg-[#A3B8A5] py-2",
        children: T.jsx("p", {
            className: "text-center text-white text-xs uppercase tracking-wider font-light",
            children: "Free Shipping on Orders Over $50"
        })
    })
}
function kx() {
    const [u,a] = H.useState(!1);
    return H.useState( () => {
        const s = () => {
            a(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", s),
        () => window.removeEventListener("scroll", s)
    }
    ),
    T.jsx("header", {
        className: `w-full transition-all duration-300 sticky top-0 z-50 ${u ? "bg-white shadow-sm" : "bg-transparent"}`,
        children: T.jsxs("div", {
            className: "max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between",
            children: [T.jsx("div", {
                className: "flex items-center",
                children: T.jsx("h1", {
                    className: "text-2xl font-serif tracking-wide text-[#333333]",
                    style: {
                        fontFamily: "Playfair Display, serif"
                    },
                    children: "PurePeptide"
                })
            }), T.jsxs("nav", {
                className: "hidden md:flex items-center gap-10",
                children: [T.jsx("a", {
                    href: "#shop",
                    className: "text-sm text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer whitespace-nowrap",
                    children: "Shop"
                }), T.jsx("a", {
                    href: "#about",
                    className: "text-sm text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer whitespace-nowrap",
                    children: "About"
                }), T.jsx("a", {
                    href: "#skincare-tips",
                    className: "text-sm text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer whitespace-nowrap",
                    children: "Skincare Tips"
                }), T.jsx("a", {
                    href: "#contact",
                    className: "text-sm text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer whitespace-nowrap",
                    children: "Contact"
                })]
            }), T.jsxs("div", {
                className: "flex items-center gap-6",
                children: [T.jsx("button", {
                    className: "w-5 h-5 flex items-center justify-center text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                    children: T.jsx("i", {
                        className: "ri-search-line text-xl"
                    })
                }), T.jsx("button", {
                    className: "w-5 h-5 flex items-center justify-center text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                    children: T.jsx("i", {
                        className: "ri-user-line text-xl"
                    })
                }), T.jsx("button", {
                    className: "w-5 h-5 flex items-center justify-center text-[#333333] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                    children: T.jsx("i", {
                        className: "ri-shopping-bag-line text-xl"
                    })
                })]
            })]
        })
    })
}
function Kx() {
    return T.jsxs("section", {
        className: "w-full relative",
        children: [T.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20"
        }), T.jsx("div", {
            className: "w-full min-h-[600px] bg-cover bg-center relative",
            // style: {
            //     backgroundImage: "url('https://readdy.ai/api/search-image?query=luxury%20skincare%20cream%20jars%20and%20serum%20bottles%20arranged%20elegantly%20on%20warm%20beige%20pedestal%20with%20soft%20natural%20side%20lighting%20casting%20gentle%20diagonal%20shadows%20minimal%20clean%20background%20in%20pearl%20white%20and%20warm%20beige%20tones%20professional%20product%20photography%20style%20high%20end%20dermatology%20aesthetic%20soft%20feminine%20look%20with%20rose%20gold%20accents%20and%20botanical%20elements%20creating%20spa%20like%20atmosphere%20premium%20peptide%20skincare%20products%20displayed%20beautifully&width=1400&height=600&seq=hero001&orientation=landscape')"
            // },
            children: T.jsx("div", {
                className: "max-w-[1400px] mx-auto px-8 py-24 relative z-10",
                children: T.jsxs("div", {
                    className: "max-w-xl",
                    children: [T.jsx("p", {
                        className: "text-[#A3B8A5] text-xs uppercase tracking-widest mb-6 font-light",
                        children: "Clinically Proven • Powerfully Effective"
                    }), T.jsxs("h2", {
                        className: "text-6xl leading-tight mb-6 text-[#333333]",
                        style: {
                            fontFamily: "Playfair Display, serif"
                        },
                        children: ["Advanced Peptide Skincare", T.jsx("br", {}), "for Eternal Radiance"]
                    }), T.jsx("p", {
                        className: "text-lg text-[#666666] mb-8 leading-relaxed max-w-md",
                        children: "Dermatologist-tested formulas that deliver visible results in 28 days"
                    }), T.jsx("button", {
                        className: "bg-[#A3B8A5] text-white px-12 py-4 rounded-full hover:bg-[#8da38f] transition-all duration-300 text-sm uppercase tracking-wide cursor-pointer whitespace-nowrap",
                        children: "Shop Now"
                    })]
                })
            })
        })]
    })
}
// const Jx = [{
//     id: 1,
//     name: "Peptide Regeneration Cream",
//     price: 89,
//     image: "https://readdy.ai/api/search-image?query=luxury%20peptide%20face%20cream%20jar%20with%20rose%20gold%20lid%20on%20simple%20warm%20beige%20background%20minimal%20clean%20product%20photography%20soft%20natural%20lighting%20high%20end%20skincare%20aesthetic%20dermatology%20grade%20moisturizer%20elegant%20packaging%20design%20premium%20beauty%20product%20shot%20professional%20studio%20quality&width=400&height=400&seq=prod001&orientation=squarish"
// }, {
//     id: 2,
//     name: "Peptide Boost Serum",
//     price: 98,
//     image: "https://readdy.ai/api/search-image?query=elegant%20peptide%20serum%20bottle%20with%20dropper%20rose%20gold%20accents%20on%20simple%20warm%20beige%20background%20minimal%20clean%20product%20photography%20soft%20natural%20lighting%20high%20end%20skincare%20aesthetic%20dermatology%20grade%20treatment%20serum%20premium%20glass%20bottle%20professional%20studio%20quality&width=400&height=400&seq=prod002&orientation=squarish"
// }, {
//     id: 3,
//     name: "Glow Boosting Cream",
//     price: 76,
//     image: "https://readdy.ai/api/search-image?query=premium%20glow%20cream%20jar%20with%20elegant%20lid%20on%20simple%20warm%20beige%20background%20minimal%20clean%20product%20photography%20soft%20natural%20lighting%20high%20end%20skincare%20aesthetic%20dermatology%20grade%20illuminating%20moisturizer%20luxury%20packaging%20professional%20studio%20quality&width=400&height=400&seq=prod003&orientation=squarish"
// }];
function $x() {
    return T.jsx("section", {
        className: "w-full py-20 bg-[#F7F4F1]",
        children: T.jsxs("div", {
            className: "max-w-[1400px] mx-auto px-8",
            children: [T.jsx("h2", {
                className: "text-5xl text-center mb-16 text-[#333333]",
                style: {
                    fontFamily: "Playfair Display, serif"
                },
                children: "Best Sellers"
            }), T.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                children: Jx.map(u => T.jsxs("div", {
                    className: "bg-white rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group",
                    children: [T.jsx("div", {
                        className: "aspect-square bg-[#EDE6DF] p-8 flex items-center justify-center overflow-hidden",
                        children: T.jsx("img", {
                            src: u.image,
                            alt: u.name,
                            className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        })
                    }), T.jsxs("div", {
                        className: "p-6 text-center",
                        children: [T.jsx("h3", {
                            className: "text-lg font-medium text-[#333333] mb-2",
                            style: {
                                fontFamily: "Avenir, sans-serif"
                            },
                            children: u.name
                        }), T.jsxs("p", {
                            className: "text-2xl font-bold text-[#333333] mb-4",
                            children: ["$", u.price]
                        }), T.jsx("button", {
                            className: "w-full bg-[#A3B8A5] text-white py-3 rounded-lg hover:bg-[#8da38f] transition-colors duration-300 text-sm uppercase tracking-wide cursor-pointer whitespace-nowrap",
                            children: "Add to Cart"
                        })]
                    })]
                }, u.id))
            }), T.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-16 border-t border-[#EDE6DF]",
                children: [T.jsxs("div", {
                    className: "text-center",
                    children: [T.jsx("div", {
                        className: "w-16 h-16 flex items-center justify-center mx-auto mb-4",
                        children: T.jsx("i", {
                            className: "ri-flask-line text-5xl text-[#A3B8A5]"
                        })
                    }), T.jsx("h4", {
                        className: "text-lg font-medium text-[#333333] mb-2",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Anti-Aging Peptides"
                    }), T.jsx("p", {
                        className: "text-sm text-[#666666] leading-relaxed",
                        children: "Advanced peptide technology for visible results"
                    })]
                }), T.jsxs("div", {
                    className: "text-center",
                    children: [T.jsx("div", {
                        className: "w-16 h-16 flex items-center justify-center mx-auto mb-4",
                        children: T.jsx("i", {
                            className: "ri-microscope-line text-5xl text-[#A3B8A5]"
                        })
                    }), T.jsx("h4", {
                        className: "text-lg font-medium text-[#333333] mb-2",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Dermatologist Tested"
                    }), T.jsx("p", {
                        className: "text-sm text-[#666666] leading-relaxed",
                        children: "Clinically proven formulas you can trust"
                    })]
                }), T.jsxs("div", {
                    className: "text-center",
                    children: [T.jsx("div", {
                        className: "w-16 h-16 flex items-center justify-center mx-auto mb-4",
                        children: T.jsx("i", {
                            className: "ri-leaf-line text-5xl text-[#A3B8A5]"
                        })
                    }), T.jsx("h4", {
                        className: "text-lg font-medium text-[#333333] mb-2",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Clean & Cruelty-Free"
                    }), T.jsx("p", {
                        className: "text-sm text-[#666666] leading-relaxed",
                        children: "Ethical skincare that's good for you and the planet"
                    })]
                })]
            })]
        })
    })
}
function Fx() {
    const u = [{
        title: "Signal peptides boost collagen",
        desc: "Triggering your skin’s natural renewal process for firmer, plumper texture."
    }, {
        title: "Carrier peptides improve absorption",
        desc: "Delivering essential minerals deep into the dermal layer where they’re needed most."
    }, {
        title: "Anti‑aging matrix support",
        desc: "Strengthening the structural foundation that keeps skin resilient and youthful."
    }];
    return T.jsx("section", {
        className: "w-full py-24 bg-[#F7F4F1]",
        children: T.jsx("div", {
            className: "max-w-[1400px] mx-auto px-8",
            children: T.jsxs("div", {
                className: "flex flex-col lg:flex-row items-center gap-16",
                children: [T.jsxs("div", {
                    className: "w-full lg:w-[45%]",
                    children: [T.jsx("p", {
                        className: "text-[#A3B8A5] text-xs uppercase tracking-widest mb-4 font-light",
                        children: "The Science Behind Our Formulas"
                    }), T.jsx("h4", {
                        className: "text-4xl mb-10 text-[#333333]",
                        style: {
                            fontFamily: "Playfair Display, serif"
                        },
                        children: T.jsx("a", {
                            href: "#why-peptides",
                            id: "why-peptides",
                            className: "hover:text-[#A3B8A5] transition-colors duration-300",
                            children: "Why Peptides Work"
                        })
                    }), T.jsx("div", {
                        className: "space-y-8 mb-12",
                        children: u.map( (a, s) => T.jsxs("div", {
                            className: "flex items-start gap-5",
                            children: [T.jsx("div", {
                                className: "w-10 h-10 flex items-center justify-center rounded-full bg-[#A3B8A5]/10 flex-shrink-0 mt-0.5",
                                children: T.jsx("i", {
                                    className: "ri-flask-line text-[#A3B8A5] text-lg"
                                })
                            }), T.jsxs("div", {
                                children: [T.jsx("p", {
                                    className: "text-[#333333] font-semibold text-base mb-1",
                                    style: {
                                        fontFamily: "Lato, sans-serif"
                                    },
                                    children: a.title
                                }), T.jsx("p", {
                                    className: "text-[#888888] text-sm leading-relaxed",
                                    style: {
                                        fontFamily: "Lato, sans-serif"
                                    },
                                    children: a.desc
                                })]
                            })]
                        }, s))
                    }), T.jsxs("a", {
                        href: "#",
                        className: "inline-flex items-center gap-3 bg-[#A3B8A5] text-white px-10 py-4 rounded-full hover:bg-[#8da38f] transition-all duration-300 text-sm uppercase tracking-wide cursor-pointer whitespace-nowrap group",
                        children: ["Read Clinical Research", T.jsx("i", {
                            className: "ri-arrow-right-line text-base group-hover:translate-x-1 transition-transform duration-300"
                        })]
                    })]
                }), T.jsx("div", {
                    className: "w-full lg:w-[55%]",
                    children: T.jsxs("div", {
                        className: "relative rounded-2xl overflow-hidden shadow-lg",
                        children: [T.jsx("div", {
                            className: "w-full h-[540px]",
                            // children: T.jsx("img", {
                            //     src: "https://readdy.ai/api/search-image?query=beautiful%20woman%20with%20radiant%20glowing%20skin%20holding%20luxury%20skincare%20serum%20bottle%20close%20to%20her%20face%20soft%20golden%20hour%20warm%20light%20shallow%20depth%20of%20field%20bokeh%20background%20clean%20minimal%20aesthetic%20serene%20expression%20dewy%20luminous%20complexion%20professional%20beauty%20photography%20warm%20beige%20and%20gold%20tones%20soft%20feminine%20look%20editorial%20quality%20portrait%20with%20product%20placement%20elegant%20and%20premium%20feel%20natural%20makeup&width=800&height=540&seq=peptides001&orientation=landscape",
                            //     alt: "Glowing model holding peptide skincare serum with soft golden light",
                            //     title: "PurePeptide advanced peptide skincare clinical results",
                            //     className: "w-full h-full object-cover object-top"
                            // })
                        }), T.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"
                        }), T.jsx("div", {
                            className: "absolute top-6 left-6 bg-white/25 backdrop-blur-md border border-white/30 rounded-full px-5 py-2",
                            children: T.jsx("span", {
                                className: "text-[#333333] text-[11px] uppercase tracking-widest font-medium",
                                children: "Clinical Grade"
                            })
                        })]
                    })
                })]
            })
        })
    })
}
// const Wx = [{
//     id: 1,
//     name: "Creams",
//     description: "Rich, nourishing formulas for deep hydration",
//     image: "https://readdy.ai/api/search-image?query=luxury%20skincare%20cream%20jars%20arranged%20beautifully%20on%20marble%20surface%20with%20soft%20natural%20lighting%20warm%20beige%20and%20sage%20green%20tones%20minimal%20elegant%20composition%20high%20end%20dermatology%20aesthetic%20professional%20lifestyle%20photography%20spa%20like%20atmosphere%20premium%20peptide%20moisturizers%20botanical%20elements&width=500&height=400&seq=cat001&orientation=landscape"
// }, {
//     id: 2,
//     name: "Serums",
//     description: "Concentrated treatments for targeted results",
//     image: "https://readdy.ai/api/search-image?query=elegant%20serum%20bottles%20with%20droppers%20on%20soft%20beige%20surface%20natural%20lighting%20warm%20tones%20minimal%20clean%20aesthetic%20high%20end%20skincare%20photography%20dermatology%20grade%20treatments%20professional%20product%20styling%20spa%20atmosphere%20premium%20peptide%20serums%20botanical%20accents&width=500&height=400&seq=cat002&orientation=landscape"
// }, {
//     id: 3,
//     name: "Eye Care",
//     description: "Gentle formulas for delicate eye area",
//     image: "https://readdy.ai/api/search-image?query=luxury%20eye%20cream%20products%20on%20elegant%20beige%20surface%20soft%20natural%20lighting%20warm%20tones%20minimal%20sophisticated%20composition%20high%20end%20skincare%20aesthetic%20dermatology%20grade%20eye%20treatments%20professional%20lifestyle%20photography%20spa%20like%20setting%20premium%20peptide%20formulas&width=500&height=400&seq=cat003&orientation=landscape"
// }];
function Px() {
    return T.jsx("section", {
        className: "w-full py-20 bg-[#F7F4F1]",
        children: T.jsxs("div", {
            className: "max-w-[1400px] mx-auto px-8",
            children: [T.jsx("h2", {
                className: "text-5xl text-center mb-16 text-[#333333]",
                style: {
                    fontFamily: "Playfair Display, serif"
                },
                children: "Skincare That Works"
            }), T.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                children: Wx.map(u => T.jsxs("div", {
                    className: "relative h-[400px] rounded-2xl overflow-hidden group cursor-pointer",
                    children: [T.jsx("img", {
                        src: u.image,
                        alt: u.name,
                        className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    }), T.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                    }), T.jsxs("div", {
                        className: "absolute bottom-0 left-0 right-0 p-8 text-white",
                        children: [T.jsx("h3", {
                            className: "text-3xl mb-2",
                            style: {
                                fontFamily: "Playfair Display, serif"
                            },
                            children: u.name
                        }), T.jsx("p", {
                            className: "text-sm text-white/90 mb-4",
                            children: u.description
                        }), T.jsxs("button", {
                            className: "text-white text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-4 transition-all duration-300 cursor-pointer whitespace-nowrap",
                            children: ["Shop Now", T.jsx("i", {
                                className: "ri-arrow-right-line"
                            })]
                        })]
                    })]
                }, u.id))
            })]
        })
    })
}
function Ix() {
    const [u,a] = H.useState("")
      , [s,o] = H.useState(!1)
      , [c,f] = H.useState("")
      , d = async m => {
        if (m.preventDefault(),
        !u || !u.includes("@")) {
            f("Please enter a valid email address");
            return
        }
        o(!0),
        f("");
        try {
            const g = new URLSearchParams;
            g.append("email", u),
            (await fetch("https://readdy.ai/api/form/d6cqlnuqd308q1a09mn0", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: g.toString()
            })).ok ? (f("Thank you for subscribing!"),
            a("")) : f("Something went wrong. Please try again.")
        } catch {
            f("Something went wrong. Please try again.")
        } finally {
            o(!1)
        }
    }
    ;
    return T.jsx("section", {
        className: "w-full py-20 bg-[#EDE6DF]",
        children: T.jsxs("div", {
            className: "max-w-[600px] mx-auto px-8 text-center",
            children: [T.jsx("h2", {
                className: "text-4xl mb-4 text-[#333333]",
                style: {
                    fontFamily: "Playfair Display, serif"
                },
                children: "Join Our Community"
            }), T.jsx("p", {
                className: "text-[#666666] mb-8 text-lg",
                children: "Sign up for our newsletter and receive exclusive skincare tips, early access to new products, and special offers."
            }), T.jsxs("form", {
                id: "newsletter-form",
                "data-readdy-form": !0,
                onSubmit: d,
                className: "flex flex-col sm:flex-row gap-4 max-w-md mx-auto",
                children: [T.jsx("input", {
                    type: "email",
                    name: "email",
                    value: u,
                    onChange: m => a(m.target.value),
                    placeholder: "Enter your email address",
                    className: "flex-1 px-6 py-4 rounded-full border border-[#A3B8A5]/30 focus:outline-none focus:border-[#A3B8A5] text-sm bg-white",
                    required: !0,
                    disabled: s
                }), T.jsx("button", {
                    type: "submit",
                    disabled: s,
                    className: "bg-[#A3B8A5] text-white px-8 py-4 rounded-full hover:bg-[#8da38f] transition-colors duration-300 text-sm uppercase tracking-wide cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
                    children: s ? "Signing Up..." : "Sign Up"
                })]
            }), c && T.jsx("p", {
                className: `mt-4 text-sm ${c.includes("Thank you") ? "text-[#A3B8A5]" : "text-[#D8A7A4]"}`,
                children: c
            })]
        })
    })
}
function eS() {
    return T.jsx("footer", {
        className: "w-full bg-[#EDE6DF] pt-16 pb-8",
        children: T.jsxs("div", {
            className: "max-w-[1400px] mx-auto px-8",
            children: [T.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-12 mb-12",
                children: [T.jsxs("div", {
                    children: [T.jsx("h3", {
                        className: "text-3xl mb-4 text-[#333333]",
                        style: {
                            fontFamily: "Playfair Display, serif"
                        },
                        children: "PurePeptide"
                    }), T.jsx("p", {
                        className: "text-sm text-[#666666] leading-relaxed mb-6 max-w-xs",
                        children: "Advanced peptide skincare formulated by dermatologists for visible, lasting results."
                    }), T.jsxs("div", {
                        className: "flex gap-4",
                        children: [T.jsx("a", {
                            href: "#instagram",
                            className: "w-10 h-10 flex items-center justify-center rounded-full border border-[#A3B8A5] text-[#A3B8A5] hover:bg-[#A3B8A5] hover:text-white transition-all duration-300 cursor-pointer",
                            children: T.jsx("i", {
                                className: "ri-instagram-line text-lg"
                            })
                        }), T.jsx("a", {
                            href: "#facebook",
                            className: "w-10 h-10 flex items-center justify-center rounded-full border border-[#A3B8A5] text-[#A3B8A5] hover:bg-[#A3B8A5] hover:text-white transition-all duration-300 cursor-pointer",
                            children: T.jsx("i", {
                                className: "ri-facebook-line text-lg"
                            })
                        }), T.jsx("a", {
                            href: "#pinterest",
                            className: "w-10 h-10 flex items-center justify-center rounded-full border border-[#A3B8A5] text-[#A3B8A5] hover:bg-[#A3B8A5] hover:text-white transition-all duration-300 cursor-pointer",
                            children: T.jsx("i", {
                                className: "ri-pinterest-line text-lg"
                            })
                        }), T.jsx("a", {
                            href: "#tiktok",
                            className: "w-10 h-10 flex items-center justify-center rounded-full border border-[#A3B8A5] text-[#A3B8A5] hover:bg-[#A3B8A5] hover:text-white transition-all duration-300 cursor-pointer",
                            children: T.jsx("i", {
                                className: "ri-tiktok-line text-lg"
                            })
                        })]
                    })]
                }), T.jsxs("div", {
                    children: [T.jsx("h4", {
                        className: "text-sm font-bold uppercase text-[#333333] mb-4 tracking-wide",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Shop"
                    }), T.jsxs("ul", {
                        className: "space-y-3",
                        children: [T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#creams",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Creams"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#serums",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Serums"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#eye-care",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Eye Care"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#cleansers",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Cleansers"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#bundles",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Bundles"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#best-sellers",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Best Sellers"
                            })
                        })]
                    })]
                }), T.jsxs("div", {
                    children: [T.jsx("h4", {
                        className: "text-sm font-bold uppercase text-[#333333] mb-4 tracking-wide",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Learn"
                    }), T.jsxs("ul", {
                        className: "space-y-3",
                        children: [T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#about",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "About Us"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#ingredients",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Ingredients"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#skincare-tips",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Skincare Tips"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#blog",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Blog"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#reviews",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Reviews"
                            })
                        })]
                    })]
                }), T.jsxs("div", {
                    children: [T.jsx("h4", {
                        className: "text-sm font-bold uppercase text-[#333333] mb-4 tracking-wide",
                        style: {
                            fontFamily: "Avenir, sans-serif"
                        },
                        children: "Support"
                    }), T.jsxs("ul", {
                        className: "space-y-3",
                        children: [T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#contact",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Contact Us"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#faq",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "FAQ"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#shipping",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Shipping Info"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#returns",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Returns"
                            })
                        }), T.jsx("li", {
                            children: T.jsx("a", {
                                href: "#track-order",
                                className: "text-sm text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                                children: "Track Order"
                            })
                        })]
                    })]
                })]
            }), T.jsxs("div", {
                className: "pt-8 border-t border-[#A3B8A5]/20 flex flex-col md:flex-row justify-between items-center gap-4",
                children: [T.jsx("p", {
                    className: "text-xs text-[#666666]",
                    children: "© 2025 PurePeptide. All rights reserved."
                }), T.jsxs("div", {
                    className: "flex gap-6",
                    children: [T.jsx("a", {
                        href: "#privacy",
                        className: "text-xs text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                        children: "Privacy Policy"
                    }), T.jsx("a", {
                        href: "#terms",
                        className: "text-xs text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                        children: "Terms of Service"
                    // }), T.jsx("a", {
                    //     href: "https://readdy.ai/?ref=logo",
                    //     target: "_blank",
                    //     rel: "noopener noreferrer",
                    //     className: "text-xs text-[#666666] hover:text-[#A3B8A5] transition-colors cursor-pointer",
                    //     children: "Website Builder"
                    // })]
                })]
            })]
        })
    })
}
function tS() {
    return T.jsxs("div", {
        className: "min-h-screen bg-[#F7F4F1]",
        children: [T.jsx(Zx, {}), T.jsx(kx, {}), T.jsx(Kx, {}), T.jsx($x, {}), T.jsx(Fx, {}), T.jsx(Px, {}), T.jsx(Ix, {}), T.jsx(eS, {})]
    })
}
const Qg = [{
    path: "/",
    element: T.jsx(tS, {})
}, {
    path: "*",
    element: T.jsx(Xx, {})
}]
  , nS = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Qg
}, Symbol.toStringTag, {
    value: "Module"
}));
let Xg;
const lS = new Promise(u => {
    Xg = u
}
);
function Zg() {
    const u = W1(Qg)
      , a = Lg();
    return H.useEffect( () => {
        window.REACT_APP_NAVIGATE = a,
        Xg(window.REACT_APP_NAVIGATE)
    }
    ),
    u
}
const aS = Object.freeze(Object.defineProperty({
    __proto__: null,
    AppRoutes: Zg,
    navigatePromise: lS
}, Symbol.toStringTag, {
    value: "Module"
}));
function iS() {
    return T.jsx(kv, {
        i18n: et,
        children: T.jsx(Lx, {
            basename: "/preview/c2fa5269-5c21-4c26-baae-008002bb7662/6555431",
            children: T.jsx(Zg, {})
        })
    })
}
m1.createRoot(document.getElementById("root")).render(T.jsx(H.StrictMode, {
    children: T.jsx(iS, {})
}));
//# sourceMappingURL=index-BCrSrP6M.js.map
