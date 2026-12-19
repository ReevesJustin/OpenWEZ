(async ()=>{
    (function() {
        const t = document.createElement("link").relList;
        if (t && t.supports && t.supports("modulepreload")) return;
        for (const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);
        new MutationObserver((s)=>{
            for (const r of s)if (r.type === "childList") for (const o of r.addedNodes)o.tagName === "LINK" && o.rel === "modulepreload" && i(o);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function n(s) {
            const r = {};
            return s.integrity && (r.integrity = s.integrity), s.referrerPolicy && (r.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? r.credentials = "include" : s.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin", r;
        }
        function i(s) {
            if (s.ep) return;
            s.ep = !0;
            const r = n(s);
            fetch(s.href, r);
        }
    })();
    function Oh(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
    }
    var Nh = {
        exports: {}
    }, mo = {}, Lh = {
        exports: {}
    }, I = {};
    var Ds = Symbol.for("react.element"), am = Symbol.for("react.portal"), um = Symbol.for("react.fragment"), cm = Symbol.for("react.strict_mode"), dm = Symbol.for("react.profiler"), hm = Symbol.for("react.provider"), fm = Symbol.for("react.context"), pm = Symbol.for("react.forward_ref"), gm = Symbol.for("react.suspense"), mm = Symbol.for("react.memo"), ym = Symbol.for("react.lazy"), Ku = Symbol.iterator;
    function vm(e) {
        return e === null || typeof e != "object" ? null : (e = Ku && e[Ku] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Ih = {
        isMounted: function() {
            return !1;
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }, Fh = Object.assign, Ah = {};
    function wi(e, t, n) {
        this.props = e, this.context = t, this.refs = Ah, this.updater = n || Ih;
    }
    wi.prototype.isReactComponent = {};
    wi.prototype.setState = function(e, t) {
        if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, e, t, "setState");
    };
    wi.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Bh() {}
    Bh.prototype = wi.prototype;
    function La(e, t, n) {
        this.props = e, this.context = t, this.refs = Ah, this.updater = n || Ih;
    }
    var Ia = La.prototype = new Bh;
    Ia.constructor = La;
    Fh(Ia, wi.prototype);
    Ia.isPureReactComponent = !0;
    var Zu = Array.isArray, $h = Object.prototype.hasOwnProperty, Fa = {
        current: null
    }, Hh = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function Vh(e, t, n) {
        var i, s = {}, r = null, o = null;
        if (t != null) for(i in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (r = "" + t.key), t)$h.call(t, i) && !Hh.hasOwnProperty(i) && (s[i] = t[i]);
        var l = arguments.length - 2;
        if (l === 1) s.children = n;
        else if (1 < l) {
            for(var a = Array(l), u = 0; u < l; u++)a[u] = arguments[u + 2];
            s.children = a;
        }
        if (e && e.defaultProps) for(i in l = e.defaultProps, l)s[i] === void 0 && (s[i] = l[i]);
        return {
            $$typeof: Ds,
            type: e,
            key: r,
            ref: o,
            props: s,
            _owner: Fa.current
        };
    }
    function xm(e, t) {
        return {
            $$typeof: Ds,
            type: e.type,
            key: t,
            ref: e.ref,
            props: e.props,
            _owner: e._owner
        };
    }
    function Aa(e) {
        return typeof e == "object" && e !== null && e.$$typeof === Ds;
    }
    function _m(e) {
        var t = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + e.replace(/[=:]/g, function(n) {
            return t[n];
        });
    }
    var qu = /\/+/g;
    function Yo(e, t) {
        return typeof e == "object" && e !== null && e.key != null ? _m("" + e.key) : t.toString(36);
    }
    function yr(e, t, n, i, s) {
        var r = typeof e;
        (r === "undefined" || r === "boolean") && (e = null);
        var o = !1;
        if (e === null) o = !0;
        else switch(r){
            case "string":
            case "number":
                o = !0;
                break;
            case "object":
                switch(e.$$typeof){
                    case Ds:
                    case am:
                        o = !0;
                }
        }
        if (o) return o = e, s = s(o), e = i === "" ? "." + Yo(o, 0) : i, Zu(s) ? (n = "", e != null && (n = e.replace(qu, "$&/") + "/"), yr(s, t, n, "", function(u) {
            return u;
        })) : s != null && (Aa(s) && (s = xm(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(qu, "$&/") + "/") + e)), t.push(s)), 1;
        if (o = 0, i = i === "" ? "." : i + ":", Zu(e)) for(var l = 0; l < e.length; l++){
            r = e[l];
            var a = i + Yo(r, l);
            o += yr(r, t, n, a, s);
        }
        else if (a = vm(e), typeof a == "function") for(e = a.call(e), l = 0; !(r = e.next()).done;)r = r.value, a = i + Yo(r, l++), o += yr(r, t, n, a, s);
        else if (r === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
        return o;
    }
    function As(e, t, n) {
        if (e == null) return e;
        var i = [], s = 0;
        return yr(e, i, "", "", function(r) {
            return t.call(n, r, s++);
        }), i;
    }
    function wm(e) {
        if (e._status === -1) {
            var t = e._result;
            t = t(), t.then(function(n) {
                (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
            }, function(n) {
                (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
            }), e._status === -1 && (e._status = 0, e._result = t);
        }
        if (e._status === 1) return e._result.default;
        throw e._result;
    }
    var Pe = {
        current: null
    }, vr = {
        transition: null
    }, bm = {
        ReactCurrentDispatcher: Pe,
        ReactCurrentBatchConfig: vr,
        ReactCurrentOwner: Fa
    };
    function Wh() {
        throw Error("act(...) is not supported in production builds of React.");
    }
    I.Children = {
        map: As,
        forEach: function(e, t, n) {
            As(e, function() {
                t.apply(this, arguments);
            }, n);
        },
        count: function(e) {
            var t = 0;
            return As(e, function() {
                t++;
            }), t;
        },
        toArray: function(e) {
            return As(e, function(t) {
                return t;
            }) || [];
        },
        only: function(e) {
            if (!Aa(e)) throw Error("React.Children.only expected to receive a single React element child.");
            return e;
        }
    };
    I.Component = wi;
    I.Fragment = um;
    I.Profiler = dm;
    I.PureComponent = La;
    I.StrictMode = cm;
    I.Suspense = gm;
    I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bm;
    I.act = Wh;
    I.cloneElement = function(e, t, n) {
        if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
        var i = Fh({}, e.props), s = e.key, r = e.ref, o = e._owner;
        if (t != null) {
            if (t.ref !== void 0 && (r = t.ref, o = Fa.current), t.key !== void 0 && (s = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
            for(a in t)$h.call(t, a) && !Hh.hasOwnProperty(a) && (i[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
        }
        var a = arguments.length - 2;
        if (a === 1) i.children = n;
        else if (1 < a) {
            l = Array(a);
            for(var u = 0; u < a; u++)l[u] = arguments[u + 2];
            i.children = l;
        }
        return {
            $$typeof: Ds,
            type: e.type,
            key: s,
            ref: r,
            props: i,
            _owner: o
        };
    };
    I.createContext = function(e) {
        return e = {
            $$typeof: fm,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, e.Provider = {
            $$typeof: hm,
            _context: e
        }, e.Consumer = e;
    };
    I.createElement = Vh;
    I.createFactory = function(e) {
        var t = Vh.bind(null, e);
        return t.type = e, t;
    };
    I.createRef = function() {
        return {
            current: null
        };
    };
    I.forwardRef = function(e) {
        return {
            $$typeof: pm,
            render: e
        };
    };
    I.isValidElement = Aa;
    I.lazy = function(e) {
        return {
            $$typeof: ym,
            _payload: {
                _status: -1,
                _result: e
            },
            _init: wm
        };
    };
    I.memo = function(e, t) {
        return {
            $$typeof: mm,
            type: e,
            compare: t === void 0 ? null : t
        };
    };
    I.startTransition = function(e) {
        var t = vr.transition;
        vr.transition = {};
        try {
            e();
        } finally{
            vr.transition = t;
        }
    };
    I.unstable_act = Wh;
    I.useCallback = function(e, t) {
        return Pe.current.useCallback(e, t);
    };
    I.useContext = function(e) {
        return Pe.current.useContext(e);
    };
    I.useDebugValue = function() {};
    I.useDeferredValue = function(e) {
        return Pe.current.useDeferredValue(e);
    };
    I.useEffect = function(e, t) {
        return Pe.current.useEffect(e, t);
    };
    I.useId = function() {
        return Pe.current.useId();
    };
    I.useImperativeHandle = function(e, t, n) {
        return Pe.current.useImperativeHandle(e, t, n);
    };
    I.useInsertionEffect = function(e, t) {
        return Pe.current.useInsertionEffect(e, t);
    };
    I.useLayoutEffect = function(e, t) {
        return Pe.current.useLayoutEffect(e, t);
    };
    I.useMemo = function(e, t) {
        return Pe.current.useMemo(e, t);
    };
    I.useReducer = function(e, t, n) {
        return Pe.current.useReducer(e, t, n);
    };
    I.useRef = function(e) {
        return Pe.current.useRef(e);
    };
    I.useState = function(e) {
        return Pe.current.useState(e);
    };
    I.useSyncExternalStore = function(e, t, n) {
        return Pe.current.useSyncExternalStore(e, t, n);
    };
    I.useTransition = function() {
        return Pe.current.useTransition();
    };
    I.version = "18.3.1";
    Lh.exports = I;
    var R = Lh.exports;
    const zr = Oh(R);
    var Sm = R, km = Symbol.for("react.element"), Cm = Symbol.for("react.fragment"), jm = Object.prototype.hasOwnProperty, Em = Sm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Mm = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function Uh(e, t, n) {
        var i, s = {}, r = null, o = null;
        n !== void 0 && (r = "" + n), t.key !== void 0 && (r = "" + t.key), t.ref !== void 0 && (o = t.ref);
        for(i in t)jm.call(t, i) && !Mm.hasOwnProperty(i) && (s[i] = t[i]);
        if (e && e.defaultProps) for(i in t = e.defaultProps, t)s[i] === void 0 && (s[i] = t[i]);
        return {
            $$typeof: km,
            type: e,
            key: r,
            ref: o,
            props: s,
            _owner: Em.current
        };
    }
    mo.Fragment = Cm;
    mo.jsx = Uh;
    mo.jsxs = Uh;
    Nh.exports = mo;
    var d = Nh.exports, Rl = {}, Yh = {
        exports: {}
    }, Ve = {}, Xh = {
        exports: {}
    }, Gh = {};
    (function(e) {
        function t(T, z) {
            var O = T.length;
            T.push(z);
            e: for(; 0 < O;){
                var U = O - 1 >>> 1, G = T[U];
                if (0 < s(G, z)) T[U] = z, T[O] = G, O = U;
                else break e;
            }
        }
        function n(T) {
            return T.length === 0 ? null : T[0];
        }
        function i(T) {
            if (T.length === 0) return null;
            var z = T[0], O = T.pop();
            if (O !== z) {
                T[0] = O;
                e: for(var U = 0, G = T.length, dt = G >>> 1; U < dt;){
                    var je = 2 * (U + 1) - 1, wt = T[je], Ee = je + 1, Fs = T[Ee];
                    if (0 > s(wt, O)) Ee < G && 0 > s(Fs, wt) ? (T[U] = Fs, T[Ee] = O, U = Ee) : (T[U] = wt, T[je] = O, U = je);
                    else if (Ee < G && 0 > s(Fs, O)) T[U] = Fs, T[Ee] = O, U = Ee;
                    else break e;
                }
            }
            return z;
        }
        function s(T, z) {
            var O = T.sortIndex - z.sortIndex;
            return O !== 0 ? O : T.id - z.id;
        }
        if (typeof performance == "object" && typeof performance.now == "function") {
            var r = performance;
            e.unstable_now = function() {
                return r.now();
            };
        } else {
            var o = Date, l = o.now();
            e.unstable_now = function() {
                return o.now() - l;
            };
        }
        var a = [], u = [], c = 1, h = null, f = 3, p = !1, y = !1, m = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, g = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function x(T) {
            for(var z = n(u); z !== null;){
                if (z.callback === null) i(u);
                else if (z.startTime <= T) i(u), z.sortIndex = z.expirationTime, t(a, z);
                else break;
                z = n(u);
            }
        }
        function b(T) {
            if (m = !1, x(T), !y) if (n(a) !== null) y = !0, q(w);
            else {
                var z = n(u);
                z !== null && N(b, z.startTime - T);
            }
        }
        function w(T, z) {
            y = !1, m && (m = !1, v(C), C = -1), p = !0;
            var O = f;
            try {
                for(x(z), h = n(a); h !== null && (!(h.expirationTime > z) || T && !D());){
                    var U = h.callback;
                    if (typeof U == "function") {
                        h.callback = null, f = h.priorityLevel;
                        var G = U(h.expirationTime <= z);
                        z = e.unstable_now(), typeof G == "function" ? h.callback = G : h === n(a) && i(a), x(z);
                    } else i(a);
                    h = n(a);
                }
                if (h !== null) var dt = !0;
                else {
                    var je = n(u);
                    je !== null && N(b, je.startTime - z), dt = !1;
                }
                return dt;
            } finally{
                h = null, f = O, p = !1;
            }
        }
        var S = !1, k = null, C = -1, E = 5, M = -1;
        function D() {
            return !(e.unstable_now() - M < E);
        }
        function L() {
            if (k !== null) {
                var T = e.unstable_now();
                M = T;
                var z = !0;
                try {
                    z = k(!0, T);
                } finally{
                    z ? ie() : (S = !1, k = null);
                }
            } else S = !1;
        }
        var ie;
        if (typeof g == "function") ie = function() {
            g(L);
        };
        else if (typeof MessageChannel < "u") {
            var Ce = new MessageChannel, X = Ce.port2;
            Ce.port1.onmessage = L, ie = function() {
                X.postMessage(null);
            };
        } else ie = function() {
            _(L, 0);
        };
        function q(T) {
            k = T, S || (S = !0, ie());
        }
        function N(T, z) {
            C = _(function() {
                T(e.unstable_now());
            }, z);
        }
        e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(T) {
            T.callback = null;
        }, e.unstable_continueExecution = function() {
            y || p || (y = !0, q(w));
        }, e.unstable_forceFrameRate = function(T) {
            0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : E = 0 < T ? Math.floor(1e3 / T) : 5;
        }, e.unstable_getCurrentPriorityLevel = function() {
            return f;
        }, e.unstable_getFirstCallbackNode = function() {
            return n(a);
        }, e.unstable_next = function(T) {
            switch(f){
                case 1:
                case 2:
                case 3:
                    var z = 3;
                    break;
                default:
                    z = f;
            }
            var O = f;
            f = z;
            try {
                return T();
            } finally{
                f = O;
            }
        }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(T, z) {
            switch(T){
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    T = 3;
            }
            var O = f;
            f = T;
            try {
                return z();
            } finally{
                f = O;
            }
        }, e.unstable_scheduleCallback = function(T, z, O) {
            var U = e.unstable_now();
            switch(typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? U + O : U) : O = U, T){
                case 1:
                    var G = -1;
                    break;
                case 2:
                    G = 250;
                    break;
                case 5:
                    G = 1073741823;
                    break;
                case 4:
                    G = 1e4;
                    break;
                default:
                    G = 5e3;
            }
            return G = O + G, T = {
                id: c++,
                callback: z,
                priorityLevel: T,
                startTime: O,
                expirationTime: G,
                sortIndex: -1
            }, O > U ? (T.sortIndex = O, t(u, T), n(a) === null && T === n(u) && (m ? (v(C), C = -1) : m = !0, N(b, O - U))) : (T.sortIndex = G, t(a, T), y || p || (y = !0, q(w))), T;
        }, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(T) {
            var z = f;
            return function() {
                var O = f;
                f = z;
                try {
                    return T.apply(this, arguments);
                } finally{
                    f = O;
                }
            };
        };
    })(Gh);
    Xh.exports = Gh;
    var Tm = Xh.exports;
    var Pm = R, He = Tm;
    function j(e) {
        for(var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)t += "&args[]=" + encodeURIComponent(arguments[n]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    var Qh = new Set, rs = {};
    function Nn(e, t) {
        ui(e, t), ui(e + "Capture", t);
    }
    function ui(e, t) {
        for(rs[e] = t, e = 0; e < t.length; e++)Qh.add(t[e]);
    }
    var zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zl = Object.prototype.hasOwnProperty, Dm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ju = {}, ec = {};
    function Rm(e) {
        return zl.call(ec, e) ? !0 : zl.call(Ju, e) ? !1 : Dm.test(e) ? ec[e] = !0 : (Ju[e] = !0, !1);
    }
    function zm(e, t, n, i) {
        if (n !== null && n.type === 0) return !1;
        switch(typeof t){
            case "function":
            case "symbol":
                return !0;
            case "boolean":
                return i ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
            default:
                return !1;
        }
    }
    function Om(e, t, n, i) {
        if (t === null || typeof t > "u" || zm(e, t, n, i)) return !0;
        if (i) return !1;
        if (n !== null) switch(n.type){
            case 3:
                return !t;
            case 4:
                return t === !1;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t;
        }
        return !1;
    }
    function De(e, t, n, i, s, r, o) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = r, this.removeEmptyString = o;
    }
    var ye = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
        ye[e] = new De(e, 0, !1, e, null, !1, !1);
    });
    [
        [
            "acceptCharset",
            "accept-charset"
        ],
        [
            "className",
            "class"
        ],
        [
            "htmlFor",
            "for"
        ],
        [
            "httpEquiv",
            "http-equiv"
        ]
    ].forEach(function(e) {
        var t = e[0];
        ye[t] = new De(t, 1, !1, e[1], null, !1, !1);
    });
    [
        "contentEditable",
        "draggable",
        "spellCheck",
        "value"
    ].forEach(function(e) {
        ye[e] = new De(e, 2, !1, e.toLowerCase(), null, !1, !1);
    });
    [
        "autoReverse",
        "externalResourcesRequired",
        "focusable",
        "preserveAlpha"
    ].forEach(function(e) {
        ye[e] = new De(e, 2, !1, e, null, !1, !1);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
        ye[e] = new De(e, 3, !1, e.toLowerCase(), null, !1, !1);
    });
    [
        "checked",
        "multiple",
        "muted",
        "selected"
    ].forEach(function(e) {
        ye[e] = new De(e, 3, !0, e, null, !1, !1);
    });
    [
        "capture",
        "download"
    ].forEach(function(e) {
        ye[e] = new De(e, 4, !1, e, null, !1, !1);
    });
    [
        "cols",
        "rows",
        "size",
        "span"
    ].forEach(function(e) {
        ye[e] = new De(e, 6, !1, e, null, !1, !1);
    });
    [
        "rowSpan",
        "start"
    ].forEach(function(e) {
        ye[e] = new De(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
    var Ba = /[\-:]([a-z])/g;
    function $a(e) {
        return e[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
        var t = e.replace(Ba, $a);
        ye[t] = new De(t, 1, !1, e, null, !1, !1);
    });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
        var t = e.replace(Ba, $a);
        ye[t] = new De(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
    });
    [
        "xml:base",
        "xml:lang",
        "xml:space"
    ].forEach(function(e) {
        var t = e.replace(Ba, $a);
        ye[t] = new De(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    });
    [
        "tabIndex",
        "crossOrigin"
    ].forEach(function(e) {
        ye[e] = new De(e, 1, !1, e.toLowerCase(), null, !1, !1);
    });
    ye.xlinkHref = new De("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
    [
        "src",
        "href",
        "action",
        "formAction"
    ].forEach(function(e) {
        ye[e] = new De(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
    function Ha(e, t, n, i) {
        var s = ye.hasOwnProperty(t) ? ye[t] : null;
        (s !== null ? s.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Om(t, n, s, i) && (n = null), i || s === null ? Rm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, i = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
    }
    var Ft = Pm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Bs = Symbol.for("react.element"), Hn = Symbol.for("react.portal"), Vn = Symbol.for("react.fragment"), Va = Symbol.for("react.strict_mode"), Ol = Symbol.for("react.profiler"), Kh = Symbol.for("react.provider"), Zh = Symbol.for("react.context"), Wa = Symbol.for("react.forward_ref"), Nl = Symbol.for("react.suspense"), Ll = Symbol.for("react.suspense_list"), Ua = Symbol.for("react.memo"), Bt = Symbol.for("react.lazy"), qh = Symbol.for("react.offscreen"), tc = Symbol.iterator;
    function Ci(e) {
        return e === null || typeof e != "object" ? null : (e = tc && e[tc] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var ne = Object.assign, Xo;
    function Fi(e) {
        if (Xo === void 0) try {
            throw Error();
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Xo = t && t[1] || "";
        }
        return `
` + Xo + e;
    }
    var Go = !1;
    function Qo(e, t) {
        if (!e || Go) return "";
        Go = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t) if (t = function() {
                throw Error();
            }, Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error();
                }
            }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, []);
                } catch (u) {
                    var i = u;
                }
                Reflect.construct(e, [], t);
            } else {
                try {
                    t.call();
                } catch (u) {
                    i = u;
                }
                e.call(t.prototype);
            }
            else {
                try {
                    throw Error();
                } catch (u) {
                    i = u;
                }
                e();
            }
        } catch (u) {
            if (u && i && typeof u.stack == "string") {
                for(var s = u.stack.split(`
`), r = i.stack.split(`
`), o = s.length - 1, l = r.length - 1; 1 <= o && 0 <= l && s[o] !== r[l];)l--;
                for(; 1 <= o && 0 <= l; o--, l--)if (s[o] !== r[l]) {
                    if (o !== 1 || l !== 1) do if (o--, l--, 0 > l || s[o] !== r[l]) {
                        var a = `
` + s[o].replace(" at new ", " at ");
                        return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
                    }
                    while (1 <= o && 0 <= l);
                    break;
                }
            }
        } finally{
            Go = !1, Error.prepareStackTrace = n;
        }
        return (e = e ? e.displayName || e.name : "") ? Fi(e) : "";
    }
    function Nm(e) {
        switch(e.tag){
            case 5:
                return Fi(e.type);
            case 16:
                return Fi("Lazy");
            case 13:
                return Fi("Suspense");
            case 19:
                return Fi("SuspenseList");
            case 0:
            case 2:
            case 15:
                return e = Qo(e.type, !1), e;
            case 11:
                return e = Qo(e.type.render, !1), e;
            case 1:
                return e = Qo(e.type, !0), e;
            default:
                return "";
        }
    }
    function Il(e) {
        if (e == null) return null;
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
        switch(e){
            case Vn:
                return "Fragment";
            case Hn:
                return "Portal";
            case Ol:
                return "Profiler";
            case Va:
                return "StrictMode";
            case Nl:
                return "Suspense";
            case Ll:
                return "SuspenseList";
        }
        if (typeof e == "object") switch(e.$$typeof){
            case Zh:
                return (e.displayName || "Context") + ".Consumer";
            case Kh:
                return (e._context.displayName || "Context") + ".Provider";
            case Wa:
                var t = e.render;
                return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
            case Ua:
                return t = e.displayName || null, t !== null ? t : Il(e.type) || "Memo";
            case Bt:
                t = e._payload, e = e._init;
                try {
                    return Il(e(t));
                } catch  {}
        }
        return null;
    }
    function Lm(e) {
        var t = e.type;
        switch(e.tag){
            case 24:
                return "Cache";
            case 9:
                return (t.displayName || "Context") + ".Consumer";
            case 10:
                return (t._context.displayName || "Context") + ".Provider";
            case 18:
                return "DehydratedFragment";
            case 11:
                return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
            case 7:
                return "Fragment";
            case 5:
                return t;
            case 4:
                return "Portal";
            case 3:
                return "Root";
            case 6:
                return "Text";
            case 16:
                return Il(t);
            case 8:
                return t === Va ? "StrictMode" : "Mode";
            case 22:
                return "Offscreen";
            case 12:
                return "Profiler";
            case 21:
                return "Scope";
            case 13:
                return "Suspense";
            case 19:
                return "SuspenseList";
            case 25:
                return "TracingMarker";
            case 1:
            case 0:
            case 17:
            case 2:
            case 14:
            case 15:
                if (typeof t == "function") return t.displayName || t.name || null;
                if (typeof t == "string") return t;
        }
        return null;
    }
    function rn(e) {
        switch(typeof e){
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return e;
            case "object":
                return e;
            default:
                return "";
        }
    }
    function Jh(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function Im(e) {
        var t = Jh(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var s = n.get, r = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return s.call(this);
                },
                set: function(o) {
                    i = "" + o, r.call(this, o);
                }
            }), Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }), {
                getValue: function() {
                    return i;
                },
                setValue: function(o) {
                    i = "" + o;
                },
                stopTracking: function() {
                    e._valueTracker = null, delete e[t];
                }
            };
        }
    }
    function $s(e) {
        e._valueTracker || (e._valueTracker = Im(e));
    }
    function ef(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(), i = "";
        return e && (i = Jh(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
    }
    function Or(e) {
        if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
        try {
            return e.activeElement || e.body;
        } catch  {
            return e.body;
        }
    }
    function Fl(e, t) {
        var n = t.checked;
        return ne({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        });
    }
    function nc(e, t) {
        var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
        n = rn(t.value != null ? t.value : n), e._wrapperState = {
            initialChecked: i,
            initialValue: n,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        };
    }
    function tf(e, t) {
        t = t.checked, t != null && Ha(e, "checked", t, !1);
    }
    function Al(e, t) {
        tf(e, t);
        var n = rn(t.value), i = t.type;
        if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
        else if (i === "submit" || i === "reset") {
            e.removeAttribute("value");
            return;
        }
        t.hasOwnProperty("value") ? Bl(e, t.type, n) : t.hasOwnProperty("defaultValue") && Bl(e, t.type, rn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
    }
    function ic(e, t, n) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var i = t.type;
            if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
            t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
        }
        n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
    }
    function Bl(e, t, n) {
        (t !== "number" || Or(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
    }
    var Ai = Array.isArray;
    function ti(e, t, n, i) {
        if (e = e.options, t) {
            t = {};
            for(var s = 0; s < n.length; s++)t["$" + n[s]] = !0;
            for(n = 0; n < e.length; n++)s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && i && (e[n].defaultSelected = !0);
        } else {
            for(n = "" + rn(n), t = null, s = 0; s < e.length; s++){
                if (e[s].value === n) {
                    e[s].selected = !0, i && (e[s].defaultSelected = !0);
                    return;
                }
                t !== null || e[s].disabled || (t = e[s]);
            }
            t !== null && (t.selected = !0);
        }
    }
    function $l(e, t) {
        if (t.dangerouslySetInnerHTML != null) throw Error(j(91));
        return ne({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: "" + e._wrapperState.initialValue
        });
    }
    function sc(e, t) {
        var n = t.value;
        if (n == null) {
            if (n = t.children, t = t.defaultValue, n != null) {
                if (t != null) throw Error(j(92));
                if (Ai(n)) {
                    if (1 < n.length) throw Error(j(93));
                    n = n[0];
                }
                t = n;
            }
            t == null && (t = ""), n = t;
        }
        e._wrapperState = {
            initialValue: rn(n)
        };
    }
    function nf(e, t) {
        var n = rn(t.value), i = rn(t.defaultValue);
        n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
    }
    function rc(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
    }
    function sf(e) {
        switch(e){
            case "svg":
                return "http://www.w3.org/2000/svg";
            case "math":
                return "http://www.w3.org/1998/Math/MathML";
            default:
                return "http://www.w3.org/1999/xhtml";
        }
    }
    function Hl(e, t) {
        return e == null || e === "http://www.w3.org/1999/xhtml" ? sf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
    }
    var Hs, rf = function(e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, s) {
            MSApp.execUnsafeLocalFunction(function() {
                return e(t, n, i, s);
            });
        } : e;
    }(function(e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
        else {
            for(Hs = Hs || document.createElement("div"), Hs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Hs.firstChild; e.firstChild;)e.removeChild(e.firstChild);
            for(; t.firstChild;)e.appendChild(t.firstChild);
        }
    });
    function os(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return;
            }
        }
        e.textContent = t;
    }
    var Ui = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    }, Fm = [
        "Webkit",
        "ms",
        "Moz",
        "O"
    ];
    Object.keys(Ui).forEach(function(e) {
        Fm.forEach(function(t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1), Ui[t] = Ui[e];
        });
    });
    function of(e, t, n) {
        return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ui.hasOwnProperty(e) && Ui[e] ? ("" + t).trim() : t + "px";
    }
    function lf(e, t) {
        e = e.style;
        for(var n in t)if (t.hasOwnProperty(n)) {
            var i = n.indexOf("--") === 0, s = of(n, t[n], i);
            n === "float" && (n = "cssFloat"), i ? e.setProperty(n, s) : e[n] = s;
        }
    }
    var Am = ne({
        menuitem: !0
    }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });
    function Vl(e, t) {
        if (t) {
            if (Am[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(j(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null) throw Error(j(60));
                if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(j(61));
            }
            if (t.style != null && typeof t.style != "object") throw Error(j(62));
        }
    }
    function Wl(e, t) {
        if (e.indexOf("-") === -1) return typeof t.is == "string";
        switch(e){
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
                return !0;
        }
    }
    var Ul = null;
    function Ya(e) {
        return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Yl = null, ni = null, ii = null;
    function oc(e) {
        if (e = Os(e)) {
            if (typeof Yl != "function") throw Error(j(280));
            var t = e.stateNode;
            t && (t = wo(t), Yl(e.stateNode, e.type, t));
        }
    }
    function af(e) {
        ni ? ii ? ii.push(e) : ii = [
            e
        ] : ni = e;
    }
    function uf() {
        if (ni) {
            var e = ni, t = ii;
            if (ii = ni = null, oc(e), t) for(e = 0; e < t.length; e++)oc(t[e]);
        }
    }
    function cf(e, t) {
        return e(t);
    }
    function df() {}
    var Ko = !1;
    function hf(e, t, n) {
        if (Ko) return e(t, n);
        Ko = !0;
        try {
            return cf(e, t, n);
        } finally{
            Ko = !1, (ni !== null || ii !== null) && (df(), uf());
        }
    }
    function ls(e, t) {
        var n = e.stateNode;
        if (n === null) return null;
        var i = wo(n);
        if (i === null) return null;
        n = i[t];
        e: switch(t){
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
                (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
                break e;
            default:
                e = !1;
        }
        if (e) return null;
        if (n && typeof n != "function") throw Error(j(231, t, typeof n));
        return n;
    }
    var Xl = !1;
    if (zt) try {
        var ji = {};
        Object.defineProperty(ji, "passive", {
            get: function() {
                Xl = !0;
            }
        }), window.addEventListener("test", ji, ji), window.removeEventListener("test", ji, ji);
    } catch  {
        Xl = !1;
    }
    function Bm(e, t, n, i, s, r, o, l, a) {
        var u = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, u);
        } catch (c) {
            this.onError(c);
        }
    }
    var Yi = !1, Nr = null, Lr = !1, Gl = null, $m = {
        onError: function(e) {
            Yi = !0, Nr = e;
        }
    };
    function Hm(e, t, n, i, s, r, o, l, a) {
        Yi = !1, Nr = null, Bm.apply($m, arguments);
    }
    function Vm(e, t, n, i, s, r, o, l, a) {
        if (Hm.apply(this, arguments), Yi) {
            if (Yi) {
                var u = Nr;
                Yi = !1, Nr = null;
            } else throw Error(j(198));
            Lr || (Lr = !0, Gl = u);
        }
    }
    function Ln(e) {
        var t = e, n = e;
        if (e.alternate) for(; t.return;)t = t.return;
        else {
            e = t;
            do t = e, t.flags & 4098 && (n = t.return), e = t.return;
            while (e);
        }
        return t.tag === 3 ? n : null;
    }
    function ff(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
        }
        return null;
    }
    function lc(e) {
        if (Ln(e) !== e) throw Error(j(188));
    }
    function Wm(e) {
        var t = e.alternate;
        if (!t) {
            if (t = Ln(e), t === null) throw Error(j(188));
            return t !== e ? null : e;
        }
        for(var n = e, i = t;;){
            var s = n.return;
            if (s === null) break;
            var r = s.alternate;
            if (r === null) {
                if (i = s.return, i !== null) {
                    n = i;
                    continue;
                }
                break;
            }
            if (s.child === r.child) {
                for(r = s.child; r;){
                    if (r === n) return lc(s), e;
                    if (r === i) return lc(s), t;
                    r = r.sibling;
                }
                throw Error(j(188));
            }
            if (n.return !== i.return) n = s, i = r;
            else {
                for(var o = !1, l = s.child; l;){
                    if (l === n) {
                        o = !0, n = s, i = r;
                        break;
                    }
                    if (l === i) {
                        o = !0, i = s, n = r;
                        break;
                    }
                    l = l.sibling;
                }
                if (!o) {
                    for(l = r.child; l;){
                        if (l === n) {
                            o = !0, n = r, i = s;
                            break;
                        }
                        if (l === i) {
                            o = !0, i = r, n = s;
                            break;
                        }
                        l = l.sibling;
                    }
                    if (!o) throw Error(j(189));
                }
            }
            if (n.alternate !== i) throw Error(j(190));
        }
        if (n.tag !== 3) throw Error(j(188));
        return n.stateNode.current === n ? e : t;
    }
    function pf(e) {
        return e = Wm(e), e !== null ? gf(e) : null;
    }
    function gf(e) {
        if (e.tag === 5 || e.tag === 6) return e;
        for(e = e.child; e !== null;){
            var t = gf(e);
            if (t !== null) return t;
            e = e.sibling;
        }
        return null;
    }
    var mf = He.unstable_scheduleCallback, ac = He.unstable_cancelCallback, Um = He.unstable_shouldYield, Ym = He.unstable_requestPaint, re = He.unstable_now, Xm = He.unstable_getCurrentPriorityLevel, Xa = He.unstable_ImmediatePriority, yf = He.unstable_UserBlockingPriority, Ir = He.unstable_NormalPriority, Gm = He.unstable_LowPriority, vf = He.unstable_IdlePriority, yo = null, xt = null;
    function Qm(e) {
        if (xt && typeof xt.onCommitFiberRoot == "function") try {
            xt.onCommitFiberRoot(yo, e, void 0, (e.current.flags & 128) === 128);
        } catch  {}
    }
    var lt = Math.clz32 ? Math.clz32 : qm, Km = Math.log, Zm = Math.LN2;
    function qm(e) {
        return e >>>= 0, e === 0 ? 32 : 31 - (Km(e) / Zm | 0) | 0;
    }
    var Vs = 64, Ws = 4194304;
    function Bi(e) {
        switch(e & -e){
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
                return e & 4194240;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                return e & 130023424;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 1073741824;
            default:
                return e;
        }
    }
    function Fr(e, t) {
        var n = e.pendingLanes;
        if (n === 0) return 0;
        var i = 0, s = e.suspendedLanes, r = e.pingedLanes, o = n & 268435455;
        if (o !== 0) {
            var l = o & ~s;
            l !== 0 ? i = Bi(l) : (r &= o, r !== 0 && (i = Bi(r)));
        } else o = n & ~s, o !== 0 ? i = Bi(o) : r !== 0 && (i = Bi(r));
        if (i === 0) return 0;
        if (t !== 0 && t !== i && !(t & s) && (s = i & -i, r = t & -t, s >= r || s === 16 && (r & 4194240) !== 0)) return t;
        if (i & 4 && (i |= n & 16), t = e.entangledLanes, t !== 0) for(e = e.entanglements, t &= i; 0 < t;)n = 31 - lt(t), s = 1 << n, i |= e[n], t &= ~s;
        return i;
    }
    function Jm(e, t) {
        switch(e){
            case 1:
            case 2:
            case 4:
                return t + 250;
            case 8:
            case 16:
            case 32:
            case 64:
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
            case 67108864:
                return -1;
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1;
        }
    }
    function ey(e, t) {
        for(var n = e.suspendedLanes, i = e.pingedLanes, s = e.expirationTimes, r = e.pendingLanes; 0 < r;){
            var o = 31 - lt(r), l = 1 << o, a = s[o];
            a === -1 ? (!(l & n) || l & i) && (s[o] = Jm(l, t)) : a <= t && (e.expiredLanes |= l), r &= ~l;
        }
    }
    function Ql(e) {
        return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
    }
    function xf() {
        var e = Vs;
        return Vs <<= 1, !(Vs & 4194240) && (Vs = 64), e;
    }
    function Zo(e) {
        for(var t = [], n = 0; 31 > n; n++)t.push(e);
        return t;
    }
    function Rs(e, t, n) {
        e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - lt(t), e[t] = n;
    }
    function ty(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
        var i = e.eventTimes;
        for(e = e.expirationTimes; 0 < n;){
            var s = 31 - lt(n), r = 1 << s;
            t[s] = 0, i[s] = -1, e[s] = -1, n &= ~r;
        }
    }
    function Ga(e, t) {
        var n = e.entangledLanes |= t;
        for(e = e.entanglements; n;){
            var i = 31 - lt(n), s = 1 << i;
            s & t | e[i] & t && (e[i] |= t), n &= ~s;
        }
    }
    var V = 0;
    function _f(e) {
        return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
    }
    var wf, Qa, bf, Sf, kf, Kl = !1, Us = [], Qt = null, Kt = null, Zt = null, as = new Map, us = new Map, Ht = [], ny = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
    function uc(e, t) {
        switch(e){
            case "focusin":
            case "focusout":
                Qt = null;
                break;
            case "dragenter":
            case "dragleave":
                Kt = null;
                break;
            case "mouseover":
            case "mouseout":
                Zt = null;
                break;
            case "pointerover":
            case "pointerout":
                as.delete(t.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                us.delete(t.pointerId);
        }
    }
    function Ei(e, t, n, i, s, r) {
        return e === null || e.nativeEvent !== r ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: i,
            nativeEvent: r,
            targetContainers: [
                s
            ]
        }, t !== null && (t = Os(t), t !== null && Qa(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
    }
    function iy(e, t, n, i, s) {
        switch(t){
            case "focusin":
                return Qt = Ei(Qt, e, t, n, i, s), !0;
            case "dragenter":
                return Kt = Ei(Kt, e, t, n, i, s), !0;
            case "mouseover":
                return Zt = Ei(Zt, e, t, n, i, s), !0;
            case "pointerover":
                var r = s.pointerId;
                return as.set(r, Ei(as.get(r) || null, e, t, n, i, s)), !0;
            case "gotpointercapture":
                return r = s.pointerId, us.set(r, Ei(us.get(r) || null, e, t, n, i, s)), !0;
        }
        return !1;
    }
    function Cf(e) {
        var t = _n(e.target);
        if (t !== null) {
            var n = Ln(t);
            if (n !== null) {
                if (t = n.tag, t === 13) {
                    if (t = ff(n), t !== null) {
                        e.blockedOn = t, kf(e.priority, function() {
                            bf(n);
                        });
                        return;
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return;
                }
            }
        }
        e.blockedOn = null;
    }
    function xr(e) {
        if (e.blockedOn !== null) return !1;
        for(var t = e.targetContainers; 0 < t.length;){
            var n = Zl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var i = new n.constructor(n.type, n);
                Ul = i, n.target.dispatchEvent(i), Ul = null;
            } else return t = Os(n), t !== null && Qa(t), e.blockedOn = n, !1;
            t.shift();
        }
        return !0;
    }
    function cc(e, t, n) {
        xr(e) && n.delete(t);
    }
    function sy() {
        Kl = !1, Qt !== null && xr(Qt) && (Qt = null), Kt !== null && xr(Kt) && (Kt = null), Zt !== null && xr(Zt) && (Zt = null), as.forEach(cc), us.forEach(cc);
    }
    function Mi(e, t) {
        e.blockedOn === t && (e.blockedOn = null, Kl || (Kl = !0, He.unstable_scheduleCallback(He.unstable_NormalPriority, sy)));
    }
    function cs(e) {
        function t(s) {
            return Mi(s, e);
        }
        if (0 < Us.length) {
            Mi(Us[0], e);
            for(var n = 1; n < Us.length; n++){
                var i = Us[n];
                i.blockedOn === e && (i.blockedOn = null);
            }
        }
        for(Qt !== null && Mi(Qt, e), Kt !== null && Mi(Kt, e), Zt !== null && Mi(Zt, e), as.forEach(t), us.forEach(t), n = 0; n < Ht.length; n++)i = Ht[n], i.blockedOn === e && (i.blockedOn = null);
        for(; 0 < Ht.length && (n = Ht[0], n.blockedOn === null);)Cf(n), n.blockedOn === null && Ht.shift();
    }
    var si = Ft.ReactCurrentBatchConfig, Ar = !0;
    function ry(e, t, n, i) {
        var s = V, r = si.transition;
        si.transition = null;
        try {
            V = 1, Ka(e, t, n, i);
        } finally{
            V = s, si.transition = r;
        }
    }
    function oy(e, t, n, i) {
        var s = V, r = si.transition;
        si.transition = null;
        try {
            V = 4, Ka(e, t, n, i);
        } finally{
            V = s, si.transition = r;
        }
    }
    function Ka(e, t, n, i) {
        if (Ar) {
            var s = Zl(e, t, n, i);
            if (s === null) ll(e, t, i, Br, n), uc(e, i);
            else if (iy(s, e, t, n, i)) i.stopPropagation();
            else if (uc(e, i), t & 4 && -1 < ny.indexOf(e)) {
                for(; s !== null;){
                    var r = Os(s);
                    if (r !== null && wf(r), r = Zl(e, t, n, i), r === null && ll(e, t, i, Br, n), r === s) break;
                    s = r;
                }
                s !== null && i.stopPropagation();
            } else ll(e, t, i, null, n);
        }
    }
    var Br = null;
    function Zl(e, t, n, i) {
        if (Br = null, e = Ya(i), e = _n(e), e !== null) if (t = Ln(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
            if (e = ff(t), e !== null) return e;
            e = null;
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
        } else t !== e && (e = null);
        return Br = e, null;
    }
    function jf(e) {
        switch(e){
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
                return 1;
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
            case "toggle":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 4;
            case "message":
                switch(Xm()){
                    case Xa:
                        return 1;
                    case yf:
                        return 4;
                    case Ir:
                    case Gm:
                        return 16;
                    case vf:
                        return 536870912;
                    default:
                        return 16;
                }
            default:
                return 16;
        }
    }
    var Ut = null, Za = null, _r = null;
    function Ef() {
        if (_r) return _r;
        var e, t = Za, n = t.length, i, s = "value" in Ut ? Ut.value : Ut.textContent, r = s.length;
        for(e = 0; e < n && t[e] === s[e]; e++);
        var o = n - e;
        for(i = 1; i <= o && t[n - i] === s[r - i]; i++);
        return _r = s.slice(e, 1 < i ? 1 - i : void 0);
    }
    function wr(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function Ys() {
        return !0;
    }
    function dc() {
        return !1;
    }
    function We(e) {
        function t(n, i, s, r, o) {
            this._reactName = n, this._targetInst = s, this.type = i, this.nativeEvent = r, this.target = o, this.currentTarget = null;
            for(var l in e)e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(r) : r[l]);
            return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? Ys : dc, this.isPropagationStopped = dc, this;
        }
        return ne(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ys);
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ys);
            },
            persist: function() {},
            isPersistent: Ys
        }), t;
    }
    var bi = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, qa = We(bi), zs = ne({}, bi, {
        view: 0,
        detail: 0
    }), ly = We(zs), qo, Jo, Ti, vo = ne({}, zs, {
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
        getModifierState: Ja,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== Ti && (Ti && e.type === "mousemove" ? (qo = e.screenX - Ti.screenX, Jo = e.screenY - Ti.screenY) : Jo = qo = 0, Ti = e), qo);
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Jo;
        }
    }), hc = We(vo), ay = ne({}, vo, {
        dataTransfer: 0
    }), uy = We(ay), cy = ne({}, zs, {
        relatedTarget: 0
    }), el = We(cy), dy = ne({}, bi, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), hy = We(dy), fy = ne({}, bi, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        }
    }), py = We(fy), gy = ne({}, bi, {
        data: 0
    }), fc = We(gy), my = {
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
    }, yy = {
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
    }, vy = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function xy(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = vy[e]) ? !!t[e] : !1;
    }
    function Ja() {
        return xy;
    }
    var _y = ne({}, zs, {
        key: function(e) {
            if (e.key) {
                var t = my[e.key] || e.key;
                if (t !== "Unidentified") return t;
            }
            return e.type === "keypress" ? (e = wr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yy[e.keyCode] || "Unidentified" : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Ja,
        charCode: function(e) {
            return e.type === "keypress" ? wr(e) : 0;
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function(e) {
            return e.type === "keypress" ? wr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        }
    }), wy = We(_y), by = ne({}, vo, {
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
    }), pc = We(by), Sy = ne({}, zs, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Ja
    }), ky = We(Sy), Cy = ne({}, bi, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), jy = We(Cy), Ey = ne({}, vo, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
    }), My = We(Ey), Ty = [
        9,
        13,
        27,
        32
    ], eu = zt && "CompositionEvent" in window, Xi = null;
    zt && "documentMode" in document && (Xi = document.documentMode);
    var Py = zt && "TextEvent" in window && !Xi, Mf = zt && (!eu || Xi && 8 < Xi && 11 >= Xi), gc = " ", mc = !1;
    function Tf(e, t) {
        switch(e){
            case "keyup":
                return Ty.indexOf(t.keyCode) !== -1;
            case "keydown":
                return t.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1;
        }
    }
    function Pf(e) {
        return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var Wn = !1;
    function Dy(e, t) {
        switch(e){
            case "compositionend":
                return Pf(t);
            case "keypress":
                return t.which !== 32 ? null : (mc = !0, gc);
            case "textInput":
                return e = t.data, e === gc && mc ? null : e;
            default:
                return null;
        }
    }
    function Ry(e, t) {
        if (Wn) return e === "compositionend" || !eu && Tf(e, t) ? (e = Ef(), _r = Za = Ut = null, Wn = !1, e) : null;
        switch(e){
            case "paste":
                return null;
            case "keypress":
                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length) return t.char;
                    if (t.which) return String.fromCharCode(t.which);
                }
                return null;
            case "compositionend":
                return Mf && t.locale !== "ko" ? null : t.data;
            default:
                return null;
        }
    }
    var zy = {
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
    function yc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!zy[e.type] : t === "textarea";
    }
    function Df(e, t, n, i) {
        af(i), t = $r(t, "onChange"), 0 < t.length && (n = new qa("onChange", "change", null, n, i), e.push({
            event: n,
            listeners: t
        }));
    }
    var Gi = null, ds = null;
    function Oy(e) {
        Hf(e, 0);
    }
    function xo(e) {
        var t = Xn(e);
        if (ef(t)) return e;
    }
    function Ny(e, t) {
        if (e === "change") return t;
    }
    var Rf = !1;
    if (zt) {
        var tl;
        if (zt) {
            var nl = "oninput" in document;
            if (!nl) {
                var vc = document.createElement("div");
                vc.setAttribute("oninput", "return;"), nl = typeof vc.oninput == "function";
            }
            tl = nl;
        } else tl = !1;
        Rf = tl && (!document.documentMode || 9 < document.documentMode);
    }
    function xc() {
        Gi && (Gi.detachEvent("onpropertychange", zf), ds = Gi = null);
    }
    function zf(e) {
        if (e.propertyName === "value" && xo(ds)) {
            var t = [];
            Df(t, ds, e, Ya(e)), hf(Oy, t);
        }
    }
    function Ly(e, t, n) {
        e === "focusin" ? (xc(), Gi = t, ds = n, Gi.attachEvent("onpropertychange", zf)) : e === "focusout" && xc();
    }
    function Iy(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown") return xo(ds);
    }
    function Fy(e, t) {
        if (e === "click") return xo(t);
    }
    function Ay(e, t) {
        if (e === "input" || e === "change") return xo(t);
    }
    function By(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var ct = typeof Object.is == "function" ? Object.is : By;
    function hs(e, t) {
        if (ct(e, t)) return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
        var n = Object.keys(e), i = Object.keys(t);
        if (n.length !== i.length) return !1;
        for(i = 0; i < n.length; i++){
            var s = n[i];
            if (!zl.call(t, s) || !ct(e[s], t[s])) return !1;
        }
        return !0;
    }
    function _c(e) {
        for(; e && e.firstChild;)e = e.firstChild;
        return e;
    }
    function wc(e, t) {
        var n = _c(e);
        e = 0;
        for(var i; n;){
            if (n.nodeType === 3) {
                if (i = e + n.textContent.length, e <= t && i >= t) return {
                    node: n,
                    offset: t - e
                };
                e = i;
            }
            e: {
                for(; n;){
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e;
                    }
                    n = n.parentNode;
                }
                n = void 0;
            }
            n = _c(n);
        }
    }
    function Of(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Of(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
    }
    function Nf() {
        for(var e = window, t = Or(); t instanceof e.HTMLIFrameElement;){
            try {
                var n = typeof t.contentWindow.location.href == "string";
            } catch  {
                n = !1;
            }
            if (n) e = t.contentWindow;
            else break;
            t = Or(e.document);
        }
        return t;
    }
    function tu(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function $y(e) {
        var t = Nf(), n = e.focusedElem, i = e.selectionRange;
        if (t !== n && n && n.ownerDocument && Of(n.ownerDocument.documentElement, n)) {
            if (i !== null && tu(n)) {
                if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
                else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                    e = e.getSelection();
                    var s = n.textContent.length, r = Math.min(i.start, s);
                    i = i.end === void 0 ? r : Math.min(i.end, s), !e.extend && r > i && (s = i, i = r, r = s), s = wc(n, r);
                    var o = wc(n, i);
                    s && o && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), r > i ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
                }
            }
            for(t = [], e = n; e = e.parentNode;)e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
            for(typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
        }
    }
    var Hy = zt && "documentMode" in document && 11 >= document.documentMode, Un = null, ql = null, Qi = null, Jl = !1;
    function bc(e, t, n) {
        var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        Jl || Un == null || Un !== Or(i) || (i = Un, "selectionStart" in i && tu(i) ? i = {
            start: i.selectionStart,
            end: i.selectionEnd
        } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
            anchorNode: i.anchorNode,
            anchorOffset: i.anchorOffset,
            focusNode: i.focusNode,
            focusOffset: i.focusOffset
        }), Qi && hs(Qi, i) || (Qi = i, i = $r(ql, "onSelect"), 0 < i.length && (t = new qa("onSelect", "select", null, t, n), e.push({
            event: t,
            listeners: i
        }), t.target = Un)));
    }
    function Xs(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
    }
    var Yn = {
        animationend: Xs("Animation", "AnimationEnd"),
        animationiteration: Xs("Animation", "AnimationIteration"),
        animationstart: Xs("Animation", "AnimationStart"),
        transitionend: Xs("Transition", "TransitionEnd")
    }, il = {}, Lf = {};
    zt && (Lf = document.createElement("div").style, "AnimationEvent" in window || (delete Yn.animationend.animation, delete Yn.animationiteration.animation, delete Yn.animationstart.animation), "TransitionEvent" in window || delete Yn.transitionend.transition);
    function _o(e) {
        if (il[e]) return il[e];
        if (!Yn[e]) return e;
        var t = Yn[e], n;
        for(n in t)if (t.hasOwnProperty(n) && n in Lf) return il[e] = t[n];
        return e;
    }
    var If = _o("animationend"), Ff = _o("animationiteration"), Af = _o("animationstart"), Bf = _o("transitionend"), $f = new Map, Sc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    function an(e, t) {
        $f.set(e, t), Nn(t, [
            e
        ]);
    }
    for(var sl = 0; sl < Sc.length; sl++){
        var rl = Sc[sl], Vy = rl.toLowerCase(), Wy = rl[0].toUpperCase() + rl.slice(1);
        an(Vy, "on" + Wy);
    }
    an(If, "onAnimationEnd");
    an(Ff, "onAnimationIteration");
    an(Af, "onAnimationStart");
    an("dblclick", "onDoubleClick");
    an("focusin", "onFocus");
    an("focusout", "onBlur");
    an(Bf, "onTransitionEnd");
    ui("onMouseEnter", [
        "mouseout",
        "mouseover"
    ]);
    ui("onMouseLeave", [
        "mouseout",
        "mouseover"
    ]);
    ui("onPointerEnter", [
        "pointerout",
        "pointerover"
    ]);
    ui("onPointerLeave", [
        "pointerout",
        "pointerover"
    ]);
    Nn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    Nn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    Nn("onBeforeInput", [
        "compositionend",
        "keypress",
        "textInput",
        "paste"
    ]);
    Nn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    Nn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    Nn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var $i = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Uy = new Set("cancel close invalid load scroll toggle".split(" ").concat($i));
    function kc(e, t, n) {
        var i = e.type || "unknown-event";
        e.currentTarget = n, Vm(i, t, void 0, e), e.currentTarget = null;
    }
    function Hf(e, t) {
        t = (t & 4) !== 0;
        for(var n = 0; n < e.length; n++){
            var i = e[n], s = i.event;
            i = i.listeners;
            e: {
                var r = void 0;
                if (t) for(var o = i.length - 1; 0 <= o; o--){
                    var l = i[o], a = l.instance, u = l.currentTarget;
                    if (l = l.listener, a !== r && s.isPropagationStopped()) break e;
                    kc(s, l, u), r = a;
                }
                else for(o = 0; o < i.length; o++){
                    if (l = i[o], a = l.instance, u = l.currentTarget, l = l.listener, a !== r && s.isPropagationStopped()) break e;
                    kc(s, l, u), r = a;
                }
            }
        }
        if (Lr) throw e = Gl, Lr = !1, Gl = null, e;
    }
    function Q(e, t) {
        var n = t[sa];
        n === void 0 && (n = t[sa] = new Set);
        var i = e + "__bubble";
        n.has(i) || (Vf(t, e, 2, !1), n.add(i));
    }
    function ol(e, t, n) {
        var i = 0;
        t && (i |= 4), Vf(n, e, i, t);
    }
    var Gs = "_reactListening" + Math.random().toString(36).slice(2);
    function fs(e) {
        if (!e[Gs]) {
            e[Gs] = !0, Qh.forEach(function(n) {
                n !== "selectionchange" && (Uy.has(n) || ol(n, !1, e), ol(n, !0, e));
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[Gs] || (t[Gs] = !0, ol("selectionchange", !1, t));
        }
    }
    function Vf(e, t, n, i) {
        switch(jf(t)){
            case 1:
                var s = ry;
                break;
            case 4:
                s = oy;
                break;
            default:
                s = Ka;
        }
        n = s.bind(null, t, n, e), s = void 0, !Xl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), i ? s !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: s
        }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
            passive: s
        }) : e.addEventListener(t, n, !1);
    }
    function ll(e, t, n, i, s) {
        var r = i;
        if (!(t & 1) && !(t & 2) && i !== null) e: for(;;){
            if (i === null) return;
            var o = i.tag;
            if (o === 3 || o === 4) {
                var l = i.stateNode.containerInfo;
                if (l === s || l.nodeType === 8 && l.parentNode === s) break;
                if (o === 4) for(o = i.return; o !== null;){
                    var a = o.tag;
                    if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo, a === s || a.nodeType === 8 && a.parentNode === s)) return;
                    o = o.return;
                }
                for(; l !== null;){
                    if (o = _n(l), o === null) return;
                    if (a = o.tag, a === 5 || a === 6) {
                        i = r = o;
                        continue e;
                    }
                    l = l.parentNode;
                }
            }
            i = i.return;
        }
        hf(function() {
            var u = r, c = Ya(n), h = [];
            e: {
                var f = $f.get(e);
                if (f !== void 0) {
                    var p = qa, y = e;
                    switch(e){
                        case "keypress":
                            if (wr(n) === 0) break e;
                        case "keydown":
                        case "keyup":
                            p = wy;
                            break;
                        case "focusin":
                            y = "focus", p = el;
                            break;
                        case "focusout":
                            y = "blur", p = el;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            p = el;
                            break;
                        case "click":
                            if (n.button === 2) break e;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            p = hc;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            p = uy;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            p = ky;
                            break;
                        case If:
                        case Ff:
                        case Af:
                            p = hy;
                            break;
                        case Bf:
                            p = jy;
                            break;
                        case "scroll":
                            p = ly;
                            break;
                        case "wheel":
                            p = My;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            p = py;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            p = pc;
                    }
                    var m = (t & 4) !== 0, _ = !m && e === "scroll", v = m ? f !== null ? f + "Capture" : null : f;
                    m = [];
                    for(var g = u, x; g !== null;){
                        x = g;
                        var b = x.stateNode;
                        if (x.tag === 5 && b !== null && (x = b, v !== null && (b = ls(g, v), b != null && m.push(ps(g, b, x)))), _) break;
                        g = g.return;
                    }
                    0 < m.length && (f = new p(f, y, null, n, c), h.push({
                        event: f,
                        listeners: m
                    }));
                }
            }
            if (!(t & 7)) {
                e: {
                    if (f = e === "mouseover" || e === "pointerover", p = e === "mouseout" || e === "pointerout", f && n !== Ul && (y = n.relatedTarget || n.fromElement) && (_n(y) || y[Ot])) break e;
                    if ((p || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window, p ? (y = n.relatedTarget || n.toElement, p = u, y = y ? _n(y) : null, y !== null && (_ = Ln(y), y !== _ || y.tag !== 5 && y.tag !== 6) && (y = null)) : (p = null, y = u), p !== y)) {
                        if (m = hc, b = "onMouseLeave", v = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (m = pc, b = "onPointerLeave", v = "onPointerEnter", g = "pointer"), _ = p == null ? f : Xn(p), x = y == null ? f : Xn(y), f = new m(b, g + "leave", p, n, c), f.target = _, f.relatedTarget = x, b = null, _n(c) === u && (m = new m(v, g + "enter", y, n, c), m.target = x, m.relatedTarget = _, b = m), _ = b, p && y) t: {
                            for(m = p, v = y, g = 0, x = m; x; x = Bn(x))g++;
                            for(x = 0, b = v; b; b = Bn(b))x++;
                            for(; 0 < g - x;)m = Bn(m), g--;
                            for(; 0 < x - g;)v = Bn(v), x--;
                            for(; g--;){
                                if (m === v || v !== null && m === v.alternate) break t;
                                m = Bn(m), v = Bn(v);
                            }
                            m = null;
                        }
                        else m = null;
                        p !== null && Cc(h, f, p, m, !1), y !== null && _ !== null && Cc(h, _, y, m, !0);
                    }
                }
                e: {
                    if (f = u ? Xn(u) : window, p = f.nodeName && f.nodeName.toLowerCase(), p === "select" || p === "input" && f.type === "file") var w = Ny;
                    else if (yc(f)) if (Rf) w = Ay;
                    else {
                        w = Iy;
                        var S = Ly;
                    }
                    else (p = f.nodeName) && p.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (w = Fy);
                    if (w && (w = w(e, u))) {
                        Df(h, w, n, c);
                        break e;
                    }
                    S && S(e, f, u), e === "focusout" && (S = f._wrapperState) && S.controlled && f.type === "number" && Bl(f, "number", f.value);
                }
                switch(S = u ? Xn(u) : window, e){
                    case "focusin":
                        (yc(S) || S.contentEditable === "true") && (Un = S, ql = u, Qi = null);
                        break;
                    case "focusout":
                        Qi = ql = Un = null;
                        break;
                    case "mousedown":
                        Jl = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        Jl = !1, bc(h, n, c);
                        break;
                    case "selectionchange":
                        if (Hy) break;
                    case "keydown":
                    case "keyup":
                        bc(h, n, c);
                }
                var k;
                if (eu) e: {
                    switch(e){
                        case "compositionstart":
                            var C = "onCompositionStart";
                            break e;
                        case "compositionend":
                            C = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            C = "onCompositionUpdate";
                            break e;
                    }
                    C = void 0;
                }
                else Wn ? Tf(e, n) && (C = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");
                C && (Mf && n.locale !== "ko" && (Wn || C !== "onCompositionStart" ? C === "onCompositionEnd" && Wn && (k = Ef()) : (Ut = c, Za = "value" in Ut ? Ut.value : Ut.textContent, Wn = !0)), S = $r(u, C), 0 < S.length && (C = new fc(C, e, null, n, c), h.push({
                    event: C,
                    listeners: S
                }), k ? C.data = k : (k = Pf(n), k !== null && (C.data = k)))), (k = Py ? Dy(e, n) : Ry(e, n)) && (u = $r(u, "onBeforeInput"), 0 < u.length && (c = new fc("onBeforeInput", "beforeinput", null, n, c), h.push({
                    event: c,
                    listeners: u
                }), c.data = k));
            }
            Hf(h, t);
        });
    }
    function ps(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        };
    }
    function $r(e, t) {
        for(var n = t + "Capture", i = []; e !== null;){
            var s = e, r = s.stateNode;
            s.tag === 5 && r !== null && (s = r, r = ls(e, n), r != null && i.unshift(ps(e, r, s)), r = ls(e, t), r != null && i.push(ps(e, r, s))), e = e.return;
        }
        return i;
    }
    function Bn(e) {
        if (e === null) return null;
        do e = e.return;
        while (e && e.tag !== 5);
        return e || null;
    }
    function Cc(e, t, n, i, s) {
        for(var r = t._reactName, o = []; n !== null && n !== i;){
            var l = n, a = l.alternate, u = l.stateNode;
            if (a !== null && a === i) break;
            l.tag === 5 && u !== null && (l = u, s ? (a = ls(n, r), a != null && o.unshift(ps(n, a, l))) : s || (a = ls(n, r), a != null && o.push(ps(n, a, l)))), n = n.return;
        }
        o.length !== 0 && e.push({
            event: t,
            listeners: o
        });
    }
    var Yy = /\r\n?/g, Xy = /\u0000|\uFFFD/g;
    function jc(e) {
        return (typeof e == "string" ? e : "" + e).replace(Yy, `
`).replace(Xy, "");
    }
    function Qs(e, t, n) {
        if (t = jc(t), jc(e) !== t && n) throw Error(j(425));
    }
    function Hr() {}
    var ea = null, ta = null;
    function na(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    var ia = typeof setTimeout == "function" ? setTimeout : void 0, Gy = typeof clearTimeout == "function" ? clearTimeout : void 0, Ec = typeof Promise == "function" ? Promise : void 0, Qy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ec < "u" ? function(e) {
        return Ec.resolve(null).then(e).catch(Ky);
    } : ia;
    function Ky(e) {
        setTimeout(function() {
            throw e;
        });
    }
    function al(e, t) {
        var n = t, i = 0;
        do {
            var s = n.nextSibling;
            if (e.removeChild(n), s && s.nodeType === 8) if (n = s.data, n === "/$") {
                if (i === 0) {
                    e.removeChild(s), cs(t);
                    return;
                }
                i--;
            } else n !== "$" && n !== "$?" && n !== "$!" || i++;
            n = s;
        }while (n);
        cs(t);
    }
    function qt(e) {
        for(; e != null; e = e.nextSibling){
            var t = e.nodeType;
            if (t === 1 || t === 3) break;
            if (t === 8) {
                if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
                if (t === "/$") return null;
            }
        }
        return e;
    }
    function Mc(e) {
        e = e.previousSibling;
        for(var t = 0; e;){
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?") {
                    if (t === 0) return e;
                    t--;
                } else n === "/$" && t++;
            }
            e = e.previousSibling;
        }
        return null;
    }
    var Si = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Si, gs = "__reactProps$" + Si, Ot = "__reactContainer$" + Si, sa = "__reactEvents$" + Si, Zy = "__reactListeners$" + Si, qy = "__reactHandles$" + Si;
    function _n(e) {
        var t = e[vt];
        if (t) return t;
        for(var n = e.parentNode; n;){
            if (t = n[Ot] || n[vt]) {
                if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for(e = Mc(e); e !== null;){
                    if (n = e[vt]) return n;
                    e = Mc(e);
                }
                return t;
            }
            e = n, n = e.parentNode;
        }
        return null;
    }
    function Os(e) {
        return e = e[vt] || e[Ot], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
    }
    function Xn(e) {
        if (e.tag === 5 || e.tag === 6) return e.stateNode;
        throw Error(j(33));
    }
    function wo(e) {
        return e[gs] || null;
    }
    var ra = [], Gn = -1;
    function un(e) {
        return {
            current: e
        };
    }
    function Z(e) {
        0 > Gn || (e.current = ra[Gn], ra[Gn] = null, Gn--);
    }
    function Y(e, t) {
        Gn++, ra[Gn] = e.current, e.current = t;
    }
    var on = {}, Se = un(on), Le = un(!1), Tn = on;
    function ci(e, t) {
        var n = e.type.contextTypes;
        if (!n) return on;
        var i = e.stateNode;
        if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
        var s = {}, r;
        for(r in n)s[r] = t[r];
        return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s;
    }
    function Ie(e) {
        return e = e.childContextTypes, e != null;
    }
    function Vr() {
        Z(Le), Z(Se);
    }
    function Tc(e, t, n) {
        if (Se.current !== on) throw Error(j(168));
        Y(Se, t), Y(Le, n);
    }
    function Wf(e, t, n) {
        var i = e.stateNode;
        if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
        i = i.getChildContext();
        for(var s in i)if (!(s in t)) throw Error(j(108, Lm(e) || "Unknown", s));
        return ne({}, n, i);
    }
    function Wr(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || on, Tn = Se.current, Y(Se, e), Y(Le, Le.current), !0;
    }
    function Pc(e, t, n) {
        var i = e.stateNode;
        if (!i) throw Error(j(169));
        n ? (e = Wf(e, t, Tn), i.__reactInternalMemoizedMergedChildContext = e, Z(Le), Z(Se), Y(Se, e)) : Z(Le), Y(Le, n);
    }
    var Et = null, bo = !1, ul = !1;
    function Uf(e) {
        Et === null ? Et = [
            e
        ] : Et.push(e);
    }
    function Jy(e) {
        bo = !0, Uf(e);
    }
    function cn() {
        if (!ul && Et !== null) {
            ul = !0;
            var e = 0, t = V;
            try {
                var n = Et;
                for(V = 1; e < n.length; e++){
                    var i = n[e];
                    do i = i(!0);
                    while (i !== null);
                }
                Et = null, bo = !1;
            } catch (s) {
                throw Et !== null && (Et = Et.slice(e + 1)), mf(Xa, cn), s;
            } finally{
                V = t, ul = !1;
            }
        }
        return null;
    }
    var Qn = [], Kn = 0, Ur = null, Yr = 0, Ye = [], Xe = 0, Pn = null, Pt = 1, Dt = "";
    function pn(e, t) {
        Qn[Kn++] = Yr, Qn[Kn++] = Ur, Ur = e, Yr = t;
    }
    function Yf(e, t, n) {
        Ye[Xe++] = Pt, Ye[Xe++] = Dt, Ye[Xe++] = Pn, Pn = e;
        var i = Pt;
        e = Dt;
        var s = 32 - lt(i) - 1;
        i &= ~(1 << s), n += 1;
        var r = 32 - lt(t) + s;
        if (30 < r) {
            var o = s - s % 5;
            r = (i & (1 << o) - 1).toString(32), i >>= o, s -= o, Pt = 1 << 32 - lt(t) + s | n << s | i, Dt = r + e;
        } else Pt = 1 << r | n << s | i, Dt = e;
    }
    function nu(e) {
        e.return !== null && (pn(e, 1), Yf(e, 1, 0));
    }
    function iu(e) {
        for(; e === Ur;)Ur = Qn[--Kn], Qn[Kn] = null, Yr = Qn[--Kn], Qn[Kn] = null;
        for(; e === Pn;)Pn = Ye[--Xe], Ye[Xe] = null, Dt = Ye[--Xe], Ye[Xe] = null, Pt = Ye[--Xe], Ye[Xe] = null;
    }
    var $e = null, Be = null, J = !1, st = null;
    function Xf(e, t) {
        var n = Ge(5, null, null, 0);
        n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [
            n
        ], e.flags |= 16) : t.push(n);
    }
    function Dc(e, t) {
        switch(e.tag){
            case 5:
                var n = e.type;
                return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, $e = e, Be = qt(t.firstChild), !0) : !1;
            case 6:
                return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, $e = e, Be = null, !0) : !1;
            case 13:
                return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Pn !== null ? {
                    id: Pt,
                    overflow: Dt
                } : null, e.memoizedState = {
                    dehydrated: t,
                    treeContext: n,
                    retryLane: 1073741824
                }, n = Ge(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, $e = e, Be = null, !0) : !1;
            default:
                return !1;
        }
    }
    function oa(e) {
        return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
    }
    function la(e) {
        if (J) {
            var t = Be;
            if (t) {
                var n = t;
                if (!Dc(e, t)) {
                    if (oa(e)) throw Error(j(418));
                    t = qt(n.nextSibling);
                    var i = $e;
                    t && Dc(e, t) ? Xf(i, n) : (e.flags = e.flags & -4097 | 2, J = !1, $e = e);
                }
            } else {
                if (oa(e)) throw Error(j(418));
                e.flags = e.flags & -4097 | 2, J = !1, $e = e;
            }
        }
    }
    function Rc(e) {
        for(e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;)e = e.return;
        $e = e;
    }
    function Ks(e) {
        if (e !== $e) return !1;
        if (!J) return Rc(e), J = !0, !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !na(e.type, e.memoizedProps)), t && (t = Be)) {
            if (oa(e)) throw Gf(), Error(j(418));
            for(; t;)Xf(e, t), t = qt(t.nextSibling);
        }
        if (Rc(e), e.tag === 13) {
            if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(j(317));
            e: {
                for(e = e.nextSibling, t = 0; e;){
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === "/$") {
                            if (t === 0) {
                                Be = qt(e.nextSibling);
                                break e;
                            }
                            t--;
                        } else n !== "$" && n !== "$!" && n !== "$?" || t++;
                    }
                    e = e.nextSibling;
                }
                Be = null;
            }
        } else Be = $e ? qt(e.stateNode.nextSibling) : null;
        return !0;
    }
    function Gf() {
        for(var e = Be; e;)e = qt(e.nextSibling);
    }
    function di() {
        Be = $e = null, J = !1;
    }
    function su(e) {
        st === null ? st = [
            e
        ] : st.push(e);
    }
    var ev = Ft.ReactCurrentBatchConfig;
    function Pi(e, t, n) {
        if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
            if (n._owner) {
                if (n = n._owner, n) {
                    if (n.tag !== 1) throw Error(j(309));
                    var i = n.stateNode;
                }
                if (!i) throw Error(j(147, e));
                var s = i, r = "" + e;
                return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === r ? t.ref : (t = function(o) {
                    var l = s.refs;
                    o === null ? delete l[r] : l[r] = o;
                }, t._stringRef = r, t);
            }
            if (typeof e != "string") throw Error(j(284));
            if (!n._owner) throw Error(j(290, e));
        }
        return e;
    }
    function Zs(e, t) {
        throw e = Object.prototype.toString.call(t), Error(j(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
    }
    function zc(e) {
        var t = e._init;
        return t(e._payload);
    }
    function Qf(e) {
        function t(v, g) {
            if (e) {
                var x = v.deletions;
                x === null ? (v.deletions = [
                    g
                ], v.flags |= 16) : x.push(g);
            }
        }
        function n(v, g) {
            if (!e) return null;
            for(; g !== null;)t(v, g), g = g.sibling;
            return null;
        }
        function i(v, g) {
            for(v = new Map; g !== null;)g.key !== null ? v.set(g.key, g) : v.set(g.index, g), g = g.sibling;
            return v;
        }
        function s(v, g) {
            return v = nn(v, g), v.index = 0, v.sibling = null, v;
        }
        function r(v, g, x) {
            return v.index = x, e ? (x = v.alternate, x !== null ? (x = x.index, x < g ? (v.flags |= 2, g) : x) : (v.flags |= 2, g)) : (v.flags |= 1048576, g);
        }
        function o(v) {
            return e && v.alternate === null && (v.flags |= 2), v;
        }
        function l(v, g, x, b) {
            return g === null || g.tag !== 6 ? (g = ml(x, v.mode, b), g.return = v, g) : (g = s(g, x), g.return = v, g);
        }
        function a(v, g, x, b) {
            var w = x.type;
            return w === Vn ? c(v, g, x.props.children, b, x.key) : g !== null && (g.elementType === w || typeof w == "object" && w !== null && w.$$typeof === Bt && zc(w) === g.type) ? (b = s(g, x.props), b.ref = Pi(v, g, x), b.return = v, b) : (b = Mr(x.type, x.key, x.props, null, v.mode, b), b.ref = Pi(v, g, x), b.return = v, b);
        }
        function u(v, g, x, b) {
            return g === null || g.tag !== 4 || g.stateNode.containerInfo !== x.containerInfo || g.stateNode.implementation !== x.implementation ? (g = yl(x, v.mode, b), g.return = v, g) : (g = s(g, x.children || []), g.return = v, g);
        }
        function c(v, g, x, b, w) {
            return g === null || g.tag !== 7 ? (g = En(x, v.mode, b, w), g.return = v, g) : (g = s(g, x), g.return = v, g);
        }
        function h(v, g, x) {
            if (typeof g == "string" && g !== "" || typeof g == "number") return g = ml("" + g, v.mode, x), g.return = v, g;
            if (typeof g == "object" && g !== null) {
                switch(g.$$typeof){
                    case Bs:
                        return x = Mr(g.type, g.key, g.props, null, v.mode, x), x.ref = Pi(v, null, g), x.return = v, x;
                    case Hn:
                        return g = yl(g, v.mode, x), g.return = v, g;
                    case Bt:
                        var b = g._init;
                        return h(v, b(g._payload), x);
                }
                if (Ai(g) || Ci(g)) return g = En(g, v.mode, x, null), g.return = v, g;
                Zs(v, g);
            }
            return null;
        }
        function f(v, g, x, b) {
            var w = g !== null ? g.key : null;
            if (typeof x == "string" && x !== "" || typeof x == "number") return w !== null ? null : l(v, g, "" + x, b);
            if (typeof x == "object" && x !== null) {
                switch(x.$$typeof){
                    case Bs:
                        return x.key === w ? a(v, g, x, b) : null;
                    case Hn:
                        return x.key === w ? u(v, g, x, b) : null;
                    case Bt:
                        return w = x._init, f(v, g, w(x._payload), b);
                }
                if (Ai(x) || Ci(x)) return w !== null ? null : c(v, g, x, b, null);
                Zs(v, x);
            }
            return null;
        }
        function p(v, g, x, b, w) {
            if (typeof b == "string" && b !== "" || typeof b == "number") return v = v.get(x) || null, l(g, v, "" + b, w);
            if (typeof b == "object" && b !== null) {
                switch(b.$$typeof){
                    case Bs:
                        return v = v.get(b.key === null ? x : b.key) || null, a(g, v, b, w);
                    case Hn:
                        return v = v.get(b.key === null ? x : b.key) || null, u(g, v, b, w);
                    case Bt:
                        var S = b._init;
                        return p(v, g, x, S(b._payload), w);
                }
                if (Ai(b) || Ci(b)) return v = v.get(x) || null, c(g, v, b, w, null);
                Zs(g, b);
            }
            return null;
        }
        function y(v, g, x, b) {
            for(var w = null, S = null, k = g, C = g = 0, E = null; k !== null && C < x.length; C++){
                k.index > C ? (E = k, k = null) : E = k.sibling;
                var M = f(v, k, x[C], b);
                if (M === null) {
                    k === null && (k = E);
                    break;
                }
                e && k && M.alternate === null && t(v, k), g = r(M, g, C), S === null ? w = M : S.sibling = M, S = M, k = E;
            }
            if (C === x.length) return n(v, k), J && pn(v, C), w;
            if (k === null) {
                for(; C < x.length; C++)k = h(v, x[C], b), k !== null && (g = r(k, g, C), S === null ? w = k : S.sibling = k, S = k);
                return J && pn(v, C), w;
            }
            for(k = i(v, k); C < x.length; C++)E = p(k, v, C, x[C], b), E !== null && (e && E.alternate !== null && k.delete(E.key === null ? C : E.key), g = r(E, g, C), S === null ? w = E : S.sibling = E, S = E);
            return e && k.forEach(function(D) {
                return t(v, D);
            }), J && pn(v, C), w;
        }
        function m(v, g, x, b) {
            var w = Ci(x);
            if (typeof w != "function") throw Error(j(150));
            if (x = w.call(x), x == null) throw Error(j(151));
            for(var S = w = null, k = g, C = g = 0, E = null, M = x.next(); k !== null && !M.done; C++, M = x.next()){
                k.index > C ? (E = k, k = null) : E = k.sibling;
                var D = f(v, k, M.value, b);
                if (D === null) {
                    k === null && (k = E);
                    break;
                }
                e && k && D.alternate === null && t(v, k), g = r(D, g, C), S === null ? w = D : S.sibling = D, S = D, k = E;
            }
            if (M.done) return n(v, k), J && pn(v, C), w;
            if (k === null) {
                for(; !M.done; C++, M = x.next())M = h(v, M.value, b), M !== null && (g = r(M, g, C), S === null ? w = M : S.sibling = M, S = M);
                return J && pn(v, C), w;
            }
            for(k = i(v, k); !M.done; C++, M = x.next())M = p(k, v, C, M.value, b), M !== null && (e && M.alternate !== null && k.delete(M.key === null ? C : M.key), g = r(M, g, C), S === null ? w = M : S.sibling = M, S = M);
            return e && k.forEach(function(L) {
                return t(v, L);
            }), J && pn(v, C), w;
        }
        function _(v, g, x, b) {
            if (typeof x == "object" && x !== null && x.type === Vn && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
                switch(x.$$typeof){
                    case Bs:
                        e: {
                            for(var w = x.key, S = g; S !== null;){
                                if (S.key === w) {
                                    if (w = x.type, w === Vn) {
                                        if (S.tag === 7) {
                                            n(v, S.sibling), g = s(S, x.props.children), g.return = v, v = g;
                                            break e;
                                        }
                                    } else if (S.elementType === w || typeof w == "object" && w !== null && w.$$typeof === Bt && zc(w) === S.type) {
                                        n(v, S.sibling), g = s(S, x.props), g.ref = Pi(v, S, x), g.return = v, v = g;
                                        break e;
                                    }
                                    n(v, S);
                                    break;
                                } else t(v, S);
                                S = S.sibling;
                            }
                            x.type === Vn ? (g = En(x.props.children, v.mode, b, x.key), g.return = v, v = g) : (b = Mr(x.type, x.key, x.props, null, v.mode, b), b.ref = Pi(v, g, x), b.return = v, v = b);
                        }
                        return o(v);
                    case Hn:
                        e: {
                            for(S = x.key; g !== null;){
                                if (g.key === S) if (g.tag === 4 && g.stateNode.containerInfo === x.containerInfo && g.stateNode.implementation === x.implementation) {
                                    n(v, g.sibling), g = s(g, x.children || []), g.return = v, v = g;
                                    break e;
                                } else {
                                    n(v, g);
                                    break;
                                }
                                else t(v, g);
                                g = g.sibling;
                            }
                            g = yl(x, v.mode, b), g.return = v, v = g;
                        }
                        return o(v);
                    case Bt:
                        return S = x._init, _(v, g, S(x._payload), b);
                }
                if (Ai(x)) return y(v, g, x, b);
                if (Ci(x)) return m(v, g, x, b);
                Zs(v, x);
            }
            return typeof x == "string" && x !== "" || typeof x == "number" ? (x = "" + x, g !== null && g.tag === 6 ? (n(v, g.sibling), g = s(g, x), g.return = v, v = g) : (n(v, g), g = ml(x, v.mode, b), g.return = v, v = g), o(v)) : n(v, g);
        }
        return _;
    }
    var hi = Qf(!0), Kf = Qf(!1), Xr = un(null), Gr = null, Zn = null, ru = null;
    function ou() {
        ru = Zn = Gr = null;
    }
    function lu(e) {
        var t = Xr.current;
        Z(Xr), e._currentValue = t;
    }
    function aa(e, t, n) {
        for(; e !== null;){
            var i = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
            e = e.return;
        }
    }
    function ri(e, t) {
        Gr = e, ru = Zn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ne = !0), e.firstContext = null);
    }
    function qe(e) {
        var t = e._currentValue;
        if (ru !== e) if (e = {
            context: e,
            memoizedValue: t,
            next: null
        }, Zn === null) {
            if (Gr === null) throw Error(j(308));
            Zn = e, Gr.dependencies = {
                lanes: 0,
                firstContext: e
            };
        } else Zn = Zn.next = e;
        return t;
    }
    var wn = null;
    function au(e) {
        wn === null ? wn = [
            e
        ] : wn.push(e);
    }
    function Zf(e, t, n, i) {
        var s = t.interleaved;
        return s === null ? (n.next = n, au(t)) : (n.next = s.next, s.next = n), t.interleaved = n, Nt(e, i);
    }
    function Nt(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for(n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
        return n.tag === 3 ? n.stateNode : null;
    }
    var $t = !1;
    function uu(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        };
    }
    function qf(e, t) {
        e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        });
    }
    function Rt(e, t) {
        return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        };
    }
    function Jt(e, t, n) {
        var i = e.updateQueue;
        if (i === null) return null;
        if (i = i.shared, B & 2) {
            var s = i.pending;
            return s === null ? t.next = t : (t.next = s.next, s.next = t), i.pending = t, Nt(e, n);
        }
        return s = i.interleaved, s === null ? (t.next = t, au(i)) : (t.next = s.next, s.next = t), i.interleaved = t, Nt(e, n);
    }
    function br(e, t, n) {
        if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
            var i = t.lanes;
            i &= e.pendingLanes, n |= i, t.lanes = n, Ga(e, n);
        }
    }
    function Oc(e, t) {
        var n = e.updateQueue, i = e.alternate;
        if (i !== null && (i = i.updateQueue, n === i)) {
            var s = null, r = null;
            if (n = n.firstBaseUpdate, n !== null) {
                do {
                    var o = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    r === null ? s = r = o : r = r.next = o, n = n.next;
                }while (n !== null);
                r === null ? s = r = t : r = r.next = t;
            } else s = r = t;
            n = {
                baseState: i.baseState,
                firstBaseUpdate: s,
                lastBaseUpdate: r,
                shared: i.shared,
                effects: i.effects
            }, e.updateQueue = n;
            return;
        }
        e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
    }
    function Qr(e, t, n, i) {
        var s = e.updateQueue;
        $t = !1;
        var r = s.firstBaseUpdate, o = s.lastBaseUpdate, l = s.shared.pending;
        if (l !== null) {
            s.shared.pending = null;
            var a = l, u = a.next;
            a.next = null, o === null ? r = u : o.next = u, o = a;
            var c = e.alternate;
            c !== null && (c = c.updateQueue, l = c.lastBaseUpdate, l !== o && (l === null ? c.firstBaseUpdate = u : l.next = u, c.lastBaseUpdate = a));
        }
        if (r !== null) {
            var h = s.baseState;
            o = 0, c = u = a = null, l = r;
            do {
                var f = l.lane, p = l.eventTime;
                if ((i & f) === f) {
                    c !== null && (c = c.next = {
                        eventTime: p,
                        lane: 0,
                        tag: l.tag,
                        payload: l.payload,
                        callback: l.callback,
                        next: null
                    });
                    e: {
                        var y = e, m = l;
                        switch(f = t, p = n, m.tag){
                            case 1:
                                if (y = m.payload, typeof y == "function") {
                                    h = y.call(p, h, f);
                                    break e;
                                }
                                h = y;
                                break e;
                            case 3:
                                y.flags = y.flags & -65537 | 128;
                            case 0:
                                if (y = m.payload, f = typeof y == "function" ? y.call(p, h, f) : y, f == null) break e;
                                h = ne({}, h, f);
                                break e;
                            case 2:
                                $t = !0;
                        }
                    }
                    l.callback !== null && l.lane !== 0 && (e.flags |= 64, f = s.effects, f === null ? s.effects = [
                        l
                    ] : f.push(l));
                } else p = {
                    eventTime: p,
                    lane: f,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                }, c === null ? (u = c = p, a = h) : c = c.next = p, o |= f;
                if (l = l.next, l === null) {
                    if (l = s.shared.pending, l === null) break;
                    f = l, l = f.next, f.next = null, s.lastBaseUpdate = f, s.shared.pending = null;
                }
            }while (!0);
            if (c === null && (a = h), s.baseState = a, s.firstBaseUpdate = u, s.lastBaseUpdate = c, t = s.shared.interleaved, t !== null) {
                s = t;
                do o |= s.lane, s = s.next;
                while (s !== t);
            } else r === null && (s.shared.lanes = 0);
            Rn |= o, e.lanes = o, e.memoizedState = h;
        }
    }
    function Nc(e, t, n) {
        if (e = t.effects, t.effects = null, e !== null) for(t = 0; t < e.length; t++){
            var i = e[t], s = i.callback;
            if (s !== null) {
                if (i.callback = null, i = n, typeof s != "function") throw Error(j(191, s));
                s.call(i);
            }
        }
    }
    var Ns = {}, _t = un(Ns), ms = un(Ns), ys = un(Ns);
    function bn(e) {
        if (e === Ns) throw Error(j(174));
        return e;
    }
    function cu(e, t) {
        switch(Y(ys, t), Y(ms, e), Y(_t, Ns), e = t.nodeType, e){
            case 9:
            case 11:
                t = (t = t.documentElement) ? t.namespaceURI : Hl(null, "");
                break;
            default:
                e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Hl(t, e);
        }
        Z(_t), Y(_t, t);
    }
    function fi() {
        Z(_t), Z(ms), Z(ys);
    }
    function Jf(e) {
        bn(ys.current);
        var t = bn(_t.current), n = Hl(t, e.type);
        t !== n && (Y(ms, e), Y(_t, n));
    }
    function du(e) {
        ms.current === e && (Z(_t), Z(ms));
    }
    var ee = un(0);
    function Kr(e) {
        for(var t = e; t !== null;){
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if (t.flags & 128) return t;
            } else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue;
            }
            if (t === e) break;
            for(; t.sibling === null;){
                if (t.return === null || t.return === e) return null;
                t = t.return;
            }
            t.sibling.return = t.return, t = t.sibling;
        }
        return null;
    }
    var cl = [];
    function hu() {
        for(var e = 0; e < cl.length; e++)cl[e]._workInProgressVersionPrimary = null;
        cl.length = 0;
    }
    var Sr = Ft.ReactCurrentDispatcher, dl = Ft.ReactCurrentBatchConfig, Dn = 0, te = null, ae = null, de = null, Zr = !1, Ki = !1, vs = 0, tv = 0;
    function ve() {
        throw Error(j(321));
    }
    function fu(e, t) {
        if (t === null) return !1;
        for(var n = 0; n < t.length && n < e.length; n++)if (!ct(e[n], t[n])) return !1;
        return !0;
    }
    function pu(e, t, n, i, s, r) {
        if (Dn = r, te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Sr.current = e === null || e.memoizedState === null ? rv : ov, e = n(i, s), Ki) {
            r = 0;
            do {
                if (Ki = !1, vs = 0, 25 <= r) throw Error(j(301));
                r += 1, de = ae = null, t.updateQueue = null, Sr.current = lv, e = n(i, s);
            }while (Ki);
        }
        if (Sr.current = qr, t = ae !== null && ae.next !== null, Dn = 0, de = ae = te = null, Zr = !1, t) throw Error(j(300));
        return e;
    }
    function gu() {
        var e = vs !== 0;
        return vs = 0, e;
    }
    function gt() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return de === null ? te.memoizedState = de = e : de = de.next = e, de;
    }
    function Je() {
        if (ae === null) {
            var e = te.alternate;
            e = e !== null ? e.memoizedState : null;
        } else e = ae.next;
        var t = de === null ? te.memoizedState : de.next;
        if (t !== null) de = t, ae = e;
        else {
            if (e === null) throw Error(j(310));
            ae = e, e = {
                memoizedState: ae.memoizedState,
                baseState: ae.baseState,
                baseQueue: ae.baseQueue,
                queue: ae.queue,
                next: null
            }, de === null ? te.memoizedState = de = e : de = de.next = e;
        }
        return de;
    }
    function xs(e, t) {
        return typeof t == "function" ? t(e) : t;
    }
    function hl(e) {
        var t = Je(), n = t.queue;
        if (n === null) throw Error(j(311));
        n.lastRenderedReducer = e;
        var i = ae, s = i.baseQueue, r = n.pending;
        if (r !== null) {
            if (s !== null) {
                var o = s.next;
                s.next = r.next, r.next = o;
            }
            i.baseQueue = s = r, n.pending = null;
        }
        if (s !== null) {
            r = s.next, i = i.baseState;
            var l = o = null, a = null, u = r;
            do {
                var c = u.lane;
                if ((Dn & c) === c) a !== null && (a = a.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }), i = u.hasEagerState ? u.eagerState : e(i, u.action);
                else {
                    var h = {
                        lane: c,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    };
                    a === null ? (l = a = h, o = i) : a = a.next = h, te.lanes |= c, Rn |= c;
                }
                u = u.next;
            }while (u !== null && u !== r);
            a === null ? o = i : a.next = l, ct(i, t.memoizedState) || (Ne = !0), t.memoizedState = i, t.baseState = o, t.baseQueue = a, n.lastRenderedState = i;
        }
        if (e = n.interleaved, e !== null) {
            s = e;
            do r = s.lane, te.lanes |= r, Rn |= r, s = s.next;
            while (s !== e);
        } else s === null && (n.lanes = 0);
        return [
            t.memoizedState,
            n.dispatch
        ];
    }
    function fl(e) {
        var t = Je(), n = t.queue;
        if (n === null) throw Error(j(311));
        n.lastRenderedReducer = e;
        var i = n.dispatch, s = n.pending, r = t.memoizedState;
        if (s !== null) {
            n.pending = null;
            var o = s = s.next;
            do r = e(r, o.action), o = o.next;
            while (o !== s);
            ct(r, t.memoizedState) || (Ne = !0), t.memoizedState = r, t.baseQueue === null && (t.baseState = r), n.lastRenderedState = r;
        }
        return [
            r,
            i
        ];
    }
    function ep() {}
    function tp(e, t) {
        var n = te, i = Je(), s = t(), r = !ct(i.memoizedState, s);
        if (r && (i.memoizedState = s, Ne = !0), i = i.queue, mu(sp.bind(null, n, i, e), [
            e
        ]), i.getSnapshot !== t || r || de !== null && de.memoizedState.tag & 1) {
            if (n.flags |= 2048, _s(9, ip.bind(null, n, i, s, t), void 0, null), he === null) throw Error(j(349));
            Dn & 30 || np(n, t, s);
        }
        return s;
    }
    function np(e, t, n) {
        e.flags |= 16384, e = {
            getSnapshot: t,
            value: n
        }, t = te.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, te.updateQueue = t, t.stores = [
            e
        ]) : (n = t.stores, n === null ? t.stores = [
            e
        ] : n.push(e));
    }
    function ip(e, t, n, i) {
        t.value = n, t.getSnapshot = i, rp(t) && op(e);
    }
    function sp(e, t, n) {
        return n(function() {
            rp(t) && op(e);
        });
    }
    function rp(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !ct(e, n);
        } catch  {
            return !0;
        }
    }
    function op(e) {
        var t = Nt(e, 1);
        t !== null && at(t, e, 1, -1);
    }
    function Lc(e) {
        var t = gt();
        return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: xs,
            lastRenderedState: e
        }, t.queue = e, e = e.dispatch = sv.bind(null, te, e), [
            t.memoizedState,
            e
        ];
    }
    function _s(e, t, n, i) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: i,
            next: null
        }, t = te.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
    }
    function lp() {
        return Je().memoizedState;
    }
    function kr(e, t, n, i) {
        var s = gt();
        te.flags |= e, s.memoizedState = _s(1 | t, n, void 0, i === void 0 ? null : i);
    }
    function So(e, t, n, i) {
        var s = Je();
        i = i === void 0 ? null : i;
        var r = void 0;
        if (ae !== null) {
            var o = ae.memoizedState;
            if (r = o.destroy, i !== null && fu(i, o.deps)) {
                s.memoizedState = _s(t, n, r, i);
                return;
            }
        }
        te.flags |= e, s.memoizedState = _s(1 | t, n, r, i);
    }
    function Ic(e, t) {
        return kr(8390656, 8, e, t);
    }
    function mu(e, t) {
        return So(2048, 8, e, t);
    }
    function ap(e, t) {
        return So(4, 2, e, t);
    }
    function up(e, t) {
        return So(4, 4, e, t);
    }
    function cp(e, t) {
        if (typeof t == "function") return e = e(), t(e), function() {
            t(null);
        };
        if (t != null) return e = e(), t.current = e, function() {
            t.current = null;
        };
    }
    function dp(e, t, n) {
        return n = n != null ? n.concat([
            e
        ]) : null, So(4, 4, cp.bind(null, t, e), n);
    }
    function yu() {}
    function hp(e, t) {
        var n = Je();
        t = t === void 0 ? null : t;
        var i = n.memoizedState;
        return i !== null && t !== null && fu(t, i[1]) ? i[0] : (n.memoizedState = [
            e,
            t
        ], e);
    }
    function fp(e, t) {
        var n = Je();
        t = t === void 0 ? null : t;
        var i = n.memoizedState;
        return i !== null && t !== null && fu(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [
            e,
            t
        ], e);
    }
    function pp(e, t, n) {
        return Dn & 21 ? (ct(n, t) || (n = xf(), te.lanes |= n, Rn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ne = !0), e.memoizedState = n);
    }
    function nv(e, t) {
        var n = V;
        V = n !== 0 && 4 > n ? n : 4, e(!0);
        var i = dl.transition;
        dl.transition = {};
        try {
            e(!1), t();
        } finally{
            V = n, dl.transition = i;
        }
    }
    function gp() {
        return Je().memoizedState;
    }
    function iv(e, t, n) {
        var i = tn(e);
        if (n = {
            lane: i,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, mp(e)) yp(t, n);
        else if (n = Zf(e, t, n, i), n !== null) {
            var s = Te();
            at(n, e, i, s), vp(n, t, i);
        }
    }
    function sv(e, t, n) {
        var i = tn(e), s = {
            lane: i,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (mp(e)) yp(t, s);
        else {
            var r = e.alternate;
            if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer, r !== null)) try {
                var o = t.lastRenderedState, l = r(o, n);
                if (s.hasEagerState = !0, s.eagerState = l, ct(l, o)) {
                    var a = t.interleaved;
                    a === null ? (s.next = s, au(t)) : (s.next = a.next, a.next = s), t.interleaved = s;
                    return;
                }
            } catch  {} finally{}
            n = Zf(e, t, s, i), n !== null && (s = Te(), at(n, e, i, s), vp(n, t, i));
        }
    }
    function mp(e) {
        var t = e.alternate;
        return e === te || t !== null && t === te;
    }
    function yp(e, t) {
        Ki = Zr = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
    }
    function vp(e, t, n) {
        if (n & 4194240) {
            var i = t.lanes;
            i &= e.pendingLanes, n |= i, t.lanes = n, Ga(e, n);
        }
    }
    var qr = {
        readContext: qe,
        useCallback: ve,
        useContext: ve,
        useEffect: ve,
        useImperativeHandle: ve,
        useInsertionEffect: ve,
        useLayoutEffect: ve,
        useMemo: ve,
        useReducer: ve,
        useRef: ve,
        useState: ve,
        useDebugValue: ve,
        useDeferredValue: ve,
        useTransition: ve,
        useMutableSource: ve,
        useSyncExternalStore: ve,
        useId: ve,
        unstable_isNewReconciler: !1
    }, rv = {
        readContext: qe,
        useCallback: function(e, t) {
            return gt().memoizedState = [
                e,
                t === void 0 ? null : t
            ], e;
        },
        useContext: qe,
        useEffect: Ic,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([
                e
            ]) : null, kr(4194308, 4, cp.bind(null, t, e), n);
        },
        useLayoutEffect: function(e, t) {
            return kr(4194308, 4, e, t);
        },
        useInsertionEffect: function(e, t) {
            return kr(4, 2, e, t);
        },
        useMemo: function(e, t) {
            var n = gt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [
                e,
                t
            ], e;
        },
        useReducer: function(e, t, n) {
            var i = gt();
            return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, i.queue = e, e = e.dispatch = iv.bind(null, te, e), [
                i.memoizedState,
                e
            ];
        },
        useRef: function(e) {
            var t = gt();
            return e = {
                current: e
            }, t.memoizedState = e;
        },
        useState: Lc,
        useDebugValue: yu,
        useDeferredValue: function(e) {
            return gt().memoizedState = e;
        },
        useTransition: function() {
            var e = Lc(!1), t = e[0];
            return e = nv.bind(null, e[1]), gt().memoizedState = e, [
                t,
                e
            ];
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var i = te, s = gt();
            if (J) {
                if (n === void 0) throw Error(j(407));
                n = n();
            } else {
                if (n = t(), he === null) throw Error(j(349));
                Dn & 30 || np(i, t, n);
            }
            s.memoizedState = n;
            var r = {
                value: n,
                getSnapshot: t
            };
            return s.queue = r, Ic(sp.bind(null, i, r, e), [
                e
            ]), i.flags |= 2048, _s(9, ip.bind(null, i, r, n, t), void 0, null), n;
        },
        useId: function() {
            var e = gt(), t = he.identifierPrefix;
            if (J) {
                var n = Dt, i = Pt;
                n = (i & ~(1 << 32 - lt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = vs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
            } else n = tv++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t;
        },
        unstable_isNewReconciler: !1
    }, ov = {
        readContext: qe,
        useCallback: hp,
        useContext: qe,
        useEffect: mu,
        useImperativeHandle: dp,
        useInsertionEffect: ap,
        useLayoutEffect: up,
        useMemo: fp,
        useReducer: hl,
        useRef: lp,
        useState: function() {
            return hl(xs);
        },
        useDebugValue: yu,
        useDeferredValue: function(e) {
            var t = Je();
            return pp(t, ae.memoizedState, e);
        },
        useTransition: function() {
            var e = hl(xs)[0], t = Je().memoizedState;
            return [
                e,
                t
            ];
        },
        useMutableSource: ep,
        useSyncExternalStore: tp,
        useId: gp,
        unstable_isNewReconciler: !1
    }, lv = {
        readContext: qe,
        useCallback: hp,
        useContext: qe,
        useEffect: mu,
        useImperativeHandle: dp,
        useInsertionEffect: ap,
        useLayoutEffect: up,
        useMemo: fp,
        useReducer: fl,
        useRef: lp,
        useState: function() {
            return fl(xs);
        },
        useDebugValue: yu,
        useDeferredValue: function(e) {
            var t = Je();
            return ae === null ? t.memoizedState = e : pp(t, ae.memoizedState, e);
        },
        useTransition: function() {
            var e = fl(xs)[0], t = Je().memoizedState;
            return [
                e,
                t
            ];
        },
        useMutableSource: ep,
        useSyncExternalStore: tp,
        useId: gp,
        unstable_isNewReconciler: !1
    };
    function nt(e, t) {
        if (e && e.defaultProps) {
            t = ne({}, t), e = e.defaultProps;
            for(var n in e)t[n] === void 0 && (t[n] = e[n]);
            return t;
        }
        return t;
    }
    function ua(e, t, n, i) {
        t = e.memoizedState, n = n(i, t), n = n == null ? t : ne({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
    }
    var ko = {
        isMounted: function(e) {
            return (e = e._reactInternals) ? Ln(e) === e : !1;
        },
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var i = Te(), s = tn(e), r = Rt(i, s);
            r.payload = t, n != null && (r.callback = n), t = Jt(e, r, s), t !== null && (at(t, e, s, i), br(t, e, s));
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var i = Te(), s = tn(e), r = Rt(i, s);
            r.tag = 1, r.payload = t, n != null && (r.callback = n), t = Jt(e, r, s), t !== null && (at(t, e, s, i), br(t, e, s));
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = Te(), i = tn(e), s = Rt(n, i);
            s.tag = 2, t != null && (s.callback = t), t = Jt(e, s, i), t !== null && (at(t, e, i, n), br(t, e, i));
        }
    };
    function Fc(e, t, n, i, s, r, o) {
        return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, r, o) : t.prototype && t.prototype.isPureReactComponent ? !hs(n, i) || !hs(s, r) : !0;
    }
    function xp(e, t, n) {
        var i = !1, s = on, r = t.contextType;
        return typeof r == "object" && r !== null ? r = qe(r) : (s = Ie(t) ? Tn : Se.current, i = t.contextTypes, r = (i = i != null) ? ci(e, s) : on), t = new t(n, r), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ko, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = r), t;
    }
    function Ac(e, t, n, i) {
        e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && ko.enqueueReplaceState(t, t.state, null);
    }
    function ca(e, t, n, i) {
        var s = e.stateNode;
        s.props = n, s.state = e.memoizedState, s.refs = {}, uu(e);
        var r = t.contextType;
        typeof r == "object" && r !== null ? s.context = qe(r) : (r = Ie(t) ? Tn : Se.current, s.context = ci(e, r)), s.state = e.memoizedState, r = t.getDerivedStateFromProps, typeof r == "function" && (ua(e, t, r, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && ko.enqueueReplaceState(s, s.state, null), Qr(e, n, s, i), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308);
    }
    function pi(e, t) {
        try {
            var n = "", i = t;
            do n += Nm(i), i = i.return;
            while (i);
            var s = n;
        } catch (r) {
            s = `
Error generating stack: ` + r.message + `
` + r.stack;
        }
        return {
            value: e,
            source: t,
            stack: s,
            digest: null
        };
    }
    function pl(e, t, n) {
        return {
            value: e,
            source: null,
            stack: n ?? null,
            digest: t ?? null
        };
    }
    function da(e, t) {
        try {
            console.error(t.value);
        } catch (n) {
            setTimeout(function() {
                throw n;
            });
        }
    }
    var av = typeof WeakMap == "function" ? WeakMap : Map;
    function _p(e, t, n) {
        n = Rt(-1, n), n.tag = 3, n.payload = {
            element: null
        };
        var i = t.value;
        return n.callback = function() {
            eo || (eo = !0, wa = i), da(e, t);
        }, n;
    }
    function wp(e, t, n) {
        n = Rt(-1, n), n.tag = 3;
        var i = e.type.getDerivedStateFromError;
        if (typeof i == "function") {
            var s = t.value;
            n.payload = function() {
                return i(s);
            }, n.callback = function() {
                da(e, t);
            };
        }
        var r = e.stateNode;
        return r !== null && typeof r.componentDidCatch == "function" && (n.callback = function() {
            da(e, t), typeof i != "function" && (en === null ? en = new Set([
                this
            ]) : en.add(this));
            var o = t.stack;
            this.componentDidCatch(t.value, {
                componentStack: o !== null ? o : ""
            });
        }), n;
    }
    function Bc(e, t, n) {
        var i = e.pingCache;
        if (i === null) {
            i = e.pingCache = new av;
            var s = new Set;
            i.set(t, s);
        } else s = i.get(t), s === void 0 && (s = new Set, i.set(t, s));
        s.has(n) || (s.add(n), e = bv.bind(null, e, t, n), t.then(e, e));
    }
    function $c(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
            e = e.return;
        }while (e !== null);
        return null;
    }
    function Hc(e, t, n, i, s) {
        return e.mode & 1 ? (e.flags |= 65536, e.lanes = s, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rt(-1, 1), t.tag = 2, Jt(n, t, 1))), n.lanes |= 1), e);
    }
    var uv = Ft.ReactCurrentOwner, Ne = !1;
    function Me(e, t, n, i) {
        t.child = e === null ? Kf(t, null, n, i) : hi(t, e.child, n, i);
    }
    function Vc(e, t, n, i, s) {
        n = n.render;
        var r = t.ref;
        return ri(t, s), i = pu(e, t, n, i, r, s), n = gu(), e !== null && !Ne ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, Lt(e, t, s)) : (J && n && nu(t), t.flags |= 1, Me(e, t, i, s), t.child);
    }
    function Wc(e, t, n, i, s) {
        if (e === null) {
            var r = n.type;
            return typeof r == "function" && !Cu(r) && r.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = r, bp(e, t, r, i, s)) : (e = Mr(n.type, null, i, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e);
        }
        if (r = e.child, !(e.lanes & s)) {
            var o = r.memoizedProps;
            if (n = n.compare, n = n !== null ? n : hs, n(o, i) && e.ref === t.ref) return Lt(e, t, s);
        }
        return t.flags |= 1, e = nn(r, i), e.ref = t.ref, e.return = t, t.child = e;
    }
    function bp(e, t, n, i, s) {
        if (e !== null) {
            var r = e.memoizedProps;
            if (hs(r, i) && e.ref === t.ref) if (Ne = !1, t.pendingProps = i = r, (e.lanes & s) !== 0) e.flags & 131072 && (Ne = !0);
            else return t.lanes = e.lanes, Lt(e, t, s);
        }
        return ha(e, t, n, i, s);
    }
    function Sp(e, t, n) {
        var i = t.pendingProps, s = i.children, r = e !== null ? e.memoizedState : null;
        if (i.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, Y(Jn, Ae), Ae |= n;
        else {
            if (!(n & 1073741824)) return e = r !== null ? r.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, Y(Jn, Ae), Ae |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, i = r !== null ? r.baseLanes : n, Y(Jn, Ae), Ae |= i;
        }
        else r !== null ? (i = r.baseLanes | n, t.memoizedState = null) : i = n, Y(Jn, Ae), Ae |= i;
        return Me(e, t, s, n), t.child;
    }
    function kp(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
    }
    function ha(e, t, n, i, s) {
        var r = Ie(n) ? Tn : Se.current;
        return r = ci(t, r), ri(t, s), n = pu(e, t, n, i, r, s), i = gu(), e !== null && !Ne ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, Lt(e, t, s)) : (J && i && nu(t), t.flags |= 1, Me(e, t, n, s), t.child);
    }
    function Uc(e, t, n, i, s) {
        if (Ie(n)) {
            var r = !0;
            Wr(t);
        } else r = !1;
        if (ri(t, s), t.stateNode === null) Cr(e, t), xp(t, n, i), ca(t, n, i, s), i = !0;
        else if (e === null) {
            var o = t.stateNode, l = t.memoizedProps;
            o.props = l;
            var a = o.context, u = n.contextType;
            typeof u == "object" && u !== null ? u = qe(u) : (u = Ie(n) ? Tn : Se.current, u = ci(t, u));
            var c = n.getDerivedStateFromProps, h = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
            h || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== i || a !== u) && Ac(t, o, i, u), $t = !1;
            var f = t.memoizedState;
            o.state = f, Qr(t, i, o, s), a = t.memoizedState, l !== i || f !== a || Le.current || $t ? (typeof c == "function" && (ua(t, n, c, i), a = t.memoizedState), (l = $t || Fc(t, n, l, i, f, a, u)) ? (h || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = a), o.props = i, o.state = a, o.context = u, i = l) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
        } else {
            o = t.stateNode, qf(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : nt(t.type, l), o.props = u, h = t.pendingProps, f = o.context, a = n.contextType, typeof a == "object" && a !== null ? a = qe(a) : (a = Ie(n) ? Tn : Se.current, a = ci(t, a));
            var p = n.getDerivedStateFromProps;
            (c = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== h || f !== a) && Ac(t, o, i, a), $t = !1, f = t.memoizedState, o.state = f, Qr(t, i, o, s);
            var y = t.memoizedState;
            l !== h || f !== y || Le.current || $t ? (typeof p == "function" && (ua(t, n, p, i), y = t.memoizedState), (u = $t || Fc(t, n, u, i, f, y, a) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(i, y, a), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(i, y, a)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = y), o.props = i, o.state = y, o.context = a, i = u) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), i = !1);
        }
        return fa(e, t, n, i, r, s);
    }
    function fa(e, t, n, i, s, r) {
        kp(e, t);
        var o = (t.flags & 128) !== 0;
        if (!i && !o) return s && Pc(t, n, !1), Lt(e, t, r);
        i = t.stateNode, uv.current = t;
        var l = o && typeof n.getDerivedStateFromError != "function" ? null : i.render();
        return t.flags |= 1, e !== null && o ? (t.child = hi(t, e.child, null, r), t.child = hi(t, null, l, r)) : Me(e, t, l, r), t.memoizedState = i.state, s && Pc(t, n, !0), t.child;
    }
    function Cp(e) {
        var t = e.stateNode;
        t.pendingContext ? Tc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Tc(e, t.context, !1), cu(e, t.containerInfo);
    }
    function Yc(e, t, n, i, s) {
        return di(), su(s), t.flags |= 256, Me(e, t, n, i), t.child;
    }
    var pa = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };
    function ga(e) {
        return {
            baseLanes: e,
            cachePool: null,
            transitions: null
        };
    }
    function jp(e, t, n) {
        var i = t.pendingProps, s = ee.current, r = !1, o = (t.flags & 128) !== 0, l;
        if ((l = o) || (l = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), l ? (r = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), Y(ee, s & 1), e === null) return la(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = i.children, e = i.fallback, r ? (i = t.mode, r = t.child, o = {
            mode: "hidden",
            children: o
        }, !(i & 1) && r !== null ? (r.childLanes = 0, r.pendingProps = o) : r = Eo(o, i, 0, null), e = En(e, i, n, null), r.return = t, e.return = t, r.sibling = e, t.child = r, t.child.memoizedState = ga(n), t.memoizedState = pa, e) : vu(t, o));
        if (s = e.memoizedState, s !== null && (l = s.dehydrated, l !== null)) return cv(e, t, o, i, l, s, n);
        if (r) {
            r = i.fallback, o = t.mode, s = e.child, l = s.sibling;
            var a = {
                mode: "hidden",
                children: i.children
            };
            return !(o & 1) && t.child !== s ? (i = t.child, i.childLanes = 0, i.pendingProps = a, t.deletions = null) : (i = nn(s, a), i.subtreeFlags = s.subtreeFlags & 14680064), l !== null ? r = nn(l, r) : (r = En(r, o, n, null), r.flags |= 2), r.return = t, i.return = t, i.sibling = r, t.child = i, i = r, r = t.child, o = e.child.memoizedState, o = o === null ? ga(n) : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions
            }, r.memoizedState = o, r.childLanes = e.childLanes & ~n, t.memoizedState = pa, i;
        }
        return r = e.child, e = r.sibling, i = nn(r, {
            mode: "visible",
            children: i.children
        }), !(t.mode & 1) && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [
            e
        ], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
    }
    function vu(e, t) {
        return t = Eo({
            mode: "visible",
            children: t
        }, e.mode, 0, null), t.return = e, e.child = t;
    }
    function qs(e, t, n, i) {
        return i !== null && su(i), hi(t, e.child, null, n), e = vu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
    }
    function cv(e, t, n, i, s, r, o) {
        if (n) return t.flags & 256 ? (t.flags &= -257, i = pl(Error(j(422))), qs(e, t, o, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (r = i.fallback, s = t.mode, i = Eo({
            mode: "visible",
            children: i.children
        }, s, 0, null), r = En(r, s, o, null), r.flags |= 2, i.return = t, r.return = t, i.sibling = r, t.child = i, t.mode & 1 && hi(t, e.child, null, o), t.child.memoizedState = ga(o), t.memoizedState = pa, r);
        if (!(t.mode & 1)) return qs(e, t, o, null);
        if (s.data === "$!") {
            if (i = s.nextSibling && s.nextSibling.dataset, i) var l = i.dgst;
            return i = l, r = Error(j(419)), i = pl(r, i, void 0), qs(e, t, o, i);
        }
        if (l = (o & e.childLanes) !== 0, Ne || l) {
            if (i = he, i !== null) {
                switch(o & -o){
                    case 4:
                        s = 2;
                        break;
                    case 16:
                        s = 8;
                        break;
                    case 64:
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
                    case 4194304:
                    case 8388608:
                    case 16777216:
                    case 33554432:
                    case 67108864:
                        s = 32;
                        break;
                    case 536870912:
                        s = 268435456;
                        break;
                    default:
                        s = 0;
                }
                s = s & (i.suspendedLanes | o) ? 0 : s, s !== 0 && s !== r.retryLane && (r.retryLane = s, Nt(e, s), at(i, e, s, -1));
            }
            return ku(), i = pl(Error(j(421))), qs(e, t, o, i);
        }
        return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Sv.bind(null, e), s._reactRetry = t, null) : (e = r.treeContext, Be = qt(s.nextSibling), $e = t, J = !0, st = null, e !== null && (Ye[Xe++] = Pt, Ye[Xe++] = Dt, Ye[Xe++] = Pn, Pt = e.id, Dt = e.overflow, Pn = t), t = vu(t, i.children), t.flags |= 4096, t);
    }
    function Xc(e, t, n) {
        e.lanes |= t;
        var i = e.alternate;
        i !== null && (i.lanes |= t), aa(e.return, t, n);
    }
    function gl(e, t, n, i, s) {
        var r = e.memoizedState;
        r === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: i,
            tail: n,
            tailMode: s
        } : (r.isBackwards = t, r.rendering = null, r.renderingStartTime = 0, r.last = i, r.tail = n, r.tailMode = s);
    }
    function Ep(e, t, n) {
        var i = t.pendingProps, s = i.revealOrder, r = i.tail;
        if (Me(e, t, i.children, n), i = ee.current, i & 2) i = i & 1 | 2, t.flags |= 128;
        else {
            if (e !== null && e.flags & 128) e: for(e = t.child; e !== null;){
                if (e.tag === 13) e.memoizedState !== null && Xc(e, n, t);
                else if (e.tag === 19) Xc(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue;
                }
                if (e === t) break e;
                for(; e.sibling === null;){
                    if (e.return === null || e.return === t) break e;
                    e = e.return;
                }
                e.sibling.return = e.return, e = e.sibling;
            }
            i &= 1;
        }
        if (Y(ee, i), !(t.mode & 1)) t.memoizedState = null;
        else switch(s){
            case "forwards":
                for(n = t.child, s = null; n !== null;)e = n.alternate, e !== null && Kr(e) === null && (s = n), n = n.sibling;
                n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), gl(t, !1, s, n, r);
                break;
            case "backwards":
                for(n = null, s = t.child, t.child = null; s !== null;){
                    if (e = s.alternate, e !== null && Kr(e) === null) {
                        t.child = s;
                        break;
                    }
                    e = s.sibling, s.sibling = n, n = s, s = e;
                }
                gl(t, !0, n, null, r);
                break;
            case "together":
                gl(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null;
        }
        return t.child;
    }
    function Cr(e, t) {
        !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
    }
    function Lt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies), Rn |= t.lanes, !(n & t.childLanes)) return null;
        if (e !== null && t.child !== e.child) throw Error(j(153));
        if (t.child !== null) {
            for(e = t.child, n = nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;)e = e.sibling, n = n.sibling = nn(e, e.pendingProps), n.return = t;
            n.sibling = null;
        }
        return t.child;
    }
    function dv(e, t, n) {
        switch(t.tag){
            case 3:
                Cp(t), di();
                break;
            case 5:
                Jf(t);
                break;
            case 1:
                Ie(t.type) && Wr(t);
                break;
            case 4:
                cu(t, t.stateNode.containerInfo);
                break;
            case 10:
                var i = t.type._context, s = t.memoizedProps.value;
                Y(Xr, i._currentValue), i._currentValue = s;
                break;
            case 13:
                if (i = t.memoizedState, i !== null) return i.dehydrated !== null ? (Y(ee, ee.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? jp(e, t, n) : (Y(ee, ee.current & 1), e = Lt(e, t, n), e !== null ? e.sibling : null);
                Y(ee, ee.current & 1);
                break;
            case 19:
                if (i = (n & t.childLanes) !== 0, e.flags & 128) {
                    if (i) return Ep(e, t, n);
                    t.flags |= 128;
                }
                if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Y(ee, ee.current), i) break;
                return null;
            case 22:
            case 23:
                return t.lanes = 0, Sp(e, t, n);
        }
        return Lt(e, t, n);
    }
    var Mp, ma, Tp, Pp;
    Mp = function(e, t) {
        for(var n = t.child; n !== null;){
            if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
            else if (n.tag !== 4 && n.child !== null) {
                n.child.return = n, n = n.child;
                continue;
            }
            if (n === t) break;
            for(; n.sibling === null;){
                if (n.return === null || n.return === t) return;
                n = n.return;
            }
            n.sibling.return = n.return, n = n.sibling;
        }
    };
    ma = function() {};
    Tp = function(e, t, n, i) {
        var s = e.memoizedProps;
        if (s !== i) {
            e = t.stateNode, bn(_t.current);
            var r = null;
            switch(n){
                case "input":
                    s = Fl(e, s), i = Fl(e, i), r = [];
                    break;
                case "select":
                    s = ne({}, s, {
                        value: void 0
                    }), i = ne({}, i, {
                        value: void 0
                    }), r = [];
                    break;
                case "textarea":
                    s = $l(e, s), i = $l(e, i), r = [];
                    break;
                default:
                    typeof s.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Hr);
            }
            Vl(n, i);
            var o;
            n = null;
            for(u in s)if (!i.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null) if (u === "style") {
                var l = s[u];
                for(o in l)l.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
            } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (rs.hasOwnProperty(u) ? r || (r = []) : (r = r || []).push(u, null));
            for(u in i){
                var a = i[u];
                if (l = s?.[u], i.hasOwnProperty(u) && a !== l && (a != null || l != null)) if (u === "style") if (l) {
                    for(o in l)!l.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
                    for(o in a)a.hasOwnProperty(o) && l[o] !== a[o] && (n || (n = {}), n[o] = a[o]);
                } else n || (r || (r = []), r.push(u, n)), n = a;
                else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (r = r || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (r = r || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (rs.hasOwnProperty(u) ? (a != null && u === "onScroll" && Q("scroll", e), r || l === a || (r = [])) : (r = r || []).push(u, a));
            }
            n && (r = r || []).push("style", n);
            var u = r;
            (t.updateQueue = u) && (t.flags |= 4);
        }
    };
    Pp = function(e, t, n, i) {
        n !== i && (t.flags |= 4);
    };
    function Di(e, t) {
        if (!J) switch(e.tailMode){
            case "hidden":
                t = e.tail;
                for(var n = null; t !== null;)t.alternate !== null && (n = t), t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for(var i = null; n !== null;)n.alternate !== null && (i = n), n = n.sibling;
                i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
        }
    }
    function xe(e) {
        var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
        if (t) for(var s = e.child; s !== null;)n |= s.lanes | s.childLanes, i |= s.subtreeFlags & 14680064, i |= s.flags & 14680064, s.return = e, s = s.sibling;
        else for(s = e.child; s !== null;)n |= s.lanes | s.childLanes, i |= s.subtreeFlags, i |= s.flags, s.return = e, s = s.sibling;
        return e.subtreeFlags |= i, e.childLanes = n, t;
    }
    function hv(e, t, n) {
        var i = t.pendingProps;
        switch(iu(t), t.tag){
            case 2:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return xe(t), null;
            case 1:
                return Ie(t.type) && Vr(), xe(t), null;
            case 3:
                return i = t.stateNode, fi(), Z(Le), Z(Se), hu(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ks(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, st !== null && (ka(st), st = null))), ma(e, t), xe(t), null;
            case 5:
                du(t);
                var s = bn(ys.current);
                if (n = t.type, e !== null && t.stateNode != null) Tp(e, t, n, i, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
                else {
                    if (!i) {
                        if (t.stateNode === null) throw Error(j(166));
                        return xe(t), null;
                    }
                    if (e = bn(_t.current), Ks(t)) {
                        i = t.stateNode, n = t.type;
                        var r = t.memoizedProps;
                        switch(i[vt] = t, i[gs] = r, e = (t.mode & 1) !== 0, n){
                            case "dialog":
                                Q("cancel", i), Q("close", i);
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                Q("load", i);
                                break;
                            case "video":
                            case "audio":
                                for(s = 0; s < $i.length; s++)Q($i[s], i);
                                break;
                            case "source":
                                Q("error", i);
                                break;
                            case "img":
                            case "image":
                            case "link":
                                Q("error", i), Q("load", i);
                                break;
                            case "details":
                                Q("toggle", i);
                                break;
                            case "input":
                                nc(i, r), Q("invalid", i);
                                break;
                            case "select":
                                i._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, Q("invalid", i);
                                break;
                            case "textarea":
                                sc(i, r), Q("invalid", i);
                        }
                        Vl(n, r), s = null;
                        for(var o in r)if (r.hasOwnProperty(o)) {
                            var l = r[o];
                            o === "children" ? typeof l == "string" ? i.textContent !== l && (r.suppressHydrationWarning !== !0 && Qs(i.textContent, l, e), s = [
                                "children",
                                l
                            ]) : typeof l == "number" && i.textContent !== "" + l && (r.suppressHydrationWarning !== !0 && Qs(i.textContent, l, e), s = [
                                "children",
                                "" + l
                            ]) : rs.hasOwnProperty(o) && l != null && o === "onScroll" && Q("scroll", i);
                        }
                        switch(n){
                            case "input":
                                $s(i), ic(i, r, !0);
                                break;
                            case "textarea":
                                $s(i), rc(i);
                                break;
                            case "select":
                            case "option":
                                break;
                            default:
                                typeof r.onClick == "function" && (i.onclick = Hr);
                        }
                        i = s, t.updateQueue = i, i !== null && (t.flags |= 4);
                    } else {
                        o = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = sf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = o.createElement(n, {
                            is: i.is
                        }) : (e = o.createElement(n), n === "select" && (o = e, i.multiple ? o.multiple = !0 : i.size && (o.size = i.size))) : e = o.createElementNS(e, n), e[vt] = t, e[gs] = i, Mp(e, t, !1, !1), t.stateNode = e;
                        e: {
                            switch(o = Wl(n, i), n){
                                case "dialog":
                                    Q("cancel", e), Q("close", e), s = i;
                                    break;
                                case "iframe":
                                case "object":
                                case "embed":
                                    Q("load", e), s = i;
                                    break;
                                case "video":
                                case "audio":
                                    for(s = 0; s < $i.length; s++)Q($i[s], e);
                                    s = i;
                                    break;
                                case "source":
                                    Q("error", e), s = i;
                                    break;
                                case "img":
                                case "image":
                                case "link":
                                    Q("error", e), Q("load", e), s = i;
                                    break;
                                case "details":
                                    Q("toggle", e), s = i;
                                    break;
                                case "input":
                                    nc(e, i), s = Fl(e, i), Q("invalid", e);
                                    break;
                                case "option":
                                    s = i;
                                    break;
                                case "select":
                                    e._wrapperState = {
                                        wasMultiple: !!i.multiple
                                    }, s = ne({}, i, {
                                        value: void 0
                                    }), Q("invalid", e);
                                    break;
                                case "textarea":
                                    sc(e, i), s = $l(e, i), Q("invalid", e);
                                    break;
                                default:
                                    s = i;
                            }
                            Vl(n, s), l = s;
                            for(r in l)if (l.hasOwnProperty(r)) {
                                var a = l[r];
                                r === "style" ? lf(e, a) : r === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && rf(e, a)) : r === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && os(e, a) : typeof a == "number" && os(e, "" + a) : r !== "suppressContentEditableWarning" && r !== "suppressHydrationWarning" && r !== "autoFocus" && (rs.hasOwnProperty(r) ? a != null && r === "onScroll" && Q("scroll", e) : a != null && Ha(e, r, a, o));
                            }
                            switch(n){
                                case "input":
                                    $s(e), ic(e, i, !1);
                                    break;
                                case "textarea":
                                    $s(e), rc(e);
                                    break;
                                case "option":
                                    i.value != null && e.setAttribute("value", "" + rn(i.value));
                                    break;
                                case "select":
                                    e.multiple = !!i.multiple, r = i.value, r != null ? ti(e, !!i.multiple, r, !1) : i.defaultValue != null && ti(e, !!i.multiple, i.defaultValue, !0);
                                    break;
                                default:
                                    typeof s.onClick == "function" && (e.onclick = Hr);
                            }
                            switch(n){
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    i = !!i.autoFocus;
                                    break e;
                                case "img":
                                    i = !0;
                                    break e;
                                default:
                                    i = !1;
                            }
                        }
                        i && (t.flags |= 4);
                    }
                    t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
                }
                return xe(t), null;
            case 6:
                if (e && t.stateNode != null) Pp(e, t, e.memoizedProps, i);
                else {
                    if (typeof i != "string" && t.stateNode === null) throw Error(j(166));
                    if (n = bn(ys.current), bn(_t.current), Ks(t)) {
                        if (i = t.stateNode, n = t.memoizedProps, i[vt] = t, (r = i.nodeValue !== n) && (e = $e, e !== null)) switch(e.tag){
                            case 3:
                                Qs(i.nodeValue, n, (e.mode & 1) !== 0);
                                break;
                            case 5:
                                e.memoizedProps.suppressHydrationWarning !== !0 && Qs(i.nodeValue, n, (e.mode & 1) !== 0);
                        }
                        r && (t.flags |= 4);
                    } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[vt] = t, t.stateNode = i;
                }
                return xe(t), null;
            case 13:
                if (Z(ee), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                    if (J && Be !== null && t.mode & 1 && !(t.flags & 128)) Gf(), di(), t.flags |= 98560, r = !1;
                    else if (r = Ks(t), i !== null && i.dehydrated !== null) {
                        if (e === null) {
                            if (!r) throw Error(j(318));
                            if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(j(317));
                            r[vt] = t;
                        } else di(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                        xe(t), r = !1;
                    } else st !== null && (ka(st), st = null), r = !0;
                    if (!r) return t.flags & 65536 ? t : null;
                }
                return t.flags & 128 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, t.mode & 1 && (e === null || ee.current & 1 ? ce === 0 && (ce = 3) : ku())), t.updateQueue !== null && (t.flags |= 4), xe(t), null);
            case 4:
                return fi(), ma(e, t), e === null && fs(t.stateNode.containerInfo), xe(t), null;
            case 10:
                return lu(t.type._context), xe(t), null;
            case 17:
                return Ie(t.type) && Vr(), xe(t), null;
            case 19:
                if (Z(ee), r = t.memoizedState, r === null) return xe(t), null;
                if (i = (t.flags & 128) !== 0, o = r.rendering, o === null) if (i) Di(r, !1);
                else {
                    if (ce !== 0 || e !== null && e.flags & 128) for(e = t.child; e !== null;){
                        if (o = Kr(e), o !== null) {
                            for(t.flags |= 128, Di(r, !1), i = o.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null;)r = n, e = i, r.flags &= 14680066, o = r.alternate, o === null ? (r.childLanes = 0, r.lanes = e, r.child = null, r.subtreeFlags = 0, r.memoizedProps = null, r.memoizedState = null, r.updateQueue = null, r.dependencies = null, r.stateNode = null) : (r.childLanes = o.childLanes, r.lanes = o.lanes, r.child = o.child, r.subtreeFlags = 0, r.deletions = null, r.memoizedProps = o.memoizedProps, r.memoizedState = o.memoizedState, r.updateQueue = o.updateQueue, r.type = o.type, e = o.dependencies, r.dependencies = e === null ? null : {
                                lanes: e.lanes,
                                firstContext: e.firstContext
                            }), n = n.sibling;
                            return Y(ee, ee.current & 1 | 2), t.child;
                        }
                        e = e.sibling;
                    }
                    r.tail !== null && re() > gi && (t.flags |= 128, i = !0, Di(r, !1), t.lanes = 4194304);
                }
                else {
                    if (!i) if (e = Kr(o), e !== null) {
                        if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Di(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !J) return xe(t), null;
                    } else 2 * re() - r.renderingStartTime > gi && n !== 1073741824 && (t.flags |= 128, i = !0, Di(r, !1), t.lanes = 4194304);
                    r.isBackwards ? (o.sibling = t.child, t.child = o) : (n = r.last, n !== null ? n.sibling = o : t.child = o, r.last = o);
                }
                return r.tail !== null ? (t = r.tail, r.rendering = t, r.tail = t.sibling, r.renderingStartTime = re(), t.sibling = null, n = ee.current, Y(ee, i ? n & 1 | 2 : n & 1), t) : (xe(t), null);
            case 22:
            case 23:
                return Su(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && t.mode & 1 ? Ae & 1073741824 && (xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : xe(t), null;
            case 24:
                return null;
            case 25:
                return null;
        }
        throw Error(j(156, t.tag));
    }
    function fv(e, t) {
        switch(iu(t), t.tag){
            case 1:
                return Ie(t.type) && Vr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 3:
                return fi(), Z(Le), Z(Se), hu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
            case 5:
                return du(t), null;
            case 13:
                if (Z(ee), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                    if (t.alternate === null) throw Error(j(340));
                    di();
                }
                return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 19:
                return Z(ee), null;
            case 4:
                return fi(), null;
            case 10:
                return lu(t.type._context), null;
            case 22:
            case 23:
                return Su(), null;
            case 24:
                return null;
            default:
                return null;
        }
    }
    var Js = !1, we = !1, pv = typeof WeakSet == "function" ? WeakSet : Set, P = null;
    function qn(e, t) {
        var n = e.ref;
        if (n !== null) if (typeof n == "function") try {
            n(null);
        } catch (i) {
            se(e, t, i);
        }
        else n.current = null;
    }
    function ya(e, t, n) {
        try {
            n();
        } catch (i) {
            se(e, t, i);
        }
    }
    var Gc = !1;
    function gv(e, t) {
        if (ea = Ar, e = Nf(), tu(e)) {
            if ("selectionStart" in e) var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
            else e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var i = n.getSelection && n.getSelection();
                if (i && i.rangeCount !== 0) {
                    n = i.anchorNode;
                    var s = i.anchorOffset, r = i.focusNode;
                    i = i.focusOffset;
                    try {
                        n.nodeType, r.nodeType;
                    } catch  {
                        n = null;
                        break e;
                    }
                    var o = 0, l = -1, a = -1, u = 0, c = 0, h = e, f = null;
                    t: for(;;){
                        for(var p; h !== n || s !== 0 && h.nodeType !== 3 || (l = o + s), h !== r || i !== 0 && h.nodeType !== 3 || (a = o + i), h.nodeType === 3 && (o += h.nodeValue.length), (p = h.firstChild) !== null;)f = h, h = p;
                        for(;;){
                            if (h === e) break t;
                            if (f === n && ++u === s && (l = o), f === r && ++c === i && (a = o), (p = h.nextSibling) !== null) break;
                            h = f, f = h.parentNode;
                        }
                        h = p;
                    }
                    n = l === -1 || a === -1 ? null : {
                        start: l,
                        end: a
                    };
                } else n = null;
            }
            n = n || {
                start: 0,
                end: 0
            };
        } else n = null;
        for(ta = {
            focusedElem: e,
            selectionRange: n
        }, Ar = !1, P = t; P !== null;)if (t = P, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, P = e;
        else for(; P !== null;){
            t = P;
            try {
                var y = t.alternate;
                if (t.flags & 1024) switch(t.tag){
                    case 0:
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if (y !== null) {
                            var m = y.memoizedProps, _ = y.memoizedState, v = t.stateNode, g = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : nt(t.type, m), _);
                            v.__reactInternalSnapshotBeforeUpdate = g;
                        }
                        break;
                    case 3:
                        var x = t.stateNode.containerInfo;
                        x.nodeType === 1 ? x.textContent = "" : x.nodeType === 9 && x.documentElement && x.removeChild(x.documentElement);
                        break;
                    case 5:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        throw Error(j(163));
                }
            } catch (b) {
                se(t, t.return, b);
            }
            if (e = t.sibling, e !== null) {
                e.return = t.return, P = e;
                break;
            }
            P = t.return;
        }
        return y = Gc, Gc = !1, y;
    }
    function Zi(e, t, n) {
        var i = t.updateQueue;
        if (i = i !== null ? i.lastEffect : null, i !== null) {
            var s = i = i.next;
            do {
                if ((s.tag & e) === e) {
                    var r = s.destroy;
                    s.destroy = void 0, r !== void 0 && ya(t, n, r);
                }
                s = s.next;
            }while (s !== i);
        }
    }
    function Co(e, t) {
        if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
            var n = t = t.next;
            do {
                if ((n.tag & e) === e) {
                    var i = n.create;
                    n.destroy = i();
                }
                n = n.next;
            }while (n !== t);
        }
    }
    function va(e) {
        var t = e.ref;
        if (t !== null) {
            var n = e.stateNode;
            switch(e.tag){
                case 5:
                    e = n;
                    break;
                default:
                    e = n;
            }
            typeof t == "function" ? t(e) : t.current = e;
        }
    }
    function Dp(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null, Dp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[vt], delete t[gs], delete t[sa], delete t[Zy], delete t[qy])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    function Rp(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4;
    }
    function Qc(e) {
        e: for(;;){
            for(; e.sibling === null;){
                if (e.return === null || Rp(e.return)) return null;
                e = e.return;
            }
            for(e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;){
                if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
                e.child.return = e, e = e.child;
            }
            if (!(e.flags & 2)) return e.stateNode;
        }
    }
    function xa(e, t, n) {
        var i = e.tag;
        if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Hr));
        else if (i !== 4 && (e = e.child, e !== null)) for(xa(e, t, n), e = e.sibling; e !== null;)xa(e, t, n), e = e.sibling;
    }
    function _a(e, t, n) {
        var i = e.tag;
        if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (i !== 4 && (e = e.child, e !== null)) for(_a(e, t, n), e = e.sibling; e !== null;)_a(e, t, n), e = e.sibling;
    }
    var ge = null, it = !1;
    function At(e, t, n) {
        for(n = n.child; n !== null;)zp(e, t, n), n = n.sibling;
    }
    function zp(e, t, n) {
        if (xt && typeof xt.onCommitFiberUnmount == "function") try {
            xt.onCommitFiberUnmount(yo, n);
        } catch  {}
        switch(n.tag){
            case 5:
                we || qn(n, t);
            case 6:
                var i = ge, s = it;
                ge = null, At(e, t, n), ge = i, it = s, ge !== null && (it ? (e = ge, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ge.removeChild(n.stateNode));
                break;
            case 18:
                ge !== null && (it ? (e = ge, n = n.stateNode, e.nodeType === 8 ? al(e.parentNode, n) : e.nodeType === 1 && al(e, n), cs(e)) : al(ge, n.stateNode));
                break;
            case 4:
                i = ge, s = it, ge = n.stateNode.containerInfo, it = !0, At(e, t, n), ge = i, it = s;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                if (!we && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
                    s = i = i.next;
                    do {
                        var r = s, o = r.destroy;
                        r = r.tag, o !== void 0 && (r & 2 || r & 4) && ya(n, t, o), s = s.next;
                    }while (s !== i);
                }
                At(e, t, n);
                break;
            case 1:
                if (!we && (qn(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
                    i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
                } catch (l) {
                    se(n, t, l);
                }
                At(e, t, n);
                break;
            case 21:
                At(e, t, n);
                break;
            case 22:
                n.mode & 1 ? (we = (i = we) || n.memoizedState !== null, At(e, t, n), we = i) : At(e, t, n);
                break;
            default:
                At(e, t, n);
        }
    }
    function Kc(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new pv), t.forEach(function(i) {
                var s = kv.bind(null, e, i);
                n.has(i) || (n.add(i), i.then(s, s));
            });
        }
    }
    function tt(e, t) {
        var n = t.deletions;
        if (n !== null) for(var i = 0; i < n.length; i++){
            var s = n[i];
            try {
                var r = e, o = t, l = o;
                e: for(; l !== null;){
                    switch(l.tag){
                        case 5:
                            ge = l.stateNode, it = !1;
                            break e;
                        case 3:
                            ge = l.stateNode.containerInfo, it = !0;
                            break e;
                        case 4:
                            ge = l.stateNode.containerInfo, it = !0;
                            break e;
                    }
                    l = l.return;
                }
                if (ge === null) throw Error(j(160));
                zp(r, o, s), ge = null, it = !1;
                var a = s.alternate;
                a !== null && (a.return = null), s.return = null;
            } catch (u) {
                se(s, t, u);
            }
        }
        if (t.subtreeFlags & 12854) for(t = t.child; t !== null;)Op(t, e), t = t.sibling;
    }
    function Op(e, t) {
        var n = e.alternate, i = e.flags;
        switch(e.tag){
            case 0:
            case 11:
            case 14:
            case 15:
                if (tt(t, e), ht(e), i & 4) {
                    try {
                        Zi(3, e, e.return), Co(3, e);
                    } catch (m) {
                        se(e, e.return, m);
                    }
                    try {
                        Zi(5, e, e.return);
                    } catch (m) {
                        se(e, e.return, m);
                    }
                }
                break;
            case 1:
                tt(t, e), ht(e), i & 512 && n !== null && qn(n, n.return);
                break;
            case 5:
                if (tt(t, e), ht(e), i & 512 && n !== null && qn(n, n.return), e.flags & 32) {
                    var s = e.stateNode;
                    try {
                        os(s, "");
                    } catch (m) {
                        se(e, e.return, m);
                    }
                }
                if (i & 4 && (s = e.stateNode, s != null)) {
                    var r = e.memoizedProps, o = n !== null ? n.memoizedProps : r, l = e.type, a = e.updateQueue;
                    if (e.updateQueue = null, a !== null) try {
                        l === "input" && r.type === "radio" && r.name != null && tf(s, r), Wl(l, o);
                        var u = Wl(l, r);
                        for(o = 0; o < a.length; o += 2){
                            var c = a[o], h = a[o + 1];
                            c === "style" ? lf(s, h) : c === "dangerouslySetInnerHTML" ? rf(s, h) : c === "children" ? os(s, h) : Ha(s, c, h, u);
                        }
                        switch(l){
                            case "input":
                                Al(s, r);
                                break;
                            case "textarea":
                                nf(s, r);
                                break;
                            case "select":
                                var f = s._wrapperState.wasMultiple;
                                s._wrapperState.wasMultiple = !!r.multiple;
                                var p = r.value;
                                p != null ? ti(s, !!r.multiple, p, !1) : f !== !!r.multiple && (r.defaultValue != null ? ti(s, !!r.multiple, r.defaultValue, !0) : ti(s, !!r.multiple, r.multiple ? [] : "", !1));
                        }
                        s[gs] = r;
                    } catch (m) {
                        se(e, e.return, m);
                    }
                }
                break;
            case 6:
                if (tt(t, e), ht(e), i & 4) {
                    if (e.stateNode === null) throw Error(j(162));
                    s = e.stateNode, r = e.memoizedProps;
                    try {
                        s.nodeValue = r;
                    } catch (m) {
                        se(e, e.return, m);
                    }
                }
                break;
            case 3:
                if (tt(t, e), ht(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
                    cs(t.containerInfo);
                } catch (m) {
                    se(e, e.return, m);
                }
                break;
            case 4:
                tt(t, e), ht(e);
                break;
            case 13:
                tt(t, e), ht(e), s = e.child, s.flags & 8192 && (r = s.memoizedState !== null, s.stateNode.isHidden = r, !r || s.alternate !== null && s.alternate.memoizedState !== null || (wu = re())), i & 4 && Kc(e);
                break;
            case 22:
                if (c = n !== null && n.memoizedState !== null, e.mode & 1 ? (we = (u = we) || c, tt(t, e), we = u) : tt(t, e), ht(e), i & 8192) {
                    if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !c && e.mode & 1) for(P = e, c = e.child; c !== null;){
                        for(h = P = c; P !== null;){
                            switch(f = P, p = f.child, f.tag){
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    Zi(4, f, f.return);
                                    break;
                                case 1:
                                    qn(f, f.return);
                                    var y = f.stateNode;
                                    if (typeof y.componentWillUnmount == "function") {
                                        i = f, n = f.return;
                                        try {
                                            t = i, y.props = t.memoizedProps, y.state = t.memoizedState, y.componentWillUnmount();
                                        } catch (m) {
                                            se(i, n, m);
                                        }
                                    }
                                    break;
                                case 5:
                                    qn(f, f.return);
                                    break;
                                case 22:
                                    if (f.memoizedState !== null) {
                                        qc(h);
                                        continue;
                                    }
                            }
                            p !== null ? (p.return = f, P = p) : qc(h);
                        }
                        c = c.sibling;
                    }
                    e: for(c = null, h = e;;){
                        if (h.tag === 5) {
                            if (c === null) {
                                c = h;
                                try {
                                    s = h.stateNode, u ? (r = s.style, typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none") : (l = h.stateNode, a = h.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = of("display", o));
                                } catch (m) {
                                    se(e, e.return, m);
                                }
                            }
                        } else if (h.tag === 6) {
                            if (c === null) try {
                                h.stateNode.nodeValue = u ? "" : h.memoizedProps;
                            } catch (m) {
                                se(e, e.return, m);
                            }
                        } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
                            h.child.return = h, h = h.child;
                            continue;
                        }
                        if (h === e) break e;
                        for(; h.sibling === null;){
                            if (h.return === null || h.return === e) break e;
                            c === h && (c = null), h = h.return;
                        }
                        c === h && (c = null), h.sibling.return = h.return, h = h.sibling;
                    }
                }
                break;
            case 19:
                tt(t, e), ht(e), i & 4 && Kc(e);
                break;
            case 21:
                break;
            default:
                tt(t, e), ht(e);
        }
    }
    function ht(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                e: {
                    for(var n = e.return; n !== null;){
                        if (Rp(n)) {
                            var i = n;
                            break e;
                        }
                        n = n.return;
                    }
                    throw Error(j(160));
                }
                switch(i.tag){
                    case 5:
                        var s = i.stateNode;
                        i.flags & 32 && (os(s, ""), i.flags &= -33);
                        var r = Qc(e);
                        _a(e, r, s);
                        break;
                    case 3:
                    case 4:
                        var o = i.stateNode.containerInfo, l = Qc(e);
                        xa(e, l, o);
                        break;
                    default:
                        throw Error(j(161));
                }
            } catch (a) {
                se(e, e.return, a);
            }
            e.flags &= -3;
        }
        t & 4096 && (e.flags &= -4097);
    }
    function mv(e, t, n) {
        P = e, Np(e);
    }
    function Np(e, t, n) {
        for(var i = (e.mode & 1) !== 0; P !== null;){
            var s = P, r = s.child;
            if (s.tag === 22 && i) {
                var o = s.memoizedState !== null || Js;
                if (!o) {
                    var l = s.alternate, a = l !== null && l.memoizedState !== null || we;
                    l = Js;
                    var u = we;
                    if (Js = o, (we = a) && !u) for(P = s; P !== null;)o = P, a = o.child, o.tag === 22 && o.memoizedState !== null ? Jc(s) : a !== null ? (a.return = o, P = a) : Jc(s);
                    for(; r !== null;)P = r, Np(r), r = r.sibling;
                    P = s, Js = l, we = u;
                }
                Zc(e);
            } else s.subtreeFlags & 8772 && r !== null ? (r.return = s, P = r) : Zc(e);
        }
    }
    function Zc(e) {
        for(; P !== null;){
            var t = P;
            if (t.flags & 8772) {
                var n = t.alternate;
                try {
                    if (t.flags & 8772) switch(t.tag){
                        case 0:
                        case 11:
                        case 15:
                            we || Co(5, t);
                            break;
                        case 1:
                            var i = t.stateNode;
                            if (t.flags & 4 && !we) if (n === null) i.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : nt(t.type, n.memoizedProps);
                                i.componentDidUpdate(s, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
                            }
                            var r = t.updateQueue;
                            r !== null && Nc(t, r, i);
                            break;
                        case 3:
                            var o = t.updateQueue;
                            if (o !== null) {
                                if (n = null, t.child !== null) switch(t.child.tag){
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode;
                                }
                                Nc(t, o, n);
                            }
                            break;
                        case 5:
                            var l = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = l;
                                var a = t.memoizedProps;
                                switch(t.type){
                                    case "button":
                                    case "input":
                                    case "select":
                                    case "textarea":
                                        a.autoFocus && n.focus();
                                        break;
                                    case "img":
                                        a.src && (n.src = a.src);
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var u = t.alternate;
                                if (u !== null) {
                                    var c = u.memoizedState;
                                    if (c !== null) {
                                        var h = c.dehydrated;
                                        h !== null && cs(h);
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(j(163));
                    }
                    we || t.flags & 512 && va(t);
                } catch (f) {
                    se(t, t.return, f);
                }
            }
            if (t === e) {
                P = null;
                break;
            }
            if (n = t.sibling, n !== null) {
                n.return = t.return, P = n;
                break;
            }
            P = t.return;
        }
    }
    function qc(e) {
        for(; P !== null;){
            var t = P;
            if (t === e) {
                P = null;
                break;
            }
            var n = t.sibling;
            if (n !== null) {
                n.return = t.return, P = n;
                break;
            }
            P = t.return;
        }
    }
    function Jc(e) {
        for(; P !== null;){
            var t = P;
            try {
                switch(t.tag){
                    case 0:
                    case 11:
                    case 15:
                        var n = t.return;
                        try {
                            Co(4, t);
                        } catch (a) {
                            se(t, n, a);
                        }
                        break;
                    case 1:
                        var i = t.stateNode;
                        if (typeof i.componentDidMount == "function") {
                            var s = t.return;
                            try {
                                i.componentDidMount();
                            } catch (a) {
                                se(t, s, a);
                            }
                        }
                        var r = t.return;
                        try {
                            va(t);
                        } catch (a) {
                            se(t, r, a);
                        }
                        break;
                    case 5:
                        var o = t.return;
                        try {
                            va(t);
                        } catch (a) {
                            se(t, o, a);
                        }
                }
            } catch (a) {
                se(t, t.return, a);
            }
            if (t === e) {
                P = null;
                break;
            }
            var l = t.sibling;
            if (l !== null) {
                l.return = t.return, P = l;
                break;
            }
            P = t.return;
        }
    }
    var yv = Math.ceil, Jr = Ft.ReactCurrentDispatcher, xu = Ft.ReactCurrentOwner, Ze = Ft.ReactCurrentBatchConfig, B = 0, he = null, le = null, me = 0, Ae = 0, Jn = un(0), ce = 0, ws = null, Rn = 0, jo = 0, _u = 0, qi = null, ze = null, wu = 0, gi = 1 / 0, Ct = null, eo = !1, wa = null, en = null, er = !1, Yt = null, to = 0, Ji = 0, ba = null, jr = -1, Er = 0;
    function Te() {
        return B & 6 ? re() : jr !== -1 ? jr : jr = re();
    }
    function tn(e) {
        return e.mode & 1 ? B & 2 && me !== 0 ? me & -me : ev.transition !== null ? (Er === 0 && (Er = xf()), Er) : (e = V, e !== 0 || (e = window.event, e = e === void 0 ? 16 : jf(e.type)), e) : 1;
    }
    function at(e, t, n, i) {
        if (50 < Ji) throw Ji = 0, ba = null, Error(j(185));
        Rs(e, n, i), (!(B & 2) || e !== he) && (e === he && (!(B & 2) && (jo |= n), ce === 4 && Vt(e, me)), Fe(e, i), n === 1 && B === 0 && !(t.mode & 1) && (gi = re() + 500, bo && cn()));
    }
    function Fe(e, t) {
        var n = e.callbackNode;
        ey(e, t);
        var i = Fr(e, e === he ? me : 0);
        if (i === 0) n !== null && ac(n), e.callbackNode = null, e.callbackPriority = 0;
        else if (t = i & -i, e.callbackPriority !== t) {
            if (n != null && ac(n), t === 1) e.tag === 0 ? Jy(ed.bind(null, e)) : Uf(ed.bind(null, e)), Qy(function() {
                !(B & 6) && cn();
            }), n = null;
            else {
                switch(_f(i)){
                    case 1:
                        n = Xa;
                        break;
                    case 4:
                        n = yf;
                        break;
                    case 16:
                        n = Ir;
                        break;
                    case 536870912:
                        n = vf;
                        break;
                    default:
                        n = Ir;
                }
                n = Vp(n, Lp.bind(null, e));
            }
            e.callbackPriority = t, e.callbackNode = n;
        }
    }
    function Lp(e, t) {
        if (jr = -1, Er = 0, B & 6) throw Error(j(327));
        var n = e.callbackNode;
        if (oi() && e.callbackNode !== n) return null;
        var i = Fr(e, e === he ? me : 0);
        if (i === 0) return null;
        if (i & 30 || i & e.expiredLanes || t) t = no(e, i);
        else {
            t = i;
            var s = B;
            B |= 2;
            var r = Fp();
            (he !== e || me !== t) && (Ct = null, gi = re() + 500, jn(e, t));
            do try {
                _v();
                break;
            } catch (l) {
                Ip(e, l);
            }
            while (!0);
            ou(), Jr.current = r, B = s, le !== null ? t = 0 : (he = null, me = 0, t = ce);
        }
        if (t !== 0) {
            if (t === 2 && (s = Ql(e), s !== 0 && (i = s, t = Sa(e, s))), t === 1) throw n = ws, jn(e, 0), Vt(e, i), Fe(e, re()), n;
            if (t === 6) Vt(e, i);
            else {
                if (s = e.current.alternate, !(i & 30) && !vv(s) && (t = no(e, i), t === 2 && (r = Ql(e), r !== 0 && (i = r, t = Sa(e, r))), t === 1)) throw n = ws, jn(e, 0), Vt(e, i), Fe(e, re()), n;
                switch(e.finishedWork = s, e.finishedLanes = i, t){
                    case 0:
                    case 1:
                        throw Error(j(345));
                    case 2:
                        gn(e, ze, Ct);
                        break;
                    case 3:
                        if (Vt(e, i), (i & 130023424) === i && (t = wu + 500 - re(), 10 < t)) {
                            if (Fr(e, 0) !== 0) break;
                            if (s = e.suspendedLanes, (s & i) !== i) {
                                Te(), e.pingedLanes |= e.suspendedLanes & s;
                                break;
                            }
                            e.timeoutHandle = ia(gn.bind(null, e, ze, Ct), t);
                            break;
                        }
                        gn(e, ze, Ct);
                        break;
                    case 4:
                        if (Vt(e, i), (i & 4194240) === i) break;
                        for(t = e.eventTimes, s = -1; 0 < i;){
                            var o = 31 - lt(i);
                            r = 1 << o, o = t[o], o > s && (s = o), i &= ~r;
                        }
                        if (i = s, i = re() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * yv(i / 1960)) - i, 10 < i) {
                            e.timeoutHandle = ia(gn.bind(null, e, ze, Ct), i);
                            break;
                        }
                        gn(e, ze, Ct);
                        break;
                    case 5:
                        gn(e, ze, Ct);
                        break;
                    default:
                        throw Error(j(329));
                }
            }
        }
        return Fe(e, re()), e.callbackNode === n ? Lp.bind(null, e) : null;
    }
    function Sa(e, t) {
        var n = qi;
        return e.current.memoizedState.isDehydrated && (jn(e, t).flags |= 256), e = no(e, t), e !== 2 && (t = ze, ze = n, t !== null && ka(t)), e;
    }
    function ka(e) {
        ze === null ? ze = e : ze.push.apply(ze, e);
    }
    function vv(e) {
        for(var t = e;;){
            if (t.flags & 16384) {
                var n = t.updateQueue;
                if (n !== null && (n = n.stores, n !== null)) for(var i = 0; i < n.length; i++){
                    var s = n[i], r = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!ct(r(), s)) return !1;
                    } catch  {
                        return !1;
                    }
                }
            }
            if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
            else {
                if (t === e) break;
                for(; t.sibling === null;){
                    if (t.return === null || t.return === e) return !0;
                    t = t.return;
                }
                t.sibling.return = t.return, t = t.sibling;
            }
        }
        return !0;
    }
    function Vt(e, t) {
        for(t &= ~_u, t &= ~jo, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;){
            var n = 31 - lt(t), i = 1 << n;
            e[n] = -1, t &= ~i;
        }
    }
    function ed(e) {
        if (B & 6) throw Error(j(327));
        oi();
        var t = Fr(e, 0);
        if (!(t & 1)) return Fe(e, re()), null;
        var n = no(e, t);
        if (e.tag !== 0 && n === 2) {
            var i = Ql(e);
            i !== 0 && (t = i, n = Sa(e, i));
        }
        if (n === 1) throw n = ws, jn(e, 0), Vt(e, t), Fe(e, re()), n;
        if (n === 6) throw Error(j(345));
        return e.finishedWork = e.current.alternate, e.finishedLanes = t, gn(e, ze, Ct), Fe(e, re()), null;
    }
    function bu(e, t) {
        var n = B;
        B |= 1;
        try {
            return e(t);
        } finally{
            B = n, B === 0 && (gi = re() + 500, bo && cn());
        }
    }
    function zn(e) {
        Yt !== null && Yt.tag === 0 && !(B & 6) && oi();
        var t = B;
        B |= 1;
        var n = Ze.transition, i = V;
        try {
            if (Ze.transition = null, V = 1, e) return e();
        } finally{
            V = i, Ze.transition = n, B = t, !(B & 6) && cn();
        }
    }
    function Su() {
        Ae = Jn.current, Z(Jn);
    }
    function jn(e, t) {
        e.finishedWork = null, e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1, Gy(n)), le !== null) for(n = le.return; n !== null;){
            var i = n;
            switch(iu(i), i.tag){
                case 1:
                    i = i.type.childContextTypes, i != null && Vr();
                    break;
                case 3:
                    fi(), Z(Le), Z(Se), hu();
                    break;
                case 5:
                    du(i);
                    break;
                case 4:
                    fi();
                    break;
                case 13:
                    Z(ee);
                    break;
                case 19:
                    Z(ee);
                    break;
                case 10:
                    lu(i.type._context);
                    break;
                case 22:
                case 23:
                    Su();
            }
            n = n.return;
        }
        if (he = e, le = e = nn(e.current, null), me = Ae = t, ce = 0, ws = null, _u = jo = Rn = 0, ze = qi = null, wn !== null) {
            for(t = 0; t < wn.length; t++)if (n = wn[t], i = n.interleaved, i !== null) {
                n.interleaved = null;
                var s = i.next, r = n.pending;
                if (r !== null) {
                    var o = r.next;
                    r.next = s, i.next = o;
                }
                n.pending = i;
            }
            wn = null;
        }
        return e;
    }
    function Ip(e, t) {
        do {
            var n = le;
            try {
                if (ou(), Sr.current = qr, Zr) {
                    for(var i = te.memoizedState; i !== null;){
                        var s = i.queue;
                        s !== null && (s.pending = null), i = i.next;
                    }
                    Zr = !1;
                }
                if (Dn = 0, de = ae = te = null, Ki = !1, vs = 0, xu.current = null, n === null || n.return === null) {
                    ce = 1, ws = t, le = null;
                    break;
                }
                e: {
                    var r = e, o = n.return, l = n, a = t;
                    if (t = me, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
                        var u = a, c = l, h = c.tag;
                        if (!(c.mode & 1) && (h === 0 || h === 11 || h === 15)) {
                            var f = c.alternate;
                            f ? (c.updateQueue = f.updateQueue, c.memoizedState = f.memoizedState, c.lanes = f.lanes) : (c.updateQueue = null, c.memoizedState = null);
                        }
                        var p = $c(o);
                        if (p !== null) {
                            p.flags &= -257, Hc(p, o, l, r, t), p.mode & 1 && Bc(r, u, t), t = p, a = u;
                            var y = t.updateQueue;
                            if (y === null) {
                                var m = new Set;
                                m.add(a), t.updateQueue = m;
                            } else y.add(a);
                            break e;
                        } else {
                            if (!(t & 1)) {
                                Bc(r, u, t), ku();
                                break e;
                            }
                            a = Error(j(426));
                        }
                    } else if (J && l.mode & 1) {
                        var _ = $c(o);
                        if (_ !== null) {
                            !(_.flags & 65536) && (_.flags |= 256), Hc(_, o, l, r, t), su(pi(a, l));
                            break e;
                        }
                    }
                    r = a = pi(a, l), ce !== 4 && (ce = 2), qi === null ? qi = [
                        r
                    ] : qi.push(r), r = o;
                    do {
                        switch(r.tag){
                            case 3:
                                r.flags |= 65536, t &= -t, r.lanes |= t;
                                var v = _p(r, a, t);
                                Oc(r, v);
                                break e;
                            case 1:
                                l = a;
                                var g = r.type, x = r.stateNode;
                                if (!(r.flags & 128) && (typeof g.getDerivedStateFromError == "function" || x !== null && typeof x.componentDidCatch == "function" && (en === null || !en.has(x)))) {
                                    r.flags |= 65536, t &= -t, r.lanes |= t;
                                    var b = wp(r, l, t);
                                    Oc(r, b);
                                    break e;
                                }
                        }
                        r = r.return;
                    }while (r !== null);
                }
                Bp(n);
            } catch (w) {
                t = w, le === n && n !== null && (le = n = n.return);
                continue;
            }
            break;
        }while (!0);
    }
    function Fp() {
        var e = Jr.current;
        return Jr.current = qr, e === null ? qr : e;
    }
    function ku() {
        (ce === 0 || ce === 3 || ce === 2) && (ce = 4), he === null || !(Rn & 268435455) && !(jo & 268435455) || Vt(he, me);
    }
    function no(e, t) {
        var n = B;
        B |= 2;
        var i = Fp();
        (he !== e || me !== t) && (Ct = null, jn(e, t));
        do try {
            xv();
            break;
        } catch (s) {
            Ip(e, s);
        }
        while (!0);
        if (ou(), B = n, Jr.current = i, le !== null) throw Error(j(261));
        return he = null, me = 0, ce;
    }
    function xv() {
        for(; le !== null;)Ap(le);
    }
    function _v() {
        for(; le !== null && !Um();)Ap(le);
    }
    function Ap(e) {
        var t = Hp(e.alternate, e, Ae);
        e.memoizedProps = e.pendingProps, t === null ? Bp(e) : le = t, xu.current = null;
    }
    function Bp(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return, t.flags & 32768) {
                if (n = fv(n, t), n !== null) {
                    n.flags &= 32767, le = n;
                    return;
                }
                if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
                else {
                    ce = 6, le = null;
                    return;
                }
            } else if (n = hv(n, t, Ae), n !== null) {
                le = n;
                return;
            }
            if (t = t.sibling, t !== null) {
                le = t;
                return;
            }
            le = t = e;
        }while (t !== null);
        ce === 0 && (ce = 5);
    }
    function gn(e, t, n) {
        var i = V, s = Ze.transition;
        try {
            Ze.transition = null, V = 1, wv(e, t, n, i);
        } finally{
            Ze.transition = s, V = i;
        }
        return null;
    }
    function wv(e, t, n, i) {
        do oi();
        while (Yt !== null);
        if (B & 6) throw Error(j(327));
        n = e.finishedWork;
        var s = e.finishedLanes;
        if (n === null) return null;
        if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(j(177));
        e.callbackNode = null, e.callbackPriority = 0;
        var r = n.lanes | n.childLanes;
        if (ty(e, r), e === he && (le = he = null, me = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || er || (er = !0, Vp(Ir, function() {
            return oi(), null;
        })), r = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || r) {
            r = Ze.transition, Ze.transition = null;
            var o = V;
            V = 1;
            var l = B;
            B |= 4, xu.current = null, gv(e, n), Op(n, e), $y(ta), Ar = !!ea, ta = ea = null, e.current = n, mv(n), Ym(), B = l, V = o, Ze.transition = r;
        } else e.current = n;
        if (er && (er = !1, Yt = e, to = s), r = e.pendingLanes, r === 0 && (en = null), Qm(n.stateNode), Fe(e, re()), t !== null) for(i = e.onRecoverableError, n = 0; n < t.length; n++)s = t[n], i(s.value, {
            componentStack: s.stack,
            digest: s.digest
        });
        if (eo) throw eo = !1, e = wa, wa = null, e;
        return to & 1 && e.tag !== 0 && oi(), r = e.pendingLanes, r & 1 ? e === ba ? Ji++ : (Ji = 0, ba = e) : Ji = 0, cn(), null;
    }
    function oi() {
        if (Yt !== null) {
            var e = _f(to), t = Ze.transition, n = V;
            try {
                if (Ze.transition = null, V = 16 > e ? 16 : e, Yt === null) var i = !1;
                else {
                    if (e = Yt, Yt = null, to = 0, B & 6) throw Error(j(331));
                    var s = B;
                    for(B |= 4, P = e.current; P !== null;){
                        var r = P, o = r.child;
                        if (P.flags & 16) {
                            var l = r.deletions;
                            if (l !== null) {
                                for(var a = 0; a < l.length; a++){
                                    var u = l[a];
                                    for(P = u; P !== null;){
                                        var c = P;
                                        switch(c.tag){
                                            case 0:
                                            case 11:
                                            case 15:
                                                Zi(8, c, r);
                                        }
                                        var h = c.child;
                                        if (h !== null) h.return = c, P = h;
                                        else for(; P !== null;){
                                            c = P;
                                            var f = c.sibling, p = c.return;
                                            if (Dp(c), c === u) {
                                                P = null;
                                                break;
                                            }
                                            if (f !== null) {
                                                f.return = p, P = f;
                                                break;
                                            }
                                            P = p;
                                        }
                                    }
                                }
                                var y = r.alternate;
                                if (y !== null) {
                                    var m = y.child;
                                    if (m !== null) {
                                        y.child = null;
                                        do {
                                            var _ = m.sibling;
                                            m.sibling = null, m = _;
                                        }while (m !== null);
                                    }
                                }
                                P = r;
                            }
                        }
                        if (r.subtreeFlags & 2064 && o !== null) o.return = r, P = o;
                        else e: for(; P !== null;){
                            if (r = P, r.flags & 2048) switch(r.tag){
                                case 0:
                                case 11:
                                case 15:
                                    Zi(9, r, r.return);
                            }
                            var v = r.sibling;
                            if (v !== null) {
                                v.return = r.return, P = v;
                                break e;
                            }
                            P = r.return;
                        }
                    }
                    var g = e.current;
                    for(P = g; P !== null;){
                        o = P;
                        var x = o.child;
                        if (o.subtreeFlags & 2064 && x !== null) x.return = o, P = x;
                        else e: for(o = g; P !== null;){
                            if (l = P, l.flags & 2048) try {
                                switch(l.tag){
                                    case 0:
                                    case 11:
                                    case 15:
                                        Co(9, l);
                                }
                            } catch (w) {
                                se(l, l.return, w);
                            }
                            if (l === o) {
                                P = null;
                                break e;
                            }
                            var b = l.sibling;
                            if (b !== null) {
                                b.return = l.return, P = b;
                                break e;
                            }
                            P = l.return;
                        }
                    }
                    if (B = s, cn(), xt && typeof xt.onPostCommitFiberRoot == "function") try {
                        xt.onPostCommitFiberRoot(yo, e);
                    } catch  {}
                    i = !0;
                }
                return i;
            } finally{
                V = n, Ze.transition = t;
            }
        }
        return !1;
    }
    function td(e, t, n) {
        t = pi(n, t), t = _p(e, t, 1), e = Jt(e, t, 1), t = Te(), e !== null && (Rs(e, 1, t), Fe(e, t));
    }
    function se(e, t, n) {
        if (e.tag === 3) td(e, e, n);
        else for(; t !== null;){
            if (t.tag === 3) {
                td(t, e, n);
                break;
            } else if (t.tag === 1) {
                var i = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (en === null || !en.has(i))) {
                    e = pi(n, e), e = wp(t, e, 1), t = Jt(t, e, 1), e = Te(), t !== null && (Rs(t, 1, e), Fe(t, e));
                    break;
                }
            }
            t = t.return;
        }
    }
    function bv(e, t, n) {
        var i = e.pingCache;
        i !== null && i.delete(t), t = Te(), e.pingedLanes |= e.suspendedLanes & n, he === e && (me & n) === n && (ce === 4 || ce === 3 && (me & 130023424) === me && 500 > re() - wu ? jn(e, 0) : _u |= n), Fe(e, t);
    }
    function $p(e, t) {
        t === 0 && (e.mode & 1 ? (t = Ws, Ws <<= 1, !(Ws & 130023424) && (Ws = 4194304)) : t = 1);
        var n = Te();
        e = Nt(e, t), e !== null && (Rs(e, t, n), Fe(e, n));
    }
    function Sv(e) {
        var t = e.memoizedState, n = 0;
        t !== null && (n = t.retryLane), $p(e, n);
    }
    function kv(e, t) {
        var n = 0;
        switch(e.tag){
            case 13:
                var i = e.stateNode, s = e.memoizedState;
                s !== null && (n = s.retryLane);
                break;
            case 19:
                i = e.stateNode;
                break;
            default:
                throw Error(j(314));
        }
        i !== null && i.delete(t), $p(e, n);
    }
    var Hp;
    Hp = function(e, t, n) {
        if (e !== null) if (e.memoizedProps !== t.pendingProps || Le.current) Ne = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return Ne = !1, dv(e, t, n);
            Ne = !!(e.flags & 131072);
        }
        else Ne = !1, J && t.flags & 1048576 && Yf(t, Yr, t.index);
        switch(t.lanes = 0, t.tag){
            case 2:
                var i = t.type;
                Cr(e, t), e = t.pendingProps;
                var s = ci(t, Se.current);
                ri(t, n), s = pu(null, t, i, e, s, n);
                var r = gu();
                return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ie(i) ? (r = !0, Wr(t)) : r = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, uu(t), s.updater = ko, t.stateNode = s, s._reactInternals = t, ca(t, i, e, n), t = fa(null, t, i, !0, r, n)) : (t.tag = 0, J && r && nu(t), Me(null, t, s, n), t = t.child), t;
            case 16:
                i = t.elementType;
                e: {
                    switch(Cr(e, t), e = t.pendingProps, s = i._init, i = s(i._payload), t.type = i, s = t.tag = jv(i), e = nt(i, e), s){
                        case 0:
                            t = ha(null, t, i, e, n);
                            break e;
                        case 1:
                            t = Uc(null, t, i, e, n);
                            break e;
                        case 11:
                            t = Vc(null, t, i, e, n);
                            break e;
                        case 14:
                            t = Wc(null, t, i, nt(i.type, e), n);
                            break e;
                    }
                    throw Error(j(306, i, ""));
                }
                return t;
            case 0:
                return i = t.type, s = t.pendingProps, s = t.elementType === i ? s : nt(i, s), ha(e, t, i, s, n);
            case 1:
                return i = t.type, s = t.pendingProps, s = t.elementType === i ? s : nt(i, s), Uc(e, t, i, s, n);
            case 3:
                e: {
                    if (Cp(t), e === null) throw Error(j(387));
                    i = t.pendingProps, r = t.memoizedState, s = r.element, qf(e, t), Qr(t, i, null, n);
                    var o = t.memoizedState;
                    if (i = o.element, r.isDehydrated) if (r = {
                        element: i,
                        isDehydrated: !1,
                        cache: o.cache,
                        pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                        transitions: o.transitions
                    }, t.updateQueue.baseState = r, t.memoizedState = r, t.flags & 256) {
                        s = pi(Error(j(423)), t), t = Yc(e, t, i, n, s);
                        break e;
                    } else if (i !== s) {
                        s = pi(Error(j(424)), t), t = Yc(e, t, i, n, s);
                        break e;
                    } else for(Be = qt(t.stateNode.containerInfo.firstChild), $e = t, J = !0, st = null, n = Kf(t, null, i, n), t.child = n; n;)n.flags = n.flags & -3 | 4096, n = n.sibling;
                    else {
                        if (di(), i === s) {
                            t = Lt(e, t, n);
                            break e;
                        }
                        Me(e, t, i, n);
                    }
                    t = t.child;
                }
                return t;
            case 5:
                return Jf(t), e === null && la(t), i = t.type, s = t.pendingProps, r = e !== null ? e.memoizedProps : null, o = s.children, na(i, s) ? o = null : r !== null && na(i, r) && (t.flags |= 32), kp(e, t), Me(e, t, o, n), t.child;
            case 6:
                return e === null && la(t), null;
            case 13:
                return jp(e, t, n);
            case 4:
                return cu(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = hi(t, null, i, n) : Me(e, t, i, n), t.child;
            case 11:
                return i = t.type, s = t.pendingProps, s = t.elementType === i ? s : nt(i, s), Vc(e, t, i, s, n);
            case 7:
                return Me(e, t, t.pendingProps, n), t.child;
            case 8:
                return Me(e, t, t.pendingProps.children, n), t.child;
            case 12:
                return Me(e, t, t.pendingProps.children, n), t.child;
            case 10:
                e: {
                    if (i = t.type._context, s = t.pendingProps, r = t.memoizedProps, o = s.value, Y(Xr, i._currentValue), i._currentValue = o, r !== null) if (ct(r.value, o)) {
                        if (r.children === s.children && !Le.current) {
                            t = Lt(e, t, n);
                            break e;
                        }
                    } else for(r = t.child, r !== null && (r.return = t); r !== null;){
                        var l = r.dependencies;
                        if (l !== null) {
                            o = r.child;
                            for(var a = l.firstContext; a !== null;){
                                if (a.context === i) {
                                    if (r.tag === 1) {
                                        a = Rt(-1, n & -n), a.tag = 2;
                                        var u = r.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? a.next = a : (a.next = c.next, c.next = a), u.pending = a;
                                        }
                                    }
                                    r.lanes |= n, a = r.alternate, a !== null && (a.lanes |= n), aa(r.return, n, t), l.lanes |= n;
                                    break;
                                }
                                a = a.next;
                            }
                        } else if (r.tag === 10) o = r.type === t.type ? null : r.child;
                        else if (r.tag === 18) {
                            if (o = r.return, o === null) throw Error(j(341));
                            o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), aa(o, n, t), o = r.sibling;
                        } else o = r.child;
                        if (o !== null) o.return = r;
                        else for(o = r; o !== null;){
                            if (o === t) {
                                o = null;
                                break;
                            }
                            if (r = o.sibling, r !== null) {
                                r.return = o.return, o = r;
                                break;
                            }
                            o = o.return;
                        }
                        r = o;
                    }
                    Me(e, t, s.children, n), t = t.child;
                }
                return t;
            case 9:
                return s = t.type, i = t.pendingProps.children, ri(t, n), s = qe(s), i = i(s), t.flags |= 1, Me(e, t, i, n), t.child;
            case 14:
                return i = t.type, s = nt(i, t.pendingProps), s = nt(i.type, s), Wc(e, t, i, s, n);
            case 15:
                return bp(e, t, t.type, t.pendingProps, n);
            case 17:
                return i = t.type, s = t.pendingProps, s = t.elementType === i ? s : nt(i, s), Cr(e, t), t.tag = 1, Ie(i) ? (e = !0, Wr(t)) : e = !1, ri(t, n), xp(t, i, s), ca(t, i, s, n), fa(null, t, i, !0, e, n);
            case 19:
                return Ep(e, t, n);
            case 22:
                return Sp(e, t, n);
        }
        throw Error(j(156, t.tag));
    };
    function Vp(e, t) {
        return mf(e, t);
    }
    function Cv(e, t, n, i) {
        this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function Ge(e, t, n, i) {
        return new Cv(e, t, n, i);
    }
    function Cu(e) {
        return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function jv(e) {
        if (typeof e == "function") return Cu(e) ? 1 : 0;
        if (e != null) {
            if (e = e.$$typeof, e === Wa) return 11;
            if (e === Ua) return 14;
        }
        return 2;
    }
    function nn(e, t) {
        var n = e.alternate;
        return n === null ? (n = Ge(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
    }
    function Mr(e, t, n, i, s, r) {
        var o = 2;
        if (i = e, typeof e == "function") Cu(e) && (o = 1);
        else if (typeof e == "string") o = 5;
        else e: switch(e){
            case Vn:
                return En(n.children, s, r, t);
            case Va:
                o = 8, s |= 8;
                break;
            case Ol:
                return e = Ge(12, n, t, s | 2), e.elementType = Ol, e.lanes = r, e;
            case Nl:
                return e = Ge(13, n, t, s), e.elementType = Nl, e.lanes = r, e;
            case Ll:
                return e = Ge(19, n, t, s), e.elementType = Ll, e.lanes = r, e;
            case qh:
                return Eo(n, s, r, t);
            default:
                if (typeof e == "object" && e !== null) switch(e.$$typeof){
                    case Kh:
                        o = 10;
                        break e;
                    case Zh:
                        o = 9;
                        break e;
                    case Wa:
                        o = 11;
                        break e;
                    case Ua:
                        o = 14;
                        break e;
                    case Bt:
                        o = 16, i = null;
                        break e;
                }
                throw Error(j(130, e == null ? e : typeof e, ""));
        }
        return t = Ge(o, n, t, s), t.elementType = e, t.type = i, t.lanes = r, t;
    }
    function En(e, t, n, i) {
        return e = Ge(7, e, i, t), e.lanes = n, e;
    }
    function Eo(e, t, n, i) {
        return e = Ge(22, e, i, t), e.elementType = qh, e.lanes = n, e.stateNode = {
            isHidden: !1
        }, e;
    }
    function ml(e, t, n) {
        return e = Ge(6, e, null, t), e.lanes = n, e;
    }
    function yl(e, t, n) {
        return t = Ge(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        }, t;
    }
    function Ev(e, t, n, i, s) {
        this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Zo(0), this.expirationTimes = Zo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Zo(0), this.identifierPrefix = i, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null;
    }
    function ju(e, t, n, i, s, r, o, l, a) {
        return e = new Ev(e, t, n, l, a), t === 1 ? (t = 1, r === !0 && (t |= 8)) : t = 0, r = Ge(3, null, null, t), e.current = r, r.stateNode = e, r.memoizedState = {
            element: i,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        }, uu(r), e;
    }
    function Mv(e, t, n) {
        var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: Hn,
            key: i == null ? null : "" + i,
            children: e,
            containerInfo: t,
            implementation: n
        };
    }
    function Wp(e) {
        if (!e) return on;
        e = e._reactInternals;
        e: {
            if (Ln(e) !== e || e.tag !== 1) throw Error(j(170));
            var t = e;
            do {
                switch(t.tag){
                    case 3:
                        t = t.stateNode.context;
                        break e;
                    case 1:
                        if (Ie(t.type)) {
                            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                            break e;
                        }
                }
                t = t.return;
            }while (t !== null);
            throw Error(j(171));
        }
        if (e.tag === 1) {
            var n = e.type;
            if (Ie(n)) return Wf(e, n, t);
        }
        return t;
    }
    function Up(e, t, n, i, s, r, o, l, a) {
        return e = ju(n, i, !0, e, s, r, o, l, a), e.context = Wp(null), n = e.current, i = Te(), s = tn(n), r = Rt(i, s), r.callback = t ?? null, Jt(n, r, s), e.current.lanes = s, Rs(e, s, i), Fe(e, i), e;
    }
    function Mo(e, t, n, i) {
        var s = t.current, r = Te(), o = tn(s);
        return n = Wp(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rt(r, o), t.payload = {
            element: e
        }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Jt(s, t, o), e !== null && (at(e, s, o, r), br(e, s, o)), o;
    }
    function io(e) {
        if (e = e.current, !e.child) return null;
        switch(e.child.tag){
            case 5:
                return e.child.stateNode;
            default:
                return e.child.stateNode;
        }
    }
    function nd(e, t) {
        if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t;
        }
    }
    function Eu(e, t) {
        nd(e, t), (e = e.alternate) && nd(e, t);
    }
    function Tv() {
        return null;
    }
    var Yp = typeof reportError == "function" ? reportError : function(e) {
        console.error(e);
    };
    function Mu(e) {
        this._internalRoot = e;
    }
    To.prototype.render = Mu.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null) throw Error(j(409));
        Mo(e, t, null, null);
    };
    To.prototype.unmount = Mu.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            zn(function() {
                Mo(null, e, null, null);
            }), t[Ot] = null;
        }
    };
    function To(e) {
        this._internalRoot = e;
    }
    To.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Sf();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for(var n = 0; n < Ht.length && t !== 0 && t < Ht[n].priority; n++);
            Ht.splice(n, 0, e), n === 0 && Cf(e);
        }
    };
    function Tu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Po(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
    }
    function id() {}
    function Pv(e, t, n, i, s) {
        if (s) {
            if (typeof i == "function") {
                var r = i;
                i = function() {
                    var u = io(o);
                    r.call(u);
                };
            }
            var o = Up(t, i, e, 0, null, !1, !1, "", id);
            return e._reactRootContainer = o, e[Ot] = o.current, fs(e.nodeType === 8 ? e.parentNode : e), zn(), o;
        }
        for(; s = e.lastChild;)e.removeChild(s);
        if (typeof i == "function") {
            var l = i;
            i = function() {
                var u = io(a);
                l.call(u);
            };
        }
        var a = ju(e, 0, !1, null, null, !1, !1, "", id);
        return e._reactRootContainer = a, e[Ot] = a.current, fs(e.nodeType === 8 ? e.parentNode : e), zn(function() {
            Mo(t, a, n, i);
        }), a;
    }
    function Do(e, t, n, i, s) {
        var r = n._reactRootContainer;
        if (r) {
            var o = r;
            if (typeof s == "function") {
                var l = s;
                s = function() {
                    var a = io(o);
                    l.call(a);
                };
            }
            Mo(t, o, e, s);
        } else o = Pv(n, t, e, s, i);
        return io(o);
    }
    wf = function(e) {
        switch(e.tag){
            case 3:
                var t = e.stateNode;
                if (t.current.memoizedState.isDehydrated) {
                    var n = Bi(t.pendingLanes);
                    n !== 0 && (Ga(t, n | 1), Fe(t, re()), !(B & 6) && (gi = re() + 500, cn()));
                }
                break;
            case 13:
                zn(function() {
                    var i = Nt(e, 1);
                    if (i !== null) {
                        var s = Te();
                        at(i, e, 1, s);
                    }
                }), Eu(e, 1);
        }
    };
    Qa = function(e) {
        if (e.tag === 13) {
            var t = Nt(e, 134217728);
            if (t !== null) {
                var n = Te();
                at(t, e, 134217728, n);
            }
            Eu(e, 134217728);
        }
    };
    bf = function(e) {
        if (e.tag === 13) {
            var t = tn(e), n = Nt(e, t);
            if (n !== null) {
                var i = Te();
                at(n, e, t, i);
            }
            Eu(e, t);
        }
    };
    Sf = function() {
        return V;
    };
    kf = function(e, t) {
        var n = V;
        try {
            return V = e, t();
        } finally{
            V = n;
        }
    };
    Yl = function(e, t, n) {
        switch(t){
            case "input":
                if (Al(e, n), t = n.name, n.type === "radio" && t != null) {
                    for(n = e; n.parentNode;)n = n.parentNode;
                    for(n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++){
                        var i = n[t];
                        if (i !== e && i.form === e.form) {
                            var s = wo(i);
                            if (!s) throw Error(j(90));
                            ef(i), Al(i, s);
                        }
                    }
                }
                break;
            case "textarea":
                nf(e, n);
                break;
            case "select":
                t = n.value, t != null && ti(e, !!n.multiple, t, !1);
        }
    };
    cf = bu;
    df = zn;
    var Dv = {
        usingClientEntryPoint: !1,
        Events: [
            Os,
            Xn,
            wo,
            af,
            uf,
            bu
        ]
    }, Ri = {
        findFiberByHostInstance: _n,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    }, Rv = {
        bundleType: Ri.bundleType,
        version: Ri.version,
        rendererPackageName: Ri.rendererPackageName,
        rendererConfig: Ri.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: Ft.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = pf(e), e === null ? null : e.stateNode;
        },
        findFiberByHostInstance: Ri.findFiberByHostInstance || Tv,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var tr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!tr.isDisabled && tr.supportsFiber) try {
            yo = tr.inject(Rv), xt = tr;
        } catch  {}
    }
    Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dv;
    Ve.createPortal = function(e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Tu(t)) throw Error(j(200));
        return Mv(e, t, null, n);
    };
    Ve.createRoot = function(e, t) {
        if (!Tu(e)) throw Error(j(299));
        var n = !1, i = "", s = Yp;
        return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = ju(e, 1, !1, null, null, n, !1, i, s), e[Ot] = t.current, fs(e.nodeType === 8 ? e.parentNode : e), new Mu(t);
    };
    Ve.findDOMNode = function(e) {
        if (e == null) return null;
        if (e.nodeType === 1) return e;
        var t = e._reactInternals;
        if (t === void 0) throw typeof e.render == "function" ? Error(j(188)) : (e = Object.keys(e).join(","), Error(j(268, e)));
        return e = pf(t), e = e === null ? null : e.stateNode, e;
    };
    Ve.flushSync = function(e) {
        return zn(e);
    };
    Ve.hydrate = function(e, t, n) {
        if (!Po(t)) throw Error(j(200));
        return Do(null, e, t, !0, n);
    };
    Ve.hydrateRoot = function(e, t, n) {
        if (!Tu(e)) throw Error(j(405));
        var i = n != null && n.hydratedSources || null, s = !1, r = "", o = Yp;
        if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Up(t, null, e, 1, n ?? null, s, !1, r, o), e[Ot] = t.current, fs(e), i) for(e = 0; e < i.length; e++)n = i[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [
            n,
            s
        ] : t.mutableSourceEagerHydrationData.push(n, s);
        return new To(t);
    };
    Ve.render = function(e, t, n) {
        if (!Po(t)) throw Error(j(200));
        return Do(null, e, t, !1, n);
    };
    Ve.unmountComponentAtNode = function(e) {
        if (!Po(e)) throw Error(j(40));
        return e._reactRootContainer ? (zn(function() {
            Do(null, null, e, !1, function() {
                e._reactRootContainer = null, e[Ot] = null;
            });
        }), !0) : !1;
    };
    Ve.unstable_batchedUpdates = bu;
    Ve.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
        if (!Po(n)) throw Error(j(200));
        if (e == null || e._reactInternals === void 0) throw Error(j(38));
        return Do(e, t, n, !1, i);
    };
    Ve.version = "18.3.1-next-f1338f8080-20240426";
    function Xp() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xp);
        } catch (e) {
            console.error(e);
        }
    }
    Xp(), Yh.exports = Ve;
    var zv = Yh.exports, sd = zv;
    Rl.createRoot = sd.createRoot, Rl.hydrateRoot = sd.hydrateRoot;
    const Ov = {}, rd = (e)=>{
        let t;
        const n = new Set, i = (c, h)=>{
            const f = typeof c == "function" ? c(t) : c;
            if (!Object.is(f, t)) {
                const p = t;
                t = h ?? (typeof f != "object" || f === null) ? f : Object.assign({}, t, f), n.forEach((y)=>y(t, p));
            }
        }, s = ()=>t, a = {
            setState: i,
            getState: s,
            getInitialState: ()=>u,
            subscribe: (c)=>(n.add(c), ()=>n.delete(c)),
            destroy: ()=>{
                (Ov ? "production" : void 0) !== "production" && console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."), n.clear();
            }
        }, u = t = e(i, s, a);
        return a;
    }, Nv = (e)=>e ? rd(e) : rd;
    var Gp = {
        exports: {}
    }, Qp = {}, Kp = {
        exports: {}
    }, Zp = {};
    var mi = R;
    function Lv(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var Iv = typeof Object.is == "function" ? Object.is : Lv, Fv = mi.useState, Av = mi.useEffect, Bv = mi.useLayoutEffect, $v = mi.useDebugValue;
    function Hv(e, t) {
        var n = t(), i = Fv({
            inst: {
                value: n,
                getSnapshot: t
            }
        }), s = i[0].inst, r = i[1];
        return Bv(function() {
            s.value = n, s.getSnapshot = t, vl(s) && r({
                inst: s
            });
        }, [
            e,
            n,
            t
        ]), Av(function() {
            return vl(s) && r({
                inst: s
            }), e(function() {
                vl(s) && r({
                    inst: s
                });
            });
        }, [
            e
        ]), $v(n), n;
    }
    function vl(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !Iv(e, n);
        } catch  {
            return !0;
        }
    }
    function Vv(e, t) {
        return t();
    }
    var Wv = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? Vv : Hv;
    Zp.useSyncExternalStore = mi.useSyncExternalStore !== void 0 ? mi.useSyncExternalStore : Wv;
    Kp.exports = Zp;
    var Uv = Kp.exports;
    var Ro = R, Yv = Uv;
    function Xv(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var Gv = typeof Object.is == "function" ? Object.is : Xv, Qv = Yv.useSyncExternalStore, Kv = Ro.useRef, Zv = Ro.useEffect, qv = Ro.useMemo, Jv = Ro.useDebugValue;
    Qp.useSyncExternalStoreWithSelector = function(e, t, n, i, s) {
        var r = Kv(null);
        if (r.current === null) {
            var o = {
                hasValue: !1,
                value: null
            };
            r.current = o;
        } else o = r.current;
        r = qv(function() {
            function a(p) {
                if (!u) {
                    if (u = !0, c = p, p = i(p), s !== void 0 && o.hasValue) {
                        var y = o.value;
                        if (s(y, p)) return h = y;
                    }
                    return h = p;
                }
                if (y = h, Gv(c, p)) return y;
                var m = i(p);
                return s !== void 0 && s(y, m) ? (c = p, y) : (c = p, h = m);
            }
            var u = !1, c, h, f = n === void 0 ? null : n;
            return [
                function() {
                    return a(t());
                },
                f === null ? void 0 : function() {
                    return a(f());
                }
            ];
        }, [
            t,
            n,
            i,
            s
        ]);
        var l = Qv(e, r[0], r[1]);
        return Zv(function() {
            o.hasValue = !0, o.value = l;
        }, [
            l
        ]), Jv(l), l;
    };
    Gp.exports = Qp;
    var e0 = Gp.exports;
    const t0 = Oh(e0), qp = {}, { useDebugValue: n0 } = zr, { useSyncExternalStoreWithSelector: i0 } = t0;
    let od = !1;
    const s0 = (e)=>e;
    function r0(e, t = s0, n) {
        (qp ? "production" : void 0) !== "production" && n && !od && (console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"), od = !0);
        const i = i0(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
        return n0(i), i;
    }
    const o0 = (e)=>{
        (qp ? "production" : void 0) !== "production" && typeof e != "function" && console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");
        const t = typeof e == "function" ? Nv(e) : e, n = (i, s)=>r0(t, i, s);
        return Object.assign(n, t), n;
    }, l0 = (e)=>o0, a0 = {};
    function u0(e, t) {
        let n;
        try {
            n = e();
        } catch  {
            return;
        }
        return {
            getItem: (s)=>{
                var r;
                const o = (a)=>a === null ? null : JSON.parse(a, void 0), l = (r = n.getItem(s)) != null ? r : null;
                return l instanceof Promise ? l.then(o) : o(l);
            },
            setItem: (s, r)=>n.setItem(s, JSON.stringify(r, void 0)),
            removeItem: (s)=>n.removeItem(s)
        };
    }
    const bs = (e)=>(t)=>{
            try {
                const n = e(t);
                return n instanceof Promise ? n : {
                    then (i) {
                        return bs(i)(n);
                    },
                    catch (i) {
                        return this;
                    }
                };
            } catch (n) {
                return {
                    then (i) {
                        return this;
                    },
                    catch (i) {
                        return bs(i)(n);
                    }
                };
            }
        }, c0 = (e, t)=>(n, i, s)=>{
            let r = {
                getStorage: ()=>localStorage,
                serialize: JSON.stringify,
                deserialize: JSON.parse,
                partialize: (_)=>_,
                version: 0,
                merge: (_, v)=>({
                        ...v,
                        ..._
                    }),
                ...t
            }, o = !1;
            const l = new Set, a = new Set;
            let u;
            try {
                u = r.getStorage();
            } catch  {}
            if (!u) return e((..._)=>{
                console.warn(`[zustand persist middleware] Unable to update item '${r.name}', the given storage is currently unavailable.`), n(..._);
            }, i, s);
            const c = bs(r.serialize), h = ()=>{
                const _ = r.partialize({
                    ...i()
                });
                let v;
                const g = c({
                    state: _,
                    version: r.version
                }).then((x)=>u.setItem(r.name, x)).catch((x)=>{
                    v = x;
                });
                if (v) throw v;
                return g;
            }, f = s.setState;
            s.setState = (_, v)=>{
                f(_, v), h();
            };
            const p = e((..._)=>{
                n(..._), h();
            }, i, s);
            let y;
            const m = ()=>{
                var _;
                if (!u) return;
                o = !1, l.forEach((g)=>g(i()));
                const v = ((_ = r.onRehydrateStorage) == null ? void 0 : _.call(r, i())) || void 0;
                return bs(u.getItem.bind(u))(r.name).then((g)=>{
                    if (g) return r.deserialize(g);
                }).then((g)=>{
                    if (g) if (typeof g.version == "number" && g.version !== r.version) {
                        if (r.migrate) return r.migrate(g.state, g.version);
                        console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
                    } else return g.state;
                }).then((g)=>{
                    var x;
                    return y = r.merge(g, (x = i()) != null ? x : p), n(y, !0), h();
                }).then(()=>{
                    v?.(y, void 0), o = !0, a.forEach((g)=>g(y));
                }).catch((g)=>{
                    v?.(void 0, g);
                });
            };
            return s.persist = {
                setOptions: (_)=>{
                    r = {
                        ...r,
                        ..._
                    }, _.getStorage && (u = _.getStorage());
                },
                clearStorage: ()=>{
                    u?.removeItem(r.name);
                },
                getOptions: ()=>r,
                rehydrate: ()=>m(),
                hasHydrated: ()=>o,
                onHydrate: (_)=>(l.add(_), ()=>{
                        l.delete(_);
                    }),
                onFinishHydration: (_)=>(a.add(_), ()=>{
                        a.delete(_);
                    })
            }, m(), y || p;
        }, d0 = (e, t)=>(n, i, s)=>{
            let r = {
                storage: u0(()=>localStorage),
                partialize: (m)=>m,
                version: 0,
                merge: (m, _)=>({
                        ..._,
                        ...m
                    }),
                ...t
            }, o = !1;
            const l = new Set, a = new Set;
            let u = r.storage;
            if (!u) return e((...m)=>{
                console.warn(`[zustand persist middleware] Unable to update item '${r.name}', the given storage is currently unavailable.`), n(...m);
            }, i, s);
            const c = ()=>{
                const m = r.partialize({
                    ...i()
                });
                return u.setItem(r.name, {
                    state: m,
                    version: r.version
                });
            }, h = s.setState;
            s.setState = (m, _)=>{
                h(m, _), c();
            };
            const f = e((...m)=>{
                n(...m), c();
            }, i, s);
            s.getInitialState = ()=>f;
            let p;
            const y = ()=>{
                var m, _;
                if (!u) return;
                o = !1, l.forEach((g)=>{
                    var x;
                    return g((x = i()) != null ? x : f);
                });
                const v = ((_ = r.onRehydrateStorage) == null ? void 0 : _.call(r, (m = i()) != null ? m : f)) || void 0;
                return bs(u.getItem.bind(u))(r.name).then((g)=>{
                    if (g) if (typeof g.version == "number" && g.version !== r.version) {
                        if (r.migrate) return [
                            !0,
                            r.migrate(g.state, g.version)
                        ];
                        console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
                    } else return [
                        !1,
                        g.state
                    ];
                    return [
                        !1,
                        void 0
                    ];
                }).then((g)=>{
                    var x;
                    const [b, w] = g;
                    if (p = r.merge(w, (x = i()) != null ? x : f), n(p, !0), b) return c();
                }).then(()=>{
                    v?.(p, void 0), p = i(), o = !0, a.forEach((g)=>g(p));
                }).catch((g)=>{
                    v?.(void 0, g);
                });
            };
            return s.persist = {
                setOptions: (m)=>{
                    r = {
                        ...r,
                        ...m
                    }, m.storage && (u = m.storage);
                },
                clearStorage: ()=>{
                    u?.removeItem(r.name);
                },
                getOptions: ()=>r,
                rehydrate: ()=>y(),
                hasHydrated: ()=>o,
                onHydrate: (m)=>(l.add(m), ()=>{
                        l.delete(m);
                    }),
                onFinishHydration: (m)=>(a.add(m), ()=>{
                        a.delete(m);
                    })
            }, r.skipHydration || y(), p || f;
        }, h0 = (e, t)=>"getStorage" in t || "serialize" in t || "deserialize" in t ? ((a0 ? "production" : void 0) !== "production" && console.warn("[DEPRECATED] `getStorage`, `serialize` and `deserialize` options are deprecated. Use `storage` option instead."), c0(e, t)) : d0(e, t), f0 = h0, Jp = {
        IN_PER_MOA_AT_100YD: 1.047
    }, eg = [
        95,
        75,
        50,
        25
    ], xl = {
        temperatureSD: 2,
        pressureSD: .05,
        humiditySD: 5,
        inclinationSD: .5,
        azimuthSD: 2,
        latitudeSD: 0
    }, Ss = {
        high: {
            muzzleVelocitySD: 10,
            dragFactorSD: .5,
            windSpeedSD: 1,
            windDirectionSD: 5,
            rangeErrorSD: 1,
            cantSD: .5,
            ...xl,
            meanRadiusMOA: .15
        },
        medium: {
            muzzleVelocitySD: 25,
            dragFactorSD: 1,
            windSpeedSD: 2.5,
            windDirectionSD: 10,
            rangeErrorSD: 5,
            cantSD: 1,
            ...xl,
            meanRadiusMOA: .3
        },
        low: {
            muzzleVelocitySD: 50,
            dragFactorSD: 2,
            windSpeedSD: 5,
            windDirectionSD: 20,
            rangeErrorSD: 10,
            cantSD: 2,
            ...xl,
            meanRadiusMOA: .45
        }
    }, ks = {
        rectangle: "Rectangle",
        circle: "Circle",
        ellipse: "Vitals ellipse",
        silhouette: "Silhouette"
    }, Wt = [
        {
            label: "Rectangle 18 × 30 in",
            target: {
                shape: "rectangle",
                widthIn: 18,
                heightIn: 30
            }
        },
        {
            label: "Circle 6 in radius",
            target: {
                shape: "circle",
                radiusIn: 6
            }
        },
        {
            label: "Deer vitals (10 × 8 in)",
            target: {
                shape: "ellipse",
                widthIn: 10,
                heightIn: 8
            }
        },
        {
            label: "Elk vitals (14 × 12 in)",
            target: {
                shape: "ellipse",
                widthIn: 14,
                heightIn: 12
            }
        },
        {
            label: "Coyote vitals (6 × 5 in)",
            target: {
                shape: "ellipse",
                widthIn: 6,
                heightIn: 5
            }
        },
        {
            label: "Prairie dog (2.5 × 4 in)",
            target: {
                shape: "ellipse",
                widthIn: 2.5,
                heightIn: 4
            }
        },
        {
            label: "IPSC classic (approx.)",
            target: {
                shape: "silhouette",
                bodyWidthIn: 17.7,
                bodyHeightIn: 16.7,
                headWidthIn: 5.9,
                headHeightIn: 5.9
            }
        }
    ], Ca = {
        temperature: 59,
        pressure: 29.92,
        pressureType: "station",
        humidity: 50,
        altitude: 0,
        windSpeed: 0,
        windDirection: 90,
        latitude: 0,
        azimuth: 0,
        inclination: 0
    }, p0 = {
        value: .5,
        dragModel: "G1"
    }, so = {
        muzzleVelocity: 2800,
        bulletWeight: 168,
        bulletDiameter: .308,
        bulletLength: 1.2,
        twistRate: 12,
        bc: p0,
        zeroRange: 100,
        sightHeight: 1.5,
        dragFactor: 1,
        environment: Ca
    }, ro = {
        shape: "rectangle",
        widthIn: 20,
        heightIn: 20
    }, Mt = {
        iterations: 5e3,
        stopRule: {
            mode: "standardError",
            targetPoints: 1
        },
        seed: null,
        zoneThresholds: [
            ...eg
        ],
        uncertainties: Ss.medium,
        target: ro,
        maxRange: 1e3,
        rangeStep: 50,
        extendRange: !0,
        budgetShots: 5e3
    };
    function g0(e, t) {
        let n;
        try {
            n = m0(e, t);
        } catch  {
            n = ja();
        }
        const i = ja(), s = (o, l)=>typeof o == "number" && Number.isFinite(o) && o > 0 ? o : l, r = n.monteCarloConfig;
        return {
            ...n,
            maxRange: s(n.maxRange, i.maxRange),
            rangeStep: s(n.rangeStep, i.rangeStep),
            monteCarloConfig: {
                ...r,
                maxRange: s(r.maxRange, i.monteCarloConfig.maxRange),
                rangeStep: s(r.rangeStep, i.monteCarloConfig.rangeStep),
                iterations: Math.round(s(r.iterations, i.monteCarloConfig.iterations)),
                extendRange: typeof r.extendRange == "boolean" ? r.extendRange : i.monteCarloConfig.extendRange,
                budgetShots: Math.round(s(r.budgetShots, i.monteCarloConfig.budgetShots)),
                uncertainties: {
                    ...Mt.uncertainties,
                    ...n.monteCarloConfig.uncertainties
                }
            }
        };
    }
    function ja() {
        return {
            ballisticInputs: so,
            maxRange: 1e3,
            rangeStep: 50,
            monteCarloConfig: Mt
        };
    }
    function m0(e, t) {
        const n = ja();
        if (typeof e != "object" || e === null) return n;
        const i = e;
        if (t >= 5) return {
            ...n,
            ...i
        };
        if (t === 4) {
            const a = i;
            return {
                ...n,
                ...a,
                monteCarloConfig: {
                    ...a.monteCarloConfig,
                    target: ld(a.monteCarloConfig.target)
                }
            };
        }
        if (t === 3 || t === 2) {
            const a = i, u = {
                ...a.ballisticInputs.environment
            };
            return {
                ...n,
                ...a,
                ballisticInputs: {
                    ...a.ballisticInputs,
                    environment: {
                        ...Ca,
                        ...u,
                        pressureType: t === 3 ? u.pressureType ?? "station" : "station"
                    }
                },
                monteCarloConfig: {
                    ...Mt,
                    ...a.monteCarloConfig,
                    target: ld(a.monteCarloConfig?.target)
                }
            };
        }
        const s = i.ballisticInputs ?? {}, r = i.monteCarloConfig ?? {}, { bcSD: o, ...l } = r.uncertainties ?? {};
        return {
            ballisticInputs: {
                ...so,
                ...s,
                environment: {
                    ...Ca,
                    ...s.environment ?? {}
                }
            },
            maxRange: typeof i.maxRange == "number" ? i.maxRange : n.maxRange,
            rangeStep: typeof i.rangeStep == "number" ? i.rangeStep : n.rangeStep,
            monteCarloConfig: {
                ...Mt,
                iterations: r.iterations ?? Mt.iterations,
                maxRange: r.maxRange ?? Mt.maxRange,
                rangeStep: r.rangeStep ?? Mt.rangeStep,
                uncertainties: {
                    ...Mt.uncertainties,
                    ...l,
                    ...o !== void 0 ? {
                        dragFactorSD: o
                    } : {}
                },
                target: r.target?.width !== void 0 && r.target?.height !== void 0 ? {
                    shape: "rectangle",
                    widthIn: r.target.width,
                    heightIn: r.target.height
                } : ro
            }
        };
    }
    function ld(e) {
        if (typeof e != "object" || e === null) return ro;
        switch(e.shape){
            case "rectangle":
            case "circle":
            case "ellipse":
            case "silhouette":
                return e;
            case "ipsc":
                return Wt.find((n)=>n.label.startsWith("IPSC")).target;
            case "deer":
                return Wt.find((n)=>n.label.startsWith("Deer")).target;
            case "elk":
                return Wt.find((n)=>n.label.startsWith("Elk")).target;
            case "coyote":
                return Wt.find((n)=>n.label.startsWith("Coyote")).target;
            case "prairieDog":
                return Wt.find((n)=>n.label.startsWith("Prairie")).target;
            default:
                return ro;
        }
    }
    function ad(e, t) {
        return Object.keys(t).some((n)=>t[n] !== void 0 && JSON.stringify(t[n]) !== JSON.stringify(e[n]));
    }
    const pe = l0()(f0((e)=>({
            ballisticInputs: so,
            maxRange: 1e3,
            rangeStep: 50,
            displayUnit: "inches",
            theme: "system",
            resolvedTheme: "light",
            trajectory: null,
            machBands: null,
            stability: null,
            isComputing: !1,
            error: null,
            monteCarloConfig: Mt,
            simulationResult: null,
            simulationProgress: null,
            isSimulating: !1,
            budgetResult: null,
            budgetProgress: null,
            isBudgeting: !1,
            setBallisticInputs: (t)=>e((n)=>({
                        ballisticInputs: {
                            ...n.ballisticInputs,
                            ...t
                        },
                        ...ad(n.ballisticInputs, t) ? {
                            budgetResult: null
                        } : {}
                    })),
            setMaxRange: (t)=>e({
                    maxRange: t
                }),
            setRangeStep: (t)=>e({
                    rangeStep: t
                }),
            setDisplayUnit: (t)=>e({
                    displayUnit: t
                }),
            setTheme: (t)=>e({
                    theme: t
                }),
            setResolvedTheme: (t)=>e({
                    resolvedTheme: t
                }),
            setTrajectory: (t, n = null, i = null)=>e({
                    trajectory: t,
                    machBands: n,
                    stability: i
                }),
            setComputing: (t)=>e({
                    isComputing: t
                }),
            setError: (t)=>e({
                    error: t
                }),
            resetToDefaults: ()=>e({
                    ballisticInputs: so,
                    maxRange: 1e3,
                    rangeStep: 50,
                    trajectory: null,
                    machBands: null,
                    stability: null,
                    error: null,
                    budgetResult: null
                }),
            setMonteCarloConfig: (t)=>e((n)=>({
                        monteCarloConfig: {
                            ...n.monteCarloConfig,
                            ...t
                        },
                        ...ad(n.monteCarloConfig, {
                            ...t,
                            zoneThresholds: void 0
                        }) ? {
                            budgetResult: null
                        } : {}
                    })),
            setSimulationResult: (t)=>e({
                    simulationResult: t
                }),
            setSimulationProgress: (t)=>e({
                    simulationProgress: t
                }),
            setSimulating: (t)=>e({
                    isSimulating: t
                }),
            setBudgetResult: (t)=>e({
                    budgetResult: t
                }),
            setBudgetProgress: (t)=>e({
                    budgetProgress: t
                }),
            setBudgeting: (t)=>e({
                    isBudgeting: t
                })
        }), {
        name: "openwez-storage",
        version: 7,
        migrate: g0,
        partialize: (e)=>({
                ballisticInputs: e.ballisticInputs,
                maxRange: e.maxRange,
                rangeStep: e.rangeStep,
                monteCarloConfig: e.monteCarloConfig,
                theme: e.theme
            })
    }));
    function rt({ title: e, summary: t, defaultOpen: n = !0, children: i }) {
        return d.jsxs("details", {
            className: "form-section",
            open: n,
            children: [
                d.jsxs("summary", {
                    children: [
                        d.jsx("span", {
                            className: "form-section-title",
                            children: e
                        }),
                        t && d.jsx("span", {
                            className: "form-section-summary",
                            children: t
                        })
                    ]
                }),
                d.jsx("div", {
                    className: "field-grid",
                    children: i
                })
            ]
        });
    }
    function vn({ value: e, onChange: t, defaultValue: n = 0, min: i, max: s }) {
        const [r, o] = R.useState(!1), [l, a] = R.useState(""), u = R.useCallback((f)=>{
            f.target.select(), o(!0), a(e.toString());
        }, [
            e
        ]), c = R.useCallback((f)=>{
            a(f.target.value);
        }, []), h = R.useCallback(()=>{
            o(!1);
            const f = parseFloat(l);
            if (l === "" || isNaN(f)) {
                t(n);
                return;
            }
            let p = f;
            i !== void 0 && p < i && (p = i), s !== void 0 && p > s && (p = s), t(p);
        }, [
            l,
            t,
            n,
            i,
            s
        ]);
        return {
            value: r ? l : e,
            onFocus: u,
            onChange: c,
            onBlur: h
        };
    }
    function $({ label: e, value: t, onChange: n, defaultValue: i, step: s, min: r, max: o, wide: l }) {
        const a = vn({
            value: t,
            onChange: n,
            defaultValue: i,
            min: r,
            max: o
        });
        return d.jsxs("div", {
            className: l ? "form-group wide" : "form-group",
            children: [
                d.jsx("label", {
                    children: e
                }),
                d.jsx("input", {
                    type: "number",
                    inputMode: "decimal",
                    step: s,
                    min: r,
                    max: o,
                    ...a
                })
            ]
        });
    }
    const y0 = "modulepreload", v0 = function(e) {
        return "/OpenWEZ/" + e;
    }, ud = {}, x0 = function(t, n, i) {
        let s = Promise.resolve();
        if (n && n.length > 0) {
            document.getElementsByTagName("link");
            const o = document.querySelector("meta[property=csp-nonce]"), l = o?.nonce || o?.getAttribute("nonce");
            s = Promise.allSettled(n.map((a)=>{
                if (a = v0(a), a in ud) return;
                ud[a] = !0;
                const u = a.endsWith(".css"), c = u ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${a}"]${c}`)) return;
                const h = document.createElement("link");
                if (h.rel = u ? "stylesheet" : y0, u || (h.as = "script"), h.crossOrigin = "", h.href = a, l && h.setAttribute("nonce", l), document.head.appendChild(h), u) return new Promise((f, p)=>{
                    h.addEventListener("load", f), h.addEventListener("error", ()=>p(new Error(`Unable to preload CSS for ${a}`)));
                });
            }));
        }
        function r(o) {
            const l = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (l.payload = o, window.dispatchEvent(l), !l.defaultPrevented) throw o;
        }
        return s.then((o)=>{
            for (const l of o || [])l.status === "rejected" && r(l.reason);
            return t().catch(r);
        });
    };
    let oo = null;
    async function tg() {
        if (oo) return;
        const e = await x0(()=>import("./wasm_ballistics-BTZc5yY8.js"), []);
        await e.default(), e.initialize(), oo = e;
    }
    async function zo() {
        return oo || await tg(), oo;
    }
    function Pu(e) {
        return e instanceof Error ? e : new Error(String(e));
    }
    async function ng(e, t, n) {
        const i = await zo();
        try {
            return i.compute_trajectory(e, t, n);
        } catch (s) {
            throw Pu(s);
        }
    }
    async function _0(e, t = 1e3, n = 50) {
        return (await ng(e, t, n)).points;
    }
    async function w0(e, t, n) {
        const i = await zo();
        try {
            return i.true_muzzle_velocity(e, t, n);
        } catch (s) {
            throw Pu(s);
        }
    }
    async function b0(e, t, n) {
        const i = await zo();
        try {
            return i.true_drag_factor(e, t, n);
        } catch (s) {
            throw Pu(s);
        }
    }
    async function S0(e) {
        const n = (await zo()).target_outline(e), i = [];
        for(let s = 0; s + 1 < n.length; s += 2)i.push({
            x: n[s],
            y: n[s + 1]
        });
        return i;
    }
    function k0(e, t) {
        return t === 0 ? 0 : e / (t / 100 * Jp.IN_PER_MOA_AT_100YD);
    }
    function C0(e, t) {
        return t === 0 ? 0 : e / (t * 36) * 1e3;
    }
    function Tr(e, t, n) {
        switch(n){
            case "inches":
                return e;
            case "MOA":
                return k0(e, t);
            case "MIL":
                return C0(e, t);
        }
    }
    function j0(e, t, n) {
        switch(n){
            case "inches":
                return e;
            case "MOA":
                return e * (t / 100 * Jp.IN_PER_MOA_AT_100YD);
            case "MIL":
                return e * (t * 36) / 1e3;
        }
    }
    function ig(e) {
        switch(e){
            case "inches":
                return "in";
            case "MOA":
                return "MOA";
            case "MIL":
                return "MIL";
        }
    }
    function Pr(e, t) {
        switch(t){
            case "inches":
                return e.toFixed(2);
            case "MOA":
                return e.toFixed(2);
            case "MIL":
                return e.toFixed(2);
        }
    }
    function E0(e, t) {
        if (e === null) return null;
        const n = e.request;
        return n.quantity === t.quantity && n.range === t.range && n.observedIn === t.observedIn && n.inputs === t.inputs ? e : null;
    }
    function M0(e) {
        return e.value.converged ? e.request.quantity === "muzzleVelocity" ? {
            muzzleVelocity: e.value.value
        } : {
            dragFactor: e.value.value
        } : null;
    }
    function T0() {
        const { ballisticInputs: e, setBallisticInputs: t, displayUnit: n } = pe(), [i, s] = R.useState(600), [r, o] = R.useState(0), [l, a] = R.useState("muzzleVelocity"), [u, c] = R.useState(null), [h, f] = R.useState(null), [p, y] = R.useState(!1), m = ig(n), _ = j0(r, i, n), v = {
            quantity: l,
            range: i,
            observedIn: _,
            inputs: e
        }, g = E0(u, v), x = g?.value ?? null, b = async ()=>{
            if (f(null), c(null), r === 0) {
                f("Enter the drop you observed at this range, negative below the line of sight.");
                return;
            }
            y(!0);
            try {
                const E = l === "muzzleVelocity" ? await w0(e, i, _) : await b0(e, i, _);
                c({
                    request: v,
                    value: E
                });
            } catch (E) {
                f(E instanceof Error ? E.message : String(E));
            } finally{
                y(!1);
            }
        }, w = ()=>{
            const E = g && M0(g);
            E && (t(E), c(null));
        }, S = l === "muzzleVelocity" ? e.muzzleVelocity : e.dragFactor, k = (E)=>Pr(Tr(E, i, n), n), C = x && l === "muzzleVelocity" && x.mach < 1.2 ? "Mach at this range is below 1.2: true the drag factor here instead, after truing MV closer in." : x && l === "dragFactor" && x.mach > 1.2 ? "Still supersonic at this range: true muzzle velocity first; use drag factor beyond Mach 1.2." : null;
        return d.jsxs(rt, {
            title: "Truing",
            summary: e.dragFactor !== 1 ? `drag factor ${e.dragFactor.toFixed(3)}` : "from observed drop",
            defaultOpen: !1,
            children: [
                d.jsx($, {
                    label: "Range (yd)",
                    value: i,
                    onChange: s,
                    defaultValue: 600
                }),
                d.jsx($, {
                    label: `Observed drop (${m}, − below)`,
                    value: r,
                    onChange: o,
                    defaultValue: 0,
                    step: "0.01"
                }),
                d.jsxs("div", {
                    className: "form-group wide",
                    children: [
                        d.jsx("label", {
                            children: "Fit"
                        }),
                        d.jsxs("select", {
                            value: l,
                            onChange: (E)=>a(E.target.value),
                            children: [
                                d.jsx("option", {
                                    value: "muzzleVelocity",
                                    children: "Muzzle velocity (supersonic ranges)"
                                }),
                                d.jsx("option", {
                                    value: "dragFactor",
                                    children: "Drag factor (transonic and beyond)"
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "form-group wide truing-actions",
                    children: [
                        d.jsx("button", {
                            type: "button",
                            className: "secondary",
                            onClick: b,
                            disabled: p,
                            children: p ? "Fitting…" : "Fit"
                        }),
                        x?.converged && d.jsxs("button", {
                            type: "button",
                            className: "secondary",
                            onClick: w,
                            children: [
                                "Apply ",
                                l === "muzzleVelocity" ? `${x.value.toFixed(0)} fps` : x.value.toFixed(3)
                            ]
                        })
                    ]
                }),
                h && d.jsx("p", {
                    className: "form-note wide warning",
                    children: h
                }),
                x && d.jsxs("p", {
                    className: "form-note wide",
                    children: [
                        l === "muzzleVelocity" ? "MV" : "Drag factor",
                        " ",
                        l === "muzzleVelocity" ? S.toFixed(0) : S.toFixed(3),
                        " →",
                        " ",
                        x.converged ? `${l === "muzzleVelocity" ? x.value.toFixed(0) : x.value.toFixed(3)} (${x.iterations} iterations)` : "no fit",
                        ". Predicted ",
                        k(x.predictedDrop),
                        " ",
                        m,
                        ", trued ",
                        k(x.truedDrop),
                        " ",
                        m,
                        ", Mach ",
                        x.mach.toFixed(2),
                        ".",
                        C && ` ${C}`
                    ]
                })
            ]
        });
    }
    function P0() {
        const { ballisticInputs: e, setBallisticInputs: t, maxRange: n, rangeStep: i, setMaxRange: s, setRangeStep: r } = pe(), o = e.environment, l = (u)=>t({
                environment: {
                    ...o,
                    ...u
                }
            }), a = o.latitude === 0 && o.inclination === 0 ? "flat, Coriolis off" : `${o.inclination}° incline, lat ${o.latitude}°, az ${o.azimuth}°`;
        return d.jsxs("div", {
            className: "input-form",
            children: [
                d.jsxs(rt, {
                    title: "Projectile",
                    children: [
                        d.jsx($, {
                            label: "Weight (gr)",
                            value: e.bulletWeight,
                            onChange: (u)=>t({
                                    bulletWeight: u
                                }),
                            defaultValue: 175
                        }),
                        d.jsx($, {
                            label: "Diameter (in)",
                            value: e.bulletDiameter,
                            onChange: (u)=>t({
                                    bulletDiameter: u
                                }),
                            defaultValue: .308,
                            step: "0.001"
                        }),
                        d.jsx($, {
                            label: "Length (in)",
                            value: e.bulletLength,
                            onChange: (u)=>t({
                                    bulletLength: u
                                }),
                            defaultValue: 1.2,
                            step: "0.01"
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Drag Model"
                                }),
                                d.jsxs("select", {
                                    value: e.bc.dragModel,
                                    onChange: (u)=>t({
                                            bc: {
                                                ...e.bc,
                                                dragModel: u.target.value
                                            }
                                        }),
                                    children: [
                                        d.jsx("option", {
                                            value: "G1",
                                            children: "G1"
                                        }),
                                        d.jsx("option", {
                                            value: "G7",
                                            children: "G7"
                                        })
                                    ]
                                })
                            ]
                        }),
                        d.jsx($, {
                            label: `BC (${e.bc.dragModel})`,
                            value: e.bc.value,
                            onChange: (u)=>t({
                                    bc: {
                                        ...e.bc,
                                        value: u
                                    }
                                }),
                            defaultValue: .243,
                            step: "0.001"
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "BC Reference Atmosphere"
                                }),
                                d.jsxs("select", {
                                    value: e.bc.reference ?? "icao",
                                    onChange: (u)=>t({
                                            bc: {
                                                ...e.bc,
                                                reference: u.target.value
                                            }
                                        }),
                                    children: [
                                        d.jsx("option", {
                                            value: "icao",
                                            children: "ICAO (most current data)"
                                        }),
                                        d.jsx("option", {
                                            value: "armyMetro",
                                            children: "Army Standard Metro (× 0.982)"
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs(rt, {
                    title: "Rifle and Zero",
                    children: [
                        d.jsx($, {
                            label: "Muzzle Velocity (fps)",
                            value: e.muzzleVelocity,
                            onChange: (u)=>t({
                                    muzzleVelocity: u
                                }),
                            defaultValue: 2600
                        }),
                        d.jsx($, {
                            label: "Twist (in/turn, − = left)",
                            value: e.twistRate,
                            onChange: (u)=>t({
                                    twistRate: u
                                }),
                            defaultValue: 12,
                            step: "0.5"
                        }),
                        d.jsx($, {
                            label: "Zero Range (yd)",
                            value: e.zeroRange,
                            onChange: (u)=>t({
                                    zeroRange: u
                                }),
                            defaultValue: 100
                        }),
                        d.jsx($, {
                            label: "Sight Height (in)",
                            value: e.sightHeight,
                            onChange: (u)=>t({
                                    sightHeight: u
                                }),
                            defaultValue: 1.5,
                            step: "0.1"
                        })
                    ]
                }),
                d.jsxs(rt, {
                    title: "Atmosphere",
                    children: [
                        d.jsx($, {
                            label: "Temperature (°F)",
                            value: o.temperature,
                            onChange: (u)=>l({
                                    temperature: u
                                }),
                            defaultValue: 59
                        }),
                        d.jsx($, {
                            label: "Humidity (%)",
                            value: o.humidity,
                            onChange: (u)=>l({
                                    humidity: u
                                }),
                            defaultValue: 50,
                            min: 0,
                            max: 100
                        }),
                        d.jsx($, {
                            label: "Pressure (inHg)",
                            value: o.pressure,
                            onChange: (u)=>l({
                                    pressure: u
                                }),
                            defaultValue: 29.92,
                            step: "0.01"
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Pressure Type"
                                }),
                                d.jsxs("select", {
                                    value: o.pressureType,
                                    onChange: (u)=>l({
                                            pressureType: u.target.value
                                        }),
                                    children: [
                                        d.jsx("option", {
                                            value: "station",
                                            children: "Station (Kestrel, AB app)"
                                        }),
                                        d.jsx("option", {
                                            value: "seaLevel",
                                            children: "Sea-level corrected (weather)"
                                        })
                                    ]
                                })
                            ]
                        }),
                        o.pressureType === "seaLevel" && d.jsx($, {
                            label: "Altitude (ft above sea level)",
                            value: o.altitude,
                            onChange: (u)=>l({
                                    altitude: u
                                }),
                            defaultValue: 0
                        })
                    ]
                }),
                d.jsxs(rt, {
                    title: "Wind",
                    children: [
                        d.jsx($, {
                            label: "Speed (mph)",
                            value: o.windSpeed,
                            onChange: (u)=>l({
                                    windSpeed: u
                                }),
                            defaultValue: 0
                        }),
                        d.jsx($, {
                            label: "Direction (°, 90 = from right)",
                            value: o.windDirection,
                            onChange: (u)=>l({
                                    windDirection: u
                                }),
                            defaultValue: 90
                        })
                    ]
                }),
                d.jsxs(rt, {
                    title: "Shot Geometry",
                    summary: a,
                    defaultOpen: !1,
                    children: [
                        d.jsx($, {
                            label: "Inclination (°, uphill +)",
                            value: o.inclination,
                            onChange: (u)=>l({
                                    inclination: u
                                }),
                            defaultValue: 0,
                            min: -89,
                            max: 89
                        }),
                        d.jsx($, {
                            label: "Latitude (°, 0 = Coriolis off)",
                            value: o.latitude,
                            onChange: (u)=>l({
                                    latitude: u
                                }),
                            defaultValue: 0,
                            min: -90,
                            max: 90
                        }),
                        d.jsx($, {
                            label: "Azimuth (° from north)",
                            value: o.azimuth,
                            onChange: (u)=>l({
                                    azimuth: u
                                }),
                            defaultValue: 0
                        })
                    ]
                }),
                d.jsxs(rt, {
                    title: "Range",
                    children: [
                        d.jsx($, {
                            label: "Maximum (yd)",
                            value: n,
                            onChange: s,
                            defaultValue: 1e3,
                            min: 10,
                            max: 5e3
                        }),
                        d.jsx($, {
                            label: "Step (yd)",
                            value: i,
                            onChange: r,
                            defaultValue: 25,
                            min: 1,
                            max: 1e3
                        })
                    ]
                }),
                d.jsx(T0, {})
            ]
        });
    }
    function lo(e) {
        const t = e.length;
        if (t === 0) return {
            mean: {
                x: 0,
                y: 0
            },
            standardDeviation: {
                x: 0,
                y: 0
            }
        };
        const n = e.reduce((o, l)=>o + l.x, 0) / t, i = e.reduce((o, l)=>o + l.y, 0) / t, s = e.reduce((o, l)=>o + (l.x - n) ** 2, 0) / t, r = e.reduce((o, l)=>o + (l.y - i) ** 2, 0) / t;
        return {
            mean: {
                x: n,
                y: i
            },
            standardDeviation: {
                x: Math.sqrt(s),
                y: Math.sqrt(r)
            }
        };
    }
    function D0(e, t) {
        return t <= 0 ? 1 : Math.sqrt(e * (1 - e) / t + 1 / (4 * t * t)) / (1 + 1 / t);
    }
    function Ls(e, t) {
        if (t <= 0) return {
            low: 0,
            high: 1
        };
        const n = (e + 1 / (2 * t)) / (1 + 1 / t), i = D0(e, t);
        return {
            low: Math.max(0, n - i),
            high: Math.min(1, n + i)
        };
    }
    function cd(e, t) {
        const n = Object.keys(e).map(Number).sort((s, r)=>s - r), i = {};
        for (const s of t){
            const r = s / 100;
            let o = null;
            if (n.length > 0 && e[n[0]] >= r) {
                for(let l = 1; l < n.length; l++){
                    const a = e[n[l - 1]], u = e[n[l]];
                    if (u < r) {
                        const c = a === u ? 0 : (a - r) / (a - u);
                        o = n[l - 1] + c * (n[l] - n[l - 1]);
                        break;
                    }
                }
                o === null && (o = 1 / 0);
            }
            i[s] = o;
        }
        return i;
    }
    function Du(e, t, n, i = null) {
        const s = Object.keys(e).map(Number).sort((h, f)=>h - f), r = s[0], o = s[s.length - 1], l = (h)=>cd(Object.fromEntries(s.map((f)=>[
                    f,
                    Ls(e[f], t)[h]
                ])), n), a = cd(e, n), u = l("low"), c = l("high");
        return n.map((h)=>{
            const f = a[h], p = u[h], y = c[h];
            let m, _ = "";
            f === null ? m = `below ${h}% at ${r} yd` : f === 1 / 0 ? m = `≥ ${h}% through ${o} yd, the furthest range run` : (m = `${f.toFixed(0)} yd`, p !== null && Number.isFinite(p) && y !== null && (_ = Number.isFinite(y) ? `${p.toFixed(0)} to ${y.toFixed(0)} yd` : `from ${p.toFixed(0)} yd (upper edge not crossed by ${o} yd)`));
            const v = f === null ? r : Number.isFinite(f) ? f : o, g = i !== null && v > i;
            return {
                threshold: h,
                range: f,
                low: p,
                high: y,
                rangeText: m,
                intervalText: _,
                pastTransonic: g
            };
        });
    }
    const jt = [
        {
            id: "muzzleVelocity",
            label: "Muzzle velocity",
            without: "muzzle velocity error",
            sigmas: [
                "muzzleVelocitySD"
            ],
            inputs: [
                "muzzleVelocity"
            ]
        },
        {
            id: "drag",
            label: "Drag",
            without: "drag error",
            sigmas: [
                "dragFactorSD"
            ],
            inputs: [
                "dragFactor"
            ]
        },
        {
            id: "wind",
            without: "wind error",
            label: "Wind",
            detail: "speed and direction",
            sigmas: [
                "windSpeedSD",
                "windDirectionSD"
            ],
            environment: [
                "windSpeed",
                "windDirection"
            ]
        },
        {
            id: "range",
            label: "Range",
            without: "range error",
            sigmas: [
                "rangeErrorSD"
            ],
            shot: "rangeError"
        },
        {
            id: "air",
            without: "air error",
            label: "Air",
            detail: "temperature, pressure, humidity",
            sigmas: [
                "temperatureSD",
                "pressureSD",
                "humiditySD"
            ],
            environment: [
                "temperature",
                "pressure",
                "humidity"
            ]
        },
        {
            id: "angles",
            without: "angle error",
            label: "Angles",
            detail: "inclination, azimuth, latitude",
            sigmas: [
                "inclinationSD",
                "azimuthSD",
                "latitudeSD"
            ],
            environment: [
                "inclination",
                "azimuth",
                "latitude"
            ]
        },
        {
            id: "cant",
            label: "Cant",
            without: "cant error",
            sigmas: [
                "cantSD"
            ],
            shot: "cant"
        },
        {
            id: "dispersion",
            label: "Rifle dispersion",
            without: "rifle dispersion",
            sigmas: [
                "meanRadiusMOA"
            ]
        }
    ];
    function R0(e, t, n) {
        if (n <= 0) return {
            gain: 0,
            standardError: 1,
            low: -1,
            high: 1
        };
        const i = (e - t) / n, s = Math.max(0, (e + t) / n - i * i), r = Math.sqrt(s / n + 1 / (4 * n * n)) / (1 + 1 / n);
        return {
            gain: i,
            standardError: r,
            low: Math.max(-1, i - r),
            high: Math.min(1, i + r)
        };
    }
    function li(e, t, n) {
        const i = e.runs.find((s)=>s.kind === t && s.source === n);
        if (!i) throw new Error(`The budget has no ${t} run${n ? ` for ${n}` : ""}`);
        return i;
    }
    function sg(e, t) {
        const n = li(e, "baseline", null), i = jt.map((s)=>{
            const r = li(e, "removed", s.id), o = li(e, "alone", s.id);
            return {
                source: s,
                active: e.active.includes(s.id),
                pWithout: r.pHit[t],
                gain: R0(r.gained[t], r.lost[t], e.shots),
                pAlone: o.pHit[t],
                spreadAlone: o.spread[t]
            };
        });
        return i.sort((s, r)=>r.gain.gain - s.gain.gain), {
            range: e.ranges[t],
            pBaseline: n.pHit[t],
            baselineInterval: Ls(n.pHit[t], e.shots),
            baselineSpread: n.spread[t],
            rows: i
        };
    }
    function z0(e) {
        const t = li(e, "baseline", null).pHit;
        let n = 0;
        return t.forEach((i, s)=>{
            Math.abs(i - .5) < Math.abs(t[n] - .5) && (n = s);
        }), n;
    }
    function O0(e, t) {
        return Object.fromEntries(e.ranges.map((n, i)=>[
                n,
                t.pHit[i]
            ]));
    }
    function rg(e, t) {
        const n = (a)=>Du(O0(e, a), e.shots, [
                t
            ], e.transonicStart)[0], i = n(li(e, "baseline", null)), s = (a)=>a.range !== null && Number.isFinite(a.range) ? a.range : null, r = s(i), o = jt.map((a)=>{
            const u = n(li(e, "removed", a.id)), c = s(u), h = r !== null && c !== null ? c - r : null, f = `without ${a.without}`, p = r !== null && c !== null ? `${r.toFixed(0)} yd to ${c.toFixed(0)} yd ${f}` : `${i.rangeText}; ${f}, ${u.rangeText}`;
            return {
                source: a,
                active: e.active.includes(a.id),
                without: u,
                moved: h,
                text: p
            };
        }), l = (a)=>a.range ?? -1 / 0;
        return o.sort((a, u)=>l(a.without) === l(u.without) ? 0 : l(u.without) - l(a.without)), {
            threshold: t,
            baseline: i,
            rows: o
        };
    }
    function N0(e) {
        return e.reduce((t, n)=>Math.abs(n - 75) < Math.abs(t - 75) ? n : t, e[0] ?? 75);
    }
    const L0 = 1e3;
    function Ru(e, t, n) {
        const { enteredMaxRange: i, stopped: s } = e, o = t > i ? `The run was extended from ${i} yd to ${t} yd` : `The run was not extended past ${i} yd`;
        if (s === "crossed") return `${o}, where P(hit) is below ${n}%.`;
        if (s === "rangeCap") return `${o} and stopped at the limit of ${L0} ranges in one run with P(hit) still at or above ${n}%; a larger range step reaches further.`;
        const l = e.refusedMaxRange !== void 0 ? ` to ${e.refusedMaxRange} yd` : "", a = e.refusal ? ` (${e.refusal})` : "";
        return `${o} and stopped at the solver's range limit with P(hit) still at or above ${n}%: a grid${l} could not be solved${a}.`;
    }
    function Cs(e) {
        return /[",\r\n]/.test(e) ? `"${e.replace(/"/g, '""')}"` : e;
    }
    function I0(e) {
        if (!e || e.length === 0) return "";
        const t = [
            "Range (yards)",
            "Drop (inches)",
            "Drift (inches)",
            "Velocity (fps)",
            "Energy (ft-lbs)",
            "Time of Flight (seconds)"
        ], n = e.map((s)=>[
                s.range.toFixed(2),
                s.drop.toFixed(2),
                s.drift.toFixed(2),
                s.velocity.toFixed(1),
                s.energy.toFixed(1),
                s.timeOfFlight.toFixed(4)
            ]);
        return [
            t.join(","),
            ...n.map((s)=>s.join(","))
        ].join(`
`);
    }
    function og(e, t) {
        const n = e.environment, i = [];
        return i.push("Profile"), i.push(`Muzzle velocity (fps),${e.muzzleVelocity}`), i.push(`Bullet weight (gr),${e.bulletWeight}`), i.push(`Bullet diameter (in),${e.bulletDiameter}`), i.push(`Bullet length (in),${e.bulletLength}`), i.push(`Twist (in per turn),${e.twistRate}`), i.push(`BC,${e.bc.value} ${e.bc.dragModel}${e.bc.reference === "armyMetro" ? " (Army Standard Metro)" : ""}`), i.push(`Drag factor,${e.dragFactor}`), i.push(`Zero range (yd),${e.zeroRange}`), i.push(`Sight height (in),${e.sightHeight}`), i.push(`Temperature (F),${n.temperature}`), i.push(`Pressure (inHg),${n.pressure} ${n.pressureType === "seaLevel" ? "sea level" : "station"}`), i.push(`Humidity (%),${n.humidity}`), i.push(`Altitude (ft),${n.altitude}`), i.push(`Wind (mph),${n.windSpeed}`), i.push(`Wind direction (deg),${n.windDirection}`), i.push(`Latitude (deg),${n.latitude}`), i.push(`Azimuth (deg),${n.azimuth}`), i.push(`Inclination (deg),${n.inclination}`), i.push(""), i.push("Uncertainties (1 sigma)"), i.push(`Muzzle velocity (fps),${t.muzzleVelocitySD}`), i.push(`Drag factor (%),${t.dragFactorSD}`), i.push(`Wind speed (mph),${t.windSpeedSD}`), i.push(`Wind direction (deg),${t.windDirectionSD}`), i.push(`Range (yd),${t.rangeErrorSD}`), i.push(`Cant (deg),${t.cantSD}`), i.push(`Temperature (F),${t.temperatureSD}`), i.push(`Pressure (inHg),${t.pressureSD}`), i.push(`Humidity (%),${t.humiditySD}`), i.push(`Inclination (deg),${t.inclinationSD}`), i.push(`Azimuth (deg),${t.azimuthSD}`), i.push(`Latitude (deg),${t.latitudeSD}`), i.push(`Rifle mean radius (MOA),${t.meanRadiusMOA}`), i.push(""), i;
    }
    function lg(e) {
        const t = [];
        return t.push("Target Configuration"), t.push(`Target,${ks[e.shape]}`), e.shape === "rectangle" ? (t.push(`Target Width (inches),${e.widthIn}`), t.push(`Target Height (inches),${e.heightIn}`)) : e.shape === "circle" ? t.push(`Target Radius (inches),${e.radiusIn}`) : e.shape === "ellipse" ? (t.push(`Target Width (inches),${e.widthIn}`), t.push(`Target Height (inches),${e.heightIn}`)) : (t.push(`Body (inches),${e.bodyWidthIn} x ${e.bodyHeightIn}`), t.push(`Head (inches),${e.headWidthIn} x ${e.headHeightIn}`)), t.push(""), t;
    }
    function ag(e, t, n, i) {
        const s = t[t.length - 1], r = [
            `Maximum range entered (yd),${e.maxRange}`,
            `Furthest range run (yd),${s}`
        ];
        return n && r.push(`Range extension,${Cs(Ru(n, s, Math.min(...e.zoneThresholds)))}`), r.push(`Transonic start (yd),${i !== null ? i.toFixed(0) : "not reached"}`), r;
    }
    function F0(e, t = e.config.zoneThresholds) {
        if (!e) return "";
        const { target: n, uncertainties: i, stopRule: s } = e.config, r = e.inputs, o = [];
        o.push("OpenWEZ Monte Carlo Simulation Results"), o.push(""), o.push(...lg(n)), o.push("Run"), o.push(`Seed,${e.seed}`), o.push(`Shots,${e.iterations}`), o.push(`Shots redrawn,${e.rejectedDraws}`), o.push(`Stop rule,${s.mode === "fixed" ? "shot count" : `P(hit) to ±${s.targetPoints} points`}`), o.push(`Shot ceiling,${e.config.iterations}`), o.push(...ag(e.config, e.ranges, e.extension, e.transonicStart)), o.push(""), o.push(...og(r, i));
        const l = e.ranges[e.ranges.length - 1], a = e.pointsByRange[l], u = lo(a.total), c = lo(a.ballistic);
        o.push(`Statistics at ${l} yards (inches from the point of aim)`), o.push(""), o.push("Total Dispersion (Ballistic + Rifle Precision)"), o.push(`Mean X (inches),${u.mean.x.toFixed(2)}`), o.push(`Mean Y (inches),${u.mean.y.toFixed(2)}`), o.push(`Std Dev X (inches),${u.standardDeviation.x.toFixed(2)}`), o.push(`Std Dev Y (inches),${u.standardDeviation.y.toFixed(2)}`), o.push(""), o.push("Ballistic Uncertainties Only"), o.push(`Mean X (inches),${c.mean.x.toFixed(2)}`), o.push(`Mean Y (inches),${c.mean.y.toFixed(2)}`), o.push(`Std Dev X (inches),${c.standardDeviation.x.toFixed(2)}`), o.push(`Std Dev Y (inches),${c.standardDeviation.y.toFixed(2)}`), o.push(""), o.push("Range for a Given Hit Probability"), o.push("P(hit) (%),Range (yards),Interval low (yards),Interval high (yards),Past transonic start,Note");
        const h = (f)=>f !== null && Number.isFinite(f) ? f.toFixed(0) : "";
        return Du(e.pHitByRange, e.iterations, t, e.transonicStart).forEach((f)=>{
            const p = f.range !== null && Number.isFinite(f.range);
            o.push([
                f.threshold,
                h(f.range),
                h(f.low),
                h(f.high),
                f.pastTransonic ? "yes" : "",
                p ? "" : Cs(f.rangeText)
            ].join(","));
        }), o.push(""), o.push("Probability of Hit by Range"), o.push("Range (yards),P(hit),Standard error,Interval low,Interval high,P(hit) ballistic only"), e.ranges.forEach((f)=>{
            const p = e.pHitByRange[f], { low: y, high: m } = Ls(p, e.iterations);
            o.push([
                f,
                p.toFixed(4),
                e.standardErrorByRange[f].toFixed(4),
                y.toFixed(4),
                m.toFixed(4),
                e.pHitBallisticByRange[f].toFixed(4)
            ].join(","));
        }), o.push(""), o.push("Impact Points (Total Dispersion)"), o.push("Range (yards),X (inches),Y (inches)"), e.ranges.forEach((f)=>{
            e.pointsByRange[f].total.forEach((p)=>{
                o.push(`${f},${p.x.toFixed(2)},${p.y.toFixed(2)}`);
            });
        }), o.push(""), o.push("Impact Points (Ballistic Only)"), o.push("Range (yards),X (inches),Y (inches)"), e.ranges.forEach((f)=>{
            e.pointsByRange[f].ballistic.forEach((p)=>{
                o.push(`${f},${p.x.toFixed(2)},${p.y.toFixed(2)}`);
            });
        }), o.join(`
`);
    }
    function A0(e, t = e.config.zoneThresholds) {
        const n = [], i = jt.map((o)=>o.label), s = (o, l)=>{
            const a = e.runs.find((u)=>u.kind === o && u.source === l);
            if (!a) throw new Error(`The budget has no ${o} run`);
            return a;
        };
        n.push("OpenWEZ Error Budget"), n.push(""), n.push(...lg(e.config.target)), n.push("Run"), n.push(`Seed,${e.seed}`), n.push(`Shots,${e.shots}`), n.push(`Shots redrawn,${e.rejectedDraws}`), n.push("Runs,17 (baseline; each source removed; each source alone) on the same shots"), n.push(...ag(e.config, e.ranges, e.extension, e.transonicStart)), n.push(""), n.push(...og(e.inputs, e.config.uncertainties)), n.push("Sources"), jt.forEach((o)=>{
            n.push([
                o.label,
                Cs(o.detail ?? ""),
                e.active.includes(o.id) ? "drawn" : "not drawn (uncertainty 0)"
            ].join(","));
        }), n.push(""), n.push("Probability of Hit by Range and Run"), n.push([
            "Range (yards)",
            "Baseline",
            ...i.map((o)=>`Without ${o}`),
            ...i.map((o)=>`${o} alone`)
        ].join(",")), e.ranges.forEach((o, l)=>{
            n.push([
                o,
                s("baseline", null).pHit[l].toFixed(4),
                ...jt.map((a)=>s("removed", a.id).pHit[l].toFixed(4)),
                ...jt.map((a)=>s("alone", a.id).pHit[l].toFixed(4))
            ].join(","));
        }), n.push(""), n.push("Gain in P(hit) from Removing Each Source (paired on the same shots; gains do not add up)"), n.push([
            "Range (yards)",
            ...i.flatMap((o)=>[
                    `${o} gain`,
                    `${o} standard error`
                ])
        ].join(",")), e.ranges.forEach((o, l)=>{
            const a = sg(e, l);
            n.push([
                o,
                ...jt.flatMap((u)=>{
                    const c = a.rows.find((h)=>h.source.id === u.id);
                    return c ? [
                        c.gain.gain.toFixed(4),
                        c.gain.standardError.toFixed(4)
                    ] : [
                        "",
                        ""
                    ];
                })
            ].join(","));
        }), n.push(""), n.push("Spread Each Source Causes Alone (standard deviation in inches)"), n.push([
            "Range (yards)",
            "Baseline horizontal",
            "Baseline vertical",
            ...i.flatMap((o)=>[
                    `${o} horizontal`,
                    `${o} vertical`
                ])
        ].join(",")), e.ranges.forEach((o, l)=>{
            const a = s("baseline", null).spread[l];
            n.push([
                o,
                a.x.toFixed(2),
                a.y.toFixed(2),
                ...jt.flatMap((u)=>{
                    const c = s("alone", u.id).spread[l];
                    return [
                        c.x.toFixed(2),
                        c.y.toFixed(2)
                    ];
                })
            ].join(","));
        }), n.push(""), n.push("Range for a Given Hit Probability with Each Source Removed"), n.push("P(hit) (%),Run,Range (yards),Interval low (yards),Interval high (yards),Moved (yards),Past transonic start,Note");
        const r = (o)=>o !== null && Number.isFinite(o) ? o.toFixed(0) : "";
        return t.forEach((o)=>{
            const l = rg(e, o), a = (u, c, h)=>{
                const f = c.range !== null && Number.isFinite(c.range);
                n.push([
                    o,
                    u,
                    r(c.range),
                    r(c.low),
                    r(c.high),
                    h !== null ? h.toFixed(0) : "",
                    c.pastTransonic ? "yes" : "",
                    f ? "" : Cs(c.rangeText)
                ].join(","));
            };
            a("Baseline", l.baseline, null), jt.forEach((u)=>{
                const c = l.rows.find((h)=>h.source.id === u.id);
                c && a(`Without ${u.label}`, c.without, c.moved);
            });
        }), n.join(`
`);
    }
    function Oo(e, t) {
        const n = new Blob([
            e
        ], {
            type: "text/csv;charset=utf-8;"
        }), i = document.createElement("a");
        if (i.download !== void 0) {
            const s = URL.createObjectURL(n);
            i.setAttribute("href", s), i.setAttribute("download", t), i.style.visibility = "hidden", document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(s);
        }
    }
    function B0(e, t = "trajectory.csv") {
        const n = I0(e);
        n && Oo(n, t);
    }
    function $0(e, t = e.config.zoneThresholds, n = "monte-carlo-results.csv") {
        const i = F0(e, t);
        i && Oo(i, n);
    }
    function H0(e, t = e.config.zoneThresholds, n = "error-budget.csv") {
        Oo(A0(e, t), n);
    }
    function V0(e) {
        if (!e || e.length === 0) return "";
        const t = [], n = [
            "Range (yd)"
        ];
        e.forEach((r)=>{
            n.push(Cs(r.label), "", "", "");
        }), t.push(n.join(","));
        const i = [
            ""
        ];
        e.forEach(()=>{
            i.push("Drop (in)", "Drift (in)", "Velocity (fps)", "Energy (ft-lbs)");
        }), t.push(i.join(","));
        const s = Math.max(...e.map((r)=>r.data.length));
        for(let r = 0; r < s; r++){
            const o = [
                e[0].data[r]?.range.toFixed(0) || ""
            ];
            e.forEach((l)=>{
                const a = l.data[r];
                a ? o.push(a.drop.toFixed(2), a.drift.toFixed(2), a.velocity.toFixed(0), a.energy.toFixed(0)) : o.push("", "", "", "");
            }), t.push(o.join(","));
        }
        return t.join(`
`);
    }
    function W0(e, t = "trajectory-comparison.csv") {
        const n = V0(e);
        n && Oo(n, t);
    }
    const ug = 1.5, U0 = 32;
    function Y0(e) {
        return Math.max(0, ug - e) * U0;
    }
    function X0(e) {
        return e >= ug ? null : e < 1 ? `Sg ${e.toFixed(2)} is below 1.0: this bullet is not stabilised by this twist, and the trajectory is not reliable.` : `Sg ${e.toFixed(2)} is below 1.5: marginal stability. The effective BC is likely about ${Y0(e).toFixed(0)}% lower than entered, so expect more drop and drift than shown.`;
    }
    function G0() {
        const { trajectory: e, machBands: t, stability: n, displayUnit: i, setDisplayUnit: s } = pe(), [r, o] = R.useState(!1);
        if (!e || e.length === 0) return d.jsx("div", {
            className: "trajectory-table",
            children: 'No trajectory data. Click "Calculate" to compute.'
        });
        const l = t?.transonicStart ?? null, a = t?.subsonicStart ?? null, u = (g, x, b)=>b === 0 ? `${g}: below Mach ${x} from the muzzle` : `${g} (Mach ${x}) at ${b.toFixed(0)} yards`, c = [];
        let h = !1, f = !1;
        const p = ig(i), y = r ? 10 : 6, m = (g, x)=>Pr(Tr(g, x, i), i);
        e.forEach((g, x)=>{
            !h && l !== null && (g.range > l || l === 0) && (c.push(d.jsx("tr", {
                className: "velocity-marker transonic",
                children: d.jsx("td", {
                    colSpan: y,
                    className: "marker-cell",
                    children: u("Transonic", "1.2", l)
                })
            }, `transonic-${x}`)), h = !0), !f && a !== null && (g.range > a || a === 0) && (c.push(d.jsx("tr", {
                className: "velocity-marker subsonic",
                children: d.jsx("td", {
                    colSpan: y,
                    className: "marker-cell",
                    children: u("Subsonic", "1.0", a)
                })
            }, `subsonic-${x}`)), f = !0);
            const b = Tr(g.drop, g.range, i), w = Tr(g.drift, g.range, i);
            c.push(d.jsxs("tr", {
                children: [
                    d.jsx("td", {
                        children: g.range.toFixed(0)
                    }),
                    d.jsx("td", {
                        children: Pr(b, i)
                    }),
                    d.jsx("td", {
                        children: Pr(w, i)
                    }),
                    d.jsx("td", {
                        children: g.velocity.toFixed(0)
                    }),
                    d.jsx("td", {
                        children: g.energy.toFixed(0)
                    }),
                    d.jsx("td", {
                        children: g.timeOfFlight.toFixed(3)
                    }),
                    r && d.jsxs(d.Fragment, {
                        children: [
                            d.jsx("td", {
                                children: g.mach.toFixed(2)
                            }),
                            d.jsx("td", {
                                children: m(g.spinDrift, g.range)
                            }),
                            d.jsx("td", {
                                children: m(g.aeroJump, g.range)
                            }),
                            d.jsx("td", {
                                children: m(g.coriolisVertical, g.range)
                            })
                        ]
                    })
                ]
            }, x));
        });
        const _ = n === null ? null : X0(n), v = ()=>{
            const g = new Date().toISOString().split("T")[0];
            B0(e, `trajectory-${g}.csv`);
        };
        return d.jsxs("div", {
            className: "trajectory-table",
            children: [
                d.jsxs("div", {
                    className: "table-toolbar",
                    children: [
                        d.jsx("h2", {
                            children: "Trajectory Data"
                        }),
                        d.jsxs("div", {
                            className: "table-toolbar-controls",
                            children: [
                                d.jsx("label", {
                                    htmlFor: "unit-selector",
                                    children: "Units"
                                }),
                                d.jsxs("select", {
                                    id: "unit-selector",
                                    value: i,
                                    onChange: (g)=>s(g.target.value),
                                    children: [
                                        d.jsx("option", {
                                            value: "inches",
                                            children: "Inches"
                                        }),
                                        d.jsx("option", {
                                            value: "MOA",
                                            children: "MOA"
                                        }),
                                        d.jsx("option", {
                                            value: "MIL",
                                            children: "MIL"
                                        })
                                    ]
                                }),
                                d.jsxs("label", {
                                    children: [
                                        d.jsx("input", {
                                            type: "checkbox",
                                            checked: r,
                                            onChange: (g)=>o(g.target.checked)
                                        }),
                                        " ",
                                        "Components"
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                n !== null && d.jsxs("p", {
                    className: "form-note",
                    children: [
                        "Gyroscopic stability (Sg): ",
                        n.toFixed(2)
                    ]
                }),
                _ && d.jsx("p", {
                    className: "form-note warning",
                    children: _
                }),
                d.jsx("div", {
                    className: "table-scroll",
                    children: d.jsxs("table", {
                        children: [
                            d.jsx("thead", {
                                children: d.jsxs("tr", {
                                    children: [
                                        d.jsx("th", {
                                            children: "Range (yd)"
                                        }),
                                        d.jsxs("th", {
                                            children: [
                                                "Drop (",
                                                p,
                                                ")"
                                            ]
                                        }),
                                        d.jsxs("th", {
                                            children: [
                                                "Drift (",
                                                p,
                                                ")"
                                            ]
                                        }),
                                        d.jsx("th", {
                                            children: "Velocity (fps)"
                                        }),
                                        d.jsx("th", {
                                            children: "Energy (ft-lbs)"
                                        }),
                                        d.jsx("th", {
                                            children: "Time (s)"
                                        }),
                                        r && d.jsxs(d.Fragment, {
                                            children: [
                                                d.jsx("th", {
                                                    children: "Mach"
                                                }),
                                                d.jsxs("th", {
                                                    children: [
                                                        "Spin (",
                                                        p,
                                                        ")"
                                                    ]
                                                }),
                                                d.jsxs("th", {
                                                    children: [
                                                        "Aero Jump (",
                                                        p,
                                                        ")"
                                                    ]
                                                }),
                                                d.jsxs("th", {
                                                    children: [
                                                        "Coriolis V (",
                                                        p,
                                                        ")"
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            }),
                            d.jsx("tbody", {
                                children: c
                            })
                        ]
                    })
                }),
                d.jsx("div", {
                    className: "export-row",
                    children: d.jsx("button", {
                        type: "button",
                        className: "secondary",
                        onClick: v,
                        children: "Export CSV"
                    })
                })
            ]
        });
    }
    function Q0(e) {
        const t = Wt.find((n)=>n.target.shape === e);
        return t ? t.target : {
            shape: "rectangle",
            widthIn: 18,
            heightIn: 30
        };
    }
    function K0() {
        const { monteCarloConfig: e, setMonteCarloConfig: t } = pe(), n = e.target, i = (s)=>t({
                target: s
            });
        return d.jsxs(d.Fragment, {
            children: [
                d.jsxs("div", {
                    className: "form-group",
                    children: [
                        d.jsx("label", {
                            children: "Shape"
                        }),
                        d.jsx("select", {
                            value: n.shape,
                            onChange: (s)=>i(Q0(s.target.value)),
                            children: Object.keys(ks).map((s)=>d.jsx("option", {
                                    value: s,
                                    children: ks[s]
                                }, s))
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "form-group",
                    children: [
                        d.jsx("label", {
                            children: "Preset"
                        }),
                        d.jsxs("select", {
                            value: "",
                            onChange: (s)=>{
                                const r = Wt[Number(s.target.value)];
                                r && i(r.target);
                            },
                            children: [
                                d.jsx("option", {
                                    value: "",
                                    children: "Choose…"
                                }),
                                Wt.map((s, r)=>d.jsx("option", {
                                        value: r,
                                        children: s.label
                                    }, s.label))
                            ]
                        })
                    ]
                }),
                n.shape === "rectangle" && d.jsxs(d.Fragment, {
                    children: [
                        d.jsx($, {
                            label: "Width (in)",
                            value: n.widthIn,
                            onChange: (s)=>i({
                                    ...n,
                                    widthIn: s
                                }),
                            defaultValue: 18,
                            min: .1
                        }),
                        d.jsx($, {
                            label: "Height (in)",
                            value: n.heightIn,
                            onChange: (s)=>i({
                                    ...n,
                                    heightIn: s
                                }),
                            defaultValue: 30,
                            min: .1
                        })
                    ]
                }),
                n.shape === "circle" && d.jsx($, {
                    label: "Radius (in)",
                    value: n.radiusIn,
                    onChange: (s)=>i({
                            ...n,
                            radiusIn: s
                        }),
                    defaultValue: 6,
                    step: "0.5",
                    min: .1
                }),
                n.shape === "ellipse" && d.jsxs(d.Fragment, {
                    children: [
                        d.jsx($, {
                            label: "Width (in)",
                            value: n.widthIn,
                            onChange: (s)=>i({
                                    ...n,
                                    widthIn: s
                                }),
                            defaultValue: 10,
                            step: "0.5",
                            min: .1
                        }),
                        d.jsx($, {
                            label: "Height (in)",
                            value: n.heightIn,
                            onChange: (s)=>i({
                                    ...n,
                                    heightIn: s
                                }),
                            defaultValue: 8,
                            step: "0.5",
                            min: .1
                        })
                    ]
                }),
                n.shape === "silhouette" && d.jsxs(d.Fragment, {
                    children: [
                        d.jsx($, {
                            label: "Body width (in)",
                            value: n.bodyWidthIn,
                            onChange: (s)=>i({
                                    ...n,
                                    bodyWidthIn: s
                                }),
                            defaultValue: 17.7,
                            step: "0.1",
                            min: .1
                        }),
                        d.jsx($, {
                            label: "Body height (in)",
                            value: n.bodyHeightIn,
                            onChange: (s)=>i({
                                    ...n,
                                    bodyHeightIn: s
                                }),
                            defaultValue: 16.7,
                            step: "0.1",
                            min: .1
                        }),
                        d.jsx($, {
                            label: "Head width (in)",
                            value: n.headWidthIn,
                            onChange: (s)=>i({
                                    ...n,
                                    headWidthIn: s
                                }),
                            defaultValue: 5.9,
                            step: "0.1",
                            min: .1
                        }),
                        d.jsx($, {
                            label: "Head height (in)",
                            value: n.headHeightIn,
                            onChange: (s)=>i({
                                    ...n,
                                    headHeightIn: s
                                }),
                            defaultValue: 5.9,
                            step: "0.1",
                            min: .1
                        }),
                        d.jsx("p", {
                            className: "form-note wide",
                            children: "Aim point is the body centre; the head sits on top of the body."
                        })
                    ]
                })
            ]
        });
    }
    const Z0 = [
        {
            key: "muzzleVelocitySD",
            label: "Muzzle Velocity (fps)",
            step: "0.1"
        },
        {
            key: "windSpeedSD",
            label: "Wind Speed (mph)",
            step: "0.1"
        },
        {
            key: "windDirectionSD",
            label: "Wind Direction (°)",
            step: "0.1"
        },
        {
            key: "rangeErrorSD",
            label: "Range (yd)",
            step: "0.1"
        },
        {
            key: "cantSD",
            label: "Cant (°)",
            step: "0.1"
        },
        {
            key: "dragFactorSD",
            label: "Drag Factor / BC (%)",
            step: "0.1"
        },
        {
            key: "meanRadiusMOA",
            label: "Rifle Mean Radius (MOA)",
            step: "0.05"
        }
    ], q0 = [
        {
            key: "temperatureSD",
            label: "Temperature (°F)",
            step: "0.5"
        },
        {
            key: "pressureSD",
            label: "Pressure (inHg)",
            step: "0.01"
        },
        {
            key: "humiditySD",
            label: "Humidity (%)",
            step: "1"
        },
        {
            key: "inclinationSD",
            label: "Inclination (°)",
            step: "0.1"
        },
        {
            key: "azimuthSD",
            label: "Azimuth (°)",
            step: "0.5"
        },
        {
            key: "latitudeSD",
            label: "Latitude (°)",
            step: "0.5"
        }
    ];
    function J0(e) {
        const t = Object.keys(Ss.medium);
        return [
            "high",
            "medium",
            "low"
        ].find((i)=>t.every((s)=>Ss[i][s] === e[s])) ?? "custom";
    }
    function dd({ field: e }) {
        const { monteCarloConfig: t, setMonteCarloConfig: n } = pe(), i = vn({
            value: t.uncertainties[e.key],
            onChange: (s)=>n({
                    uncertainties: {
                        ...t.uncertainties,
                        [e.key]: s
                    }
                }),
            defaultValue: Ss.medium[e.key]
        });
        return d.jsxs("div", {
            className: "form-group",
            children: [
                d.jsx("label", {
                    children: e.label
                }),
                d.jsx("input", {
                    type: "number",
                    inputMode: "decimal",
                    step: e.step,
                    ...i
                })
            ]
        });
    }
    function ex() {
        const { monteCarloConfig: e, setMonteCarloConfig: t } = pe(), n = (y)=>{
            y !== "custom" && t({
                uncertainties: Ss[y]
            });
        }, i = J0(e.uncertainties), s = vn({
            value: e.iterations,
            onChange: (y)=>t({
                    iterations: y
                }),
            defaultValue: 1e3,
            min: 100,
            max: 5e3
        }), r = vn({
            value: e.maxRange,
            onChange: (y)=>t({
                    maxRange: y
                }),
            defaultValue: 1e3,
            min: 100,
            max: 2e3
        }), o = e.stopRule.mode === "standardError" ? e.stopRule.targetPoints : 1, l = vn({
            value: o,
            onChange: (y)=>t({
                    stopRule: {
                        mode: "standardError",
                        targetPoints: y
                    }
                }),
            defaultValue: 1,
            min: .2,
            max: 10
        }), a = vn({
            value: e.seed ?? 0,
            onChange: (y)=>t({
                    seed: y > 0 ? Math.floor(y) : null
                }),
            defaultValue: 0,
            min: 0
        }), u = vn({
            value: e.budgetShots,
            onChange: (y)=>t({
                    budgetShots: Math.round(y)
                }),
            defaultValue: 5e3,
            min: 500,
            max: 2e4
        }), [c, h] = R.useState(e.zoneThresholds.join(", ")), f = e.uncertainties, p = `±${f.temperatureSD} °F, ±${f.pressureSD} inHg, ±${f.humiditySD} %, ±${f.inclinationSD}° incl`;
        return d.jsxs("div", {
            className: "monte-carlo-controls",
            children: [
                d.jsxs(rt, {
                    title: "Simulation",
                    children: [
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Max Range (yd)"
                                }),
                                d.jsx("input", {
                                    type: "number",
                                    inputMode: "numeric",
                                    ...r,
                                    min: "100",
                                    max: "2000",
                                    step: "50"
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: e.stopRule.mode === "fixed" ? "Shots" : "Shots (max)"
                                }),
                                d.jsx("input", {
                                    type: "number",
                                    inputMode: "numeric",
                                    ...s,
                                    min: "100",
                                    max: "5000",
                                    step: "100"
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Stop when"
                                }),
                                d.jsxs("select", {
                                    value: e.stopRule.mode,
                                    onChange: (y)=>t({
                                            stopRule: y.target.value === "fixed" ? {
                                                mode: "fixed"
                                            } : {
                                                mode: "standardError",
                                                targetPoints: o
                                            }
                                        }),
                                    children: [
                                        d.jsx("option", {
                                            value: "standardError",
                                            children: "P(hit) known to ± points"
                                        }),
                                        d.jsx("option", {
                                            value: "fixed",
                                            children: "Shot count reached"
                                        })
                                    ]
                                })
                            ]
                        }),
                        e.stopRule.mode === "standardError" && d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "± points (1 σ)"
                                }),
                                d.jsx("input", {
                                    type: "number",
                                    inputMode: "decimal",
                                    step: "0.5",
                                    min: "0.2",
                                    max: "10",
                                    ...l
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Seed (0 = new each run)"
                                }),
                                d.jsx("input", {
                                    type: "number",
                                    inputMode: "numeric",
                                    step: "1",
                                    min: "0",
                                    ...a
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Hit probabilities for the range table (%)"
                                }),
                                d.jsx("input", {
                                    type: "text",
                                    inputMode: "numeric",
                                    value: c,
                                    onChange: (y)=>h(y.target.value),
                                    onBlur: ()=>{
                                        const y = c.split(/[,\s]+/).map(Number).filter((_)=>Number.isFinite(_) && _ > 0 && _ < 100), m = y.length > 0 ? y : [
                                            ...eg
                                        ];
                                        t({
                                            zoneThresholds: m
                                        }), h(m.join(", "));
                                    }
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "form-group",
                            children: [
                                d.jsx("label", {
                                    children: "Error budget shots"
                                }),
                                d.jsx("input", {
                                    type: "number",
                                    inputMode: "numeric",
                                    ...u,
                                    min: "500",
                                    max: "20000",
                                    step: "500"
                                })
                            ]
                        }),
                        d.jsx("div", {
                            className: "form-group wide",
                            children: d.jsxs("label", {
                                children: [
                                    d.jsx("input", {
                                        type: "checkbox",
                                        checked: e.extendRange,
                                        onChange: (y)=>t({
                                                extendRange: y.target.checked
                                            })
                                    }),
                                    " ",
                                    "Extend the range until the lowest hit probability is reached"
                                ]
                            })
                        }),
                        d.jsxs("div", {
                            className: "form-group wide",
                            children: [
                                d.jsx("label", {
                                    children: "Confidence Preset"
                                }),
                                d.jsxs("select", {
                                    onChange: (y)=>n(y.target.value),
                                    value: i,
                                    children: [
                                        d.jsx("option", {
                                            value: "high",
                                            children: "High (tight grouping)"
                                        }),
                                        d.jsx("option", {
                                            value: "medium",
                                            children: "Medium (average shooter)"
                                        }),
                                        d.jsx("option", {
                                            value: "low",
                                            children: "Low (beginner)"
                                        }),
                                        d.jsx("option", {
                                            value: "custom",
                                            children: "Custom (manual values)"
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                d.jsx(rt, {
                    title: "Target",
                    summary: ks[e.target.shape],
                    children: d.jsx(K0, {})
                }),
                d.jsx(rt, {
                    title: "Uncertainties (1 σ)",
                    children: Z0.map((y)=>d.jsx(dd, {
                            field: y
                        }, y.key))
                }),
                d.jsx(rt, {
                    title: "Environmental Uncertainties",
                    summary: p,
                    defaultOpen: !1,
                    children: q0.map((y)=>d.jsx(dd, {
                            field: y
                        }, y.key))
                })
            ]
        });
    }
    function Is(e) {
        return e + .5 | 0;
    }
    const Xt = (e, t, n)=>Math.max(Math.min(e, n), t);
    function Hi(e) {
        return Xt(Is(e * 2.55), 0, 255);
    }
    function sn(e) {
        return Xt(Is(e * 255), 0, 255);
    }
    function Tt(e) {
        return Xt(Is(e / 2.55) / 100, 0, 1);
    }
    function hd(e) {
        return Xt(Is(e * 100), 0, 100);
    }
    const Ue = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        A: 10,
        B: 11,
        C: 12,
        D: 13,
        E: 14,
        F: 15,
        a: 10,
        b: 11,
        c: 12,
        d: 13,
        e: 14,
        f: 15
    }, Ea = [
        ..."0123456789ABCDEF"
    ], tx = (e)=>Ea[e & 15], nx = (e)=>Ea[(e & 240) >> 4] + Ea[e & 15], nr = (e)=>(e & 240) >> 4 === (e & 15), ix = (e)=>nr(e.r) && nr(e.g) && nr(e.b) && nr(e.a);
    function sx(e) {
        var t = e.length, n;
        return e[0] === "#" && (t === 4 || t === 5 ? n = {
            r: 255 & Ue[e[1]] * 17,
            g: 255 & Ue[e[2]] * 17,
            b: 255 & Ue[e[3]] * 17,
            a: t === 5 ? Ue[e[4]] * 17 : 255
        } : (t === 7 || t === 9) && (n = {
            r: Ue[e[1]] << 4 | Ue[e[2]],
            g: Ue[e[3]] << 4 | Ue[e[4]],
            b: Ue[e[5]] << 4 | Ue[e[6]],
            a: t === 9 ? Ue[e[7]] << 4 | Ue[e[8]] : 255
        })), n;
    }
    const rx = (e, t)=>e < 255 ? t(e) : "";
    function ox(e) {
        var t = ix(e) ? tx : nx;
        return e ? "#" + t(e.r) + t(e.g) + t(e.b) + rx(e.a, t) : void 0;
    }
    const lx = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
    function cg(e, t, n) {
        const i = t * Math.min(n, 1 - n), s = (r, o = (r + e / 30) % 12)=>n - i * Math.max(Math.min(o - 3, 9 - o, 1), -1);
        return [
            s(0),
            s(8),
            s(4)
        ];
    }
    function ax(e, t, n) {
        const i = (s, r = (s + e / 60) % 6)=>n - n * t * Math.max(Math.min(r, 4 - r, 1), 0);
        return [
            i(5),
            i(3),
            i(1)
        ];
    }
    function ux(e, t, n) {
        const i = cg(e, 1, .5);
        let s;
        for(t + n > 1 && (s = 1 / (t + n), t *= s, n *= s), s = 0; s < 3; s++)i[s] *= 1 - t - n, i[s] += t;
        return i;
    }
    function cx(e, t, n, i, s) {
        return e === s ? (t - n) / i + (t < n ? 6 : 0) : t === s ? (n - e) / i + 2 : (e - t) / i + 4;
    }
    function zu(e) {
        const n = e.r / 255, i = e.g / 255, s = e.b / 255, r = Math.max(n, i, s), o = Math.min(n, i, s), l = (r + o) / 2;
        let a, u, c;
        return r !== o && (c = r - o, u = l > .5 ? c / (2 - r - o) : c / (r + o), a = cx(n, i, s, c, r), a = a * 60 + .5), [
            a | 0,
            u || 0,
            l
        ];
    }
    function Ou(e, t, n, i) {
        return (Array.isArray(t) ? e(t[0], t[1], t[2]) : e(t, n, i)).map(sn);
    }
    function Nu(e, t, n) {
        return Ou(cg, e, t, n);
    }
    function dx(e, t, n) {
        return Ou(ux, e, t, n);
    }
    function hx(e, t, n) {
        return Ou(ax, e, t, n);
    }
    function dg(e) {
        return (e % 360 + 360) % 360;
    }
    function fx(e) {
        const t = lx.exec(e);
        let n = 255, i;
        if (!t) return;
        t[5] !== i && (n = t[6] ? Hi(+t[5]) : sn(+t[5]));
        const s = dg(+t[2]), r = +t[3] / 100, o = +t[4] / 100;
        return t[1] === "hwb" ? i = dx(s, r, o) : t[1] === "hsv" ? i = hx(s, r, o) : i = Nu(s, r, o), {
            r: i[0],
            g: i[1],
            b: i[2],
            a: n
        };
    }
    function px(e, t) {
        var n = zu(e);
        n[0] = dg(n[0] + t), n = Nu(n), e.r = n[0], e.g = n[1], e.b = n[2];
    }
    function gx(e) {
        if (!e) return;
        const t = zu(e), n = t[0], i = hd(t[1]), s = hd(t[2]);
        return e.a < 255 ? `hsla(${n}, ${i}%, ${s}%, ${Tt(e.a)})` : `hsl(${n}, ${i}%, ${s}%)`;
    }
    const fd = {
        x: "dark",
        Z: "light",
        Y: "re",
        X: "blu",
        W: "gr",
        V: "medium",
        U: "slate",
        A: "ee",
        T: "ol",
        S: "or",
        B: "ra",
        C: "lateg",
        D: "ights",
        R: "in",
        Q: "turquois",
        E: "hi",
        P: "ro",
        O: "al",
        N: "le",
        M: "de",
        L: "yello",
        F: "en",
        K: "ch",
        G: "arks",
        H: "ea",
        I: "ightg",
        J: "wh"
    }, pd = {
        OiceXe: "f0f8ff",
        antiquewEte: "faebd7",
        aqua: "ffff",
        aquamarRe: "7fffd4",
        azuY: "f0ffff",
        beige: "f5f5dc",
        bisque: "ffe4c4",
        black: "0",
        blanKedOmond: "ffebcd",
        Xe: "ff",
        XeviTet: "8a2be2",
        bPwn: "a52a2a",
        burlywood: "deb887",
        caMtXe: "5f9ea0",
        KartYuse: "7fff00",
        KocTate: "d2691e",
        cSO: "ff7f50",
        cSnflowerXe: "6495ed",
        cSnsilk: "fff8dc",
        crimson: "dc143c",
        cyan: "ffff",
        xXe: "8b",
        xcyan: "8b8b",
        xgTMnPd: "b8860b",
        xWay: "a9a9a9",
        xgYF: "6400",
        xgYy: "a9a9a9",
        xkhaki: "bdb76b",
        xmagFta: "8b008b",
        xTivegYF: "556b2f",
        xSange: "ff8c00",
        xScEd: "9932cc",
        xYd: "8b0000",
        xsOmon: "e9967a",
        xsHgYF: "8fbc8f",
        xUXe: "483d8b",
        xUWay: "2f4f4f",
        xUgYy: "2f4f4f",
        xQe: "ced1",
        xviTet: "9400d3",
        dAppRk: "ff1493",
        dApskyXe: "bfff",
        dimWay: "696969",
        dimgYy: "696969",
        dodgerXe: "1e90ff",
        fiYbrick: "b22222",
        flSOwEte: "fffaf0",
        foYstWAn: "228b22",
        fuKsia: "ff00ff",
        gaRsbSo: "dcdcdc",
        ghostwEte: "f8f8ff",
        gTd: "ffd700",
        gTMnPd: "daa520",
        Way: "808080",
        gYF: "8000",
        gYFLw: "adff2f",
        gYy: "808080",
        honeyMw: "f0fff0",
        hotpRk: "ff69b4",
        RdianYd: "cd5c5c",
        Rdigo: "4b0082",
        ivSy: "fffff0",
        khaki: "f0e68c",
        lavFMr: "e6e6fa",
        lavFMrXsh: "fff0f5",
        lawngYF: "7cfc00",
        NmoncEffon: "fffacd",
        ZXe: "add8e6",
        ZcSO: "f08080",
        Zcyan: "e0ffff",
        ZgTMnPdLw: "fafad2",
        ZWay: "d3d3d3",
        ZgYF: "90ee90",
        ZgYy: "d3d3d3",
        ZpRk: "ffb6c1",
        ZsOmon: "ffa07a",
        ZsHgYF: "20b2aa",
        ZskyXe: "87cefa",
        ZUWay: "778899",
        ZUgYy: "778899",
        ZstAlXe: "b0c4de",
        ZLw: "ffffe0",
        lime: "ff00",
        limegYF: "32cd32",
        lRF: "faf0e6",
        magFta: "ff00ff",
        maPon: "800000",
        VaquamarRe: "66cdaa",
        VXe: "cd",
        VScEd: "ba55d3",
        VpurpN: "9370db",
        VsHgYF: "3cb371",
        VUXe: "7b68ee",
        VsprRggYF: "fa9a",
        VQe: "48d1cc",
        VviTetYd: "c71585",
        midnightXe: "191970",
        mRtcYam: "f5fffa",
        mistyPse: "ffe4e1",
        moccasR: "ffe4b5",
        navajowEte: "ffdead",
        navy: "80",
        Tdlace: "fdf5e6",
        Tive: "808000",
        TivedBb: "6b8e23",
        Sange: "ffa500",
        SangeYd: "ff4500",
        ScEd: "da70d6",
        pOegTMnPd: "eee8aa",
        pOegYF: "98fb98",
        pOeQe: "afeeee",
        pOeviTetYd: "db7093",
        papayawEp: "ffefd5",
        pHKpuff: "ffdab9",
        peru: "cd853f",
        pRk: "ffc0cb",
        plum: "dda0dd",
        powMrXe: "b0e0e6",
        purpN: "800080",
        YbeccapurpN: "663399",
        Yd: "ff0000",
        Psybrown: "bc8f8f",
        PyOXe: "4169e1",
        saddNbPwn: "8b4513",
        sOmon: "fa8072",
        sandybPwn: "f4a460",
        sHgYF: "2e8b57",
        sHshell: "fff5ee",
        siFna: "a0522d",
        silver: "c0c0c0",
        skyXe: "87ceeb",
        UXe: "6a5acd",
        UWay: "708090",
        UgYy: "708090",
        snow: "fffafa",
        sprRggYF: "ff7f",
        stAlXe: "4682b4",
        tan: "d2b48c",
        teO: "8080",
        tEstN: "d8bfd8",
        tomato: "ff6347",
        Qe: "40e0d0",
        viTet: "ee82ee",
        JHt: "f5deb3",
        wEte: "ffffff",
        wEtesmoke: "f5f5f5",
        Lw: "ffff00",
        LwgYF: "9acd32"
    };
    function mx() {
        const e = {}, t = Object.keys(pd), n = Object.keys(fd);
        let i, s, r, o, l;
        for(i = 0; i < t.length; i++){
            for(o = l = t[i], s = 0; s < n.length; s++)r = n[s], l = l.replace(r, fd[r]);
            r = parseInt(pd[o], 16), e[l] = [
                r >> 16 & 255,
                r >> 8 & 255,
                r & 255
            ];
        }
        return e;
    }
    let ir;
    function yx(e) {
        ir || (ir = mx(), ir.transparent = [
            0,
            0,
            0,
            0
        ]);
        const t = ir[e.toLowerCase()];
        return t && {
            r: t[0],
            g: t[1],
            b: t[2],
            a: t.length === 4 ? t[3] : 255
        };
    }
    const vx = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
    function xx(e) {
        const t = vx.exec(e);
        let n = 255, i, s, r;
        if (t) {
            if (t[7] !== i) {
                const o = +t[7];
                n = t[8] ? Hi(o) : Xt(o * 255, 0, 255);
            }
            return i = +t[1], s = +t[3], r = +t[5], i = 255 & (t[2] ? Hi(i) : Xt(i, 0, 255)), s = 255 & (t[4] ? Hi(s) : Xt(s, 0, 255)), r = 255 & (t[6] ? Hi(r) : Xt(r, 0, 255)), {
                r: i,
                g: s,
                b: r,
                a: n
            };
        }
    }
    function _x(e) {
        return e && (e.a < 255 ? `rgba(${e.r}, ${e.g}, ${e.b}, ${Tt(e.a)})` : `rgb(${e.r}, ${e.g}, ${e.b})`);
    }
    const _l = (e)=>e <= .0031308 ? e * 12.92 : Math.pow(e, 1 / 2.4) * 1.055 - .055, $n = (e)=>e <= .04045 ? e / 12.92 : Math.pow((e + .055) / 1.055, 2.4);
    function wx(e, t, n) {
        const i = $n(Tt(e.r)), s = $n(Tt(e.g)), r = $n(Tt(e.b));
        return {
            r: sn(_l(i + n * ($n(Tt(t.r)) - i))),
            g: sn(_l(s + n * ($n(Tt(t.g)) - s))),
            b: sn(_l(r + n * ($n(Tt(t.b)) - r))),
            a: e.a + n * (t.a - e.a)
        };
    }
    function sr(e, t, n) {
        if (e) {
            let i = zu(e);
            i[t] = Math.max(0, Math.min(i[t] + i[t] * n, t === 0 ? 360 : 1)), i = Nu(i), e.r = i[0], e.g = i[1], e.b = i[2];
        }
    }
    function hg(e, t) {
        return e && Object.assign(t || {}, e);
    }
    function gd(e) {
        var t = {
            r: 0,
            g: 0,
            b: 0,
            a: 255
        };
        return Array.isArray(e) ? e.length >= 3 && (t = {
            r: e[0],
            g: e[1],
            b: e[2],
            a: 255
        }, e.length > 3 && (t.a = sn(e[3]))) : (t = hg(e, {
            r: 0,
            g: 0,
            b: 0,
            a: 1
        }), t.a = sn(t.a)), t;
    }
    function bx(e) {
        return e.charAt(0) === "r" ? xx(e) : fx(e);
    }
    class js {
        constructor(t){
            if (t instanceof js) return t;
            const n = typeof t;
            let i;
            n === "object" ? i = gd(t) : n === "string" && (i = sx(t) || yx(t) || bx(t)), this._rgb = i, this._valid = !!i;
        }
        get valid() {
            return this._valid;
        }
        get rgb() {
            var t = hg(this._rgb);
            return t && (t.a = Tt(t.a)), t;
        }
        set rgb(t) {
            this._rgb = gd(t);
        }
        rgbString() {
            return this._valid ? _x(this._rgb) : void 0;
        }
        hexString() {
            return this._valid ? ox(this._rgb) : void 0;
        }
        hslString() {
            return this._valid ? gx(this._rgb) : void 0;
        }
        mix(t, n) {
            if (t) {
                const i = this.rgb, s = t.rgb;
                let r;
                const o = n === r ? .5 : n, l = 2 * o - 1, a = i.a - s.a, u = ((l * a === -1 ? l : (l + a) / (1 + l * a)) + 1) / 2;
                r = 1 - u, i.r = 255 & u * i.r + r * s.r + .5, i.g = 255 & u * i.g + r * s.g + .5, i.b = 255 & u * i.b + r * s.b + .5, i.a = o * i.a + (1 - o) * s.a, this.rgb = i;
            }
            return this;
        }
        interpolate(t, n) {
            return t && (this._rgb = wx(this._rgb, t._rgb, n)), this;
        }
        clone() {
            return new js(this.rgb);
        }
        alpha(t) {
            return this._rgb.a = sn(t), this;
        }
        clearer(t) {
            const n = this._rgb;
            return n.a *= 1 - t, this;
        }
        greyscale() {
            const t = this._rgb, n = Is(t.r * .3 + t.g * .59 + t.b * .11);
            return t.r = t.g = t.b = n, this;
        }
        opaquer(t) {
            const n = this._rgb;
            return n.a *= 1 + t, this;
        }
        negate() {
            const t = this._rgb;
            return t.r = 255 - t.r, t.g = 255 - t.g, t.b = 255 - t.b, this;
        }
        lighten(t) {
            return sr(this._rgb, 2, t), this;
        }
        darken(t) {
            return sr(this._rgb, 2, -t), this;
        }
        saturate(t) {
            return sr(this._rgb, 1, t), this;
        }
        desaturate(t) {
            return sr(this._rgb, 1, -t), this;
        }
        rotate(t) {
            return px(this._rgb, t), this;
        }
    }
    function bt() {}
    const Sx = (()=>{
        let e = 0;
        return ()=>e++;
    })();
    function W(e) {
        return e == null;
    }
    function ue(e) {
        if (Array.isArray && Array.isArray(e)) return !0;
        const t = Object.prototype.toString.call(e);
        return t.slice(0, 7) === "[object" && t.slice(-6) === "Array]";
    }
    function A(e) {
        return e !== null && Object.prototype.toString.call(e) === "[object Object]";
    }
    function ke(e) {
        return (typeof e == "number" || e instanceof Number) && isFinite(+e);
    }
    function ft(e, t) {
        return ke(e) ? e : t;
    }
    function F(e, t) {
        return typeof e > "u" ? t : e;
    }
    const kx = (e, t)=>typeof e == "string" && e.endsWith("%") ? parseFloat(e) / 100 * t : +e;
    function K(e, t, n) {
        if (e && typeof e.call == "function") return e.apply(n, t);
    }
    function H(e, t, n, i) {
        let s, r, o;
        if (ue(e)) for(r = e.length, s = 0; s < r; s++)t.call(n, e[s], s);
        else if (A(e)) for(o = Object.keys(e), r = o.length, s = 0; s < r; s++)t.call(n, e[o[s]], o[s]);
    }
    function ao(e, t) {
        let n, i, s, r;
        if (!e || !t || e.length !== t.length) return !1;
        for(n = 0, i = e.length; n < i; ++n)if (s = e[n], r = t[n], s.datasetIndex !== r.datasetIndex || s.index !== r.index) return !1;
        return !0;
    }
    function uo(e) {
        if (ue(e)) return e.map(uo);
        if (A(e)) {
            const t = Object.create(null), n = Object.keys(e), i = n.length;
            let s = 0;
            for(; s < i; ++s)t[n[s]] = uo(e[n[s]]);
            return t;
        }
        return e;
    }
    function fg(e) {
        return [
            "__proto__",
            "prototype",
            "constructor"
        ].indexOf(e) === -1;
    }
    function Cx(e, t, n, i) {
        if (!fg(e)) return;
        const s = t[e], r = n[e];
        A(s) && A(r) ? Es(s, r, i) : t[e] = uo(r);
    }
    function Es(e, t, n) {
        const i = ue(t) ? t : [
            t
        ], s = i.length;
        if (!A(e)) return e;
        n = n || {};
        const r = n.merger || Cx;
        let o;
        for(let l = 0; l < s; ++l){
            if (o = i[l], !A(o)) continue;
            const a = Object.keys(o);
            for(let u = 0, c = a.length; u < c; ++u)r(a[u], e, o, n);
        }
        return e;
    }
    function es(e, t) {
        return Es(e, t, {
            merger: jx
        });
    }
    function jx(e, t, n) {
        if (!fg(e)) return;
        const i = t[e], s = n[e];
        A(i) && A(s) ? es(i, s) : Object.prototype.hasOwnProperty.call(t, e) || (t[e] = uo(s));
    }
    const md = {
        "": (e)=>e,
        x: (e)=>e.x,
        y: (e)=>e.y
    };
    function Ex(e) {
        const t = e.split("."), n = [];
        let i = "";
        for (const s of t)i += s, i.endsWith("\\") ? i = i.slice(0, -1) + "." : (n.push(i), i = "");
        return n;
    }
    function Mx(e) {
        const t = Ex(e);
        return (n)=>{
            for (const i of t){
                if (i === "") break;
                n = n && n[i];
            }
            return n;
        };
    }
    function co(e, t) {
        return (md[t] || (md[t] = Mx(t)))(e);
    }
    function Lu(e) {
        return e.charAt(0).toUpperCase() + e.slice(1);
    }
    const ho = (e)=>typeof e < "u", ln = (e)=>typeof e == "function", yd = (e, t)=>{
        if (e.size !== t.size) return !1;
        for (const n of e)if (!t.has(n)) return !1;
        return !0;
    };
    function Tx(e) {
        return e.type === "mouseup" || e.type === "click" || e.type === "contextmenu";
    }
    const fe = Math.PI, ut = 2 * fe, Px = ut + fe, fo = Number.POSITIVE_INFINITY, Dx = fe / 180, ot = fe / 2, dn = fe / 4, vd = fe * 2 / 3, pg = Math.log10, yi = Math.sign;
    function ts(e, t, n) {
        return Math.abs(e - t) < n;
    }
    function xd(e) {
        const t = Math.round(e);
        e = ts(e, t, e / 1e3) ? t : e;
        const n = Math.pow(10, Math.floor(pg(e))), i = e / n;
        return (i <= 1 ? 1 : i <= 2 ? 2 : i <= 5 ? 5 : 10) * n;
    }
    function Rx(e) {
        const t = [], n = Math.sqrt(e);
        let i;
        for(i = 1; i < n; i++)e % i === 0 && (t.push(i), t.push(e / i));
        return n === (n | 0) && t.push(n), t.sort((s, r)=>s - r).pop(), t;
    }
    function zx(e) {
        return typeof e == "symbol" || typeof e == "object" && e !== null && !(Symbol.toPrimitive in e || "toString" in e || "valueOf" in e);
    }
    function vi(e) {
        return !zx(e) && !isNaN(parseFloat(e)) && isFinite(e);
    }
    function Ox(e, t) {
        const n = Math.round(e);
        return n - t <= e && n + t >= e;
    }
    function Nx(e, t, n) {
        let i, s, r;
        for(i = 0, s = e.length; i < s; i++)r = e[i][n], isNaN(r) || (t.min = Math.min(t.min, r), t.max = Math.max(t.max, r));
    }
    function Sn(e) {
        return e * (fe / 180);
    }
    function Lx(e) {
        return e * (180 / fe);
    }
    function _d(e) {
        if (!ke(e)) return;
        let t = 1, n = 0;
        for(; Math.round(e * t) / t !== e;)t *= 10, n++;
        return n;
    }
    function Ix(e, t) {
        const n = t.x - e.x, i = t.y - e.y, s = Math.sqrt(n * n + i * i);
        let r = Math.atan2(i, n);
        return r < -.5 * fe && (r += ut), {
            angle: r,
            distance: s
        };
    }
    function Ma(e, t) {
        return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
    }
    function Fx(e, t) {
        return (e - t + Px) % ut - fe;
    }
    function yt(e) {
        return (e % ut + ut) % ut;
    }
    function gg(e, t, n, i) {
        const s = yt(e), r = yt(t), o = yt(n), l = yt(r - s), a = yt(o - s), u = yt(s - r), c = yt(s - o);
        return s === r || s === o || i && r === o || l > a && u < c;
    }
    function Qe(e, t, n) {
        return Math.max(t, Math.min(n, e));
    }
    function Ax(e) {
        return Qe(e, -32768, 32767);
    }
    function ei(e, t, n, i = 1e-6) {
        return e >= Math.min(t, n) - i && e <= Math.max(t, n) + i;
    }
    function Iu(e, t, n) {
        n = n || ((o)=>e[o] < t);
        let i = e.length - 1, s = 0, r;
        for(; i - s > 1;)r = s + i >> 1, n(r) ? s = r : i = r;
        return {
            lo: s,
            hi: i
        };
    }
    const kn = (e, t, n, i)=>Iu(e, n, i ? (s)=>{
            const r = e[s][t];
            return r < n || r === n && e[s + 1][t] === n;
        } : (s)=>e[s][t] < n), Bx = (e, t, n)=>Iu(e, n, (i)=>e[i][t] >= n);
    function $x(e, t, n) {
        let i = 0, s = e.length;
        for(; i < s && e[i] < t;)i++;
        for(; s > i && e[s - 1] > n;)s--;
        return i > 0 || s < e.length ? e.slice(i, s) : e;
    }
    const mg = [
        "push",
        "pop",
        "shift",
        "splice",
        "unshift"
    ];
    function Hx(e, t) {
        if (e._chartjs) {
            e._chartjs.listeners.push(t);
            return;
        }
        Object.defineProperty(e, "_chartjs", {
            configurable: !0,
            enumerable: !1,
            value: {
                listeners: [
                    t
                ]
            }
        }), mg.forEach((n)=>{
            const i = "_onData" + Lu(n), s = e[n];
            Object.defineProperty(e, n, {
                configurable: !0,
                enumerable: !1,
                value (...r) {
                    const o = s.apply(this, r);
                    return e._chartjs.listeners.forEach((l)=>{
                        typeof l[i] == "function" && l[i](...r);
                    }), o;
                }
            });
        });
    }
    function wd(e, t) {
        const n = e._chartjs;
        if (!n) return;
        const i = n.listeners, s = i.indexOf(t);
        s !== -1 && i.splice(s, 1), !(i.length > 0) && (mg.forEach((r)=>{
            delete e[r];
        }), delete e._chartjs);
    }
    function Vx(e) {
        const t = new Set(e);
        return t.size === e.length ? e : Array.from(t);
    }
    const yg = function() {
        return typeof window > "u" ? function(e) {
            return e();
        } : window.requestAnimationFrame;
    }();
    function vg(e, t) {
        let n = [], i = !1;
        return function(...s) {
            n = s, i || (i = !0, yg.call(window, ()=>{
                i = !1, e.apply(t, n);
            }));
        };
    }
    function Wx(e, t) {
        let n;
        return function(...i) {
            return t ? (clearTimeout(n), n = setTimeout(e, t, i)) : e.apply(this, i), t;
        };
    }
    const Fu = (e)=>e === "start" ? "left" : e === "end" ? "right" : "center", _e = (e, t, n)=>e === "start" ? t : e === "end" ? n : (t + n) / 2, Ux = (e, t, n, i)=>e === (i ? "left" : "right") ? n : e === "center" ? (t + n) / 2 : t;
    function xg(e, t, n) {
        const i = t.length;
        let s = 0, r = i;
        if (e._sorted) {
            const { iScale: o, vScale: l, _parsed: a } = e, u = e.dataset && e.dataset.options ? e.dataset.options.spanGaps : null, c = o.axis, { min: h, max: f, minDefined: p, maxDefined: y } = o.getUserBounds();
            if (p) {
                if (s = Math.min(kn(a, c, h).lo, n ? i : kn(t, c, o.getPixelForValue(h)).lo), u) {
                    const m = a.slice(0, s + 1).reverse().findIndex((_)=>!W(_[l.axis]));
                    s -= Math.max(0, m);
                }
                s = Qe(s, 0, i - 1);
            }
            if (y) {
                let m = Math.max(kn(a, o.axis, f, !0).hi + 1, n ? 0 : kn(t, c, o.getPixelForValue(f), !0).hi + 1);
                if (u) {
                    const _ = a.slice(m - 1).findIndex((v)=>!W(v[l.axis]));
                    m += Math.max(0, _);
                }
                r = Qe(m, s, i) - s;
            } else r = i - s;
        }
        return {
            start: s,
            count: r
        };
    }
    function _g(e) {
        const { xScale: t, yScale: n, _scaleRanges: i } = e, s = {
            xmin: t.min,
            xmax: t.max,
            ymin: n.min,
            ymax: n.max
        };
        if (!i) return e._scaleRanges = s, !0;
        const r = i.xmin !== t.min || i.xmax !== t.max || i.ymin !== n.min || i.ymax !== n.max;
        return Object.assign(i, s), r;
    }
    const rr = (e)=>e === 0 || e === 1, bd = (e, t, n)=>-(Math.pow(2, 10 * (e -= 1)) * Math.sin((e - t) * ut / n)), Sd = (e, t, n)=>Math.pow(2, -10 * e) * Math.sin((e - t) * ut / n) + 1, ns = {
        linear: (e)=>e,
        easeInQuad: (e)=>e * e,
        easeOutQuad: (e)=>-e * (e - 2),
        easeInOutQuad: (e)=>(e /= .5) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1),
        easeInCubic: (e)=>e * e * e,
        easeOutCubic: (e)=>(e -= 1) * e * e + 1,
        easeInOutCubic: (e)=>(e /= .5) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2),
        easeInQuart: (e)=>e * e * e * e,
        easeOutQuart: (e)=>-((e -= 1) * e * e * e - 1),
        easeInOutQuart: (e)=>(e /= .5) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2),
        easeInQuint: (e)=>e * e * e * e * e,
        easeOutQuint: (e)=>(e -= 1) * e * e * e * e + 1,
        easeInOutQuint: (e)=>(e /= .5) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2),
        easeInSine: (e)=>-Math.cos(e * ot) + 1,
        easeOutSine: (e)=>Math.sin(e * ot),
        easeInOutSine: (e)=>-.5 * (Math.cos(fe * e) - 1),
        easeInExpo: (e)=>e === 0 ? 0 : Math.pow(2, 10 * (e - 1)),
        easeOutExpo: (e)=>e === 1 ? 1 : -Math.pow(2, -10 * e) + 1,
        easeInOutExpo: (e)=>rr(e) ? e : e < .5 ? .5 * Math.pow(2, 10 * (e * 2 - 1)) : .5 * (-Math.pow(2, -10 * (e * 2 - 1)) + 2),
        easeInCirc: (e)=>e >= 1 ? e : -(Math.sqrt(1 - e * e) - 1),
        easeOutCirc: (e)=>Math.sqrt(1 - (e -= 1) * e),
        easeInOutCirc: (e)=>(e /= .5) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
        easeInElastic: (e)=>rr(e) ? e : bd(e, .075, .3),
        easeOutElastic: (e)=>rr(e) ? e : Sd(e, .075, .3),
        easeInOutElastic (e) {
            return rr(e) ? e : e < .5 ? .5 * bd(e * 2, .1125, .45) : .5 + .5 * Sd(e * 2 - 1, .1125, .45);
        },
        easeInBack (e) {
            return e * e * ((1.70158 + 1) * e - 1.70158);
        },
        easeOutBack (e) {
            return (e -= 1) * e * ((1.70158 + 1) * e + 1.70158) + 1;
        },
        easeInOutBack (e) {
            let t = 1.70158;
            return (e /= .5) < 1 ? .5 * (e * e * (((t *= 1.525) + 1) * e - t)) : .5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
        },
        easeInBounce: (e)=>1 - ns.easeOutBounce(1 - e),
        easeOutBounce (e) {
            return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
        },
        easeInOutBounce: (e)=>e < .5 ? ns.easeInBounce(e * 2) * .5 : ns.easeOutBounce(e * 2 - 1) * .5 + .5
    };
    function Au(e) {
        if (e && typeof e == "object") {
            const t = e.toString();
            return t === "[object CanvasPattern]" || t === "[object CanvasGradient]";
        }
        return !1;
    }
    function kd(e) {
        return Au(e) ? e : new js(e);
    }
    function wl(e) {
        return Au(e) ? e : new js(e).saturate(.5).darken(.1).hexString();
    }
    const Yx = [
        "x",
        "y",
        "borderWidth",
        "radius",
        "tension"
    ], Xx = [
        "color",
        "borderColor",
        "backgroundColor"
    ];
    function Gx(e) {
        e.set("animation", {
            delay: void 0,
            duration: 1e3,
            easing: "easeOutQuart",
            fn: void 0,
            from: void 0,
            loop: void 0,
            to: void 0,
            type: void 0
        }), e.describe("animation", {
            _fallback: !1,
            _indexable: !1,
            _scriptable: (t)=>t !== "onProgress" && t !== "onComplete" && t !== "fn"
        }), e.set("animations", {
            colors: {
                type: "color",
                properties: Xx
            },
            numbers: {
                type: "number",
                properties: Yx
            }
        }), e.describe("animations", {
            _fallback: "animation"
        }), e.set("transitions", {
            active: {
                animation: {
                    duration: 400
                }
            },
            resize: {
                animation: {
                    duration: 0
                }
            },
            show: {
                animations: {
                    colors: {
                        from: "transparent"
                    },
                    visible: {
                        type: "boolean",
                        duration: 0
                    }
                }
            },
            hide: {
                animations: {
                    colors: {
                        to: "transparent"
                    },
                    visible: {
                        type: "boolean",
                        easing: "linear",
                        fn: (t)=>t | 0
                    }
                }
            }
        });
    }
    function Qx(e) {
        e.set("layout", {
            autoPadding: !0,
            padding: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0
            }
        });
    }
    const Cd = new Map;
    function Kx(e, t) {
        t = t || {};
        const n = e + JSON.stringify(t);
        let i = Cd.get(n);
        return i || (i = new Intl.NumberFormat(e, t), Cd.set(n, i)), i;
    }
    function wg(e, t, n) {
        return Kx(t, n).format(e);
    }
    const Zx = {
        values (e) {
            return ue(e) ? e : "" + e;
        },
        numeric (e, t, n) {
            if (e === 0) return "0";
            const i = this.chart.options.locale;
            let s, r = e;
            if (n.length > 1) {
                const u = Math.max(Math.abs(n[0].value), Math.abs(n[n.length - 1].value));
                (u < 1e-4 || u > 1e15) && (s = "scientific"), r = qx(e, n);
            }
            const o = pg(Math.abs(r)), l = isNaN(o) ? 1 : Math.max(Math.min(-1 * Math.floor(o), 20), 0), a = {
                notation: s,
                minimumFractionDigits: l,
                maximumFractionDigits: l
            };
            return Object.assign(a, this.options.ticks.format), wg(e, i, a);
        }
    };
    function qx(e, t) {
        let n = t.length > 3 ? t[2].value - t[1].value : t[1].value - t[0].value;
        return Math.abs(n) >= 1 && e !== Math.floor(e) && (n = e - Math.floor(e)), n;
    }
    var bg = {
        formatters: Zx
    };
    function Jx(e) {
        e.set("scale", {
            display: !0,
            offset: !1,
            reverse: !1,
            beginAtZero: !1,
            bounds: "ticks",
            clip: !0,
            grace: 0,
            grid: {
                display: !0,
                lineWidth: 1,
                drawOnChartArea: !0,
                drawTicks: !0,
                tickLength: 8,
                tickWidth: (t, n)=>n.lineWidth,
                tickColor: (t, n)=>n.color,
                offset: !1
            },
            border: {
                display: !0,
                dash: [],
                dashOffset: 0,
                width: 1
            },
            title: {
                display: !1,
                text: "",
                padding: {
                    top: 4,
                    bottom: 4
                }
            },
            ticks: {
                minRotation: 0,
                maxRotation: 50,
                mirror: !1,
                textStrokeWidth: 0,
                textStrokeColor: "",
                padding: 3,
                display: !0,
                autoSkip: !0,
                autoSkipPadding: 3,
                labelOffset: 0,
                callback: bg.formatters.values,
                minor: {},
                major: {},
                align: "center",
                crossAlign: "near",
                showLabelBackdrop: !1,
                backdropColor: "rgba(255, 255, 255, 0.75)",
                backdropPadding: 2
            }
        }), e.route("scale.ticks", "color", "", "color"), e.route("scale.grid", "color", "", "borderColor"), e.route("scale.border", "color", "", "borderColor"), e.route("scale.title", "color", "", "color"), e.describe("scale", {
            _fallback: !1,
            _scriptable: (t)=>!t.startsWith("before") && !t.startsWith("after") && t !== "callback" && t !== "parser",
            _indexable: (t)=>t !== "borderDash" && t !== "tickBorderDash" && t !== "dash"
        }), e.describe("scales", {
            _fallback: "scale"
        }), e.describe("scale.ticks", {
            _scriptable: (t)=>t !== "backdropPadding" && t !== "callback",
            _indexable: (t)=>t !== "backdropPadding"
        });
    }
    const On = Object.create(null), Ta = Object.create(null);
    function is(e, t) {
        if (!t) return e;
        const n = t.split(".");
        for(let i = 0, s = n.length; i < s; ++i){
            const r = n[i];
            e = e[r] || (e[r] = Object.create(null));
        }
        return e;
    }
    function bl(e, t, n) {
        return typeof t == "string" ? Es(is(e, t), n) : Es(is(e, ""), t);
    }
    class e1 {
        constructor(t, n){
            this.animation = void 0, this.backgroundColor = "rgba(0,0,0,0.1)", this.borderColor = "rgba(0,0,0,0.1)", this.color = "#666", this.datasets = {}, this.devicePixelRatio = (i)=>i.chart.platform.getDevicePixelRatio(), this.elements = {}, this.events = [
                "mousemove",
                "mouseout",
                "click",
                "touchstart",
                "touchmove"
            ], this.font = {
                family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
                size: 12,
                style: "normal",
                lineHeight: 1.2,
                weight: null
            }, this.hover = {}, this.hoverBackgroundColor = (i, s)=>wl(s.backgroundColor), this.hoverBorderColor = (i, s)=>wl(s.borderColor), this.hoverColor = (i, s)=>wl(s.color), this.indexAxis = "x", this.interaction = {
                mode: "nearest",
                intersect: !0,
                includeInvisible: !1
            }, this.maintainAspectRatio = !0, this.onHover = null, this.onClick = null, this.parsing = !0, this.plugins = {}, this.responsive = !0, this.scale = void 0, this.scales = {}, this.showLine = !0, this.drawActiveElementsOnTop = !0, this.describe(t), this.apply(n);
        }
        set(t, n) {
            return bl(this, t, n);
        }
        get(t) {
            return is(this, t);
        }
        describe(t, n) {
            return bl(Ta, t, n);
        }
        override(t, n) {
            return bl(On, t, n);
        }
        route(t, n, i, s) {
            const r = is(this, t), o = is(this, i), l = "_" + n;
            Object.defineProperties(r, {
                [l]: {
                    value: r[n],
                    writable: !0
                },
                [n]: {
                    enumerable: !0,
                    get () {
                        const a = this[l], u = o[s];
                        return A(a) ? Object.assign({}, u, a) : F(a, u);
                    },
                    set (a) {
                        this[l] = a;
                    }
                }
            });
        }
        apply(t) {
            t.forEach((n)=>n(this));
        }
    }
    var oe = new e1({
        _scriptable: (e)=>!e.startsWith("on"),
        _indexable: (e)=>e !== "events",
        hover: {
            _fallback: "interaction"
        },
        interaction: {
            _scriptable: !1,
            _indexable: !1
        }
    }, [
        Gx,
        Qx,
        Jx
    ]);
    function t1(e) {
        return !e || W(e.size) || W(e.family) ? null : (e.style ? e.style + " " : "") + (e.weight ? e.weight + " " : "") + e.size + "px " + e.family;
    }
    function jd(e, t, n, i, s) {
        let r = t[s];
        return r || (r = t[s] = e.measureText(s).width, n.push(s)), r > i && (i = r), i;
    }
    function hn(e, t, n) {
        const i = e.currentDevicePixelRatio, s = n !== 0 ? Math.max(n / 2, .5) : 0;
        return Math.round((t - s) * i) / i + s;
    }
    function Ed(e, t) {
        !t && !e || (t = t || e.getContext("2d"), t.save(), t.resetTransform(), t.clearRect(0, 0, e.width, e.height), t.restore());
    }
    function Pa(e, t, n, i) {
        Sg(e, t, n, i, null);
    }
    function Sg(e, t, n, i, s) {
        let r, o, l, a, u, c, h, f;
        const p = t.pointStyle, y = t.rotation, m = t.radius;
        let _ = (y || 0) * Dx;
        if (p && typeof p == "object" && (r = p.toString(), r === "[object HTMLImageElement]" || r === "[object HTMLCanvasElement]")) {
            e.save(), e.translate(n, i), e.rotate(_), e.drawImage(p, -p.width / 2, -p.height / 2, p.width, p.height), e.restore();
            return;
        }
        if (!(isNaN(m) || m <= 0)) {
            switch(e.beginPath(), p){
                default:
                    s ? e.ellipse(n, i, s / 2, m, 0, 0, ut) : e.arc(n, i, m, 0, ut), e.closePath();
                    break;
                case "triangle":
                    c = s ? s / 2 : m, e.moveTo(n + Math.sin(_) * c, i - Math.cos(_) * m), _ += vd, e.lineTo(n + Math.sin(_) * c, i - Math.cos(_) * m), _ += vd, e.lineTo(n + Math.sin(_) * c, i - Math.cos(_) * m), e.closePath();
                    break;
                case "rectRounded":
                    u = m * .516, a = m - u, o = Math.cos(_ + dn) * a, h = Math.cos(_ + dn) * (s ? s / 2 - u : a), l = Math.sin(_ + dn) * a, f = Math.sin(_ + dn) * (s ? s / 2 - u : a), e.arc(n - h, i - l, u, _ - fe, _ - ot), e.arc(n + f, i - o, u, _ - ot, _), e.arc(n + h, i + l, u, _, _ + ot), e.arc(n - f, i + o, u, _ + ot, _ + fe), e.closePath();
                    break;
                case "rect":
                    if (!y) {
                        a = Math.SQRT1_2 * m, c = s ? s / 2 : a, e.rect(n - c, i - a, 2 * c, 2 * a);
                        break;
                    }
                    _ += dn;
                case "rectRot":
                    h = Math.cos(_) * (s ? s / 2 : m), o = Math.cos(_) * m, l = Math.sin(_) * m, f = Math.sin(_) * (s ? s / 2 : m), e.moveTo(n - h, i - l), e.lineTo(n + f, i - o), e.lineTo(n + h, i + l), e.lineTo(n - f, i + o), e.closePath();
                    break;
                case "crossRot":
                    _ += dn;
                case "cross":
                    h = Math.cos(_) * (s ? s / 2 : m), o = Math.cos(_) * m, l = Math.sin(_) * m, f = Math.sin(_) * (s ? s / 2 : m), e.moveTo(n - h, i - l), e.lineTo(n + h, i + l), e.moveTo(n + f, i - o), e.lineTo(n - f, i + o);
                    break;
                case "star":
                    h = Math.cos(_) * (s ? s / 2 : m), o = Math.cos(_) * m, l = Math.sin(_) * m, f = Math.sin(_) * (s ? s / 2 : m), e.moveTo(n - h, i - l), e.lineTo(n + h, i + l), e.moveTo(n + f, i - o), e.lineTo(n - f, i + o), _ += dn, h = Math.cos(_) * (s ? s / 2 : m), o = Math.cos(_) * m, l = Math.sin(_) * m, f = Math.sin(_) * (s ? s / 2 : m), e.moveTo(n - h, i - l), e.lineTo(n + h, i + l), e.moveTo(n + f, i - o), e.lineTo(n - f, i + o);
                    break;
                case "line":
                    o = s ? s / 2 : Math.cos(_) * m, l = Math.sin(_) * m, e.moveTo(n - o, i - l), e.lineTo(n + o, i + l);
                    break;
                case "dash":
                    e.moveTo(n, i), e.lineTo(n + Math.cos(_) * (s ? s / 2 : m), i + Math.sin(_) * m);
                    break;
                case !1:
                    e.closePath();
                    break;
            }
            e.fill(), t.borderWidth > 0 && e.stroke();
        }
    }
    function Ms(e, t, n) {
        return n = n || .5, !t || e && e.x > t.left - n && e.x < t.right + n && e.y > t.top - n && e.y < t.bottom + n;
    }
    function No(e, t) {
        e.save(), e.beginPath(), e.rect(t.left, t.top, t.right - t.left, t.bottom - t.top), e.clip();
    }
    function Lo(e) {
        e.restore();
    }
    function n1(e, t, n, i, s) {
        if (!t) return e.lineTo(n.x, n.y);
        if (s === "middle") {
            const r = (t.x + n.x) / 2;
            e.lineTo(r, t.y), e.lineTo(r, n.y);
        } else s === "after" != !!i ? e.lineTo(t.x, n.y) : e.lineTo(n.x, t.y);
        e.lineTo(n.x, n.y);
    }
    function i1(e, t, n, i) {
        if (!t) return e.lineTo(n.x, n.y);
        e.bezierCurveTo(i ? t.cp1x : t.cp2x, i ? t.cp1y : t.cp2y, i ? n.cp2x : n.cp1x, i ? n.cp2y : n.cp1y, n.x, n.y);
    }
    function s1(e, t) {
        t.translation && e.translate(t.translation[0], t.translation[1]), W(t.rotation) || e.rotate(t.rotation), t.color && (e.fillStyle = t.color), t.textAlign && (e.textAlign = t.textAlign), t.textBaseline && (e.textBaseline = t.textBaseline);
    }
    function r1(e, t, n, i, s) {
        if (s.strikethrough || s.underline) {
            const r = e.measureText(i), o = t - r.actualBoundingBoxLeft, l = t + r.actualBoundingBoxRight, a = n - r.actualBoundingBoxAscent, u = n + r.actualBoundingBoxDescent, c = s.strikethrough ? (a + u) / 2 : u;
            e.strokeStyle = e.fillStyle, e.beginPath(), e.lineWidth = s.decorationWidth || 2, e.moveTo(o, c), e.lineTo(l, c), e.stroke();
        }
    }
    function o1(e, t) {
        const n = e.fillStyle;
        e.fillStyle = t.color, e.fillRect(t.left, t.top, t.width, t.height), e.fillStyle = n;
    }
    function Ts(e, t, n, i, s, r = {}) {
        const o = ue(t) ? t : [
            t
        ], l = r.strokeWidth > 0 && r.strokeColor !== "";
        let a, u;
        for(e.save(), e.font = s.string, s1(e, r), a = 0; a < o.length; ++a)u = o[a], r.backdrop && o1(e, r.backdrop), l && (r.strokeColor && (e.strokeStyle = r.strokeColor), W(r.strokeWidth) || (e.lineWidth = r.strokeWidth), e.strokeText(u, n, i, r.maxWidth)), e.fillText(u, n, i, r.maxWidth), r1(e, n, i, u, r), i += Number(s.lineHeight);
        e.restore();
    }
    function Da(e, t) {
        const { x: n, y: i, w: s, h: r, radius: o } = t;
        e.arc(n + o.topLeft, i + o.topLeft, o.topLeft, 1.5 * fe, fe, !0), e.lineTo(n, i + r - o.bottomLeft), e.arc(n + o.bottomLeft, i + r - o.bottomLeft, o.bottomLeft, fe, ot, !0), e.lineTo(n + s - o.bottomRight, i + r), e.arc(n + s - o.bottomRight, i + r - o.bottomRight, o.bottomRight, ot, 0, !0), e.lineTo(n + s, i + o.topRight), e.arc(n + s - o.topRight, i + o.topRight, o.topRight, 0, -ot, !0), e.lineTo(n + o.topLeft, i);
    }
    const l1 = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/, a1 = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
    function u1(e, t) {
        const n = ("" + e).match(l1);
        if (!n || n[1] === "normal") return t * 1.2;
        switch(e = +n[2], n[3]){
            case "px":
                return e;
            case "%":
                e /= 100;
                break;
        }
        return t * e;
    }
    const c1 = (e)=>+e || 0;
    function kg(e, t) {
        const n = {}, i = A(t), s = i ? Object.keys(t) : t, r = A(e) ? i ? (o)=>F(e[o], e[t[o]]) : (o)=>e[o] : ()=>e;
        for (const o of s)n[o] = c1(r(o));
        return n;
    }
    function d1(e) {
        return kg(e, {
            top: "y",
            right: "x",
            bottom: "y",
            left: "x"
        });
    }
    function ss(e) {
        return kg(e, [
            "topLeft",
            "topRight",
            "bottomLeft",
            "bottomRight"
        ]);
    }
    function et(e) {
        const t = d1(e);
        return t.width = t.left + t.right, t.height = t.top + t.bottom, t;
    }
    function be(e, t) {
        e = e || {}, t = t || oe.font;
        let n = F(e.size, t.size);
        typeof n == "string" && (n = parseInt(n, 10));
        let i = F(e.style, t.style);
        i && !("" + i).match(a1) && (console.warn('Invalid font style specified: "' + i + '"'), i = void 0);
        const s = {
            family: F(e.family, t.family),
            lineHeight: u1(F(e.lineHeight, t.lineHeight), n),
            size: n,
            style: i,
            weight: F(e.weight, t.weight),
            string: ""
        };
        return s.string = t1(s), s;
    }
    function or(e, t, n, i) {
        let s, r, o;
        for(s = 0, r = e.length; s < r; ++s)if (o = e[s], o !== void 0 && o !== void 0) return o;
    }
    function h1(e, t, n) {
        const { min: i, max: s } = e, r = kx(t, (s - i) / 2), o = (l, a)=>n && l === 0 ? 0 : l + a;
        return {
            min: o(i, -Math.abs(r)),
            max: o(s, r)
        };
    }
    function In(e, t) {
        return Object.assign(Object.create(e), t);
    }
    function Bu(e, t = [
        ""
    ], n, i, s = ()=>e[0]) {
        const r = n || e;
        typeof i > "u" && (i = Mg("_fallback", e));
        const o = {
            [Symbol.toStringTag]: "Object",
            _cacheable: !0,
            _scopes: e,
            _rootScopes: r,
            _fallback: i,
            _getTarget: s,
            override: (l)=>Bu([
                    l,
                    ...e
                ], t, r, i)
        };
        return new Proxy(o, {
            deleteProperty (l, a) {
                return delete l[a], delete l._keys, delete e[0][a], !0;
            },
            get (l, a) {
                return jg(l, a, ()=>_1(a, t, e, l));
            },
            getOwnPropertyDescriptor (l, a) {
                return Reflect.getOwnPropertyDescriptor(l._scopes[0], a);
            },
            getPrototypeOf () {
                return Reflect.getPrototypeOf(e[0]);
            },
            has (l, a) {
                return Td(l).includes(a);
            },
            ownKeys (l) {
                return Td(l);
            },
            set (l, a, u) {
                const c = l._storage || (l._storage = s());
                return l[a] = c[a] = u, delete l._keys, !0;
            }
        });
    }
    function xi(e, t, n, i) {
        const s = {
            _cacheable: !1,
            _proxy: e,
            _context: t,
            _subProxy: n,
            _stack: new Set,
            _descriptors: Cg(e, i),
            setContext: (r)=>xi(e, r, n, i),
            override: (r)=>xi(e.override(r), t, n, i)
        };
        return new Proxy(s, {
            deleteProperty (r, o) {
                return delete r[o], delete e[o], !0;
            },
            get (r, o, l) {
                return jg(r, o, ()=>p1(r, o, l));
            },
            getOwnPropertyDescriptor (r, o) {
                return r._descriptors.allKeys ? Reflect.has(e, o) ? {
                    enumerable: !0,
                    configurable: !0
                } : void 0 : Reflect.getOwnPropertyDescriptor(e, o);
            },
            getPrototypeOf () {
                return Reflect.getPrototypeOf(e);
            },
            has (r, o) {
                return Reflect.has(e, o);
            },
            ownKeys () {
                return Reflect.ownKeys(e);
            },
            set (r, o, l) {
                return e[o] = l, delete r[o], !0;
            }
        });
    }
    function Cg(e, t = {
        scriptable: !0,
        indexable: !0
    }) {
        const { _scriptable: n = t.scriptable, _indexable: i = t.indexable, _allKeys: s = t.allKeys } = e;
        return {
            allKeys: s,
            scriptable: n,
            indexable: i,
            isScriptable: ln(n) ? n : ()=>n,
            isIndexable: ln(i) ? i : ()=>i
        };
    }
    const f1 = (e, t)=>e ? e + Lu(t) : t, $u = (e, t)=>A(t) && e !== "adapters" && (Object.getPrototypeOf(t) === null || t.constructor === Object);
    function jg(e, t, n) {
        if (Object.prototype.hasOwnProperty.call(e, t) || t === "constructor") return e[t];
        const i = n();
        return e[t] = i, i;
    }
    function p1(e, t, n) {
        const { _proxy: i, _context: s, _subProxy: r, _descriptors: o } = e;
        let l = i[t];
        return ln(l) && o.isScriptable(t) && (l = g1(t, l, e, n)), ue(l) && l.length && (l = m1(t, l, e, o.isIndexable)), $u(t, l) && (l = xi(l, s, r && r[t], o)), l;
    }
    function g1(e, t, n, i) {
        const { _proxy: s, _context: r, _subProxy: o, _stack: l } = n;
        if (l.has(e)) throw new Error("Recursion detected: " + Array.from(l).join("->") + "->" + e);
        l.add(e);
        let a = t(r, o || i);
        return l.delete(e), $u(e, a) && (a = Hu(s._scopes, s, e, a)), a;
    }
    function m1(e, t, n, i) {
        const { _proxy: s, _context: r, _subProxy: o, _descriptors: l } = n;
        if (typeof r.index < "u" && i(e)) return t[r.index % t.length];
        if (A(t[0])) {
            const a = t, u = s._scopes.filter((c)=>c !== a);
            t = [];
            for (const c of a){
                const h = Hu(u, s, e, c);
                t.push(xi(h, r, o && o[e], l));
            }
        }
        return t;
    }
    function Eg(e, t, n) {
        return ln(e) ? e(t, n) : e;
    }
    const y1 = (e, t)=>e === !0 ? t : typeof e == "string" ? co(t, e) : void 0;
    function v1(e, t, n, i, s) {
        for (const r of t){
            const o = y1(n, r);
            if (o) {
                e.add(o);
                const l = Eg(o._fallback, n, s);
                if (typeof l < "u" && l !== n && l !== i) return l;
            } else if (o === !1 && typeof i < "u" && n !== i) return null;
        }
        return !1;
    }
    function Hu(e, t, n, i) {
        const s = t._rootScopes, r = Eg(t._fallback, n, i), o = [
            ...e,
            ...s
        ], l = new Set;
        l.add(i);
        let a = Md(l, o, n, r || n, i);
        return a === null || typeof r < "u" && r !== n && (a = Md(l, o, r, a, i), a === null) ? !1 : Bu(Array.from(l), [
            ""
        ], s, r, ()=>x1(t, n, i));
    }
    function Md(e, t, n, i, s) {
        for(; n;)n = v1(e, t, n, i, s);
        return n;
    }
    function x1(e, t, n) {
        const i = e._getTarget();
        t in i || (i[t] = {});
        const s = i[t];
        return ue(s) && A(n) ? n : s || {};
    }
    function _1(e, t, n, i) {
        let s;
        for (const r of t)if (s = Mg(f1(r, e), n), typeof s < "u") return $u(e, s) ? Hu(n, i, e, s) : s;
    }
    function Mg(e, t) {
        for (const n of t){
            if (!n) continue;
            const i = n[e];
            if (typeof i < "u") return i;
        }
    }
    function Td(e) {
        let t = e._keys;
        return t || (t = e._keys = w1(e._scopes)), t;
    }
    function w1(e) {
        const t = new Set;
        for (const n of e)for (const i of Object.keys(n).filter((s)=>!s.startsWith("_")))t.add(i);
        return Array.from(t);
    }
    const b1 = Number.EPSILON || 1e-14, _i = (e, t)=>t < e.length && !e[t].skip && e[t], Tg = (e)=>e === "x" ? "y" : "x";
    function S1(e, t, n, i) {
        const s = e.skip ? t : e, r = t, o = n.skip ? t : n, l = Ma(r, s), a = Ma(o, r);
        let u = l / (l + a), c = a / (l + a);
        u = isNaN(u) ? 0 : u, c = isNaN(c) ? 0 : c;
        const h = i * u, f = i * c;
        return {
            previous: {
                x: r.x - h * (o.x - s.x),
                y: r.y - h * (o.y - s.y)
            },
            next: {
                x: r.x + f * (o.x - s.x),
                y: r.y + f * (o.y - s.y)
            }
        };
    }
    function k1(e, t, n) {
        const i = e.length;
        let s, r, o, l, a, u = _i(e, 0);
        for(let c = 0; c < i - 1; ++c)if (a = u, u = _i(e, c + 1), !(!a || !u)) {
            if (ts(t[c], 0, b1)) {
                n[c] = n[c + 1] = 0;
                continue;
            }
            s = n[c] / t[c], r = n[c + 1] / t[c], l = Math.pow(s, 2) + Math.pow(r, 2), !(l <= 9) && (o = 3 / Math.sqrt(l), n[c] = s * o * t[c], n[c + 1] = r * o * t[c]);
        }
    }
    function C1(e, t, n = "x") {
        const i = Tg(n), s = e.length;
        let r, o, l, a = _i(e, 0);
        for(let u = 0; u < s; ++u){
            if (o = l, l = a, a = _i(e, u + 1), !l) continue;
            const c = l[n], h = l[i];
            o && (r = (c - o[n]) / 3, l[`cp1${n}`] = c - r, l[`cp1${i}`] = h - r * t[u]), a && (r = (a[n] - c) / 3, l[`cp2${n}`] = c + r, l[`cp2${i}`] = h + r * t[u]);
        }
    }
    function j1(e, t = "x") {
        const n = Tg(t), i = e.length, s = Array(i).fill(0), r = Array(i);
        let o, l, a, u = _i(e, 0);
        for(o = 0; o < i; ++o)if (l = a, a = u, u = _i(e, o + 1), !!a) {
            if (u) {
                const c = u[t] - a[t];
                s[o] = c !== 0 ? (u[n] - a[n]) / c : 0;
            }
            r[o] = l ? u ? yi(s[o - 1]) !== yi(s[o]) ? 0 : (s[o - 1] + s[o]) / 2 : s[o - 1] : s[o];
        }
        k1(e, s, r), C1(e, r, t);
    }
    function lr(e, t, n) {
        return Math.max(Math.min(e, n), t);
    }
    function E1(e, t) {
        let n, i, s, r, o, l = Ms(e[0], t);
        for(n = 0, i = e.length; n < i; ++n)o = r, r = l, l = n < i - 1 && Ms(e[n + 1], t), r && (s = e[n], o && (s.cp1x = lr(s.cp1x, t.left, t.right), s.cp1y = lr(s.cp1y, t.top, t.bottom)), l && (s.cp2x = lr(s.cp2x, t.left, t.right), s.cp2y = lr(s.cp2y, t.top, t.bottom)));
    }
    function M1(e, t, n, i, s) {
        let r, o, l, a;
        if (t.spanGaps && (e = e.filter((u)=>!u.skip)), t.cubicInterpolationMode === "monotone") j1(e, s);
        else {
            let u = i ? e[e.length - 1] : e[0];
            for(r = 0, o = e.length; r < o; ++r)l = e[r], a = S1(u, l, e[Math.min(r + 1, o - (i ? 0 : 1)) % o], t.tension), l.cp1x = a.previous.x, l.cp1y = a.previous.y, l.cp2x = a.next.x, l.cp2y = a.next.y, u = l;
        }
        t.capBezierPoints && E1(e, n);
    }
    function Vu() {
        return typeof window < "u" && typeof document < "u";
    }
    function Wu(e) {
        let t = e.parentNode;
        return t && t.toString() === "[object ShadowRoot]" && (t = t.host), t;
    }
    function po(e, t, n) {
        let i;
        return typeof e == "string" ? (i = parseInt(e, 10), e.indexOf("%") !== -1 && (i = i / 100 * t.parentNode[n])) : i = e, i;
    }
    const Io = (e)=>e.ownerDocument.defaultView.getComputedStyle(e, null);
    function T1(e, t) {
        return Io(e).getPropertyValue(t);
    }
    const P1 = [
        "top",
        "right",
        "bottom",
        "left"
    ];
    function Mn(e, t, n) {
        const i = {};
        n = n ? "-" + n : "";
        for(let s = 0; s < 4; s++){
            const r = P1[s];
            i[r] = parseFloat(e[t + "-" + r + n]) || 0;
        }
        return i.width = i.left + i.right, i.height = i.top + i.bottom, i;
    }
    const D1 = (e, t, n)=>(e > 0 || t > 0) && (!n || !n.shadowRoot);
    function R1(e, t) {
        const n = e.touches, i = n && n.length ? n[0] : e, { offsetX: s, offsetY: r } = i;
        let o = !1, l, a;
        if (D1(s, r, e.target)) l = s, a = r;
        else {
            const u = t.getBoundingClientRect();
            l = i.clientX - u.left, a = i.clientY - u.top, o = !0;
        }
        return {
            x: l,
            y: a,
            box: o
        };
    }
    function mn(e, t) {
        if ("native" in e) return e;
        const { canvas: n, currentDevicePixelRatio: i } = t, s = Io(n), r = s.boxSizing === "border-box", o = Mn(s, "padding"), l = Mn(s, "border", "width"), { x: a, y: u, box: c } = R1(e, n), h = o.left + (c && l.left), f = o.top + (c && l.top);
        let { width: p, height: y } = t;
        return r && (p -= o.width + l.width, y -= o.height + l.height), {
            x: Math.round((a - h) / p * n.width / i),
            y: Math.round((u - f) / y * n.height / i)
        };
    }
    function z1(e, t, n) {
        let i, s;
        if (t === void 0 || n === void 0) {
            const r = e && Wu(e);
            if (!r) t = e.clientWidth, n = e.clientHeight;
            else {
                const o = r.getBoundingClientRect(), l = Io(r), a = Mn(l, "border", "width"), u = Mn(l, "padding");
                t = o.width - u.width - a.width, n = o.height - u.height - a.height, i = po(l.maxWidth, r, "clientWidth"), s = po(l.maxHeight, r, "clientHeight");
            }
        }
        return {
            width: t,
            height: n,
            maxWidth: i || fo,
            maxHeight: s || fo
        };
    }
    const Gt = (e)=>Math.round(e * 10) / 10;
    function O1(e, t, n, i) {
        const s = Io(e), r = Mn(s, "margin"), o = po(s.maxWidth, e, "clientWidth") || fo, l = po(s.maxHeight, e, "clientHeight") || fo, a = z1(e, t, n);
        let { width: u, height: c } = a;
        if (s.boxSizing === "content-box") {
            const f = Mn(s, "border", "width"), p = Mn(s, "padding");
            u -= p.width + f.width, c -= p.height + f.height;
        }
        return u = Math.max(0, u - r.width), c = Math.max(0, i ? u / i : c - r.height), u = Gt(Math.min(u, o, a.maxWidth)), c = Gt(Math.min(c, l, a.maxHeight)), u && !c && (c = Gt(u / 2)), (t !== void 0 || n !== void 0) && i && a.height && c > a.height && (c = a.height, u = Gt(Math.floor(c * i))), {
            width: u,
            height: c
        };
    }
    function Pd(e, t, n) {
        const i = t || 1, s = Gt(e.height * i), r = Gt(e.width * i);
        e.height = Gt(e.height), e.width = Gt(e.width);
        const o = e.canvas;
        return o.style && (n || !o.style.height && !o.style.width) && (o.style.height = `${e.height}px`, o.style.width = `${e.width}px`), e.currentDevicePixelRatio !== i || o.height !== s || o.width !== r ? (e.currentDevicePixelRatio = i, o.height = s, o.width = r, e.ctx.setTransform(i, 0, 0, i, 0, 0), !0) : !1;
    }
    const N1 = function() {
        let e = !1;
        try {
            const t = {
                get passive () {
                    return e = !0, !1;
                }
            };
            Vu() && (window.addEventListener("test", null, t), window.removeEventListener("test", null, t));
        } catch  {}
        return e;
    }();
    function Dd(e, t) {
        const n = T1(e, t), i = n && n.match(/^(\d+)(\.\d+)?px$/);
        return i ? +i[1] : void 0;
    }
    function yn(e, t, n, i) {
        return {
            x: e.x + n * (t.x - e.x),
            y: e.y + n * (t.y - e.y)
        };
    }
    function L1(e, t, n, i) {
        return {
            x: e.x + n * (t.x - e.x),
            y: i === "middle" ? n < .5 ? e.y : t.y : i === "after" ? n < 1 ? e.y : t.y : n > 0 ? t.y : e.y
        };
    }
    function I1(e, t, n, i) {
        const s = {
            x: e.cp2x,
            y: e.cp2y
        }, r = {
            x: t.cp1x,
            y: t.cp1y
        }, o = yn(e, s, n), l = yn(s, r, n), a = yn(r, t, n), u = yn(o, l, n), c = yn(l, a, n);
        return yn(u, c, n);
    }
    const F1 = function(e, t) {
        return {
            x (n) {
                return e + e + t - n;
            },
            setWidth (n) {
                t = n;
            },
            textAlign (n) {
                return n === "center" ? n : n === "right" ? "left" : "right";
            },
            xPlus (n, i) {
                return n - i;
            },
            leftForLtr (n, i) {
                return n - i;
            }
        };
    }, A1 = function() {
        return {
            x (e) {
                return e;
            },
            setWidth (e) {},
            textAlign (e) {
                return e;
            },
            xPlus (e, t) {
                return e + t;
            },
            leftForLtr (e, t) {
                return e;
            }
        };
    };
    function ai(e, t, n) {
        return e ? F1(t, n) : A1();
    }
    function Pg(e, t) {
        let n, i;
        (t === "ltr" || t === "rtl") && (n = e.canvas.style, i = [
            n.getPropertyValue("direction"),
            n.getPropertyPriority("direction")
        ], n.setProperty("direction", t, "important"), e.prevTextDirection = i);
    }
    function Dg(e, t) {
        t !== void 0 && (delete e.prevTextDirection, e.canvas.style.setProperty("direction", t[0], t[1]));
    }
    function Rg(e) {
        return e === "angle" ? {
            between: gg,
            compare: Fx,
            normalize: yt
        } : {
            between: ei,
            compare: (t, n)=>t - n,
            normalize: (t)=>t
        };
    }
    function Rd({ start: e, end: t, count: n, loop: i, style: s }) {
        return {
            start: e % n,
            end: t % n,
            loop: i && (t - e + 1) % n === 0,
            style: s
        };
    }
    function B1(e, t, n) {
        const { property: i, start: s, end: r } = n, { between: o, normalize: l } = Rg(i), a = t.length;
        let { start: u, end: c, loop: h } = e, f, p;
        if (h) {
            for(u += a, c += a, f = 0, p = a; f < p && o(l(t[u % a][i]), s, r); ++f)u--, c--;
            u %= a, c %= a;
        }
        return c < u && (c += a), {
            start: u,
            end: c,
            loop: h,
            style: e.style
        };
    }
    function zg(e, t, n) {
        if (!n) return [
            e
        ];
        const { property: i, start: s, end: r } = n, o = t.length, { compare: l, between: a, normalize: u } = Rg(i), { start: c, end: h, loop: f, style: p } = B1(e, t, n), y = [];
        let m = !1, _ = null, v, g, x;
        const b = ()=>a(s, x, v) && l(s, x) !== 0, w = ()=>l(r, v) === 0 || a(r, x, v), S = ()=>m || b(), k = ()=>!m || w();
        for(let C = c, E = c; C <= h; ++C)g = t[C % o], !g.skip && (v = u(g[i]), v !== x && (m = a(v, s, r), _ === null && S() && (_ = l(v, s) === 0 ? C : E), _ !== null && k() && (y.push(Rd({
            start: _,
            end: C,
            loop: f,
            count: o,
            style: p
        })), _ = null), E = C, x = v));
        return _ !== null && y.push(Rd({
            start: _,
            end: h,
            loop: f,
            count: o,
            style: p
        })), y;
    }
    function Og(e, t) {
        const n = [], i = e.segments;
        for(let s = 0; s < i.length; s++){
            const r = zg(i[s], e.points, t);
            r.length && n.push(...r);
        }
        return n;
    }
    function $1(e, t, n, i) {
        let s = 0, r = t - 1;
        if (n && !i) for(; s < t && !e[s].skip;)s++;
        for(; s < t && e[s].skip;)s++;
        for(s %= t, n && (r += s); r > s && e[r % t].skip;)r--;
        return r %= t, {
            start: s,
            end: r
        };
    }
    function H1(e, t, n, i) {
        const s = e.length, r = [];
        let o = t, l = e[t], a;
        for(a = t + 1; a <= n; ++a){
            const u = e[a % s];
            u.skip || u.stop ? l.skip || (i = !1, r.push({
                start: t % s,
                end: (a - 1) % s,
                loop: i
            }), t = o = u.stop ? a : null) : (o = a, l.skip && (t = a)), l = u;
        }
        return o !== null && r.push({
            start: t % s,
            end: o % s,
            loop: i
        }), r;
    }
    function V1(e, t) {
        const n = e.points, i = e.options.spanGaps, s = n.length;
        if (!s) return [];
        const r = !!e._loop, { start: o, end: l } = $1(n, s, r, i);
        if (i === !0) return zd(e, [
            {
                start: o,
                end: l,
                loop: r
            }
        ], n, t);
        const a = l < o ? l + s : l, u = !!e._fullLoop && o === 0 && l === s - 1;
        return zd(e, H1(n, o, a, u), n, t);
    }
    function zd(e, t, n, i) {
        return !i || !i.setContext || !n ? t : W1(e, t, n, i);
    }
    function W1(e, t, n, i) {
        const s = e._chart.getContext(), r = Od(e.options), { _datasetIndex: o, options: { spanGaps: l } } = e, a = n.length, u = [];
        let c = r, h = t[0].start, f = h;
        function p(y, m, _, v) {
            const g = l ? -1 : 1;
            if (y !== m) {
                for(y += a; n[y % a].skip;)y -= g;
                for(; n[m % a].skip;)m += g;
                y % a !== m % a && (u.push({
                    start: y % a,
                    end: m % a,
                    loop: _,
                    style: v
                }), c = v, h = m % a);
            }
        }
        for (const y of t){
            h = l ? h : y.start;
            let m = n[h % a], _;
            for(f = h + 1; f <= y.end; f++){
                const v = n[f % a];
                _ = Od(i.setContext(In(s, {
                    type: "segment",
                    p0: m,
                    p1: v,
                    p0DataIndex: (f - 1) % a,
                    p1DataIndex: f % a,
                    datasetIndex: o
                }))), U1(_, c) && p(h, f - 1, y.loop, c), m = v, c = _;
            }
            h < f - 1 && p(h, f - 1, y.loop, c);
        }
        return u;
    }
    function Od(e) {
        return {
            backgroundColor: e.backgroundColor,
            borderCapStyle: e.borderCapStyle,
            borderDash: e.borderDash,
            borderDashOffset: e.borderDashOffset,
            borderJoinStyle: e.borderJoinStyle,
            borderWidth: e.borderWidth,
            borderColor: e.borderColor
        };
    }
    function U1(e, t) {
        if (!t) return !1;
        const n = [], i = function(s, r) {
            return Au(r) ? (n.includes(r) || n.push(r), n.indexOf(r)) : r;
        };
        return JSON.stringify(e, i) !== JSON.stringify(t, i);
    }
    function ar(e, t, n) {
        return e.options.clip ? e[n] : t[n];
    }
    function Y1(e, t) {
        const { xScale: n, yScale: i } = e;
        return n && i ? {
            left: ar(n, t, "left"),
            right: ar(n, t, "right"),
            top: ar(i, t, "top"),
            bottom: ar(i, t, "bottom")
        } : t;
    }
    function Ng(e, t) {
        const n = t._clip;
        if (n.disabled) return !1;
        const i = Y1(t, e.chartArea);
        return {
            left: n.left === !1 ? 0 : i.left - (n.left === !0 ? 0 : n.left),
            right: n.right === !1 ? e.width : i.right + (n.right === !0 ? 0 : n.right),
            top: n.top === !1 ? 0 : i.top - (n.top === !0 ? 0 : n.top),
            bottom: n.bottom === !1 ? e.height : i.bottom + (n.bottom === !0 ? 0 : n.bottom)
        };
    }
    class X1 {
        constructor(){
            this._request = null, this._charts = new Map, this._running = !1, this._lastDate = void 0;
        }
        _notify(t, n, i, s) {
            const r = n.listeners[s], o = n.duration;
            r.forEach((l)=>l({
                    chart: t,
                    initial: n.initial,
                    numSteps: o,
                    currentStep: Math.min(i - n.start, o)
                }));
        }
        _refresh() {
            this._request || (this._running = !0, this._request = yg.call(window, ()=>{
                this._update(), this._request = null, this._running && this._refresh();
            }));
        }
        _update(t = Date.now()) {
            let n = 0;
            this._charts.forEach((i, s)=>{
                if (!i.running || !i.items.length) return;
                const r = i.items;
                let o = r.length - 1, l = !1, a;
                for(; o >= 0; --o)a = r[o], a._active ? (a._total > i.duration && (i.duration = a._total), a.tick(t), l = !0) : (r[o] = r[r.length - 1], r.pop());
                l && (s.draw(), this._notify(s, i, t, "progress")), r.length || (i.running = !1, this._notify(s, i, t, "complete"), i.initial = !1), n += r.length;
            }), this._lastDate = t, n === 0 && (this._running = !1);
        }
        _getAnims(t) {
            const n = this._charts;
            let i = n.get(t);
            return i || (i = {
                running: !1,
                initial: !0,
                items: [],
                listeners: {
                    complete: [],
                    progress: []
                }
            }, n.set(t, i)), i;
        }
        listen(t, n, i) {
            this._getAnims(t).listeners[n].push(i);
        }
        add(t, n) {
            !n || !n.length || this._getAnims(t).items.push(...n);
        }
        has(t) {
            return this._getAnims(t).items.length > 0;
        }
        start(t) {
            const n = this._charts.get(t);
            n && (n.running = !0, n.start = Date.now(), n.duration = n.items.reduce((i, s)=>Math.max(i, s._duration), 0), this._refresh());
        }
        running(t) {
            if (!this._running) return !1;
            const n = this._charts.get(t);
            return !(!n || !n.running || !n.items.length);
        }
        stop(t) {
            const n = this._charts.get(t);
            if (!n || !n.items.length) return;
            const i = n.items;
            let s = i.length - 1;
            for(; s >= 0; --s)i[s].cancel();
            n.items = [], this._notify(t, n, Date.now(), "complete");
        }
        remove(t) {
            return this._charts.delete(t);
        }
    }
    var St = new X1;
    const Nd = "transparent", G1 = {
        boolean (e, t, n) {
            return n > .5 ? t : e;
        },
        color (e, t, n) {
            const i = kd(e || Nd), s = i.valid && kd(t || Nd);
            return s && s.valid ? s.mix(i, n).hexString() : t;
        },
        number (e, t, n) {
            return e + (t - e) * n;
        }
    };
    class Q1 {
        constructor(t, n, i, s){
            const r = n[i];
            s = or([
                t.to,
                s,
                r,
                t.from
            ]);
            const o = or([
                t.from,
                r,
                s
            ]);
            this._active = !0, this._fn = t.fn || G1[t.type || typeof o], this._easing = ns[t.easing] || ns.linear, this._start = Math.floor(Date.now() + (t.delay || 0)), this._duration = this._total = Math.floor(t.duration), this._loop = !!t.loop, this._target = n, this._prop = i, this._from = o, this._to = s, this._promises = void 0;
        }
        active() {
            return this._active;
        }
        update(t, n, i) {
            if (this._active) {
                this._notify(!1);
                const s = this._target[this._prop], r = i - this._start, o = this._duration - r;
                this._start = i, this._duration = Math.floor(Math.max(o, t.duration)), this._total += r, this._loop = !!t.loop, this._to = or([
                    t.to,
                    n,
                    s,
                    t.from
                ]), this._from = or([
                    t.from,
                    s,
                    n
                ]);
            }
        }
        cancel() {
            this._active && (this.tick(Date.now()), this._active = !1, this._notify(!1));
        }
        tick(t) {
            const n = t - this._start, i = this._duration, s = this._prop, r = this._from, o = this._loop, l = this._to;
            let a;
            if (this._active = r !== l && (o || n < i), !this._active) {
                this._target[s] = l, this._notify(!0);
                return;
            }
            if (n < 0) {
                this._target[s] = r;
                return;
            }
            a = n / i % 2, a = o && a > 1 ? 2 - a : a, a = this._easing(Math.min(1, Math.max(0, a))), this._target[s] = this._fn(r, l, a);
        }
        wait() {
            const t = this._promises || (this._promises = []);
            return new Promise((n, i)=>{
                t.push({
                    res: n,
                    rej: i
                });
            });
        }
        _notify(t) {
            const n = t ? "res" : "rej", i = this._promises || [];
            for(let s = 0; s < i.length; s++)i[s][n]();
        }
    }
    class Lg {
        constructor(t, n){
            this._chart = t, this._properties = new Map, this.configure(n);
        }
        configure(t) {
            if (!A(t)) return;
            const n = Object.keys(oe.animation), i = this._properties;
            Object.getOwnPropertyNames(t).forEach((s)=>{
                const r = t[s];
                if (!A(r)) return;
                const o = {};
                for (const l of n)o[l] = r[l];
                (ue(r.properties) && r.properties || [
                    s
                ]).forEach((l)=>{
                    (l === s || !i.has(l)) && i.set(l, o);
                });
            });
        }
        _animateOptions(t, n) {
            const i = n.options, s = Z1(t, i);
            if (!s) return [];
            const r = this._createAnimations(s, i);
            return i.$shared && K1(t.options.$animations, i).then(()=>{
                t.options = i;
            }, ()=>{}), r;
        }
        _createAnimations(t, n) {
            const i = this._properties, s = [], r = t.$animations || (t.$animations = {}), o = Object.keys(n), l = Date.now();
            let a;
            for(a = o.length - 1; a >= 0; --a){
                const u = o[a];
                if (u.charAt(0) === "$") continue;
                if (u === "options") {
                    s.push(...this._animateOptions(t, n));
                    continue;
                }
                const c = n[u];
                let h = r[u];
                const f = i.get(u);
                if (h) if (f && h.active()) {
                    h.update(f, c, l);
                    continue;
                } else h.cancel();
                if (!f || !f.duration) {
                    t[u] = c;
                    continue;
                }
                r[u] = h = new Q1(f, t, u, c), s.push(h);
            }
            return s;
        }
        update(t, n) {
            if (this._properties.size === 0) {
                Object.assign(t, n);
                return;
            }
            const i = this._createAnimations(t, n);
            if (i.length) return St.add(this._chart, i), !0;
        }
    }
    function K1(e, t) {
        const n = [], i = Object.keys(t);
        for(let s = 0; s < i.length; s++){
            const r = e[i[s]];
            r && r.active() && n.push(r.wait());
        }
        return Promise.all(n);
    }
    function Z1(e, t) {
        if (!t) return;
        let n = e.options;
        if (!n) {
            e.options = t;
            return;
        }
        return n.$shared && (e.options = n = Object.assign({}, n, {
            $shared: !1,
            $animations: {}
        })), n;
    }
    function Ld(e, t) {
        const n = e && e.options || {}, i = n.reverse, s = n.min === void 0 ? t : 0, r = n.max === void 0 ? t : 0;
        return {
            start: i ? r : s,
            end: i ? s : r
        };
    }
    function q1(e, t, n) {
        if (n === !1) return !1;
        const i = Ld(e, n), s = Ld(t, n);
        return {
            top: s.end,
            right: i.end,
            bottom: s.start,
            left: i.start
        };
    }
    function J1(e) {
        let t, n, i, s;
        return A(e) ? (t = e.top, n = e.right, i = e.bottom, s = e.left) : t = n = i = s = e, {
            top: t,
            right: n,
            bottom: i,
            left: s,
            disabled: e === !1
        };
    }
    function Ig(e, t) {
        const n = [], i = e._getSortedDatasetMetas(t);
        let s, r;
        for(s = 0, r = i.length; s < r; ++s)n.push(i[s].index);
        return n;
    }
    function Id(e, t, n, i = {}) {
        const s = e.keys, r = i.mode === "single";
        let o, l, a, u;
        if (t === null) return;
        let c = !1;
        for(o = 0, l = s.length; o < l; ++o){
            if (a = +s[o], a === n) {
                if (c = !0, i.all) continue;
                break;
            }
            u = e.values[a], ke(u) && (r || t === 0 || yi(t) === yi(u)) && (t += u);
        }
        return !c && !i.all ? 0 : t;
    }
    function e_(e, t) {
        const { iScale: n, vScale: i } = t, s = n.axis === "x" ? "x" : "y", r = i.axis === "x" ? "x" : "y", o = Object.keys(e), l = new Array(o.length);
        let a, u, c;
        for(a = 0, u = o.length; a < u; ++a)c = o[a], l[a] = {
            [s]: c,
            [r]: e[c]
        };
        return l;
    }
    function Sl(e, t) {
        const n = e && e.options.stacked;
        return n || n === void 0 && t.stack !== void 0;
    }
    function t_(e, t, n) {
        return `${e.id}.${t.id}.${n.stack || n.type}`;
    }
    function n_(e) {
        const { min: t, max: n, minDefined: i, maxDefined: s } = e.getUserBounds();
        return {
            min: i ? t : Number.NEGATIVE_INFINITY,
            max: s ? n : Number.POSITIVE_INFINITY
        };
    }
    function i_(e, t, n) {
        const i = e[t] || (e[t] = {});
        return i[n] || (i[n] = {});
    }
    function Fd(e, t, n, i) {
        for (const s of t.getMatchingVisibleMetas(i).reverse()){
            const r = e[s.index];
            if (n && r > 0 || !n && r < 0) return s.index;
        }
        return null;
    }
    function Ad(e, t) {
        const { chart: n, _cachedMeta: i } = e, s = n._stacks || (n._stacks = {}), { iScale: r, vScale: o, index: l } = i, a = r.axis, u = o.axis, c = t_(r, o, i), h = t.length;
        let f;
        for(let p = 0; p < h; ++p){
            const y = t[p], { [a]: m, [u]: _ } = y, v = y._stacks || (y._stacks = {});
            f = v[u] = i_(s, c, m), f[l] = _, f._top = Fd(f, o, !0, i.type), f._bottom = Fd(f, o, !1, i.type);
            const g = f._visualValues || (f._visualValues = {});
            g[l] = _;
        }
    }
    function kl(e, t) {
        const n = e.scales;
        return Object.keys(n).filter((i)=>n[i].axis === t).shift();
    }
    function s_(e, t) {
        return In(e, {
            active: !1,
            dataset: void 0,
            datasetIndex: t,
            index: t,
            mode: "default",
            type: "dataset"
        });
    }
    function r_(e, t, n) {
        return In(e, {
            active: !1,
            dataIndex: t,
            parsed: void 0,
            raw: void 0,
            element: n,
            index: t,
            mode: "default",
            type: "data"
        });
    }
    function zi(e, t) {
        const n = e.controller.index, i = e.vScale && e.vScale.axis;
        if (i) {
            t = t || e._parsed;
            for (const s of t){
                const r = s._stacks;
                if (!r || r[i] === void 0 || r[i][n] === void 0) return;
                delete r[i][n], r[i]._visualValues !== void 0 && r[i]._visualValues[n] !== void 0 && delete r[i]._visualValues[n];
            }
        }
    }
    const Cl = (e)=>e === "reset" || e === "none", Bd = (e, t)=>t ? e : Object.assign({}, e), o_ = (e, t, n)=>e && !t.hidden && t._stacked && {
            keys: Ig(n, !0),
            values: null
        };
    class Uu {
        static defaults = {};
        static datasetElementType = null;
        static dataElementType = null;
        constructor(t, n){
            this.chart = t, this._ctx = t.ctx, this.index = n, this._cachedDataOpts = {}, this._cachedMeta = this.getMeta(), this._type = this._cachedMeta.type, this.options = void 0, this._parsing = !1, this._data = void 0, this._objectData = void 0, this._sharedOptions = void 0, this._drawStart = void 0, this._drawCount = void 0, this.enableOptionSharing = !1, this.supportsDecimation = !1, this.$context = void 0, this._syncList = [], this.datasetElementType = new.target.datasetElementType, this.dataElementType = new.target.dataElementType, this.initialize();
        }
        initialize() {
            const t = this._cachedMeta;
            this.configure(), this.linkScales(), t._stacked = Sl(t.vScale, t), this.addElements(), this.options.fill && !this.chart.isPluginEnabled("filler") && console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
        }
        updateIndex(t) {
            this.index !== t && zi(this._cachedMeta), this.index = t;
        }
        linkScales() {
            const t = this.chart, n = this._cachedMeta, i = this.getDataset(), s = (h, f, p, y)=>h === "x" ? f : h === "r" ? y : p, r = n.xAxisID = F(i.xAxisID, kl(t, "x")), o = n.yAxisID = F(i.yAxisID, kl(t, "y")), l = n.rAxisID = F(i.rAxisID, kl(t, "r")), a = n.indexAxis, u = n.iAxisID = s(a, r, o, l), c = n.vAxisID = s(a, o, r, l);
            n.xScale = this.getScaleForId(r), n.yScale = this.getScaleForId(o), n.rScale = this.getScaleForId(l), n.iScale = this.getScaleForId(u), n.vScale = this.getScaleForId(c);
        }
        getDataset() {
            return this.chart.data.datasets[this.index];
        }
        getMeta() {
            return this.chart.getDatasetMeta(this.index);
        }
        getScaleForId(t) {
            return this.chart.scales[t];
        }
        _getOtherScale(t) {
            const n = this._cachedMeta;
            return t === n.iScale ? n.vScale : n.iScale;
        }
        reset() {
            this._update("reset");
        }
        _destroy() {
            const t = this._cachedMeta;
            this._data && wd(this._data, this), t._stacked && zi(t);
        }
        _dataCheck() {
            const t = this.getDataset(), n = t.data || (t.data = []), i = this._data;
            if (A(n)) {
                const s = this._cachedMeta;
                this._data = e_(n, s);
            } else if (i !== n) {
                if (i) {
                    wd(i, this);
                    const s = this._cachedMeta;
                    zi(s), s._parsed = [];
                }
                n && Object.isExtensible(n) && Hx(n, this), this._syncList = [], this._data = n;
            }
        }
        addElements() {
            const t = this._cachedMeta;
            this._dataCheck(), this.datasetElementType && (t.dataset = new this.datasetElementType);
        }
        buildOrUpdateElements(t) {
            const n = this._cachedMeta, i = this.getDataset();
            let s = !1;
            this._dataCheck();
            const r = n._stacked;
            n._stacked = Sl(n.vScale, n), n.stack !== i.stack && (s = !0, zi(n), n.stack = i.stack), this._resyncElements(t), (s || r !== n._stacked) && (Ad(this, n._parsed), n._stacked = Sl(n.vScale, n));
        }
        configure() {
            const t = this.chart.config, n = t.datasetScopeKeys(this._type), i = t.getOptionScopes(this.getDataset(), n, !0);
            this.options = t.createResolver(i, this.getContext()), this._parsing = this.options.parsing, this._cachedDataOpts = {};
        }
        parse(t, n) {
            const { _cachedMeta: i, _data: s } = this, { iScale: r, _stacked: o } = i, l = r.axis;
            let a = t === 0 && n === s.length ? !0 : i._sorted, u = t > 0 && i._parsed[t - 1], c, h, f;
            if (this._parsing === !1) i._parsed = s, i._sorted = !0, f = s;
            else {
                ue(s[t]) ? f = this.parseArrayData(i, s, t, n) : A(s[t]) ? f = this.parseObjectData(i, s, t, n) : f = this.parsePrimitiveData(i, s, t, n);
                const p = ()=>h[l] === null || u && h[l] < u[l];
                for(c = 0; c < n; ++c)i._parsed[c + t] = h = f[c], a && (p() && (a = !1), u = h);
                i._sorted = a;
            }
            o && Ad(this, f);
        }
        parsePrimitiveData(t, n, i, s) {
            const { iScale: r, vScale: o } = t, l = r.axis, a = o.axis, u = r.getLabels(), c = r === o, h = new Array(s);
            let f, p, y;
            for(f = 0, p = s; f < p; ++f)y = f + i, h[f] = {
                [l]: c || r.parse(u[y], y),
                [a]: o.parse(n[y], y)
            };
            return h;
        }
        parseArrayData(t, n, i, s) {
            const { xScale: r, yScale: o } = t, l = new Array(s);
            let a, u, c, h;
            for(a = 0, u = s; a < u; ++a)c = a + i, h = n[c], l[a] = {
                x: r.parse(h[0], c),
                y: o.parse(h[1], c)
            };
            return l;
        }
        parseObjectData(t, n, i, s) {
            const { xScale: r, yScale: o } = t, { xAxisKey: l = "x", yAxisKey: a = "y" } = this._parsing, u = new Array(s);
            let c, h, f, p;
            for(c = 0, h = s; c < h; ++c)f = c + i, p = n[f], u[c] = {
                x: r.parse(co(p, l), f),
                y: o.parse(co(p, a), f)
            };
            return u;
        }
        getParsed(t) {
            return this._cachedMeta._parsed[t];
        }
        getDataElement(t) {
            return this._cachedMeta.data[t];
        }
        applyStack(t, n, i) {
            const s = this.chart, r = this._cachedMeta, o = n[t.axis], l = {
                keys: Ig(s, !0),
                values: n._stacks[t.axis]._visualValues
            };
            return Id(l, o, r.index, {
                mode: i
            });
        }
        updateRangeFromParsed(t, n, i, s) {
            const r = i[n.axis];
            let o = r === null ? NaN : r;
            const l = s && i._stacks[n.axis];
            s && l && (s.values = l, o = Id(s, r, this._cachedMeta.index)), t.min = Math.min(t.min, o), t.max = Math.max(t.max, o);
        }
        getMinMax(t, n) {
            const i = this._cachedMeta, s = i._parsed, r = i._sorted && t === i.iScale, o = s.length, l = this._getOtherScale(t), a = o_(n, i, this.chart), u = {
                min: Number.POSITIVE_INFINITY,
                max: Number.NEGATIVE_INFINITY
            }, { min: c, max: h } = n_(l);
            let f, p;
            function y() {
                p = s[f];
                const m = p[l.axis];
                return !ke(p[t.axis]) || c > m || h < m;
            }
            for(f = 0; f < o && !(!y() && (this.updateRangeFromParsed(u, t, p, a), r)); ++f);
            if (r) {
                for(f = o - 1; f >= 0; --f)if (!y()) {
                    this.updateRangeFromParsed(u, t, p, a);
                    break;
                }
            }
            return u;
        }
        getAllParsedValues(t) {
            const n = this._cachedMeta._parsed, i = [];
            let s, r, o;
            for(s = 0, r = n.length; s < r; ++s)o = n[s][t.axis], ke(o) && i.push(o);
            return i;
        }
        getMaxOverflow() {
            return !1;
        }
        getLabelAndValue(t) {
            const n = this._cachedMeta, i = n.iScale, s = n.vScale, r = this.getParsed(t);
            return {
                label: i ? "" + i.getLabelForValue(r[i.axis]) : "",
                value: s ? "" + s.getLabelForValue(r[s.axis]) : ""
            };
        }
        _update(t) {
            const n = this._cachedMeta;
            this.update(t || "default"), n._clip = J1(F(this.options.clip, q1(n.xScale, n.yScale, this.getMaxOverflow())));
        }
        update(t) {}
        draw() {
            const t = this._ctx, n = this.chart, i = this._cachedMeta, s = i.data || [], r = n.chartArea, o = [], l = this._drawStart || 0, a = this._drawCount || s.length - l, u = this.options.drawActiveElementsOnTop;
            let c;
            for(i.dataset && i.dataset.draw(t, r, l, a), c = l; c < l + a; ++c){
                const h = s[c];
                h.hidden || (h.active && u ? o.push(h) : h.draw(t, r));
            }
            for(c = 0; c < o.length; ++c)o[c].draw(t, r);
        }
        getStyle(t, n) {
            const i = n ? "active" : "default";
            return t === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(i) : this.resolveDataElementOptions(t || 0, i);
        }
        getContext(t, n, i) {
            const s = this.getDataset();
            let r;
            if (t >= 0 && t < this._cachedMeta.data.length) {
                const o = this._cachedMeta.data[t];
                r = o.$context || (o.$context = r_(this.getContext(), t, o)), r.parsed = this.getParsed(t), r.raw = s.data[t], r.index = r.dataIndex = t;
            } else r = this.$context || (this.$context = s_(this.chart.getContext(), this.index)), r.dataset = s, r.index = r.datasetIndex = this.index;
            return r.active = !!n, r.mode = i, r;
        }
        resolveDatasetElementOptions(t) {
            return this._resolveElementOptions(this.datasetElementType.id, t);
        }
        resolveDataElementOptions(t, n) {
            return this._resolveElementOptions(this.dataElementType.id, n, t);
        }
        _resolveElementOptions(t, n = "default", i) {
            const s = n === "active", r = this._cachedDataOpts, o = t + "-" + n, l = r[o], a = this.enableOptionSharing && ho(i);
            if (l) return Bd(l, a);
            const u = this.chart.config, c = u.datasetElementScopeKeys(this._type, t), h = s ? [
                `${t}Hover`,
                "hover",
                t,
                ""
            ] : [
                t,
                ""
            ], f = u.getOptionScopes(this.getDataset(), c), p = Object.keys(oe.elements[t]), y = ()=>this.getContext(i, s, n), m = u.resolveNamedOptions(f, p, y, h);
            return m.$shared && (m.$shared = a, r[o] = Object.freeze(Bd(m, a))), m;
        }
        _resolveAnimations(t, n, i) {
            const s = this.chart, r = this._cachedDataOpts, o = `animation-${n}`, l = r[o];
            if (l) return l;
            let a;
            if (s.options.animation !== !1) {
                const c = this.chart.config, h = c.datasetAnimationScopeKeys(this._type, n), f = c.getOptionScopes(this.getDataset(), h);
                a = c.createResolver(f, this.getContext(t, i, n));
            }
            const u = new Lg(s, a && a.animations);
            return a && a._cacheable && (r[o] = Object.freeze(u)), u;
        }
        getSharedOptions(t) {
            if (t.$shared) return this._sharedOptions || (this._sharedOptions = Object.assign({}, t));
        }
        includeOptions(t, n) {
            return !n || Cl(t) || this.chart._animationsDisabled;
        }
        _getSharedOptions(t, n) {
            const i = this.resolveDataElementOptions(t, n), s = this._sharedOptions, r = this.getSharedOptions(i), o = this.includeOptions(n, r) || r !== s;
            return this.updateSharedOptions(r, n, i), {
                sharedOptions: r,
                includeOptions: o
            };
        }
        updateElement(t, n, i, s) {
            Cl(s) ? Object.assign(t, i) : this._resolveAnimations(n, s).update(t, i);
        }
        updateSharedOptions(t, n, i) {
            t && !Cl(n) && this._resolveAnimations(void 0, n).update(t, i);
        }
        _setStyle(t, n, i, s) {
            t.active = s;
            const r = this.getStyle(n, s);
            this._resolveAnimations(n, i, s).update(t, {
                options: !s && this.getSharedOptions(r) || r
            });
        }
        removeHoverStyle(t, n, i) {
            this._setStyle(t, i, "active", !1);
        }
        setHoverStyle(t, n, i) {
            this._setStyle(t, i, "active", !0);
        }
        _removeDatasetHoverStyle() {
            const t = this._cachedMeta.dataset;
            t && this._setStyle(t, void 0, "active", !1);
        }
        _setDatasetHoverStyle() {
            const t = this._cachedMeta.dataset;
            t && this._setStyle(t, void 0, "active", !0);
        }
        _resyncElements(t) {
            const n = this._data, i = this._cachedMeta.data;
            for (const [l, a, u] of this._syncList)this[l](a, u);
            this._syncList = [];
            const s = i.length, r = n.length, o = Math.min(r, s);
            o && this.parse(0, o), r > s ? this._insertElements(s, r - s, t) : r < s && this._removeElements(r, s - r);
        }
        _insertElements(t, n, i = !0) {
            const s = this._cachedMeta, r = s.data, o = t + n;
            let l;
            const a = (u)=>{
                for(u.length += n, l = u.length - 1; l >= o; l--)u[l] = u[l - n];
            };
            for(a(r), l = t; l < o; ++l)r[l] = new this.dataElementType;
            this._parsing && a(s._parsed), this.parse(t, n), i && this.updateElements(r, t, n, "reset");
        }
        updateElements(t, n, i, s) {}
        _removeElements(t, n) {
            const i = this._cachedMeta;
            if (this._parsing) {
                const s = i._parsed.splice(t, n);
                i._stacked && zi(i, s);
            }
            i.data.splice(t, n);
        }
        _sync(t) {
            if (this._parsing) this._syncList.push(t);
            else {
                const [n, i, s] = t;
                this[n](i, s);
            }
            this.chart._dataChanges.push([
                this.index,
                ...t
            ]);
        }
        _onDataPush() {
            const t = arguments.length;
            this._sync([
                "_insertElements",
                this.getDataset().data.length - t,
                t
            ]);
        }
        _onDataPop() {
            this._sync([
                "_removeElements",
                this._cachedMeta.data.length - 1,
                1
            ]);
        }
        _onDataShift() {
            this._sync([
                "_removeElements",
                0,
                1
            ]);
        }
        _onDataSplice(t, n) {
            n && this._sync([
                "_removeElements",
                t,
                n
            ]);
            const i = arguments.length - 2;
            i && this._sync([
                "_insertElements",
                t,
                i
            ]);
        }
        _onDataUnshift() {
            this._sync([
                "_insertElements",
                0,
                arguments.length
            ]);
        }
    }
    class l_ extends Uu {
        static id = "line";
        static defaults = {
            datasetElementType: "line",
            dataElementType: "point",
            showLine: !0,
            spanGaps: !1
        };
        static overrides = {
            scales: {
                _index_: {
                    type: "category"
                },
                _value_: {
                    type: "linear"
                }
            }
        };
        initialize() {
            this.enableOptionSharing = !0, this.supportsDecimation = !0, super.initialize();
        }
        update(t) {
            const n = this._cachedMeta, { dataset: i, data: s = [], _dataset: r } = n, o = this.chart._animationsDisabled;
            let { start: l, count: a } = xg(n, s, o);
            this._drawStart = l, this._drawCount = a, _g(n) && (l = 0, a = s.length), i._chart = this.chart, i._datasetIndex = this.index, i._decimated = !!r._decimated, i.points = s;
            const u = this.resolveDatasetElementOptions(t);
            this.options.showLine || (u.borderWidth = 0), u.segment = this.options.segment, this.updateElement(i, void 0, {
                animated: !o,
                options: u
            }, t), this.updateElements(s, l, a, t);
        }
        updateElements(t, n, i, s) {
            const r = s === "reset", { iScale: o, vScale: l, _stacked: a, _dataset: u } = this._cachedMeta, { sharedOptions: c, includeOptions: h } = this._getSharedOptions(n, s), f = o.axis, p = l.axis, { spanGaps: y, segment: m } = this.options, _ = vi(y) ? y : Number.POSITIVE_INFINITY, v = this.chart._animationsDisabled || r || s === "none", g = n + i, x = t.length;
            let b = n > 0 && this.getParsed(n - 1);
            for(let w = 0; w < x; ++w){
                const S = t[w], k = v ? S : {};
                if (w < n || w >= g) {
                    k.skip = !0;
                    continue;
                }
                const C = this.getParsed(w), E = W(C[p]), M = k[f] = o.getPixelForValue(C[f], w), D = k[p] = r || E ? l.getBasePixel() : l.getPixelForValue(a ? this.applyStack(l, C, a) : C[p], w);
                k.skip = isNaN(M) || isNaN(D) || E, k.stop = w > 0 && Math.abs(C[f] - b[f]) > _, m && (k.parsed = C, k.raw = u.data[w]), h && (k.options = c || this.resolveDataElementOptions(w, S.active ? "active" : s)), v || this.updateElement(S, w, k, s), b = C;
            }
        }
        getMaxOverflow() {
            const t = this._cachedMeta, n = t.dataset, i = n.options && n.options.borderWidth || 0, s = t.data || [];
            if (!s.length) return i;
            const r = s[0].size(this.resolveDataElementOptions(0)), o = s[s.length - 1].size(this.resolveDataElementOptions(s.length - 1));
            return Math.max(i, r, o) / 2;
        }
        draw() {
            const t = this._cachedMeta;
            t.dataset.updateControlPoints(this.chart.chartArea, t.iScale.axis), super.draw();
        }
    }
    class a_ extends Uu {
        static id = "scatter";
        static defaults = {
            datasetElementType: !1,
            dataElementType: "point",
            showLine: !1,
            fill: !1
        };
        static overrides = {
            interaction: {
                mode: "point"
            },
            scales: {
                x: {
                    type: "linear"
                },
                y: {
                    type: "linear"
                }
            }
        };
        getLabelAndValue(t) {
            const n = this._cachedMeta, i = this.chart.data.labels || [], { xScale: s, yScale: r } = n, o = this.getParsed(t), l = s.getLabelForValue(o.x), a = r.getLabelForValue(o.y);
            return {
                label: i[t] || "",
                value: "(" + l + ", " + a + ")"
            };
        }
        update(t) {
            const n = this._cachedMeta, { data: i = [] } = n, s = this.chart._animationsDisabled;
            let { start: r, count: o } = xg(n, i, s);
            if (this._drawStart = r, this._drawCount = o, _g(n) && (r = 0, o = i.length), this.options.showLine) {
                this.datasetElementType || this.addElements();
                const { dataset: l, _dataset: a } = n;
                l._chart = this.chart, l._datasetIndex = this.index, l._decimated = !!a._decimated, l.points = i;
                const u = this.resolveDatasetElementOptions(t);
                u.segment = this.options.segment, this.updateElement(l, void 0, {
                    animated: !s,
                    options: u
                }, t);
            } else this.datasetElementType && (delete n.dataset, this.datasetElementType = !1);
            this.updateElements(i, r, o, t);
        }
        addElements() {
            const { showLine: t } = this.options;
            !this.datasetElementType && t && (this.datasetElementType = this.chart.registry.getElement("line")), super.addElements();
        }
        updateElements(t, n, i, s) {
            const r = s === "reset", { iScale: o, vScale: l, _stacked: a, _dataset: u } = this._cachedMeta, c = this.resolveDataElementOptions(n, s), h = this.getSharedOptions(c), f = this.includeOptions(s, h), p = o.axis, y = l.axis, { spanGaps: m, segment: _ } = this.options, v = vi(m) ? m : Number.POSITIVE_INFINITY, g = this.chart._animationsDisabled || r || s === "none";
            let x = n > 0 && this.getParsed(n - 1);
            for(let b = n; b < n + i; ++b){
                const w = t[b], S = this.getParsed(b), k = g ? w : {}, C = W(S[y]), E = k[p] = o.getPixelForValue(S[p], b), M = k[y] = r || C ? l.getBasePixel() : l.getPixelForValue(a ? this.applyStack(l, S, a) : S[y], b);
                k.skip = isNaN(E) || isNaN(M) || C, k.stop = b > 0 && Math.abs(S[p] - x[p]) > v, _ && (k.parsed = S, k.raw = u.data[b]), f && (k.options = h || this.resolveDataElementOptions(b, w.active ? "active" : s)), g || this.updateElement(w, b, k, s), x = S;
            }
            this.updateSharedOptions(h, s, c);
        }
        getMaxOverflow() {
            const t = this._cachedMeta, n = t.data || [];
            if (!this.options.showLine) {
                let l = 0;
                for(let a = n.length - 1; a >= 0; --a)l = Math.max(l, n[a].size(this.resolveDataElementOptions(a)) / 2);
                return l > 0 && l;
            }
            const i = t.dataset, s = i.options && i.options.borderWidth || 0;
            if (!n.length) return s;
            const r = n[0].size(this.resolveDataElementOptions(0)), o = n[n.length - 1].size(this.resolveDataElementOptions(n.length - 1));
            return Math.max(s, r, o) / 2;
        }
    }
    function fn() {
        throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
    }
    class Yu {
        static override(t) {
            Object.assign(Yu.prototype, t);
        }
        options;
        constructor(t){
            this.options = t || {};
        }
        init() {}
        formats() {
            return fn();
        }
        parse() {
            return fn();
        }
        format() {
            return fn();
        }
        add() {
            return fn();
        }
        diff() {
            return fn();
        }
        startOf() {
            return fn();
        }
        endOf() {
            return fn();
        }
    }
    var u_ = {
        _date: Yu
    };
    function c_(e, t, n, i) {
        const { controller: s, data: r, _sorted: o } = e, l = s._cachedMeta.iScale, a = e.dataset && e.dataset.options ? e.dataset.options.spanGaps : null;
        if (l && t === l.axis && t !== "r" && o && r.length) {
            const u = l._reversePixels ? Bx : kn;
            if (i) {
                if (s._sharedOptions) {
                    const c = r[0], h = typeof c.getRange == "function" && c.getRange(t);
                    if (h) {
                        const f = u(r, t, n - h), p = u(r, t, n + h);
                        return {
                            lo: f.lo,
                            hi: p.hi
                        };
                    }
                }
            } else {
                const c = u(r, t, n);
                if (a) {
                    const { vScale: h } = s._cachedMeta, { _parsed: f } = e, p = f.slice(0, c.lo + 1).reverse().findIndex((m)=>!W(m[h.axis]));
                    c.lo -= Math.max(0, p);
                    const y = f.slice(c.hi).findIndex((m)=>!W(m[h.axis]));
                    c.hi += Math.max(0, y);
                }
                return c;
            }
        }
        return {
            lo: 0,
            hi: r.length - 1
        };
    }
    function Fo(e, t, n, i, s) {
        const r = e.getSortedVisibleDatasetMetas(), o = n[t];
        for(let l = 0, a = r.length; l < a; ++l){
            const { index: u, data: c } = r[l], { lo: h, hi: f } = c_(r[l], t, o, s);
            for(let p = h; p <= f; ++p){
                const y = c[p];
                y.skip || i(y, u, p);
            }
        }
    }
    function d_(e) {
        const t = e.indexOf("x") !== -1, n = e.indexOf("y") !== -1;
        return function(i, s) {
            const r = t ? Math.abs(i.x - s.x) : 0, o = n ? Math.abs(i.y - s.y) : 0;
            return Math.sqrt(Math.pow(r, 2) + Math.pow(o, 2));
        };
    }
    function jl(e, t, n, i, s) {
        const r = [];
        return !s && !e.isPointInArea(t) || Fo(e, n, t, function(l, a, u) {
            !s && !Ms(l, e.chartArea, 0) || l.inRange(t.x, t.y, i) && r.push({
                element: l,
                datasetIndex: a,
                index: u
            });
        }, !0), r;
    }
    function h_(e, t, n, i) {
        let s = [];
        function r(o, l, a) {
            const { startAngle: u, endAngle: c } = o.getProps([
                "startAngle",
                "endAngle"
            ], i), { angle: h } = Ix(o, {
                x: t.x,
                y: t.y
            });
            gg(h, u, c) && s.push({
                element: o,
                datasetIndex: l,
                index: a
            });
        }
        return Fo(e, n, t, r), s;
    }
    function f_(e, t, n, i, s, r) {
        let o = [];
        const l = d_(n);
        let a = Number.POSITIVE_INFINITY;
        function u(c, h, f) {
            const p = c.inRange(t.x, t.y, s);
            if (i && !p) return;
            const y = c.getCenterPoint(s);
            if (!(!!r || e.isPointInArea(y)) && !p) return;
            const _ = l(t, y);
            _ < a ? (o = [
                {
                    element: c,
                    datasetIndex: h,
                    index: f
                }
            ], a = _) : _ === a && o.push({
                element: c,
                datasetIndex: h,
                index: f
            });
        }
        return Fo(e, n, t, u), o;
    }
    function El(e, t, n, i, s, r) {
        return !r && !e.isPointInArea(t) ? [] : n === "r" && !i ? h_(e, t, n, s) : f_(e, t, n, i, s, r);
    }
    function $d(e, t, n, i, s) {
        const r = [], o = n === "x" ? "inXRange" : "inYRange";
        let l = !1;
        return Fo(e, n, t, (a, u, c)=>{
            a[o] && a[o](t[n], s) && (r.push({
                element: a,
                datasetIndex: u,
                index: c
            }), l = l || a.inRange(t.x, t.y, s));
        }), i && !l ? [] : r;
    }
    var p_ = {
        modes: {
            index (e, t, n, i) {
                const s = mn(t, e), r = n.axis || "x", o = n.includeInvisible || !1, l = n.intersect ? jl(e, s, r, i, o) : El(e, s, r, !1, i, o), a = [];
                return l.length ? (e.getSortedVisibleDatasetMetas().forEach((u)=>{
                    const c = l[0].index, h = u.data[c];
                    h && !h.skip && a.push({
                        element: h,
                        datasetIndex: u.index,
                        index: c
                    });
                }), a) : [];
            },
            dataset (e, t, n, i) {
                const s = mn(t, e), r = n.axis || "xy", o = n.includeInvisible || !1;
                let l = n.intersect ? jl(e, s, r, i, o) : El(e, s, r, !1, i, o);
                if (l.length > 0) {
                    const a = l[0].datasetIndex, u = e.getDatasetMeta(a).data;
                    l = [];
                    for(let c = 0; c < u.length; ++c)l.push({
                        element: u[c],
                        datasetIndex: a,
                        index: c
                    });
                }
                return l;
            },
            point (e, t, n, i) {
                const s = mn(t, e), r = n.axis || "xy", o = n.includeInvisible || !1;
                return jl(e, s, r, i, o);
            },
            nearest (e, t, n, i) {
                const s = mn(t, e), r = n.axis || "xy", o = n.includeInvisible || !1;
                return El(e, s, r, n.intersect, i, o);
            },
            x (e, t, n, i) {
                const s = mn(t, e);
                return $d(e, s, "x", n.intersect, i);
            },
            y (e, t, n, i) {
                const s = mn(t, e);
                return $d(e, s, "y", n.intersect, i);
            }
        }
    };
    const Fg = [
        "left",
        "top",
        "right",
        "bottom"
    ];
    function Oi(e, t) {
        return e.filter((n)=>n.pos === t);
    }
    function Hd(e, t) {
        return e.filter((n)=>Fg.indexOf(n.pos) === -1 && n.box.axis === t);
    }
    function Ni(e, t) {
        return e.sort((n, i)=>{
            const s = t ? i : n, r = t ? n : i;
            return s.weight === r.weight ? s.index - r.index : s.weight - r.weight;
        });
    }
    function g_(e) {
        const t = [];
        let n, i, s, r, o, l;
        for(n = 0, i = (e || []).length; n < i; ++n)s = e[n], { position: r, options: { stack: o, stackWeight: l = 1 } } = s, t.push({
            index: n,
            box: s,
            pos: r,
            horizontal: s.isHorizontal(),
            weight: s.weight,
            stack: o && r + o,
            stackWeight: l
        });
        return t;
    }
    function m_(e) {
        const t = {};
        for (const n of e){
            const { stack: i, pos: s, stackWeight: r } = n;
            if (!i || !Fg.includes(s)) continue;
            const o = t[i] || (t[i] = {
                count: 0,
                placed: 0,
                weight: 0,
                size: 0
            });
            o.count++, o.weight += r;
        }
        return t;
    }
    function y_(e, t) {
        const n = m_(e), { vBoxMaxWidth: i, hBoxMaxHeight: s } = t;
        let r, o, l;
        for(r = 0, o = e.length; r < o; ++r){
            l = e[r];
            const { fullSize: a } = l.box, u = n[l.stack], c = u && l.stackWeight / u.weight;
            l.horizontal ? (l.width = c ? c * i : a && t.availableWidth, l.height = s) : (l.width = i, l.height = c ? c * s : a && t.availableHeight);
        }
        return n;
    }
    function v_(e) {
        const t = g_(e), n = Ni(t.filter((u)=>u.box.fullSize), !0), i = Ni(Oi(t, "left"), !0), s = Ni(Oi(t, "right")), r = Ni(Oi(t, "top"), !0), o = Ni(Oi(t, "bottom")), l = Hd(t, "x"), a = Hd(t, "y");
        return {
            fullSize: n,
            leftAndTop: i.concat(r),
            rightAndBottom: s.concat(a).concat(o).concat(l),
            chartArea: Oi(t, "chartArea"),
            vertical: i.concat(s).concat(a),
            horizontal: r.concat(o).concat(l)
        };
    }
    function Vd(e, t, n, i) {
        return Math.max(e[n], t[n]) + Math.max(e[i], t[i]);
    }
    function Ag(e, t) {
        e.top = Math.max(e.top, t.top), e.left = Math.max(e.left, t.left), e.bottom = Math.max(e.bottom, t.bottom), e.right = Math.max(e.right, t.right);
    }
    function x_(e, t, n, i) {
        const { pos: s, box: r } = n, o = e.maxPadding;
        if (!A(s)) {
            n.size && (e[s] -= n.size);
            const h = i[n.stack] || {
                size: 0,
                count: 1
            };
            h.size = Math.max(h.size, n.horizontal ? r.height : r.width), n.size = h.size / h.count, e[s] += n.size;
        }
        r.getPadding && Ag(o, r.getPadding());
        const l = Math.max(0, t.outerWidth - Vd(o, e, "left", "right")), a = Math.max(0, t.outerHeight - Vd(o, e, "top", "bottom")), u = l !== e.w, c = a !== e.h;
        return e.w = l, e.h = a, n.horizontal ? {
            same: u,
            other: c
        } : {
            same: c,
            other: u
        };
    }
    function __(e) {
        const t = e.maxPadding;
        function n(i) {
            const s = Math.max(t[i] - e[i], 0);
            return e[i] += s, s;
        }
        e.y += n("top"), e.x += n("left"), n("right"), n("bottom");
    }
    function w_(e, t) {
        const n = t.maxPadding;
        function i(s) {
            const r = {
                left: 0,
                top: 0,
                right: 0,
                bottom: 0
            };
            return s.forEach((o)=>{
                r[o] = Math.max(t[o], n[o]);
            }), r;
        }
        return i(e ? [
            "left",
            "right"
        ] : [
            "top",
            "bottom"
        ]);
    }
    function Vi(e, t, n, i) {
        const s = [];
        let r, o, l, a, u, c;
        for(r = 0, o = e.length, u = 0; r < o; ++r){
            l = e[r], a = l.box, a.update(l.width || t.w, l.height || t.h, w_(l.horizontal, t));
            const { same: h, other: f } = x_(t, n, l, i);
            u |= h && s.length, c = c || f, a.fullSize || s.push(l);
        }
        return u && Vi(s, t, n, i) || c;
    }
    function ur(e, t, n, i, s) {
        e.top = n, e.left = t, e.right = t + i, e.bottom = n + s, e.width = i, e.height = s;
    }
    function Wd(e, t, n, i) {
        const s = n.padding;
        let { x: r, y: o } = t;
        for (const l of e){
            const a = l.box, u = i[l.stack] || {
                placed: 0,
                weight: 1
            }, c = l.stackWeight / u.weight || 1;
            if (l.horizontal) {
                const h = t.w * c, f = u.size || a.height;
                ho(u.start) && (o = u.start), a.fullSize ? ur(a, s.left, o, n.outerWidth - s.right - s.left, f) : ur(a, t.left + u.placed, o, h, f), u.start = o, u.placed += h, o = a.bottom;
            } else {
                const h = t.h * c, f = u.size || a.width;
                ho(u.start) && (r = u.start), a.fullSize ? ur(a, r, s.top, f, n.outerHeight - s.bottom - s.top) : ur(a, r, t.top + u.placed, f, h), u.start = r, u.placed += h, r = a.right;
            }
        }
        t.x = r, t.y = o;
    }
    var Ke = {
        addBox (e, t) {
            e.boxes || (e.boxes = []), t.fullSize = t.fullSize || !1, t.position = t.position || "top", t.weight = t.weight || 0, t._layers = t._layers || function() {
                return [
                    {
                        z: 0,
                        draw (n) {
                            t.draw(n);
                        }
                    }
                ];
            }, e.boxes.push(t);
        },
        removeBox (e, t) {
            const n = e.boxes ? e.boxes.indexOf(t) : -1;
            n !== -1 && e.boxes.splice(n, 1);
        },
        configure (e, t, n) {
            t.fullSize = n.fullSize, t.position = n.position, t.weight = n.weight;
        },
        update (e, t, n, i) {
            if (!e) return;
            const s = et(e.options.layout.padding), r = Math.max(t - s.width, 0), o = Math.max(n - s.height, 0), l = v_(e.boxes), a = l.vertical, u = l.horizontal;
            H(e.boxes, (m)=>{
                typeof m.beforeLayout == "function" && m.beforeLayout();
            });
            const c = a.reduce((m, _)=>_.box.options && _.box.options.display === !1 ? m : m + 1, 0) || 1, h = Object.freeze({
                outerWidth: t,
                outerHeight: n,
                padding: s,
                availableWidth: r,
                availableHeight: o,
                vBoxMaxWidth: r / 2 / c,
                hBoxMaxHeight: o / 2
            }), f = Object.assign({}, s);
            Ag(f, et(i));
            const p = Object.assign({
                maxPadding: f,
                w: r,
                h: o,
                x: s.left,
                y: s.top
            }, s), y = y_(a.concat(u), h);
            Vi(l.fullSize, p, h, y), Vi(a, p, h, y), Vi(u, p, h, y) && Vi(a, p, h, y), __(p), Wd(l.leftAndTop, p, h, y), p.x += p.w, p.y += p.h, Wd(l.rightAndBottom, p, h, y), e.chartArea = {
                left: p.left,
                top: p.top,
                right: p.left + p.w,
                bottom: p.top + p.h,
                height: p.h,
                width: p.w
            }, H(l.chartArea, (m)=>{
                const _ = m.box;
                Object.assign(_, e.chartArea), _.update(p.w, p.h, {
                    left: 0,
                    top: 0,
                    right: 0,
                    bottom: 0
                });
            });
        }
    };
    class Bg {
        acquireContext(t, n) {}
        releaseContext(t) {
            return !1;
        }
        addEventListener(t, n, i) {}
        removeEventListener(t, n, i) {}
        getDevicePixelRatio() {
            return 1;
        }
        getMaximumSize(t, n, i, s) {
            return n = Math.max(0, n || t.width), i = i || t.height, {
                width: n,
                height: Math.max(0, s ? Math.floor(n / s) : i)
            };
        }
        isAttached(t) {
            return !0;
        }
        updateConfig(t) {}
    }
    class b_ extends Bg {
        acquireContext(t) {
            return t && t.getContext && t.getContext("2d") || null;
        }
        updateConfig(t) {
            t.options.animation = !1;
        }
    }
    const Dr = "$chartjs", S_ = {
        touchstart: "mousedown",
        touchmove: "mousemove",
        touchend: "mouseup",
        pointerenter: "mouseenter",
        pointerdown: "mousedown",
        pointermove: "mousemove",
        pointerup: "mouseup",
        pointerleave: "mouseout",
        pointerout: "mouseout"
    }, Ud = (e)=>e === null || e === "";
    function k_(e, t) {
        const n = e.style, i = e.getAttribute("height"), s = e.getAttribute("width");
        if (e[Dr] = {
            initial: {
                height: i,
                width: s,
                style: {
                    display: n.display,
                    height: n.height,
                    width: n.width
                }
            }
        }, n.display = n.display || "block", n.boxSizing = n.boxSizing || "border-box", Ud(s)) {
            const r = Dd(e, "width");
            r !== void 0 && (e.width = r);
        }
        if (Ud(i)) if (e.style.height === "") e.height = e.width / (t || 2);
        else {
            const r = Dd(e, "height");
            r !== void 0 && (e.height = r);
        }
        return e;
    }
    const $g = N1 ? {
        passive: !0
    } : !1;
    function C_(e, t, n) {
        e && e.addEventListener(t, n, $g);
    }
    function j_(e, t, n) {
        e && e.canvas && e.canvas.removeEventListener(t, n, $g);
    }
    function E_(e, t) {
        const n = S_[e.type] || e.type, { x: i, y: s } = mn(e, t);
        return {
            type: n,
            chart: t,
            native: e,
            x: i !== void 0 ? i : null,
            y: s !== void 0 ? s : null
        };
    }
    function go(e, t) {
        for (const n of e)if (n === t || n.contains(t)) return !0;
    }
    function M_(e, t, n) {
        const i = e.canvas, s = new MutationObserver((r)=>{
            let o = !1;
            for (const l of r)o = o || go(l.addedNodes, i), o = o && !go(l.removedNodes, i);
            o && n();
        });
        return s.observe(document, {
            childList: !0,
            subtree: !0
        }), s;
    }
    function T_(e, t, n) {
        const i = e.canvas, s = new MutationObserver((r)=>{
            let o = !1;
            for (const l of r)o = o || go(l.removedNodes, i), o = o && !go(l.addedNodes, i);
            o && n();
        });
        return s.observe(document, {
            childList: !0,
            subtree: !0
        }), s;
    }
    const Ps = new Map;
    let Yd = 0;
    function Hg() {
        const e = window.devicePixelRatio;
        e !== Yd && (Yd = e, Ps.forEach((t, n)=>{
            n.currentDevicePixelRatio !== e && t();
        }));
    }
    function P_(e, t) {
        Ps.size || window.addEventListener("resize", Hg), Ps.set(e, t);
    }
    function D_(e) {
        Ps.delete(e), Ps.size || window.removeEventListener("resize", Hg);
    }
    function R_(e, t, n) {
        const i = e.canvas, s = i && Wu(i);
        if (!s) return;
        const r = vg((l, a)=>{
            const u = s.clientWidth;
            n(l, a), u < s.clientWidth && n();
        }, window), o = new ResizeObserver((l)=>{
            const a = l[0], u = a.contentRect.width, c = a.contentRect.height;
            u === 0 && c === 0 || r(u, c);
        });
        return o.observe(s), P_(e, r), o;
    }
    function Ml(e, t, n) {
        n && n.disconnect(), t === "resize" && D_(e);
    }
    function z_(e, t, n) {
        const i = e.canvas, s = vg((r)=>{
            e.ctx !== null && n(E_(r, e));
        }, e);
        return C_(i, t, s), s;
    }
    class O_ extends Bg {
        acquireContext(t, n) {
            const i = t && t.getContext && t.getContext("2d");
            return i && i.canvas === t ? (k_(t, n), i) : null;
        }
        releaseContext(t) {
            const n = t.canvas;
            if (!n[Dr]) return !1;
            const i = n[Dr].initial;
            [
                "height",
                "width"
            ].forEach((r)=>{
                const o = i[r];
                W(o) ? n.removeAttribute(r) : n.setAttribute(r, o);
            });
            const s = i.style || {};
            return Object.keys(s).forEach((r)=>{
                n.style[r] = s[r];
            }), n.width = n.width, delete n[Dr], !0;
        }
        addEventListener(t, n, i) {
            this.removeEventListener(t, n);
            const s = t.$proxies || (t.$proxies = {}), o = {
                attach: M_,
                detach: T_,
                resize: R_
            }[n] || z_;
            s[n] = o(t, n, i);
        }
        removeEventListener(t, n) {
            const i = t.$proxies || (t.$proxies = {}), s = i[n];
            if (!s) return;
            ({
                attach: Ml,
                detach: Ml,
                resize: Ml
            }[n] || j_)(t, n, s), i[n] = void 0;
        }
        getDevicePixelRatio() {
            return window.devicePixelRatio;
        }
        getMaximumSize(t, n, i, s) {
            return O1(t, n, i, s);
        }
        isAttached(t) {
            const n = t && Wu(t);
            return !!(n && n.isConnected);
        }
    }
    function N_(e) {
        return !Vu() || typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas ? b_ : O_;
    }
    class Fn {
        static defaults = {};
        static defaultRoutes = void 0;
        x;
        y;
        active = !1;
        options;
        $animations;
        tooltipPosition(t) {
            const { x: n, y: i } = this.getProps([
                "x",
                "y"
            ], t);
            return {
                x: n,
                y: i
            };
        }
        hasValue() {
            return vi(this.x) && vi(this.y);
        }
        getProps(t, n) {
            const i = this.$animations;
            if (!n || !i) return this;
            const s = {};
            return t.forEach((r)=>{
                s[r] = i[r] && i[r].active() ? i[r]._to : this[r];
            }), s;
        }
    }
    function L_(e, t) {
        const n = e.options.ticks, i = I_(e), s = Math.min(n.maxTicksLimit || i, i), r = n.major.enabled ? A_(t) : [], o = r.length, l = r[0], a = r[o - 1], u = [];
        if (o > s) return B_(t, u, r, o / s), u;
        const c = F_(r, t, s);
        if (o > 0) {
            let h, f;
            const p = o > 1 ? Math.round((a - l) / (o - 1)) : null;
            for(cr(t, u, c, W(p) ? 0 : l - p, l), h = 0, f = o - 1; h < f; h++)cr(t, u, c, r[h], r[h + 1]);
            return cr(t, u, c, a, W(p) ? t.length : a + p), u;
        }
        return cr(t, u, c), u;
    }
    function I_(e) {
        const t = e.options.offset, n = e._tickSize(), i = e._length / n + (t ? 0 : 1), s = e._maxLength / n;
        return Math.floor(Math.min(i, s));
    }
    function F_(e, t, n) {
        const i = $_(e), s = t.length / n;
        if (!i) return Math.max(s, 1);
        const r = Rx(i);
        for(let o = 0, l = r.length - 1; o < l; o++){
            const a = r[o];
            if (a > s) return a;
        }
        return Math.max(s, 1);
    }
    function A_(e) {
        const t = [];
        let n, i;
        for(n = 0, i = e.length; n < i; n++)e[n].major && t.push(n);
        return t;
    }
    function B_(e, t, n, i) {
        let s = 0, r = n[0], o;
        for(i = Math.ceil(i), o = 0; o < e.length; o++)o === r && (t.push(e[o]), s++, r = n[s * i]);
    }
    function cr(e, t, n, i, s) {
        const r = F(i, 0), o = Math.min(F(s, e.length), e.length);
        let l = 0, a, u, c;
        for(n = Math.ceil(n), s && (a = s - i, n = a / Math.floor(a / n)), c = r; c < 0;)l++, c = Math.round(r + l * n);
        for(u = Math.max(r, 0); u < o; u++)u === c && (t.push(e[u]), l++, c = Math.round(r + l * n));
    }
    function $_(e) {
        const t = e.length;
        let n, i;
        if (t < 2) return !1;
        for(i = e[0], n = 1; n < t; ++n)if (e[n] - e[n - 1] !== i) return !1;
        return i;
    }
    const H_ = (e)=>e === "left" ? "right" : e === "right" ? "left" : e, Xd = (e, t, n)=>t === "top" || t === "left" ? e[t] + n : e[t] - n, Gd = (e, t)=>Math.min(t || e, e);
    function Qd(e, t) {
        const n = [], i = e.length / t, s = e.length;
        let r = 0;
        for(; r < s; r += i)n.push(e[Math.floor(r)]);
        return n;
    }
    function V_(e, t, n) {
        const i = e.ticks.length, s = Math.min(t, i - 1), r = e._startPixel, o = e._endPixel, l = 1e-6;
        let a = e.getPixelForTick(s), u;
        if (!(n && (i === 1 ? u = Math.max(a - r, o - a) : t === 0 ? u = (e.getPixelForTick(1) - a) / 2 : u = (a - e.getPixelForTick(s - 1)) / 2, a += s < t ? u : -u, a < r - l || a > o + l))) return a;
    }
    function W_(e, t) {
        H(e, (n)=>{
            const i = n.gc, s = i.length / 2;
            let r;
            if (s > t) {
                for(r = 0; r < s; ++r)delete n.data[i[r]];
                i.splice(0, s);
            }
        });
    }
    function Li(e) {
        return e.drawTicks ? e.tickLength : 0;
    }
    function Kd(e, t) {
        if (!e.display) return 0;
        const n = be(e.font, t), i = et(e.padding);
        return (ue(e.text) ? e.text.length : 1) * n.lineHeight + i.height;
    }
    function U_(e, t) {
        return In(e, {
            scale: t,
            type: "scale"
        });
    }
    function Y_(e, t, n) {
        return In(e, {
            tick: n,
            index: t,
            type: "tick"
        });
    }
    function X_(e, t, n) {
        let i = Fu(e);
        return (n && t !== "right" || !n && t === "right") && (i = H_(i)), i;
    }
    function G_(e, t, n, i) {
        const { top: s, left: r, bottom: o, right: l, chart: a } = e, { chartArea: u, scales: c } = a;
        let h = 0, f, p, y;
        const m = o - s, _ = l - r;
        if (e.isHorizontal()) {
            if (p = _e(i, r, l), A(n)) {
                const v = Object.keys(n)[0], g = n[v];
                y = c[v].getPixelForValue(g) + m - t;
            } else n === "center" ? y = (u.bottom + u.top) / 2 + m - t : y = Xd(e, n, t);
            f = l - r;
        } else {
            if (A(n)) {
                const v = Object.keys(n)[0], g = n[v];
                p = c[v].getPixelForValue(g) - _ + t;
            } else n === "center" ? p = (u.left + u.right) / 2 - _ + t : p = Xd(e, n, t);
            y = _e(i, o, s), h = n === "left" ? -ot : ot;
        }
        return {
            titleX: p,
            titleY: y,
            maxWidth: f,
            rotation: h
        };
    }
    class ki extends Fn {
        constructor(t){
            super(), this.id = t.id, this.type = t.type, this.options = void 0, this.ctx = t.ctx, this.chart = t.chart, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this._margins = {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            }, this.maxWidth = void 0, this.maxHeight = void 0, this.paddingTop = void 0, this.paddingBottom = void 0, this.paddingLeft = void 0, this.paddingRight = void 0, this.axis = void 0, this.labelRotation = void 0, this.min = void 0, this.max = void 0, this._range = void 0, this.ticks = [], this._gridLineItems = null, this._labelItems = null, this._labelSizes = null, this._length = 0, this._maxLength = 0, this._longestTextCache = {}, this._startPixel = void 0, this._endPixel = void 0, this._reversePixels = !1, this._userMax = void 0, this._userMin = void 0, this._suggestedMax = void 0, this._suggestedMin = void 0, this._ticksLength = 0, this._borderValue = 0, this._cache = {}, this._dataLimitsCached = !1, this.$context = void 0;
        }
        init(t) {
            this.options = t.setContext(this.getContext()), this.axis = t.axis, this._userMin = this.parse(t.min), this._userMax = this.parse(t.max), this._suggestedMin = this.parse(t.suggestedMin), this._suggestedMax = this.parse(t.suggestedMax);
        }
        parse(t, n) {
            return t;
        }
        getUserBounds() {
            let { _userMin: t, _userMax: n, _suggestedMin: i, _suggestedMax: s } = this;
            return t = ft(t, Number.POSITIVE_INFINITY), n = ft(n, Number.NEGATIVE_INFINITY), i = ft(i, Number.POSITIVE_INFINITY), s = ft(s, Number.NEGATIVE_INFINITY), {
                min: ft(t, i),
                max: ft(n, s),
                minDefined: ke(t),
                maxDefined: ke(n)
            };
        }
        getMinMax(t) {
            let { min: n, max: i, minDefined: s, maxDefined: r } = this.getUserBounds(), o;
            if (s && r) return {
                min: n,
                max: i
            };
            const l = this.getMatchingVisibleMetas();
            for(let a = 0, u = l.length; a < u; ++a)o = l[a].controller.getMinMax(this, t), s || (n = Math.min(n, o.min)), r || (i = Math.max(i, o.max));
            return n = r && n > i ? i : n, i = s && n > i ? n : i, {
                min: ft(n, ft(i, n)),
                max: ft(i, ft(n, i))
            };
        }
        getPadding() {
            return {
                left: this.paddingLeft || 0,
                top: this.paddingTop || 0,
                right: this.paddingRight || 0,
                bottom: this.paddingBottom || 0
            };
        }
        getTicks() {
            return this.ticks;
        }
        getLabels() {
            const t = this.chart.data;
            return this.options.labels || (this.isHorizontal() ? t.xLabels : t.yLabels) || t.labels || [];
        }
        getLabelItems(t = this.chart.chartArea) {
            return this._labelItems || (this._labelItems = this._computeLabelItems(t));
        }
        beforeLayout() {
            this._cache = {}, this._dataLimitsCached = !1;
        }
        beforeUpdate() {
            K(this.options.beforeUpdate, [
                this
            ]);
        }
        update(t, n, i) {
            const { beginAtZero: s, grace: r, ticks: o } = this.options, l = o.sampleSize;
            this.beforeUpdate(), this.maxWidth = t, this.maxHeight = n, this._margins = i = Object.assign({
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            }, i), this.ticks = null, this._labelSizes = null, this._gridLineItems = null, this._labelItems = null, this.beforeSetDimensions(), this.setDimensions(), this.afterSetDimensions(), this._maxLength = this.isHorizontal() ? this.width + i.left + i.right : this.height + i.top + i.bottom, this._dataLimitsCached || (this.beforeDataLimits(), this.determineDataLimits(), this.afterDataLimits(), this._range = h1(this, r, s), this._dataLimitsCached = !0), this.beforeBuildTicks(), this.ticks = this.buildTicks() || [], this.afterBuildTicks();
            const a = l < this.ticks.length;
            this._convertTicksToLabels(a ? Qd(this.ticks, l) : this.ticks), this.configure(), this.beforeCalculateLabelRotation(), this.calculateLabelRotation(), this.afterCalculateLabelRotation(), o.display && (o.autoSkip || o.source === "auto") && (this.ticks = L_(this, this.ticks), this._labelSizes = null, this.afterAutoSkip()), a && this._convertTicksToLabels(this.ticks), this.beforeFit(), this.fit(), this.afterFit(), this.afterUpdate();
        }
        configure() {
            let t = this.options.reverse, n, i;
            this.isHorizontal() ? (n = this.left, i = this.right) : (n = this.top, i = this.bottom, t = !t), this._startPixel = n, this._endPixel = i, this._reversePixels = t, this._length = i - n, this._alignToPixels = this.options.alignToPixels;
        }
        afterUpdate() {
            K(this.options.afterUpdate, [
                this
            ]);
        }
        beforeSetDimensions() {
            K(this.options.beforeSetDimensions, [
                this
            ]);
        }
        setDimensions() {
            this.isHorizontal() ? (this.width = this.maxWidth, this.left = 0, this.right = this.width) : (this.height = this.maxHeight, this.top = 0, this.bottom = this.height), this.paddingLeft = 0, this.paddingTop = 0, this.paddingRight = 0, this.paddingBottom = 0;
        }
        afterSetDimensions() {
            K(this.options.afterSetDimensions, [
                this
            ]);
        }
        _callHooks(t) {
            this.chart.notifyPlugins(t, this.getContext()), K(this.options[t], [
                this
            ]);
        }
        beforeDataLimits() {
            this._callHooks("beforeDataLimits");
        }
        determineDataLimits() {}
        afterDataLimits() {
            this._callHooks("afterDataLimits");
        }
        beforeBuildTicks() {
            this._callHooks("beforeBuildTicks");
        }
        buildTicks() {
            return [];
        }
        afterBuildTicks() {
            this._callHooks("afterBuildTicks");
        }
        beforeTickToLabelConversion() {
            K(this.options.beforeTickToLabelConversion, [
                this
            ]);
        }
        generateTickLabels(t) {
            const n = this.options.ticks;
            let i, s, r;
            for(i = 0, s = t.length; i < s; i++)r = t[i], r.label = K(n.callback, [
                r.value,
                i,
                t
            ], this);
        }
        afterTickToLabelConversion() {
            K(this.options.afterTickToLabelConversion, [
                this
            ]);
        }
        beforeCalculateLabelRotation() {
            K(this.options.beforeCalculateLabelRotation, [
                this
            ]);
        }
        calculateLabelRotation() {
            const t = this.options, n = t.ticks, i = Gd(this.ticks.length, t.ticks.maxTicksLimit), s = n.minRotation || 0, r = n.maxRotation;
            let o = s, l, a, u;
            if (!this._isVisible() || !n.display || s >= r || i <= 1 || !this.isHorizontal()) {
                this.labelRotation = s;
                return;
            }
            const c = this._getLabelSizes(), h = c.widest.width, f = c.highest.height, p = Qe(this.chart.width - h, 0, this.maxWidth);
            l = t.offset ? this.maxWidth / i : p / (i - 1), h + 6 > l && (l = p / (i - (t.offset ? .5 : 1)), a = this.maxHeight - Li(t.grid) - n.padding - Kd(t.title, this.chart.options.font), u = Math.sqrt(h * h + f * f), o = Lx(Math.min(Math.asin(Qe((c.highest.height + 6) / l, -1, 1)), Math.asin(Qe(a / u, -1, 1)) - Math.asin(Qe(f / u, -1, 1)))), o = Math.max(s, Math.min(r, o))), this.labelRotation = o;
        }
        afterCalculateLabelRotation() {
            K(this.options.afterCalculateLabelRotation, [
                this
            ]);
        }
        afterAutoSkip() {}
        beforeFit() {
            K(this.options.beforeFit, [
                this
            ]);
        }
        fit() {
            const t = {
                width: 0,
                height: 0
            }, { chart: n, options: { ticks: i, title: s, grid: r } } = this, o = this._isVisible(), l = this.isHorizontal();
            if (o) {
                const a = Kd(s, n.options.font);
                if (l ? (t.width = this.maxWidth, t.height = Li(r) + a) : (t.height = this.maxHeight, t.width = Li(r) + a), i.display && this.ticks.length) {
                    const { first: u, last: c, widest: h, highest: f } = this._getLabelSizes(), p = i.padding * 2, y = Sn(this.labelRotation), m = Math.cos(y), _ = Math.sin(y);
                    if (l) {
                        const v = i.mirror ? 0 : _ * h.width + m * f.height;
                        t.height = Math.min(this.maxHeight, t.height + v + p);
                    } else {
                        const v = i.mirror ? 0 : m * h.width + _ * f.height;
                        t.width = Math.min(this.maxWidth, t.width + v + p);
                    }
                    this._calculatePadding(u, c, _, m);
                }
            }
            this._handleMargins(), l ? (this.width = this._length = n.width - this._margins.left - this._margins.right, this.height = t.height) : (this.width = t.width, this.height = this._length = n.height - this._margins.top - this._margins.bottom);
        }
        _calculatePadding(t, n, i, s) {
            const { ticks: { align: r, padding: o }, position: l } = this.options, a = this.labelRotation !== 0, u = l !== "top" && this.axis === "x";
            if (this.isHorizontal()) {
                const c = this.getPixelForTick(0) - this.left, h = this.right - this.getPixelForTick(this.ticks.length - 1);
                let f = 0, p = 0;
                a ? u ? (f = s * t.width, p = i * n.height) : (f = i * t.height, p = s * n.width) : r === "start" ? p = n.width : r === "end" ? f = t.width : r !== "inner" && (f = t.width / 2, p = n.width / 2), this.paddingLeft = Math.max((f - c + o) * this.width / (this.width - c), 0), this.paddingRight = Math.max((p - h + o) * this.width / (this.width - h), 0);
            } else {
                let c = n.height / 2, h = t.height / 2;
                r === "start" ? (c = 0, h = t.height) : r === "end" && (c = n.height, h = 0), this.paddingTop = c + o, this.paddingBottom = h + o;
            }
        }
        _handleMargins() {
            this._margins && (this._margins.left = Math.max(this.paddingLeft, this._margins.left), this._margins.top = Math.max(this.paddingTop, this._margins.top), this._margins.right = Math.max(this.paddingRight, this._margins.right), this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom));
        }
        afterFit() {
            K(this.options.afterFit, [
                this
            ]);
        }
        isHorizontal() {
            const { axis: t, position: n } = this.options;
            return n === "top" || n === "bottom" || t === "x";
        }
        isFullSize() {
            return this.options.fullSize;
        }
        _convertTicksToLabels(t) {
            this.beforeTickToLabelConversion(), this.generateTickLabels(t);
            let n, i;
            for(n = 0, i = t.length; n < i; n++)W(t[n].label) && (t.splice(n, 1), i--, n--);
            this.afterTickToLabelConversion();
        }
        _getLabelSizes() {
            let t = this._labelSizes;
            if (!t) {
                const n = this.options.ticks.sampleSize;
                let i = this.ticks;
                n < i.length && (i = Qd(i, n)), this._labelSizes = t = this._computeLabelSizes(i, i.length, this.options.ticks.maxTicksLimit);
            }
            return t;
        }
        _computeLabelSizes(t, n, i) {
            const { ctx: s, _longestTextCache: r } = this, o = [], l = [], a = Math.floor(n / Gd(n, i));
            let u = 0, c = 0, h, f, p, y, m, _, v, g, x, b, w;
            for(h = 0; h < n; h += a){
                if (y = t[h].label, m = this._resolveTickFontOptions(h), s.font = _ = m.string, v = r[_] = r[_] || {
                    data: {},
                    gc: []
                }, g = m.lineHeight, x = b = 0, !W(y) && !ue(y)) x = jd(s, v.data, v.gc, x, y), b = g;
                else if (ue(y)) for(f = 0, p = y.length; f < p; ++f)w = y[f], !W(w) && !ue(w) && (x = jd(s, v.data, v.gc, x, w), b += g);
                o.push(x), l.push(b), u = Math.max(x, u), c = Math.max(b, c);
            }
            W_(r, n);
            const S = o.indexOf(u), k = l.indexOf(c), C = (E)=>({
                    width: o[E] || 0,
                    height: l[E] || 0
                });
            return {
                first: C(0),
                last: C(n - 1),
                widest: C(S),
                highest: C(k),
                widths: o,
                heights: l
            };
        }
        getLabelForValue(t) {
            return t;
        }
        getPixelForValue(t, n) {
            return NaN;
        }
        getValueForPixel(t) {}
        getPixelForTick(t) {
            const n = this.ticks;
            return t < 0 || t > n.length - 1 ? null : this.getPixelForValue(n[t].value);
        }
        getPixelForDecimal(t) {
            this._reversePixels && (t = 1 - t);
            const n = this._startPixel + t * this._length;
            return Ax(this._alignToPixels ? hn(this.chart, n, 0) : n);
        }
        getDecimalForPixel(t) {
            const n = (t - this._startPixel) / this._length;
            return this._reversePixels ? 1 - n : n;
        }
        getBasePixel() {
            return this.getPixelForValue(this.getBaseValue());
        }
        getBaseValue() {
            const { min: t, max: n } = this;
            return t < 0 && n < 0 ? n : t > 0 && n > 0 ? t : 0;
        }
        getContext(t) {
            const n = this.ticks || [];
            if (t >= 0 && t < n.length) {
                const i = n[t];
                return i.$context || (i.$context = Y_(this.getContext(), t, i));
            }
            return this.$context || (this.$context = U_(this.chart.getContext(), this));
        }
        _tickSize() {
            const t = this.options.ticks, n = Sn(this.labelRotation), i = Math.abs(Math.cos(n)), s = Math.abs(Math.sin(n)), r = this._getLabelSizes(), o = t.autoSkipPadding || 0, l = r ? r.widest.width + o : 0, a = r ? r.highest.height + o : 0;
            return this.isHorizontal() ? a * i > l * s ? l / i : a / s : a * s < l * i ? a / i : l / s;
        }
        _isVisible() {
            const t = this.options.display;
            return t !== "auto" ? !!t : this.getMatchingVisibleMetas().length > 0;
        }
        _computeGridLineItems(t) {
            const n = this.axis, i = this.chart, s = this.options, { grid: r, position: o, border: l } = s, a = r.offset, u = this.isHorizontal(), h = this.ticks.length + (a ? 1 : 0), f = Li(r), p = [], y = l.setContext(this.getContext()), m = y.display ? y.width : 0, _ = m / 2, v = function(q) {
                return hn(i, q, m);
            };
            let g, x, b, w, S, k, C, E, M, D, L, ie;
            if (o === "top") g = v(this.bottom), k = this.bottom - f, E = g - _, D = v(t.top) + _, ie = t.bottom;
            else if (o === "bottom") g = v(this.top), D = t.top, ie = v(t.bottom) - _, k = g + _, E = this.top + f;
            else if (o === "left") g = v(this.right), S = this.right - f, C = g - _, M = v(t.left) + _, L = t.right;
            else if (o === "right") g = v(this.left), M = t.left, L = v(t.right) - _, S = g + _, C = this.left + f;
            else if (n === "x") {
                if (o === "center") g = v((t.top + t.bottom) / 2 + .5);
                else if (A(o)) {
                    const q = Object.keys(o)[0], N = o[q];
                    g = v(this.chart.scales[q].getPixelForValue(N));
                }
                D = t.top, ie = t.bottom, k = g + _, E = k + f;
            } else if (n === "y") {
                if (o === "center") g = v((t.left + t.right) / 2);
                else if (A(o)) {
                    const q = Object.keys(o)[0], N = o[q];
                    g = v(this.chart.scales[q].getPixelForValue(N));
                }
                S = g - _, C = S - f, M = t.left, L = t.right;
            }
            const Ce = F(s.ticks.maxTicksLimit, h), X = Math.max(1, Math.ceil(h / Ce));
            for(x = 0; x < h; x += X){
                const q = this.getContext(x), N = r.setContext(q), T = l.setContext(q), z = N.lineWidth, O = N.color, U = T.dash || [], G = T.dashOffset, dt = N.tickWidth, je = N.tickColor, wt = N.tickBorderDash || [], Ee = N.tickBorderDashOffset;
                b = V_(this, x, a), b !== void 0 && (w = hn(i, b, z), u ? S = C = M = L = w : k = E = D = ie = w, p.push({
                    tx1: S,
                    ty1: k,
                    tx2: C,
                    ty2: E,
                    x1: M,
                    y1: D,
                    x2: L,
                    y2: ie,
                    width: z,
                    color: O,
                    borderDash: U,
                    borderDashOffset: G,
                    tickWidth: dt,
                    tickColor: je,
                    tickBorderDash: wt,
                    tickBorderDashOffset: Ee
                }));
            }
            return this._ticksLength = h, this._borderValue = g, p;
        }
        _computeLabelItems(t) {
            const n = this.axis, i = this.options, { position: s, ticks: r } = i, o = this.isHorizontal(), l = this.ticks, { align: a, crossAlign: u, padding: c, mirror: h } = r, f = Li(i.grid), p = f + c, y = h ? -c : p, m = -Sn(this.labelRotation), _ = [];
            let v, g, x, b, w, S, k, C, E, M, D, L, ie = "middle";
            if (s === "top") S = this.bottom - y, k = this._getXAxisLabelAlignment();
            else if (s === "bottom") S = this.top + y, k = this._getXAxisLabelAlignment();
            else if (s === "left") {
                const X = this._getYAxisLabelAlignment(f);
                k = X.textAlign, w = X.x;
            } else if (s === "right") {
                const X = this._getYAxisLabelAlignment(f);
                k = X.textAlign, w = X.x;
            } else if (n === "x") {
                if (s === "center") S = (t.top + t.bottom) / 2 + p;
                else if (A(s)) {
                    const X = Object.keys(s)[0], q = s[X];
                    S = this.chart.scales[X].getPixelForValue(q) + p;
                }
                k = this._getXAxisLabelAlignment();
            } else if (n === "y") {
                if (s === "center") w = (t.left + t.right) / 2 - p;
                else if (A(s)) {
                    const X = Object.keys(s)[0], q = s[X];
                    w = this.chart.scales[X].getPixelForValue(q);
                }
                k = this._getYAxisLabelAlignment(f).textAlign;
            }
            n === "y" && (a === "start" ? ie = "top" : a === "end" && (ie = "bottom"));
            const Ce = this._getLabelSizes();
            for(v = 0, g = l.length; v < g; ++v){
                x = l[v], b = x.label;
                const X = r.setContext(this.getContext(v));
                C = this.getPixelForTick(v) + r.labelOffset, E = this._resolveTickFontOptions(v), M = E.lineHeight, D = ue(b) ? b.length : 1;
                const q = D / 2, N = X.color, T = X.textStrokeColor, z = X.textStrokeWidth;
                let O = k;
                o ? (w = C, k === "inner" && (v === g - 1 ? O = this.options.reverse ? "left" : "right" : v === 0 ? O = this.options.reverse ? "right" : "left" : O = "center"), s === "top" ? u === "near" || m !== 0 ? L = -D * M + M / 2 : u === "center" ? L = -Ce.highest.height / 2 - q * M + M : L = -Ce.highest.height + M / 2 : u === "near" || m !== 0 ? L = M / 2 : u === "center" ? L = Ce.highest.height / 2 - q * M : L = Ce.highest.height - D * M, h && (L *= -1), m !== 0 && !X.showLabelBackdrop && (w += M / 2 * Math.sin(m))) : (S = C, L = (1 - D) * M / 2);
                let U;
                if (X.showLabelBackdrop) {
                    const G = et(X.backdropPadding), dt = Ce.heights[v], je = Ce.widths[v];
                    let wt = L - G.top, Ee = 0 - G.left;
                    switch(ie){
                        case "middle":
                            wt -= dt / 2;
                            break;
                        case "bottom":
                            wt -= dt;
                            break;
                    }
                    switch(k){
                        case "center":
                            Ee -= je / 2;
                            break;
                        case "right":
                            Ee -= je;
                            break;
                        case "inner":
                            v === g - 1 ? Ee -= je : v > 0 && (Ee -= je / 2);
                            break;
                    }
                    U = {
                        left: Ee,
                        top: wt,
                        width: je + G.width,
                        height: dt + G.height,
                        color: X.backdropColor
                    };
                }
                _.push({
                    label: b,
                    font: E,
                    textOffset: L,
                    options: {
                        rotation: m,
                        color: N,
                        strokeColor: T,
                        strokeWidth: z,
                        textAlign: O,
                        textBaseline: ie,
                        translation: [
                            w,
                            S
                        ],
                        backdrop: U
                    }
                });
            }
            return _;
        }
        _getXAxisLabelAlignment() {
            const { position: t, ticks: n } = this.options;
            if (-Sn(this.labelRotation)) return t === "top" ? "left" : "right";
            let s = "center";
            return n.align === "start" ? s = "left" : n.align === "end" ? s = "right" : n.align === "inner" && (s = "inner"), s;
        }
        _getYAxisLabelAlignment(t) {
            const { position: n, ticks: { crossAlign: i, mirror: s, padding: r } } = this.options, o = this._getLabelSizes(), l = t + r, a = o.widest.width;
            let u, c;
            return n === "left" ? s ? (c = this.right + r, i === "near" ? u = "left" : i === "center" ? (u = "center", c += a / 2) : (u = "right", c += a)) : (c = this.right - l, i === "near" ? u = "right" : i === "center" ? (u = "center", c -= a / 2) : (u = "left", c = this.left)) : n === "right" ? s ? (c = this.left + r, i === "near" ? u = "right" : i === "center" ? (u = "center", c -= a / 2) : (u = "left", c -= a)) : (c = this.left + l, i === "near" ? u = "left" : i === "center" ? (u = "center", c += a / 2) : (u = "right", c = this.right)) : u = "right", {
                textAlign: u,
                x: c
            };
        }
        _computeLabelArea() {
            if (this.options.ticks.mirror) return;
            const t = this.chart, n = this.options.position;
            if (n === "left" || n === "right") return {
                top: 0,
                left: this.left,
                bottom: t.height,
                right: this.right
            };
            if (n === "top" || n === "bottom") return {
                top: this.top,
                left: 0,
                bottom: this.bottom,
                right: t.width
            };
        }
        drawBackground() {
            const { ctx: t, options: { backgroundColor: n }, left: i, top: s, width: r, height: o } = this;
            n && (t.save(), t.fillStyle = n, t.fillRect(i, s, r, o), t.restore());
        }
        getLineWidthForValue(t) {
            const n = this.options.grid;
            if (!this._isVisible() || !n.display) return 0;
            const s = this.ticks.findIndex((r)=>r.value === t);
            return s >= 0 ? n.setContext(this.getContext(s)).lineWidth : 0;
        }
        drawGrid(t) {
            const n = this.options.grid, i = this.ctx, s = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(t));
            let r, o;
            const l = (a, u, c)=>{
                !c.width || !c.color || (i.save(), i.lineWidth = c.width, i.strokeStyle = c.color, i.setLineDash(c.borderDash || []), i.lineDashOffset = c.borderDashOffset, i.beginPath(), i.moveTo(a.x, a.y), i.lineTo(u.x, u.y), i.stroke(), i.restore());
            };
            if (n.display) for(r = 0, o = s.length; r < o; ++r){
                const a = s[r];
                n.drawOnChartArea && l({
                    x: a.x1,
                    y: a.y1
                }, {
                    x: a.x2,
                    y: a.y2
                }, a), n.drawTicks && l({
                    x: a.tx1,
                    y: a.ty1
                }, {
                    x: a.tx2,
                    y: a.ty2
                }, {
                    color: a.tickColor,
                    width: a.tickWidth,
                    borderDash: a.tickBorderDash,
                    borderDashOffset: a.tickBorderDashOffset
                });
            }
        }
        drawBorder() {
            const { chart: t, ctx: n, options: { border: i, grid: s } } = this, r = i.setContext(this.getContext()), o = i.display ? r.width : 0;
            if (!o) return;
            const l = s.setContext(this.getContext(0)).lineWidth, a = this._borderValue;
            let u, c, h, f;
            this.isHorizontal() ? (u = hn(t, this.left, o) - o / 2, c = hn(t, this.right, l) + l / 2, h = f = a) : (h = hn(t, this.top, o) - o / 2, f = hn(t, this.bottom, l) + l / 2, u = c = a), n.save(), n.lineWidth = r.width, n.strokeStyle = r.color, n.beginPath(), n.moveTo(u, h), n.lineTo(c, f), n.stroke(), n.restore();
        }
        drawLabels(t) {
            if (!this.options.ticks.display) return;
            const i = this.ctx, s = this._computeLabelArea();
            s && No(i, s);
            const r = this.getLabelItems(t);
            for (const o of r){
                const l = o.options, a = o.font, u = o.label, c = o.textOffset;
                Ts(i, u, 0, c, a, l);
            }
            s && Lo(i);
        }
        drawTitle() {
            const { ctx: t, options: { position: n, title: i, reverse: s } } = this;
            if (!i.display) return;
            const r = be(i.font), o = et(i.padding), l = i.align;
            let a = r.lineHeight / 2;
            n === "bottom" || n === "center" || A(n) ? (a += o.bottom, ue(i.text) && (a += r.lineHeight * (i.text.length - 1))) : a += o.top;
            const { titleX: u, titleY: c, maxWidth: h, rotation: f } = G_(this, a, n, l);
            Ts(t, i.text, 0, 0, r, {
                color: i.color,
                maxWidth: h,
                rotation: f,
                textAlign: X_(l, n, s),
                textBaseline: "middle",
                translation: [
                    u,
                    c
                ]
            });
        }
        draw(t) {
            this._isVisible() && (this.drawBackground(), this.drawGrid(t), this.drawBorder(), this.drawTitle(), this.drawLabels(t));
        }
        _layers() {
            const t = this.options, n = t.ticks && t.ticks.z || 0, i = F(t.grid && t.grid.z, -1), s = F(t.border && t.border.z, 0);
            return !this._isVisible() || this.draw !== ki.prototype.draw ? [
                {
                    z: n,
                    draw: (r)=>{
                        this.draw(r);
                    }
                }
            ] : [
                {
                    z: i,
                    draw: (r)=>{
                        this.drawBackground(), this.drawGrid(r), this.drawTitle();
                    }
                },
                {
                    z: s,
                    draw: ()=>{
                        this.drawBorder();
                    }
                },
                {
                    z: n,
                    draw: (r)=>{
                        this.drawLabels(r);
                    }
                }
            ];
        }
        getMatchingVisibleMetas(t) {
            const n = this.chart.getSortedVisibleDatasetMetas(), i = this.axis + "AxisID", s = [];
            let r, o;
            for(r = 0, o = n.length; r < o; ++r){
                const l = n[r];
                l[i] === this.id && (!t || l.type === t) && s.push(l);
            }
            return s;
        }
        _resolveTickFontOptions(t) {
            const n = this.options.ticks.setContext(this.getContext(t));
            return be(n.font);
        }
        _maxDigits() {
            const t = this._resolveTickFontOptions(0).lineHeight;
            return (this.isHorizontal() ? this.width : this.height) / t;
        }
    }
    class dr {
        constructor(t, n, i){
            this.type = t, this.scope = n, this.override = i, this.items = Object.create(null);
        }
        isForType(t) {
            return Object.prototype.isPrototypeOf.call(this.type.prototype, t.prototype);
        }
        register(t) {
            const n = Object.getPrototypeOf(t);
            let i;
            Z_(n) && (i = this.register(n));
            const s = this.items, r = t.id, o = this.scope + "." + r;
            if (!r) throw new Error("class does not have id: " + t);
            return r in s || (s[r] = t, Q_(t, o, i), this.override && oe.override(t.id, t.overrides)), o;
        }
        get(t) {
            return this.items[t];
        }
        unregister(t) {
            const n = this.items, i = t.id, s = this.scope;
            i in n && delete n[i], s && i in oe[s] && (delete oe[s][i], this.override && delete On[i]);
        }
    }
    function Q_(e, t, n) {
        const i = Es(Object.create(null), [
            n ? oe.get(n) : {},
            oe.get(t),
            e.defaults
        ]);
        oe.set(t, i), e.defaultRoutes && K_(t, e.defaultRoutes), e.descriptors && oe.describe(t, e.descriptors);
    }
    function K_(e, t) {
        Object.keys(t).forEach((n)=>{
            const i = n.split("."), s = i.pop(), r = [
                e
            ].concat(i).join("."), o = t[n].split("."), l = o.pop(), a = o.join(".");
            oe.route(r, s, a, l);
        });
    }
    function Z_(e) {
        return "id" in e && "defaults" in e;
    }
    class q_ {
        constructor(){
            this.controllers = new dr(Uu, "datasets", !0), this.elements = new dr(Fn, "elements"), this.plugins = new dr(Object, "plugins"), this.scales = new dr(ki, "scales"), this._typedRegistries = [
                this.controllers,
                this.scales,
                this.elements
            ];
        }
        add(...t) {
            this._each("register", t);
        }
        remove(...t) {
            this._each("unregister", t);
        }
        addControllers(...t) {
            this._each("register", t, this.controllers);
        }
        addElements(...t) {
            this._each("register", t, this.elements);
        }
        addPlugins(...t) {
            this._each("register", t, this.plugins);
        }
        addScales(...t) {
            this._each("register", t, this.scales);
        }
        getController(t) {
            return this._get(t, this.controllers, "controller");
        }
        getElement(t) {
            return this._get(t, this.elements, "element");
        }
        getPlugin(t) {
            return this._get(t, this.plugins, "plugin");
        }
        getScale(t) {
            return this._get(t, this.scales, "scale");
        }
        removeControllers(...t) {
            this._each("unregister", t, this.controllers);
        }
        removeElements(...t) {
            this._each("unregister", t, this.elements);
        }
        removePlugins(...t) {
            this._each("unregister", t, this.plugins);
        }
        removeScales(...t) {
            this._each("unregister", t, this.scales);
        }
        _each(t, n, i) {
            [
                ...n
            ].forEach((s)=>{
                const r = i || this._getRegistryForType(s);
                i || r.isForType(s) || r === this.plugins && s.id ? this._exec(t, r, s) : H(s, (o)=>{
                    const l = i || this._getRegistryForType(o);
                    this._exec(t, l, o);
                });
            });
        }
        _exec(t, n, i) {
            const s = Lu(t);
            K(i["before" + s], [], i), n[t](i), K(i["after" + s], [], i);
        }
        _getRegistryForType(t) {
            for(let n = 0; n < this._typedRegistries.length; n++){
                const i = this._typedRegistries[n];
                if (i.isForType(t)) return i;
            }
            return this.plugins;
        }
        _get(t, n, i) {
            const s = n.get(t);
            if (s === void 0) throw new Error('"' + t + '" is not a registered ' + i + ".");
            return s;
        }
    }
    var mt = new q_;
    class J_ {
        constructor(){
            this._init = void 0;
        }
        notify(t, n, i, s) {
            if (n === "beforeInit" && (this._init = this._createDescriptors(t, !0), this._notify(this._init, t, "install")), this._init === void 0) return;
            const r = s ? this._descriptors(t).filter(s) : this._descriptors(t), o = this._notify(r, t, n, i);
            return n === "afterDestroy" && (this._notify(r, t, "stop"), this._notify(this._init, t, "uninstall"), this._init = void 0), o;
        }
        _notify(t, n, i, s) {
            s = s || {};
            for (const r of t){
                const o = r.plugin, l = o[i], a = [
                    n,
                    s,
                    r.options
                ];
                if (K(l, a, o) === !1 && s.cancelable) return !1;
            }
            return !0;
        }
        invalidate() {
            W(this._cache) || (this._oldCache = this._cache, this._cache = void 0);
        }
        _descriptors(t) {
            if (this._cache) return this._cache;
            const n = this._cache = this._createDescriptors(t);
            return this._notifyStateChanges(t), n;
        }
        _createDescriptors(t, n) {
            const i = t && t.config, s = F(i.options && i.options.plugins, {}), r = ew(i);
            return s === !1 && !n ? [] : nw(t, r, s, n);
        }
        _notifyStateChanges(t) {
            const n = this._oldCache || [], i = this._cache, s = (r, o)=>r.filter((l)=>!o.some((a)=>l.plugin.id === a.plugin.id));
            this._notify(s(n, i), t, "stop"), this._notify(s(i, n), t, "start");
        }
    }
    function ew(e) {
        const t = {}, n = [], i = Object.keys(mt.plugins.items);
        for(let r = 0; r < i.length; r++)n.push(mt.getPlugin(i[r]));
        const s = e.plugins || [];
        for(let r = 0; r < s.length; r++){
            const o = s[r];
            n.indexOf(o) === -1 && (n.push(o), t[o.id] = !0);
        }
        return {
            plugins: n,
            localIds: t
        };
    }
    function tw(e, t) {
        return !t && e === !1 ? null : e === !0 ? {} : e;
    }
    function nw(e, { plugins: t, localIds: n }, i, s) {
        const r = [], o = e.getContext();
        for (const l of t){
            const a = l.id, u = tw(i[a], s);
            u !== null && r.push({
                plugin: l,
                options: iw(e.config, {
                    plugin: l,
                    local: n[a]
                }, u, o)
            });
        }
        return r;
    }
    function iw(e, { plugin: t, local: n }, i, s) {
        const r = e.pluginScopeKeys(t), o = e.getOptionScopes(i, r);
        return n && t.defaults && o.push(t.defaults), e.createResolver(o, s, [
            ""
        ], {
            scriptable: !1,
            indexable: !1,
            allKeys: !0
        });
    }
    function Ra(e, t) {
        const n = oe.datasets[e] || {};
        return ((t.datasets || {})[e] || {}).indexAxis || t.indexAxis || n.indexAxis || "x";
    }
    function sw(e, t) {
        let n = e;
        return e === "_index_" ? n = t : e === "_value_" && (n = t === "x" ? "y" : "x"), n;
    }
    function rw(e, t) {
        return e === t ? "_index_" : "_value_";
    }
    function Zd(e) {
        if (e === "x" || e === "y" || e === "r") return e;
    }
    function ow(e) {
        if (e === "top" || e === "bottom") return "x";
        if (e === "left" || e === "right") return "y";
    }
    function za(e, ...t) {
        if (Zd(e)) return e;
        for (const n of t){
            const i = n.axis || ow(n.position) || e.length > 1 && Zd(e[0].toLowerCase());
            if (i) return i;
        }
        throw new Error(`Cannot determine type of '${e}' axis. Please provide 'axis' or 'position' option.`);
    }
    function qd(e, t, n) {
        if (n[t + "AxisID"] === e) return {
            axis: t
        };
    }
    function lw(e, t) {
        if (t.data && t.data.datasets) {
            const n = t.data.datasets.filter((i)=>i.xAxisID === e || i.yAxisID === e);
            if (n.length) return qd(e, "x", n[0]) || qd(e, "y", n[0]);
        }
        return {};
    }
    function aw(e, t) {
        const n = On[e.type] || {
            scales: {}
        }, i = t.scales || {}, s = Ra(e.type, t), r = Object.create(null);
        return Object.keys(i).forEach((o)=>{
            const l = i[o];
            if (!A(l)) return console.error(`Invalid scale configuration for scale: ${o}`);
            if (l._proxy) return console.warn(`Ignoring resolver passed as options for scale: ${o}`);
            const a = za(o, l, lw(o, e), oe.scales[l.type]), u = rw(a, s), c = n.scales || {};
            r[o] = es(Object.create(null), [
                {
                    axis: a
                },
                l,
                c[a],
                c[u]
            ]);
        }), e.data.datasets.forEach((o)=>{
            const l = o.type || e.type, a = o.indexAxis || Ra(l, t), c = (On[l] || {}).scales || {};
            Object.keys(c).forEach((h)=>{
                const f = sw(h, a), p = o[f + "AxisID"] || f;
                r[p] = r[p] || Object.create(null), es(r[p], [
                    {
                        axis: f
                    },
                    i[p],
                    c[h]
                ]);
            });
        }), Object.keys(r).forEach((o)=>{
            const l = r[o];
            es(l, [
                oe.scales[l.type],
                oe.scale
            ]);
        }), r;
    }
    function Vg(e) {
        const t = e.options || (e.options = {});
        t.plugins = F(t.plugins, {}), t.scales = aw(e, t);
    }
    function Wg(e) {
        return e = e || {}, e.datasets = e.datasets || [], e.labels = e.labels || [], e;
    }
    function uw(e) {
        return e = e || {}, e.data = Wg(e.data), Vg(e), e;
    }
    const Jd = new Map, Ug = new Set;
    function hr(e, t) {
        let n = Jd.get(e);
        return n || (n = t(), Jd.set(e, n), Ug.add(n)), n;
    }
    const Ii = (e, t, n)=>{
        const i = co(t, n);
        i !== void 0 && e.add(i);
    };
    class cw {
        constructor(t){
            this._config = uw(t), this._scopeCache = new Map, this._resolverCache = new Map;
        }
        get platform() {
            return this._config.platform;
        }
        get type() {
            return this._config.type;
        }
        set type(t) {
            this._config.type = t;
        }
        get data() {
            return this._config.data;
        }
        set data(t) {
            this._config.data = Wg(t);
        }
        get options() {
            return this._config.options;
        }
        set options(t) {
            this._config.options = t;
        }
        get plugins() {
            return this._config.plugins;
        }
        update() {
            const t = this._config;
            this.clearCache(), Vg(t);
        }
        clearCache() {
            this._scopeCache.clear(), this._resolverCache.clear();
        }
        datasetScopeKeys(t) {
            return hr(t, ()=>[
                    [
                        `datasets.${t}`,
                        ""
                    ]
                ]);
        }
        datasetAnimationScopeKeys(t, n) {
            return hr(`${t}.transition.${n}`, ()=>[
                    [
                        `datasets.${t}.transitions.${n}`,
                        `transitions.${n}`
                    ],
                    [
                        `datasets.${t}`,
                        ""
                    ]
                ]);
        }
        datasetElementScopeKeys(t, n) {
            return hr(`${t}-${n}`, ()=>[
                    [
                        `datasets.${t}.elements.${n}`,
                        `datasets.${t}`,
                        `elements.${n}`,
                        ""
                    ]
                ]);
        }
        pluginScopeKeys(t) {
            const n = t.id, i = this.type;
            return hr(`${i}-plugin-${n}`, ()=>[
                    [
                        `plugins.${n}`,
                        ...t.additionalOptionScopes || []
                    ]
                ]);
        }
        _cachedScopes(t, n) {
            const i = this._scopeCache;
            let s = i.get(t);
            return (!s || n) && (s = new Map, i.set(t, s)), s;
        }
        getOptionScopes(t, n, i) {
            const { options: s, type: r } = this, o = this._cachedScopes(t, i), l = o.get(n);
            if (l) return l;
            const a = new Set;
            n.forEach((c)=>{
                t && (a.add(t), c.forEach((h)=>Ii(a, t, h))), c.forEach((h)=>Ii(a, s, h)), c.forEach((h)=>Ii(a, On[r] || {}, h)), c.forEach((h)=>Ii(a, oe, h)), c.forEach((h)=>Ii(a, Ta, h));
            });
            const u = Array.from(a);
            return u.length === 0 && u.push(Object.create(null)), Ug.has(n) && o.set(n, u), u;
        }
        chartOptionScopes() {
            const { options: t, type: n } = this;
            return [
                t,
                On[n] || {},
                oe.datasets[n] || {},
                {
                    type: n
                },
                oe,
                Ta
            ];
        }
        resolveNamedOptions(t, n, i, s = [
            ""
        ]) {
            const r = {
                $shared: !0
            }, { resolver: o, subPrefixes: l } = eh(this._resolverCache, t, s);
            let a = o;
            if (hw(o, n)) {
                r.$shared = !1, i = ln(i) ? i() : i;
                const u = this.createResolver(t, i, l);
                a = xi(o, i, u);
            }
            for (const u of n)r[u] = a[u];
            return r;
        }
        createResolver(t, n, i = [
            ""
        ], s) {
            const { resolver: r } = eh(this._resolverCache, t, i);
            return A(n) ? xi(r, n, void 0, s) : r;
        }
    }
    function eh(e, t, n) {
        let i = e.get(t);
        i || (i = new Map, e.set(t, i));
        const s = n.join();
        let r = i.get(s);
        return r || (r = {
            resolver: Bu(t, n),
            subPrefixes: n.filter((l)=>!l.toLowerCase().includes("hover"))
        }, i.set(s, r)), r;
    }
    const dw = (e)=>A(e) && Object.getOwnPropertyNames(e).some((t)=>ln(e[t]));
    function hw(e, t) {
        const { isScriptable: n, isIndexable: i } = Cg(e);
        for (const s of t){
            const r = n(s), o = i(s), l = (o || r) && e[s];
            if (r && (ln(l) || dw(l)) || o && ue(l)) return !0;
        }
        return !1;
    }
    var fw = "4.5.1";
    const pw = [
        "top",
        "bottom",
        "left",
        "right",
        "chartArea"
    ];
    function th(e, t) {
        return e === "top" || e === "bottom" || pw.indexOf(e) === -1 && t === "x";
    }
    function nh(e, t) {
        return function(n, i) {
            return n[e] === i[e] ? n[t] - i[t] : n[e] - i[e];
        };
    }
    function ih(e) {
        const t = e.chart, n = t.options.animation;
        t.notifyPlugins("afterRender"), K(n && n.onComplete, [
            e
        ], t);
    }
    function gw(e) {
        const t = e.chart, n = t.options.animation;
        K(n && n.onProgress, [
            e
        ], t);
    }
    function Yg(e) {
        return Vu() && typeof e == "string" ? e = document.getElementById(e) : e && e.length && (e = e[0]), e && e.canvas && (e = e.canvas), e;
    }
    const Rr = {}, sh = (e)=>{
        const t = Yg(e);
        return Object.values(Rr).filter((n)=>n.canvas === t).pop();
    };
    function mw(e, t, n) {
        const i = Object.keys(e);
        for (const s of i){
            const r = +s;
            if (r >= t) {
                const o = e[s];
                delete e[s], (n > 0 || r > t) && (e[r + n] = o);
            }
        }
    }
    function yw(e, t, n, i) {
        return !n || e.type === "mouseout" ? null : i ? t : e;
    }
    let It = class {
        static defaults = oe;
        static instances = Rr;
        static overrides = On;
        static registry = mt;
        static version = fw;
        static getChart = sh;
        static register(...t) {
            mt.add(...t), rh();
        }
        static unregister(...t) {
            mt.remove(...t), rh();
        }
        constructor(t, n){
            const i = this.config = new cw(n), s = Yg(t), r = sh(s);
            if (r) throw new Error("Canvas is already in use. Chart with ID '" + r.id + "' must be destroyed before the canvas with ID '" + r.canvas.id + "' can be reused.");
            const o = i.createResolver(i.chartOptionScopes(), this.getContext());
            this.platform = new (i.platform || N_(s)), this.platform.updateConfig(i);
            const l = this.platform.acquireContext(s, o.aspectRatio), a = l && l.canvas, u = a && a.height, c = a && a.width;
            if (this.id = Sx(), this.ctx = l, this.canvas = a, this.width = c, this.height = u, this._options = o, this._aspectRatio = this.aspectRatio, this._layers = [], this._metasets = [], this._stacks = void 0, this.boxes = [], this.currentDevicePixelRatio = void 0, this.chartArea = void 0, this._active = [], this._lastEvent = void 0, this._listeners = {}, this._responsiveListeners = void 0, this._sortedMetasets = [], this.scales = {}, this._plugins = new J_, this.$proxies = {}, this._hiddenIndices = {}, this.attached = !1, this._animationsDisabled = void 0, this.$context = void 0, this._doResize = Wx((h)=>this.update(h), o.resizeDelay || 0), this._dataChanges = [], Rr[this.id] = this, !l || !a) {
                console.error("Failed to create chart: can't acquire context from the given item");
                return;
            }
            St.listen(this, "complete", ih), St.listen(this, "progress", gw), this._initialize(), this.attached && this.update();
        }
        get aspectRatio() {
            const { options: { aspectRatio: t, maintainAspectRatio: n }, width: i, height: s, _aspectRatio: r } = this;
            return W(t) ? n && r ? r : s ? i / s : null : t;
        }
        get data() {
            return this.config.data;
        }
        set data(t) {
            this.config.data = t;
        }
        get options() {
            return this._options;
        }
        set options(t) {
            this.config.options = t;
        }
        get registry() {
            return mt;
        }
        _initialize() {
            return this.notifyPlugins("beforeInit"), this.options.responsive ? this.resize() : Pd(this, this.options.devicePixelRatio), this.bindEvents(), this.notifyPlugins("afterInit"), this;
        }
        clear() {
            return Ed(this.canvas, this.ctx), this;
        }
        stop() {
            return St.stop(this), this;
        }
        resize(t, n) {
            St.running(this) ? this._resizeBeforeDraw = {
                width: t,
                height: n
            } : this._resize(t, n);
        }
        _resize(t, n) {
            const i = this.options, s = this.canvas, r = i.maintainAspectRatio && this.aspectRatio, o = this.platform.getMaximumSize(s, t, n, r), l = i.devicePixelRatio || this.platform.getDevicePixelRatio(), a = this.width ? "resize" : "attach";
            this.width = o.width, this.height = o.height, this._aspectRatio = this.aspectRatio, Pd(this, l, !0) && (this.notifyPlugins("resize", {
                size: o
            }), K(i.onResize, [
                this,
                o
            ], this), this.attached && this._doResize(a) && this.render());
        }
        ensureScalesHaveIDs() {
            const n = this.options.scales || {};
            H(n, (i, s)=>{
                i.id = s;
            });
        }
        buildOrUpdateScales() {
            const t = this.options, n = t.scales, i = this.scales, s = Object.keys(i).reduce((o, l)=>(o[l] = !1, o), {});
            let r = [];
            n && (r = r.concat(Object.keys(n).map((o)=>{
                const l = n[o], a = za(o, l), u = a === "r", c = a === "x";
                return {
                    options: l,
                    dposition: u ? "chartArea" : c ? "bottom" : "left",
                    dtype: u ? "radialLinear" : c ? "category" : "linear"
                };
            }))), H(r, (o)=>{
                const l = o.options, a = l.id, u = za(a, l), c = F(l.type, o.dtype);
                (l.position === void 0 || th(l.position, u) !== th(o.dposition)) && (l.position = o.dposition), s[a] = !0;
                let h = null;
                if (a in i && i[a].type === c) h = i[a];
                else {
                    const f = mt.getScale(c);
                    h = new f({
                        id: a,
                        type: c,
                        ctx: this.ctx,
                        chart: this
                    }), i[h.id] = h;
                }
                h.init(l, t);
            }), H(s, (o, l)=>{
                o || delete i[l];
            }), H(i, (o)=>{
                Ke.configure(this, o, o.options), Ke.addBox(this, o);
            });
        }
        _updateMetasets() {
            const t = this._metasets, n = this.data.datasets.length, i = t.length;
            if (t.sort((s, r)=>s.index - r.index), i > n) {
                for(let s = n; s < i; ++s)this._destroyDatasetMeta(s);
                t.splice(n, i - n);
            }
            this._sortedMetasets = t.slice(0).sort(nh("order", "index"));
        }
        _removeUnreferencedMetasets() {
            const { _metasets: t, data: { datasets: n } } = this;
            t.length > n.length && delete this._stacks, t.forEach((i, s)=>{
                n.filter((r)=>r === i._dataset).length === 0 && this._destroyDatasetMeta(s);
            });
        }
        buildOrUpdateControllers() {
            const t = [], n = this.data.datasets;
            let i, s;
            for(this._removeUnreferencedMetasets(), i = 0, s = n.length; i < s; i++){
                const r = n[i];
                let o = this.getDatasetMeta(i);
                const l = r.type || this.config.type;
                if (o.type && o.type !== l && (this._destroyDatasetMeta(i), o = this.getDatasetMeta(i)), o.type = l, o.indexAxis = r.indexAxis || Ra(l, this.options), o.order = r.order || 0, o.index = i, o.label = "" + r.label, o.visible = this.isDatasetVisible(i), o.controller) o.controller.updateIndex(i), o.controller.linkScales();
                else {
                    const a = mt.getController(l), { datasetElementType: u, dataElementType: c } = oe.datasets[l];
                    Object.assign(a, {
                        dataElementType: mt.getElement(c),
                        datasetElementType: u && mt.getElement(u)
                    }), o.controller = new a(this, i), t.push(o.controller);
                }
            }
            return this._updateMetasets(), t;
        }
        _resetElements() {
            H(this.data.datasets, (t, n)=>{
                this.getDatasetMeta(n).controller.reset();
            }, this);
        }
        reset() {
            this._resetElements(), this.notifyPlugins("reset");
        }
        update(t) {
            const n = this.config;
            n.update();
            const i = this._options = n.createResolver(n.chartOptionScopes(), this.getContext()), s = this._animationsDisabled = !i.animation;
            if (this._updateScales(), this._checkEventBindings(), this._updateHiddenIndices(), this._plugins.invalidate(), this.notifyPlugins("beforeUpdate", {
                mode: t,
                cancelable: !0
            }) === !1) return;
            const r = this.buildOrUpdateControllers();
            this.notifyPlugins("beforeElementsUpdate");
            let o = 0;
            for(let u = 0, c = this.data.datasets.length; u < c; u++){
                const { controller: h } = this.getDatasetMeta(u), f = !s && r.indexOf(h) === -1;
                h.buildOrUpdateElements(f), o = Math.max(+h.getMaxOverflow(), o);
            }
            o = this._minPadding = i.layout.autoPadding ? o : 0, this._updateLayout(o), s || H(r, (u)=>{
                u.reset();
            }), this._updateDatasets(t), this.notifyPlugins("afterUpdate", {
                mode: t
            }), this._layers.sort(nh("z", "_idx"));
            const { _active: l, _lastEvent: a } = this;
            a ? this._eventHandler(a, !0) : l.length && this._updateHoverStyles(l, l, !0), this.render();
        }
        _updateScales() {
            H(this.scales, (t)=>{
                Ke.removeBox(this, t);
            }), this.ensureScalesHaveIDs(), this.buildOrUpdateScales();
        }
        _checkEventBindings() {
            const t = this.options, n = new Set(Object.keys(this._listeners)), i = new Set(t.events);
            (!yd(n, i) || !!this._responsiveListeners !== t.responsive) && (this.unbindEvents(), this.bindEvents());
        }
        _updateHiddenIndices() {
            const { _hiddenIndices: t } = this, n = this._getUniformDataChanges() || [];
            for (const { method: i, start: s, count: r } of n){
                const o = i === "_removeElements" ? -r : r;
                mw(t, s, o);
            }
        }
        _getUniformDataChanges() {
            const t = this._dataChanges;
            if (!t || !t.length) return;
            this._dataChanges = [];
            const n = this.data.datasets.length, i = (r)=>new Set(t.filter((o)=>o[0] === r).map((o, l)=>l + "," + o.splice(1).join(","))), s = i(0);
            for(let r = 1; r < n; r++)if (!yd(s, i(r))) return;
            return Array.from(s).map((r)=>r.split(",")).map((r)=>({
                    method: r[1],
                    start: +r[2],
                    count: +r[3]
                }));
        }
        _updateLayout(t) {
            if (this.notifyPlugins("beforeLayout", {
                cancelable: !0
            }) === !1) return;
            Ke.update(this, this.width, this.height, t);
            const n = this.chartArea, i = n.width <= 0 || n.height <= 0;
            this._layers = [], H(this.boxes, (s)=>{
                i && s.position === "chartArea" || (s.configure && s.configure(), this._layers.push(...s._layers()));
            }, this), this._layers.forEach((s, r)=>{
                s._idx = r;
            }), this.notifyPlugins("afterLayout");
        }
        _updateDatasets(t) {
            if (this.notifyPlugins("beforeDatasetsUpdate", {
                mode: t,
                cancelable: !0
            }) !== !1) {
                for(let n = 0, i = this.data.datasets.length; n < i; ++n)this.getDatasetMeta(n).controller.configure();
                for(let n = 0, i = this.data.datasets.length; n < i; ++n)this._updateDataset(n, ln(t) ? t({
                    datasetIndex: n
                }) : t);
                this.notifyPlugins("afterDatasetsUpdate", {
                    mode: t
                });
            }
        }
        _updateDataset(t, n) {
            const i = this.getDatasetMeta(t), s = {
                meta: i,
                index: t,
                mode: n,
                cancelable: !0
            };
            this.notifyPlugins("beforeDatasetUpdate", s) !== !1 && (i.controller._update(n), s.cancelable = !1, this.notifyPlugins("afterDatasetUpdate", s));
        }
        render() {
            this.notifyPlugins("beforeRender", {
                cancelable: !0
            }) !== !1 && (St.has(this) ? this.attached && !St.running(this) && St.start(this) : (this.draw(), ih({
                chart: this
            })));
        }
        draw() {
            let t;
            if (this._resizeBeforeDraw) {
                const { width: i, height: s } = this._resizeBeforeDraw;
                this._resizeBeforeDraw = null, this._resize(i, s);
            }
            if (this.clear(), this.width <= 0 || this.height <= 0 || this.notifyPlugins("beforeDraw", {
                cancelable: !0
            }) === !1) return;
            const n = this._layers;
            for(t = 0; t < n.length && n[t].z <= 0; ++t)n[t].draw(this.chartArea);
            for(this._drawDatasets(); t < n.length; ++t)n[t].draw(this.chartArea);
            this.notifyPlugins("afterDraw");
        }
        _getSortedDatasetMetas(t) {
            const n = this._sortedMetasets, i = [];
            let s, r;
            for(s = 0, r = n.length; s < r; ++s){
                const o = n[s];
                (!t || o.visible) && i.push(o);
            }
            return i;
        }
        getSortedVisibleDatasetMetas() {
            return this._getSortedDatasetMetas(!0);
        }
        _drawDatasets() {
            if (this.notifyPlugins("beforeDatasetsDraw", {
                cancelable: !0
            }) === !1) return;
            const t = this.getSortedVisibleDatasetMetas();
            for(let n = t.length - 1; n >= 0; --n)this._drawDataset(t[n]);
            this.notifyPlugins("afterDatasetsDraw");
        }
        _drawDataset(t) {
            const n = this.ctx, i = {
                meta: t,
                index: t.index,
                cancelable: !0
            }, s = Ng(this, t);
            this.notifyPlugins("beforeDatasetDraw", i) !== !1 && (s && No(n, s), t.controller.draw(), s && Lo(n), i.cancelable = !1, this.notifyPlugins("afterDatasetDraw", i));
        }
        isPointInArea(t) {
            return Ms(t, this.chartArea, this._minPadding);
        }
        getElementsAtEventForMode(t, n, i, s) {
            const r = p_.modes[n];
            return typeof r == "function" ? r(this, t, i, s) : [];
        }
        getDatasetMeta(t) {
            const n = this.data.datasets[t], i = this._metasets;
            let s = i.filter((r)=>r && r._dataset === n).pop();
            return s || (s = {
                type: null,
                data: [],
                dataset: null,
                controller: null,
                hidden: null,
                xAxisID: null,
                yAxisID: null,
                order: n && n.order || 0,
                index: t,
                _dataset: n,
                _parsed: [],
                _sorted: !1
            }, i.push(s)), s;
        }
        getContext() {
            return this.$context || (this.$context = In(null, {
                chart: this,
                type: "chart"
            }));
        }
        getVisibleDatasetCount() {
            return this.getSortedVisibleDatasetMetas().length;
        }
        isDatasetVisible(t) {
            const n = this.data.datasets[t];
            if (!n) return !1;
            const i = this.getDatasetMeta(t);
            return typeof i.hidden == "boolean" ? !i.hidden : !n.hidden;
        }
        setDatasetVisibility(t, n) {
            const i = this.getDatasetMeta(t);
            i.hidden = !n;
        }
        toggleDataVisibility(t) {
            this._hiddenIndices[t] = !this._hiddenIndices[t];
        }
        getDataVisibility(t) {
            return !this._hiddenIndices[t];
        }
        _updateVisibility(t, n, i) {
            const s = i ? "show" : "hide", r = this.getDatasetMeta(t), o = r.controller._resolveAnimations(void 0, s);
            ho(n) ? (r.data[n].hidden = !i, this.update()) : (this.setDatasetVisibility(t, i), o.update(r, {
                visible: i
            }), this.update((l)=>l.datasetIndex === t ? s : void 0));
        }
        hide(t, n) {
            this._updateVisibility(t, n, !1);
        }
        show(t, n) {
            this._updateVisibility(t, n, !0);
        }
        _destroyDatasetMeta(t) {
            const n = this._metasets[t];
            n && n.controller && n.controller._destroy(), delete this._metasets[t];
        }
        _stop() {
            let t, n;
            for(this.stop(), St.remove(this), t = 0, n = this.data.datasets.length; t < n; ++t)this._destroyDatasetMeta(t);
        }
        destroy() {
            this.notifyPlugins("beforeDestroy");
            const { canvas: t, ctx: n } = this;
            this._stop(), this.config.clearCache(), t && (this.unbindEvents(), Ed(t, n), this.platform.releaseContext(n), this.canvas = null, this.ctx = null), delete Rr[this.id], this.notifyPlugins("afterDestroy");
        }
        toBase64Image(...t) {
            return this.canvas.toDataURL(...t);
        }
        bindEvents() {
            this.bindUserEvents(), this.options.responsive ? this.bindResponsiveEvents() : this.attached = !0;
        }
        bindUserEvents() {
            const t = this._listeners, n = this.platform, i = (r, o)=>{
                n.addEventListener(this, r, o), t[r] = o;
            }, s = (r, o, l)=>{
                r.offsetX = o, r.offsetY = l, this._eventHandler(r);
            };
            H(this.options.events, (r)=>i(r, s));
        }
        bindResponsiveEvents() {
            this._responsiveListeners || (this._responsiveListeners = {});
            const t = this._responsiveListeners, n = this.platform, i = (a, u)=>{
                n.addEventListener(this, a, u), t[a] = u;
            }, s = (a, u)=>{
                t[a] && (n.removeEventListener(this, a, u), delete t[a]);
            }, r = (a, u)=>{
                this.canvas && this.resize(a, u);
            };
            let o;
            const l = ()=>{
                s("attach", l), this.attached = !0, this.resize(), i("resize", r), i("detach", o);
            };
            o = ()=>{
                this.attached = !1, s("resize", r), this._stop(), this._resize(0, 0), i("attach", l);
            }, n.isAttached(this.canvas) ? l() : o();
        }
        unbindEvents() {
            H(this._listeners, (t, n)=>{
                this.platform.removeEventListener(this, n, t);
            }), this._listeners = {}, H(this._responsiveListeners, (t, n)=>{
                this.platform.removeEventListener(this, n, t);
            }), this._responsiveListeners = void 0;
        }
        updateHoverStyle(t, n, i) {
            const s = i ? "set" : "remove";
            let r, o, l, a;
            for(n === "dataset" && (r = this.getDatasetMeta(t[0].datasetIndex), r.controller["_" + s + "DatasetHoverStyle"]()), l = 0, a = t.length; l < a; ++l){
                o = t[l];
                const u = o && this.getDatasetMeta(o.datasetIndex).controller;
                u && u[s + "HoverStyle"](o.element, o.datasetIndex, o.index);
            }
        }
        getActiveElements() {
            return this._active || [];
        }
        setActiveElements(t) {
            const n = this._active || [], i = t.map(({ datasetIndex: r, index: o })=>{
                const l = this.getDatasetMeta(r);
                if (!l) throw new Error("No dataset found at index " + r);
                return {
                    datasetIndex: r,
                    element: l.data[o],
                    index: o
                };
            });
            !ao(i, n) && (this._active = i, this._lastEvent = null, this._updateHoverStyles(i, n));
        }
        notifyPlugins(t, n, i) {
            return this._plugins.notify(this, t, n, i);
        }
        isPluginEnabled(t) {
            return this._plugins._cache.filter((n)=>n.plugin.id === t).length === 1;
        }
        _updateHoverStyles(t, n, i) {
            const s = this.options.hover, r = (a, u)=>a.filter((c)=>!u.some((h)=>c.datasetIndex === h.datasetIndex && c.index === h.index)), o = r(n, t), l = i ? t : r(t, n);
            o.length && this.updateHoverStyle(o, s.mode, !1), l.length && s.mode && this.updateHoverStyle(l, s.mode, !0);
        }
        _eventHandler(t, n) {
            const i = {
                event: t,
                replay: n,
                cancelable: !0,
                inChartArea: this.isPointInArea(t)
            }, s = (o)=>(o.options.events || this.options.events).includes(t.native.type);
            if (this.notifyPlugins("beforeEvent", i, s) === !1) return;
            const r = this._handleEvent(t, n, i.inChartArea);
            return i.cancelable = !1, this.notifyPlugins("afterEvent", i, s), (r || i.changed) && this.render(), this;
        }
        _handleEvent(t, n, i) {
            const { _active: s = [], options: r } = this, o = n, l = this._getActiveElements(t, s, i, o), a = Tx(t), u = yw(t, this._lastEvent, i, a);
            i && (this._lastEvent = null, K(r.onHover, [
                t,
                l,
                this
            ], this), a && K(r.onClick, [
                t,
                l,
                this
            ], this));
            const c = !ao(l, s);
            return (c || n) && (this._active = l, this._updateHoverStyles(l, s, n)), this._lastEvent = u, c;
        }
        _getActiveElements(t, n, i, s) {
            if (t.type === "mouseout") return [];
            if (!i) return n;
            const r = this.options.hover;
            return this.getElementsAtEventForMode(t, r.mode, r, s);
        }
    };
    function rh() {
        return H(It.instances, (e)=>e._plugins.invalidate());
    }
    function Xg(e, t, n = t) {
        e.lineCap = F(n.borderCapStyle, t.borderCapStyle), e.setLineDash(F(n.borderDash, t.borderDash)), e.lineDashOffset = F(n.borderDashOffset, t.borderDashOffset), e.lineJoin = F(n.borderJoinStyle, t.borderJoinStyle), e.lineWidth = F(n.borderWidth, t.borderWidth), e.strokeStyle = F(n.borderColor, t.borderColor);
    }
    function vw(e, t, n) {
        e.lineTo(n.x, n.y);
    }
    function xw(e) {
        return e.stepped ? n1 : e.tension || e.cubicInterpolationMode === "monotone" ? i1 : vw;
    }
    function Gg(e, t, n = {}) {
        const i = e.length, { start: s = 0, end: r = i - 1 } = n, { start: o, end: l } = t, a = Math.max(s, o), u = Math.min(r, l), c = s < o && r < o || s > l && r > l;
        return {
            count: i,
            start: a,
            loop: t.loop,
            ilen: u < a && !c ? i + u - a : u - a
        };
    }
    function _w(e, t, n, i) {
        const { points: s, options: r } = t, { count: o, start: l, loop: a, ilen: u } = Gg(s, n, i), c = xw(r);
        let { move: h = !0, reverse: f } = i || {}, p, y, m;
        for(p = 0; p <= u; ++p)y = s[(l + (f ? u - p : p)) % o], !y.skip && (h ? (e.moveTo(y.x, y.y), h = !1) : c(e, m, y, f, r.stepped), m = y);
        return a && (y = s[(l + (f ? u : 0)) % o], c(e, m, y, f, r.stepped)), !!a;
    }
    function ww(e, t, n, i) {
        const s = t.points, { count: r, start: o, ilen: l } = Gg(s, n, i), { move: a = !0, reverse: u } = i || {};
        let c = 0, h = 0, f, p, y, m, _, v;
        const g = (b)=>(o + (u ? l - b : b)) % r, x = ()=>{
            m !== _ && (e.lineTo(c, _), e.lineTo(c, m), e.lineTo(c, v));
        };
        for(a && (p = s[g(0)], e.moveTo(p.x, p.y)), f = 0; f <= l; ++f){
            if (p = s[g(f)], p.skip) continue;
            const b = p.x, w = p.y, S = b | 0;
            S === y ? (w < m ? m = w : w > _ && (_ = w), c = (h * c + b) / ++h) : (x(), e.lineTo(b, w), y = S, h = 0, m = _ = w), v = w;
        }
        x();
    }
    function Oa(e) {
        const t = e.options, n = t.borderDash && t.borderDash.length;
        return !e._decimated && !e._loop && !t.tension && t.cubicInterpolationMode !== "monotone" && !t.stepped && !n ? ww : _w;
    }
    function bw(e) {
        return e.stepped ? L1 : e.tension || e.cubicInterpolationMode === "monotone" ? I1 : yn;
    }
    function Sw(e, t, n, i) {
        let s = t._path;
        s || (s = t._path = new Path2D, t.path(s, n, i) && s.closePath()), Xg(e, t.options), e.stroke(s);
    }
    function kw(e, t, n, i) {
        const { segments: s, options: r } = t, o = Oa(t);
        for (const l of s)Xg(e, r, l.style), e.beginPath(), o(e, t, l, {
            start: n,
            end: n + i - 1
        }) && e.closePath(), e.stroke();
    }
    const Cw = typeof Path2D == "function";
    function jw(e, t, n, i) {
        Cw && !t.options.segment ? Sw(e, t, n, i) : kw(e, t, n, i);
    }
    class An extends Fn {
        static id = "line";
        static defaults = {
            borderCapStyle: "butt",
            borderDash: [],
            borderDashOffset: 0,
            borderJoinStyle: "miter",
            borderWidth: 3,
            capBezierPoints: !0,
            cubicInterpolationMode: "default",
            fill: !1,
            spanGaps: !1,
            stepped: !1,
            tension: 0
        };
        static defaultRoutes = {
            backgroundColor: "backgroundColor",
            borderColor: "borderColor"
        };
        static descriptors = {
            _scriptable: !0,
            _indexable: (t)=>t !== "borderDash" && t !== "fill"
        };
        constructor(t){
            super(), this.animated = !0, this.options = void 0, this._chart = void 0, this._loop = void 0, this._fullLoop = void 0, this._path = void 0, this._points = void 0, this._segments = void 0, this._decimated = !1, this._pointsUpdated = !1, this._datasetIndex = void 0, t && Object.assign(this, t);
        }
        updateControlPoints(t, n) {
            const i = this.options;
            if ((i.tension || i.cubicInterpolationMode === "monotone") && !i.stepped && !this._pointsUpdated) {
                const s = i.spanGaps ? this._loop : this._fullLoop;
                M1(this._points, i, t, s, n), this._pointsUpdated = !0;
            }
        }
        set points(t) {
            this._points = t, delete this._segments, delete this._path, this._pointsUpdated = !1;
        }
        get points() {
            return this._points;
        }
        get segments() {
            return this._segments || (this._segments = V1(this, this.options.segment));
        }
        first() {
            const t = this.segments, n = this.points;
            return t.length && n[t[0].start];
        }
        last() {
            const t = this.segments, n = this.points, i = t.length;
            return i && n[t[i - 1].end];
        }
        interpolate(t, n) {
            const i = this.options, s = t[n], r = this.points, o = Og(this, {
                property: n,
                start: s,
                end: s
            });
            if (!o.length) return;
            const l = [], a = bw(i);
            let u, c;
            for(u = 0, c = o.length; u < c; ++u){
                const { start: h, end: f } = o[u], p = r[h], y = r[f];
                if (p === y) {
                    l.push(p);
                    continue;
                }
                const m = Math.abs((s - p[n]) / (y[n] - p[n])), _ = a(p, y, m, i.stepped);
                _[n] = t[n], l.push(_);
            }
            return l.length === 1 ? l[0] : l;
        }
        pathSegment(t, n, i) {
            return Oa(this)(t, this, n, i);
        }
        path(t, n, i) {
            const s = this.segments, r = Oa(this);
            let o = this._loop;
            n = n || 0, i = i || this.points.length - n;
            for (const l of s)o &= r(t, this, l, {
                start: n,
                end: n + i - 1
            });
            return !!o;
        }
        draw(t, n, i, s) {
            const r = this.options || {};
            (this.points || []).length && r.borderWidth && (t.save(), jw(t, this, i, s), t.restore()), this.animated && (this._pointsUpdated = !1, this._path = void 0);
        }
    }
    function oh(e, t, n, i) {
        const s = e.options, { [n]: r } = e.getProps([
            n
        ], i);
        return Math.abs(t - r) < s.radius + s.hitRadius;
    }
    class Ao extends Fn {
        static id = "point";
        parsed;
        skip;
        stop;
        static defaults = {
            borderWidth: 1,
            hitRadius: 1,
            hoverBorderWidth: 1,
            hoverRadius: 4,
            pointStyle: "circle",
            radius: 3,
            rotation: 0
        };
        static defaultRoutes = {
            backgroundColor: "backgroundColor",
            borderColor: "borderColor"
        };
        constructor(t){
            super(), this.options = void 0, this.parsed = void 0, this.skip = void 0, this.stop = void 0, t && Object.assign(this, t);
        }
        inRange(t, n, i) {
            const s = this.options, { x: r, y: o } = this.getProps([
                "x",
                "y"
            ], i);
            return Math.pow(t - r, 2) + Math.pow(n - o, 2) < Math.pow(s.hitRadius + s.radius, 2);
        }
        inXRange(t, n) {
            return oh(this, t, "x", n);
        }
        inYRange(t, n) {
            return oh(this, t, "y", n);
        }
        getCenterPoint(t) {
            const { x: n, y: i } = this.getProps([
                "x",
                "y"
            ], t);
            return {
                x: n,
                y: i
            };
        }
        size(t) {
            t = t || this.options || {};
            let n = t.radius || 0;
            n = Math.max(n, n && t.hoverRadius || 0);
            const i = n && t.borderWidth || 0;
            return (n + i) * 2;
        }
        draw(t, n) {
            const i = this.options;
            this.skip || i.radius < .1 || !Ms(this, n, this.size(i) / 2) || (t.strokeStyle = i.borderColor, t.lineWidth = i.borderWidth, t.fillStyle = i.backgroundColor, Pa(t, i, this.x, this.y));
        }
        getRange() {
            const t = this.options || {};
            return t.radius + t.hitRadius;
        }
    }
    function Ew(e, t, n) {
        const i = e.segments, s = e.points, r = t.points, o = [];
        for (const l of i){
            let { start: a, end: u } = l;
            u = Bo(a, u, s);
            const c = Na(n, s[a], s[u], l.loop);
            if (!t.segments) {
                o.push({
                    source: l,
                    target: c,
                    start: s[a],
                    end: s[u]
                });
                continue;
            }
            const h = Og(t, c);
            for (const f of h){
                const p = Na(n, r[f.start], r[f.end], f.loop), y = zg(l, s, p);
                for (const m of y)o.push({
                    source: m,
                    target: f,
                    start: {
                        [n]: lh(c, p, "start", Math.max)
                    },
                    end: {
                        [n]: lh(c, p, "end", Math.min)
                    }
                });
            }
        }
        return o;
    }
    function Na(e, t, n, i) {
        if (i) return;
        let s = t[e], r = n[e];
        return e === "angle" && (s = yt(s), r = yt(r)), {
            property: e,
            start: s,
            end: r
        };
    }
    function Mw(e, t) {
        const { x: n = null, y: i = null } = e || {}, s = t.points, r = [];
        return t.segments.forEach(({ start: o, end: l })=>{
            l = Bo(o, l, s);
            const a = s[o], u = s[l];
            i !== null ? (r.push({
                x: a.x,
                y: i
            }), r.push({
                x: u.x,
                y: i
            })) : n !== null && (r.push({
                x: n,
                y: a.y
            }), r.push({
                x: n,
                y: u.y
            }));
        }), r;
    }
    function Bo(e, t, n) {
        for(; t > e; t--){
            const i = n[t];
            if (!isNaN(i.x) && !isNaN(i.y)) break;
        }
        return t;
    }
    function lh(e, t, n, i) {
        return e && t ? i(e[n], t[n]) : e ? e[n] : t ? t[n] : 0;
    }
    function Qg(e, t) {
        let n = [], i = !1;
        return ue(e) ? (i = !0, n = e) : n = Mw(e, t), n.length ? new An({
            points: n,
            options: {
                tension: 0
            },
            _loop: i,
            _fullLoop: i
        }) : null;
    }
    function ah(e) {
        return e && e.fill !== !1;
    }
    function Tw(e, t, n) {
        let s = e[t].fill;
        const r = [
            t
        ];
        let o;
        if (!n) return s;
        for(; s !== !1 && r.indexOf(s) === -1;){
            if (!ke(s)) return s;
            if (o = e[s], !o) return !1;
            if (o.visible) return s;
            r.push(s), s = o.fill;
        }
        return !1;
    }
    function Pw(e, t, n) {
        const i = Ow(e);
        if (A(i)) return isNaN(i.value) ? !1 : i;
        let s = parseFloat(i);
        return ke(s) && Math.floor(s) === s ? Dw(i[0], t, s, n) : [
            "origin",
            "start",
            "end",
            "stack",
            "shape"
        ].indexOf(i) >= 0 && i;
    }
    function Dw(e, t, n, i) {
        return (e === "-" || e === "+") && (n = t + n), n === t || n < 0 || n >= i ? !1 : n;
    }
    function Rw(e, t) {
        let n = null;
        return e === "start" ? n = t.bottom : e === "end" ? n = t.top : A(e) ? n = t.getPixelForValue(e.value) : t.getBasePixel && (n = t.getBasePixel()), n;
    }
    function zw(e, t, n) {
        let i;
        return e === "start" ? i = n : e === "end" ? i = t.options.reverse ? t.min : t.max : A(e) ? i = e.value : i = t.getBaseValue(), i;
    }
    function Ow(e) {
        const t = e.options, n = t.fill;
        let i = F(n && n.target, n);
        return i === void 0 && (i = !!t.backgroundColor), i === !1 || i === null ? !1 : i === !0 ? "origin" : i;
    }
    function Nw(e) {
        const { scale: t, index: n, line: i } = e, s = [], r = i.segments, o = i.points, l = Lw(t, n);
        l.push(Qg({
            x: null,
            y: t.bottom
        }, i));
        for(let a = 0; a < r.length; a++){
            const u = r[a];
            for(let c = u.start; c <= u.end; c++)Iw(s, o[c], l);
        }
        return new An({
            points: s,
            options: {}
        });
    }
    function Lw(e, t) {
        const n = [], i = e.getMatchingVisibleMetas("line");
        for(let s = 0; s < i.length; s++){
            const r = i[s];
            if (r.index === t) break;
            r.hidden || n.unshift(r.dataset);
        }
        return n;
    }
    function Iw(e, t, n) {
        const i = [];
        for(let s = 0; s < n.length; s++){
            const r = n[s], { first: o, last: l, point: a } = Fw(r, t, "x");
            if (!(!a || o && l)) {
                if (o) i.unshift(a);
                else if (e.push(a), !l) break;
            }
        }
        e.push(...i);
    }
    function Fw(e, t, n) {
        const i = e.interpolate(t, n);
        if (!i) return {};
        const s = i[n], r = e.segments, o = e.points;
        let l = !1, a = !1;
        for(let u = 0; u < r.length; u++){
            const c = r[u], h = o[c.start][n], f = o[c.end][n];
            if (ei(s, h, f)) {
                l = s === h, a = s === f;
                break;
            }
        }
        return {
            first: l,
            last: a,
            point: i
        };
    }
    class Kg {
        constructor(t){
            this.x = t.x, this.y = t.y, this.radius = t.radius;
        }
        pathSegment(t, n, i) {
            const { x: s, y: r, radius: o } = this;
            return n = n || {
                start: 0,
                end: ut
            }, t.arc(s, r, o, n.end, n.start, !0), !i.bounds;
        }
        interpolate(t) {
            const { x: n, y: i, radius: s } = this, r = t.angle;
            return {
                x: n + Math.cos(r) * s,
                y: i + Math.sin(r) * s,
                angle: r
            };
        }
    }
    function Aw(e) {
        const { chart: t, fill: n, line: i } = e;
        if (ke(n)) return Bw(t, n);
        if (n === "stack") return Nw(e);
        if (n === "shape") return !0;
        const s = $w(e);
        return s instanceof Kg ? s : Qg(s, i);
    }
    function Bw(e, t) {
        const n = e.getDatasetMeta(t);
        return n && e.isDatasetVisible(t) ? n.dataset : null;
    }
    function $w(e) {
        return (e.scale || {}).getPointPositionForValue ? Vw(e) : Hw(e);
    }
    function Hw(e) {
        const { scale: t = {}, fill: n } = e, i = Rw(n, t);
        if (ke(i)) {
            const s = t.isHorizontal();
            return {
                x: s ? i : null,
                y: s ? null : i
            };
        }
        return null;
    }
    function Vw(e) {
        const { scale: t, fill: n } = e, i = t.options, s = t.getLabels().length, r = i.reverse ? t.max : t.min, o = zw(n, t, r), l = [];
        if (i.grid.circular) {
            const a = t.getPointPositionForValue(0, r);
            return new Kg({
                x: a.x,
                y: a.y,
                radius: t.getDistanceFromCenterForValue(o)
            });
        }
        for(let a = 0; a < s; ++a)l.push(t.getPointPositionForValue(a, o));
        return l;
    }
    function Tl(e, t, n) {
        const i = Aw(t), { chart: s, index: r, line: o, scale: l, axis: a } = t, u = o.options, c = u.fill, h = u.backgroundColor, { above: f = h, below: p = h } = c || {}, y = s.getDatasetMeta(r), m = Ng(s, y);
        i && o.points.length && (No(e, n), Ww(e, {
            line: o,
            target: i,
            above: f,
            below: p,
            area: n,
            scale: l,
            axis: a,
            clip: m
        }), Lo(e));
    }
    function Ww(e, t) {
        const { line: n, target: i, above: s, below: r, area: o, scale: l, clip: a } = t, u = n._loop ? "angle" : t.axis;
        e.save();
        let c = r;
        r !== s && (u === "x" ? (uh(e, i, o.top), Pl(e, {
            line: n,
            target: i,
            color: s,
            scale: l,
            property: u,
            clip: a
        }), e.restore(), e.save(), uh(e, i, o.bottom)) : u === "y" && (ch(e, i, o.left), Pl(e, {
            line: n,
            target: i,
            color: r,
            scale: l,
            property: u,
            clip: a
        }), e.restore(), e.save(), ch(e, i, o.right), c = s)), Pl(e, {
            line: n,
            target: i,
            color: c,
            scale: l,
            property: u,
            clip: a
        }), e.restore();
    }
    function uh(e, t, n) {
        const { segments: i, points: s } = t;
        let r = !0, o = !1;
        e.beginPath();
        for (const l of i){
            const { start: a, end: u } = l, c = s[a], h = s[Bo(a, u, s)];
            r ? (e.moveTo(c.x, c.y), r = !1) : (e.lineTo(c.x, n), e.lineTo(c.x, c.y)), o = !!t.pathSegment(e, l, {
                move: o
            }), o ? e.closePath() : e.lineTo(h.x, n);
        }
        e.lineTo(t.first().x, n), e.closePath(), e.clip();
    }
    function ch(e, t, n) {
        const { segments: i, points: s } = t;
        let r = !0, o = !1;
        e.beginPath();
        for (const l of i){
            const { start: a, end: u } = l, c = s[a], h = s[Bo(a, u, s)];
            r ? (e.moveTo(c.x, c.y), r = !1) : (e.lineTo(n, c.y), e.lineTo(c.x, c.y)), o = !!t.pathSegment(e, l, {
                move: o
            }), o ? e.closePath() : e.lineTo(n, h.y);
        }
        e.lineTo(n, t.first().y), e.closePath(), e.clip();
    }
    function Pl(e, t) {
        const { line: n, target: i, property: s, color: r, scale: o, clip: l } = t, a = Ew(n, i, s);
        for (const { source: u, target: c, start: h, end: f } of a){
            const { style: { backgroundColor: p = r } = {} } = u, y = i !== !0;
            e.save(), e.fillStyle = p, Uw(e, o, l, y && Na(s, h, f)), e.beginPath();
            const m = !!n.pathSegment(e, u);
            let _;
            if (y) {
                m ? e.closePath() : dh(e, i, f, s);
                const v = !!i.pathSegment(e, c, {
                    move: m,
                    reverse: !0
                });
                _ = m && v, _ || dh(e, i, h, s);
            }
            e.closePath(), e.fill(_ ? "evenodd" : "nonzero"), e.restore();
        }
    }
    function Uw(e, t, n, i) {
        const s = t.chart.chartArea, { property: r, start: o, end: l } = i || {};
        if (r === "x" || r === "y") {
            let a, u, c, h;
            r === "x" ? (a = o, u = s.top, c = l, h = s.bottom) : (a = s.left, u = o, c = s.right, h = l), e.beginPath(), n && (a = Math.max(a, n.left), c = Math.min(c, n.right), u = Math.max(u, n.top), h = Math.min(h, n.bottom)), e.rect(a, u, c - a, h - u), e.clip();
        }
    }
    function dh(e, t, n, i) {
        const s = t.interpolate(n, i);
        s && e.lineTo(s.x, s.y);
    }
    var Yw = {
        id: "filler",
        afterDatasetsUpdate (e, t, n) {
            const i = (e.data.datasets || []).length, s = [];
            let r, o, l, a;
            for(o = 0; o < i; ++o)r = e.getDatasetMeta(o), l = r.dataset, a = null, l && l.options && l instanceof An && (a = {
                visible: e.isDatasetVisible(o),
                index: o,
                fill: Pw(l, o, i),
                chart: e,
                axis: r.controller.options.indexAxis,
                scale: r.vScale,
                line: l
            }), r.$filler = a, s.push(a);
            for(o = 0; o < i; ++o)a = s[o], !(!a || a.fill === !1) && (a.fill = Tw(s, o, n.propagate));
        },
        beforeDraw (e, t, n) {
            const i = n.drawTime === "beforeDraw", s = e.getSortedVisibleDatasetMetas(), r = e.chartArea;
            for(let o = s.length - 1; o >= 0; --o){
                const l = s[o].$filler;
                l && (l.line.updateControlPoints(r, l.axis), i && l.fill && Tl(e.ctx, l, r));
            }
        },
        beforeDatasetsDraw (e, t, n) {
            if (n.drawTime !== "beforeDatasetsDraw") return;
            const i = e.getSortedVisibleDatasetMetas();
            for(let s = i.length - 1; s >= 0; --s){
                const r = i[s].$filler;
                ah(r) && Tl(e.ctx, r, e.chartArea);
            }
        },
        beforeDatasetDraw (e, t, n) {
            const i = t.meta.$filler;
            !ah(i) || n.drawTime !== "beforeDatasetDraw" || Tl(e.ctx, i, e.chartArea);
        },
        defaults: {
            propagate: !0,
            drawTime: "beforeDatasetDraw"
        }
    };
    const hh = (e, t)=>{
        let { boxHeight: n = t, boxWidth: i = t } = e;
        return e.usePointStyle && (n = Math.min(n, t), i = e.pointStyleWidth || Math.min(i, t)), {
            boxWidth: i,
            boxHeight: n,
            itemHeight: Math.max(t, n)
        };
    }, Xw = (e, t)=>e !== null && t !== null && e.datasetIndex === t.datasetIndex && e.index === t.index;
    class fh extends Fn {
        constructor(t){
            super(), this._added = !1, this.legendHitBoxes = [], this._hoveredItem = null, this.doughnutMode = !1, this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this.legendItems = void 0, this.columnSizes = void 0, this.lineWidths = void 0, this.maxHeight = void 0, this.maxWidth = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.height = void 0, this.width = void 0, this._margins = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
        }
        update(t, n, i) {
            this.maxWidth = t, this.maxHeight = n, this._margins = i, this.setDimensions(), this.buildLabels(), this.fit();
        }
        setDimensions() {
            this.isHorizontal() ? (this.width = this.maxWidth, this.left = this._margins.left, this.right = this.width) : (this.height = this.maxHeight, this.top = this._margins.top, this.bottom = this.height);
        }
        buildLabels() {
            const t = this.options.labels || {};
            let n = K(t.generateLabels, [
                this.chart
            ], this) || [];
            t.filter && (n = n.filter((i)=>t.filter(i, this.chart.data))), t.sort && (n = n.sort((i, s)=>t.sort(i, s, this.chart.data))), this.options.reverse && n.reverse(), this.legendItems = n;
        }
        fit() {
            const { options: t, ctx: n } = this;
            if (!t.display) {
                this.width = this.height = 0;
                return;
            }
            const i = t.labels, s = be(i.font), r = s.size, o = this._computeTitleHeight(), { boxWidth: l, itemHeight: a } = hh(i, r);
            let u, c;
            n.font = s.string, this.isHorizontal() ? (u = this.maxWidth, c = this._fitRows(o, r, l, a) + 10) : (c = this.maxHeight, u = this._fitCols(o, s, l, a) + 10), this.width = Math.min(u, t.maxWidth || this.maxWidth), this.height = Math.min(c, t.maxHeight || this.maxHeight);
        }
        _fitRows(t, n, i, s) {
            const { ctx: r, maxWidth: o, options: { labels: { padding: l } } } = this, a = this.legendHitBoxes = [], u = this.lineWidths = [
                0
            ], c = s + l;
            let h = t;
            r.textAlign = "left", r.textBaseline = "middle";
            let f = -1, p = -c;
            return this.legendItems.forEach((y, m)=>{
                const _ = i + n / 2 + r.measureText(y.text).width;
                (m === 0 || u[u.length - 1] + _ + 2 * l > o) && (h += c, u[u.length - (m > 0 ? 0 : 1)] = 0, p += c, f++), a[m] = {
                    left: 0,
                    top: p,
                    row: f,
                    width: _,
                    height: s
                }, u[u.length - 1] += _ + l;
            }), h;
        }
        _fitCols(t, n, i, s) {
            const { ctx: r, maxHeight: o, options: { labels: { padding: l } } } = this, a = this.legendHitBoxes = [], u = this.columnSizes = [], c = o - t;
            let h = l, f = 0, p = 0, y = 0, m = 0;
            return this.legendItems.forEach((_, v)=>{
                const { itemWidth: g, itemHeight: x } = Gw(i, n, r, _, s);
                v > 0 && p + x + 2 * l > c && (h += f + l, u.push({
                    width: f,
                    height: p
                }), y += f + l, m++, f = p = 0), a[v] = {
                    left: y,
                    top: p,
                    col: m,
                    width: g,
                    height: x
                }, f = Math.max(f, g), p += x + l;
            }), h += f, u.push({
                width: f,
                height: p
            }), h;
        }
        adjustHitBoxes() {
            if (!this.options.display) return;
            const t = this._computeTitleHeight(), { legendHitBoxes: n, options: { align: i, labels: { padding: s }, rtl: r } } = this, o = ai(r, this.left, this.width);
            if (this.isHorizontal()) {
                let l = 0, a = _e(i, this.left + s, this.right - this.lineWidths[l]);
                for (const u of n)l !== u.row && (l = u.row, a = _e(i, this.left + s, this.right - this.lineWidths[l])), u.top += this.top + t + s, u.left = o.leftForLtr(o.x(a), u.width), a += u.width + s;
            } else {
                let l = 0, a = _e(i, this.top + t + s, this.bottom - this.columnSizes[l].height);
                for (const u of n)u.col !== l && (l = u.col, a = _e(i, this.top + t + s, this.bottom - this.columnSizes[l].height)), u.top = a, u.left += this.left + s, u.left = o.leftForLtr(o.x(u.left), u.width), a += u.height + s;
            }
        }
        isHorizontal() {
            return this.options.position === "top" || this.options.position === "bottom";
        }
        draw() {
            if (this.options.display) {
                const t = this.ctx;
                No(t, this), this._draw(), Lo(t);
            }
        }
        _draw() {
            const { options: t, columnSizes: n, lineWidths: i, ctx: s } = this, { align: r, labels: o } = t, l = oe.color, a = ai(t.rtl, this.left, this.width), u = be(o.font), { padding: c } = o, h = u.size, f = h / 2;
            let p;
            this.drawTitle(), s.textAlign = a.textAlign("left"), s.textBaseline = "middle", s.lineWidth = .5, s.font = u.string;
            const { boxWidth: y, boxHeight: m, itemHeight: _ } = hh(o, h), v = function(S, k, C) {
                if (isNaN(y) || y <= 0 || isNaN(m) || m < 0) return;
                s.save();
                const E = F(C.lineWidth, 1);
                if (s.fillStyle = F(C.fillStyle, l), s.lineCap = F(C.lineCap, "butt"), s.lineDashOffset = F(C.lineDashOffset, 0), s.lineJoin = F(C.lineJoin, "miter"), s.lineWidth = E, s.strokeStyle = F(C.strokeStyle, l), s.setLineDash(F(C.lineDash, [])), o.usePointStyle) {
                    const M = {
                        radius: m * Math.SQRT2 / 2,
                        pointStyle: C.pointStyle,
                        rotation: C.rotation,
                        borderWidth: E
                    }, D = a.xPlus(S, y / 2), L = k + f;
                    Sg(s, M, D, L, o.pointStyleWidth && y);
                } else {
                    const M = k + Math.max((h - m) / 2, 0), D = a.leftForLtr(S, y), L = ss(C.borderRadius);
                    s.beginPath(), Object.values(L).some((ie)=>ie !== 0) ? Da(s, {
                        x: D,
                        y: M,
                        w: y,
                        h: m,
                        radius: L
                    }) : s.rect(D, M, y, m), s.fill(), E !== 0 && s.stroke();
                }
                s.restore();
            }, g = function(S, k, C) {
                Ts(s, C.text, S, k + _ / 2, u, {
                    strikethrough: C.hidden,
                    textAlign: a.textAlign(C.textAlign)
                });
            }, x = this.isHorizontal(), b = this._computeTitleHeight();
            x ? p = {
                x: _e(r, this.left + c, this.right - i[0]),
                y: this.top + c + b,
                line: 0
            } : p = {
                x: this.left + c,
                y: _e(r, this.top + b + c, this.bottom - n[0].height),
                line: 0
            }, Pg(this.ctx, t.textDirection);
            const w = _ + c;
            this.legendItems.forEach((S, k)=>{
                s.strokeStyle = S.fontColor, s.fillStyle = S.fontColor;
                const C = s.measureText(S.text).width, E = a.textAlign(S.textAlign || (S.textAlign = o.textAlign)), M = y + f + C;
                let D = p.x, L = p.y;
                a.setWidth(this.width), x ? k > 0 && D + M + c > this.right && (L = p.y += w, p.line++, D = p.x = _e(r, this.left + c, this.right - i[p.line])) : k > 0 && L + w > this.bottom && (D = p.x = D + n[p.line].width + c, p.line++, L = p.y = _e(r, this.top + b + c, this.bottom - n[p.line].height));
                const ie = a.x(D);
                if (v(ie, L, S), D = Ux(E, D + y + f, x ? D + M : this.right, t.rtl), g(a.x(D), L, S), x) p.x += M + c;
                else if (typeof S.text != "string") {
                    const Ce = u.lineHeight;
                    p.y += Zg(S, Ce) + c;
                } else p.y += w;
            }), Dg(this.ctx, t.textDirection);
        }
        drawTitle() {
            const t = this.options, n = t.title, i = be(n.font), s = et(n.padding);
            if (!n.display) return;
            const r = ai(t.rtl, this.left, this.width), o = this.ctx, l = n.position, a = i.size / 2, u = s.top + a;
            let c, h = this.left, f = this.width;
            if (this.isHorizontal()) f = Math.max(...this.lineWidths), c = this.top + u, h = _e(t.align, h, this.right - f);
            else {
                const y = this.columnSizes.reduce((m, _)=>Math.max(m, _.height), 0);
                c = u + _e(t.align, this.top, this.bottom - y - t.labels.padding - this._computeTitleHeight());
            }
            const p = _e(l, h, h + f);
            o.textAlign = r.textAlign(Fu(l)), o.textBaseline = "middle", o.strokeStyle = n.color, o.fillStyle = n.color, o.font = i.string, Ts(o, n.text, p, c, i);
        }
        _computeTitleHeight() {
            const t = this.options.title, n = be(t.font), i = et(t.padding);
            return t.display ? n.lineHeight + i.height : 0;
        }
        _getLegendItemAt(t, n) {
            let i, s, r;
            if (ei(t, this.left, this.right) && ei(n, this.top, this.bottom)) {
                for(r = this.legendHitBoxes, i = 0; i < r.length; ++i)if (s = r[i], ei(t, s.left, s.left + s.width) && ei(n, s.top, s.top + s.height)) return this.legendItems[i];
            }
            return null;
        }
        handleEvent(t) {
            const n = this.options;
            if (!Zw(t.type, n)) return;
            const i = this._getLegendItemAt(t.x, t.y);
            if (t.type === "mousemove" || t.type === "mouseout") {
                const s = this._hoveredItem, r = Xw(s, i);
                s && !r && K(n.onLeave, [
                    t,
                    s,
                    this
                ], this), this._hoveredItem = i, i && !r && K(n.onHover, [
                    t,
                    i,
                    this
                ], this);
            } else i && K(n.onClick, [
                t,
                i,
                this
            ], this);
        }
    }
    function Gw(e, t, n, i, s) {
        const r = Qw(i, e, t, n), o = Kw(s, i, t.lineHeight);
        return {
            itemWidth: r,
            itemHeight: o
        };
    }
    function Qw(e, t, n, i) {
        let s = e.text;
        return s && typeof s != "string" && (s = s.reduce((r, o)=>r.length > o.length ? r : o)), t + n.size / 2 + i.measureText(s).width;
    }
    function Kw(e, t, n) {
        let i = e;
        return typeof t.text != "string" && (i = Zg(t, n)), i;
    }
    function Zg(e, t) {
        const n = e.text ? e.text.length : 0;
        return t * n;
    }
    function Zw(e, t) {
        return !!((e === "mousemove" || e === "mouseout") && (t.onHover || t.onLeave) || t.onClick && (e === "click" || e === "mouseup"));
    }
    var $o = {
        id: "legend",
        _element: fh,
        start (e, t, n) {
            const i = e.legend = new fh({
                ctx: e.ctx,
                options: n,
                chart: e
            });
            Ke.configure(e, i, n), Ke.addBox(e, i);
        },
        stop (e) {
            Ke.removeBox(e, e.legend), delete e.legend;
        },
        beforeUpdate (e, t, n) {
            const i = e.legend;
            Ke.configure(e, i, n), i.options = n;
        },
        afterUpdate (e) {
            const t = e.legend;
            t.buildLabels(), t.adjustHitBoxes();
        },
        afterEvent (e, t) {
            t.replay || e.legend.handleEvent(t.event);
        },
        defaults: {
            display: !0,
            position: "top",
            align: "center",
            fullSize: !0,
            reverse: !1,
            weight: 1e3,
            onClick (e, t, n) {
                const i = t.datasetIndex, s = n.chart;
                s.isDatasetVisible(i) ? (s.hide(i), t.hidden = !0) : (s.show(i), t.hidden = !1);
            },
            onHover: null,
            onLeave: null,
            labels: {
                color: (e)=>e.chart.options.color,
                boxWidth: 40,
                padding: 10,
                generateLabels (e) {
                    const t = e.data.datasets, { labels: { usePointStyle: n, pointStyle: i, textAlign: s, color: r, useBorderRadius: o, borderRadius: l } } = e.legend.options;
                    return e._getSortedDatasetMetas().map((a)=>{
                        const u = a.controller.getStyle(n ? 0 : void 0), c = et(u.borderWidth);
                        return {
                            text: t[a.index].label,
                            fillStyle: u.backgroundColor,
                            fontColor: r,
                            hidden: !a.visible,
                            lineCap: u.borderCapStyle,
                            lineDash: u.borderDash,
                            lineDashOffset: u.borderDashOffset,
                            lineJoin: u.borderJoinStyle,
                            lineWidth: (c.width + c.height) / 4,
                            strokeStyle: u.borderColor,
                            pointStyle: i || u.pointStyle,
                            rotation: u.rotation,
                            textAlign: s || u.textAlign,
                            borderRadius: o && (l || u.borderRadius),
                            datasetIndex: a.index
                        };
                    }, this);
                }
            },
            title: {
                color: (e)=>e.chart.options.color,
                display: !1,
                position: "center",
                text: ""
            }
        },
        descriptors: {
            _scriptable: (e)=>!e.startsWith("on"),
            labels: {
                _scriptable: (e)=>![
                        "generateLabels",
                        "filter",
                        "sort"
                    ].includes(e)
            }
        }
    };
    class qg extends Fn {
        constructor(t){
            super(), this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this._padding = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
        }
        update(t, n) {
            const i = this.options;
            if (this.left = 0, this.top = 0, !i.display) {
                this.width = this.height = this.right = this.bottom = 0;
                return;
            }
            this.width = this.right = t, this.height = this.bottom = n;
            const s = ue(i.text) ? i.text.length : 1;
            this._padding = et(i.padding);
            const r = s * be(i.font).lineHeight + this._padding.height;
            this.isHorizontal() ? this.height = r : this.width = r;
        }
        isHorizontal() {
            const t = this.options.position;
            return t === "top" || t === "bottom";
        }
        _drawArgs(t) {
            const { top: n, left: i, bottom: s, right: r, options: o } = this, l = o.align;
            let a = 0, u, c, h;
            return this.isHorizontal() ? (c = _e(l, i, r), h = n + t, u = r - i) : (o.position === "left" ? (c = i + t, h = _e(l, s, n), a = fe * -.5) : (c = r - t, h = _e(l, n, s), a = fe * .5), u = s - n), {
                titleX: c,
                titleY: h,
                maxWidth: u,
                rotation: a
            };
        }
        draw() {
            const t = this.ctx, n = this.options;
            if (!n.display) return;
            const i = be(n.font), r = i.lineHeight / 2 + this._padding.top, { titleX: o, titleY: l, maxWidth: a, rotation: u } = this._drawArgs(r);
            Ts(t, n.text, 0, 0, i, {
                color: n.color,
                maxWidth: a,
                rotation: u,
                textAlign: Fu(n.align),
                textBaseline: "middle",
                translation: [
                    o,
                    l
                ]
            });
        }
    }
    function qw(e, t) {
        const n = new qg({
            ctx: e.ctx,
            options: t,
            chart: e
        });
        Ke.configure(e, n, t), Ke.addBox(e, n), e.titleBlock = n;
    }
    var Xu = {
        id: "title",
        _element: qg,
        start (e, t, n) {
            qw(e, n);
        },
        stop (e) {
            const t = e.titleBlock;
            Ke.removeBox(e, t), delete e.titleBlock;
        },
        beforeUpdate (e, t, n) {
            const i = e.titleBlock;
            Ke.configure(e, i, n), i.options = n;
        },
        defaults: {
            align: "center",
            display: !1,
            font: {
                weight: "bold"
            },
            fullSize: !0,
            padding: 10,
            position: "top",
            text: "",
            weight: 2e3
        },
        defaultRoutes: {
            color: "color"
        },
        descriptors: {
            _scriptable: !0,
            _indexable: !1
        }
    };
    const Wi = {
        average (e) {
            if (!e.length) return !1;
            let t, n, i = new Set, s = 0, r = 0;
            for(t = 0, n = e.length; t < n; ++t){
                const l = e[t].element;
                if (l && l.hasValue()) {
                    const a = l.tooltipPosition();
                    i.add(a.x), s += a.y, ++r;
                }
            }
            return r === 0 || i.size === 0 ? !1 : {
                x: [
                    ...i
                ].reduce((l, a)=>l + a) / i.size,
                y: s / r
            };
        },
        nearest (e, t) {
            if (!e.length) return !1;
            let n = t.x, i = t.y, s = Number.POSITIVE_INFINITY, r, o, l;
            for(r = 0, o = e.length; r < o; ++r){
                const a = e[r].element;
                if (a && a.hasValue()) {
                    const u = a.getCenterPoint(), c = Ma(t, u);
                    c < s && (s = c, l = a);
                }
            }
            if (l) {
                const a = l.tooltipPosition();
                n = a.x, i = a.y;
            }
            return {
                x: n,
                y: i
            };
        }
    };
    function pt(e, t) {
        return t && (ue(t) ? Array.prototype.push.apply(e, t) : e.push(t)), e;
    }
    function kt(e) {
        return (typeof e == "string" || e instanceof String) && e.indexOf(`
`) > -1 ? e.split(`
`) : e;
    }
    function Jw(e, t) {
        const { element: n, datasetIndex: i, index: s } = t, r = e.getDatasetMeta(i).controller, { label: o, value: l } = r.getLabelAndValue(s);
        return {
            chart: e,
            label: o,
            parsed: r.getParsed(s),
            raw: e.data.datasets[i].data[s],
            formattedValue: l,
            dataset: r.getDataset(),
            dataIndex: s,
            datasetIndex: i,
            element: n
        };
    }
    function ph(e, t) {
        const n = e.chart.ctx, { body: i, footer: s, title: r } = e, { boxWidth: o, boxHeight: l } = t, a = be(t.bodyFont), u = be(t.titleFont), c = be(t.footerFont), h = r.length, f = s.length, p = i.length, y = et(t.padding);
        let m = y.height, _ = 0, v = i.reduce((b, w)=>b + w.before.length + w.lines.length + w.after.length, 0);
        if (v += e.beforeBody.length + e.afterBody.length, h && (m += h * u.lineHeight + (h - 1) * t.titleSpacing + t.titleMarginBottom), v) {
            const b = t.displayColors ? Math.max(l, a.lineHeight) : a.lineHeight;
            m += p * b + (v - p) * a.lineHeight + (v - 1) * t.bodySpacing;
        }
        f && (m += t.footerMarginTop + f * c.lineHeight + (f - 1) * t.footerSpacing);
        let g = 0;
        const x = function(b) {
            _ = Math.max(_, n.measureText(b).width + g);
        };
        return n.save(), n.font = u.string, H(e.title, x), n.font = a.string, H(e.beforeBody.concat(e.afterBody), x), g = t.displayColors ? o + 2 + t.boxPadding : 0, H(i, (b)=>{
            H(b.before, x), H(b.lines, x), H(b.after, x);
        }), g = 0, n.font = c.string, H(e.footer, x), n.restore(), _ += y.width, {
            width: _,
            height: m
        };
    }
    function eb(e, t) {
        const { y: n, height: i } = t;
        return n < i / 2 ? "top" : n > e.height - i / 2 ? "bottom" : "center";
    }
    function tb(e, t, n, i) {
        const { x: s, width: r } = i, o = n.caretSize + n.caretPadding;
        if (e === "left" && s + r + o > t.width || e === "right" && s - r - o < 0) return !0;
    }
    function nb(e, t, n, i) {
        const { x: s, width: r } = n, { width: o, chartArea: { left: l, right: a } } = e;
        let u = "center";
        return i === "center" ? u = s <= (l + a) / 2 ? "left" : "right" : s <= r / 2 ? u = "left" : s >= o - r / 2 && (u = "right"), tb(u, e, t, n) && (u = "center"), u;
    }
    function gh(e, t, n) {
        const i = n.yAlign || t.yAlign || eb(e, n);
        return {
            xAlign: n.xAlign || t.xAlign || nb(e, t, n, i),
            yAlign: i
        };
    }
    function ib(e, t) {
        let { x: n, width: i } = e;
        return t === "right" ? n -= i : t === "center" && (n -= i / 2), n;
    }
    function sb(e, t, n) {
        let { y: i, height: s } = e;
        return t === "top" ? i += n : t === "bottom" ? i -= s + n : i -= s / 2, i;
    }
    function mh(e, t, n, i) {
        const { caretSize: s, caretPadding: r, cornerRadius: o } = e, { xAlign: l, yAlign: a } = n, u = s + r, { topLeft: c, topRight: h, bottomLeft: f, bottomRight: p } = ss(o);
        let y = ib(t, l);
        const m = sb(t, a, u);
        return a === "center" ? l === "left" ? y += u : l === "right" && (y -= u) : l === "left" ? y -= Math.max(c, f) + s : l === "right" && (y += Math.max(h, p) + s), {
            x: Qe(y, 0, i.width - t.width),
            y: Qe(m, 0, i.height - t.height)
        };
    }
    function fr(e, t, n) {
        const i = et(n.padding);
        return t === "center" ? e.x + e.width / 2 : t === "right" ? e.x + e.width - i.right : e.x + i.left;
    }
    function yh(e) {
        return pt([], kt(e));
    }
    function rb(e, t, n) {
        return In(e, {
            tooltip: t,
            tooltipItems: n,
            type: "tooltip"
        });
    }
    function vh(e, t) {
        const n = t && t.dataset && t.dataset.tooltip && t.dataset.tooltip.callbacks;
        return n ? e.override(n) : e;
    }
    const Jg = {
        beforeTitle: bt,
        title (e) {
            if (e.length > 0) {
                const t = e[0], n = t.chart.data.labels, i = n ? n.length : 0;
                if (this && this.options && this.options.mode === "dataset") return t.dataset.label || "";
                if (t.label) return t.label;
                if (i > 0 && t.dataIndex < i) return n[t.dataIndex];
            }
            return "";
        },
        afterTitle: bt,
        beforeBody: bt,
        beforeLabel: bt,
        label (e) {
            if (this && this.options && this.options.mode === "dataset") return e.label + ": " + e.formattedValue || e.formattedValue;
            let t = e.dataset.label || "";
            t && (t += ": ");
            const n = e.formattedValue;
            return W(n) || (t += n), t;
        },
        labelColor (e) {
            const n = e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);
            return {
                borderColor: n.borderColor,
                backgroundColor: n.backgroundColor,
                borderWidth: n.borderWidth,
                borderDash: n.borderDash,
                borderDashOffset: n.borderDashOffset,
                borderRadius: 0
            };
        },
        labelTextColor () {
            return this.options.bodyColor;
        },
        labelPointStyle (e) {
            const n = e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);
            return {
                pointStyle: n.pointStyle,
                rotation: n.rotation
            };
        },
        afterLabel: bt,
        afterBody: bt,
        beforeFooter: bt,
        footer: bt,
        afterFooter: bt
    };
    function Re(e, t, n, i) {
        const s = e[t].call(n, i);
        return typeof s > "u" ? Jg[t].call(n, i) : s;
    }
    class xh extends Fn {
        static positioners = Wi;
        constructor(t){
            super(), this.opacity = 0, this._active = [], this._eventPosition = void 0, this._size = void 0, this._cachedAnimations = void 0, this._tooltipItems = [], this.$animations = void 0, this.$context = void 0, this.chart = t.chart, this.options = t.options, this.dataPoints = void 0, this.title = void 0, this.beforeBody = void 0, this.body = void 0, this.afterBody = void 0, this.footer = void 0, this.xAlign = void 0, this.yAlign = void 0, this.x = void 0, this.y = void 0, this.height = void 0, this.width = void 0, this.caretX = void 0, this.caretY = void 0, this.labelColors = void 0, this.labelPointStyles = void 0, this.labelTextColors = void 0;
        }
        initialize(t) {
            this.options = t, this._cachedAnimations = void 0, this.$context = void 0;
        }
        _resolveAnimations() {
            const t = this._cachedAnimations;
            if (t) return t;
            const n = this.chart, i = this.options.setContext(this.getContext()), s = i.enabled && n.options.animation && i.animations, r = new Lg(this.chart, s);
            return s._cacheable && (this._cachedAnimations = Object.freeze(r)), r;
        }
        getContext() {
            return this.$context || (this.$context = rb(this.chart.getContext(), this, this._tooltipItems));
        }
        getTitle(t, n) {
            const { callbacks: i } = n, s = Re(i, "beforeTitle", this, t), r = Re(i, "title", this, t), o = Re(i, "afterTitle", this, t);
            let l = [];
            return l = pt(l, kt(s)), l = pt(l, kt(r)), l = pt(l, kt(o)), l;
        }
        getBeforeBody(t, n) {
            return yh(Re(n.callbacks, "beforeBody", this, t));
        }
        getBody(t, n) {
            const { callbacks: i } = n, s = [];
            return H(t, (r)=>{
                const o = {
                    before: [],
                    lines: [],
                    after: []
                }, l = vh(i, r);
                pt(o.before, kt(Re(l, "beforeLabel", this, r))), pt(o.lines, Re(l, "label", this, r)), pt(o.after, kt(Re(l, "afterLabel", this, r))), s.push(o);
            }), s;
        }
        getAfterBody(t, n) {
            return yh(Re(n.callbacks, "afterBody", this, t));
        }
        getFooter(t, n) {
            const { callbacks: i } = n, s = Re(i, "beforeFooter", this, t), r = Re(i, "footer", this, t), o = Re(i, "afterFooter", this, t);
            let l = [];
            return l = pt(l, kt(s)), l = pt(l, kt(r)), l = pt(l, kt(o)), l;
        }
        _createItems(t) {
            const n = this._active, i = this.chart.data, s = [], r = [], o = [];
            let l = [], a, u;
            for(a = 0, u = n.length; a < u; ++a)l.push(Jw(this.chart, n[a]));
            return t.filter && (l = l.filter((c, h, f)=>t.filter(c, h, f, i))), t.itemSort && (l = l.sort((c, h)=>t.itemSort(c, h, i))), H(l, (c)=>{
                const h = vh(t.callbacks, c);
                s.push(Re(h, "labelColor", this, c)), r.push(Re(h, "labelPointStyle", this, c)), o.push(Re(h, "labelTextColor", this, c));
            }), this.labelColors = s, this.labelPointStyles = r, this.labelTextColors = o, this.dataPoints = l, l;
        }
        update(t, n) {
            const i = this.options.setContext(this.getContext()), s = this._active;
            let r, o = [];
            if (!s.length) this.opacity !== 0 && (r = {
                opacity: 0
            });
            else {
                const l = Wi[i.position].call(this, s, this._eventPosition);
                o = this._createItems(i), this.title = this.getTitle(o, i), this.beforeBody = this.getBeforeBody(o, i), this.body = this.getBody(o, i), this.afterBody = this.getAfterBody(o, i), this.footer = this.getFooter(o, i);
                const a = this._size = ph(this, i), u = Object.assign({}, l, a), c = gh(this.chart, i, u), h = mh(i, u, c, this.chart);
                this.xAlign = c.xAlign, this.yAlign = c.yAlign, r = {
                    opacity: 1,
                    x: h.x,
                    y: h.y,
                    width: a.width,
                    height: a.height,
                    caretX: l.x,
                    caretY: l.y
                };
            }
            this._tooltipItems = o, this.$context = void 0, r && this._resolveAnimations().update(this, r), t && i.external && i.external.call(this, {
                chart: this.chart,
                tooltip: this,
                replay: n
            });
        }
        drawCaret(t, n, i, s) {
            const r = this.getCaretPosition(t, i, s);
            n.lineTo(r.x1, r.y1), n.lineTo(r.x2, r.y2), n.lineTo(r.x3, r.y3);
        }
        getCaretPosition(t, n, i) {
            const { xAlign: s, yAlign: r } = this, { caretSize: o, cornerRadius: l } = i, { topLeft: a, topRight: u, bottomLeft: c, bottomRight: h } = ss(l), { x: f, y: p } = t, { width: y, height: m } = n;
            let _, v, g, x, b, w;
            return r === "center" ? (b = p + m / 2, s === "left" ? (_ = f, v = _ - o, x = b + o, w = b - o) : (_ = f + y, v = _ + o, x = b - o, w = b + o), g = _) : (s === "left" ? v = f + Math.max(a, c) + o : s === "right" ? v = f + y - Math.max(u, h) - o : v = this.caretX, r === "top" ? (x = p, b = x - o, _ = v - o, g = v + o) : (x = p + m, b = x + o, _ = v + o, g = v - o), w = x), {
                x1: _,
                x2: v,
                x3: g,
                y1: x,
                y2: b,
                y3: w
            };
        }
        drawTitle(t, n, i) {
            const s = this.title, r = s.length;
            let o, l, a;
            if (r) {
                const u = ai(i.rtl, this.x, this.width);
                for(t.x = fr(this, i.titleAlign, i), n.textAlign = u.textAlign(i.titleAlign), n.textBaseline = "middle", o = be(i.titleFont), l = i.titleSpacing, n.fillStyle = i.titleColor, n.font = o.string, a = 0; a < r; ++a)n.fillText(s[a], u.x(t.x), t.y + o.lineHeight / 2), t.y += o.lineHeight + l, a + 1 === r && (t.y += i.titleMarginBottom - l);
            }
        }
        _drawColorBox(t, n, i, s, r) {
            const o = this.labelColors[i], l = this.labelPointStyles[i], { boxHeight: a, boxWidth: u } = r, c = be(r.bodyFont), h = fr(this, "left", r), f = s.x(h), p = a < c.lineHeight ? (c.lineHeight - a) / 2 : 0, y = n.y + p;
            if (r.usePointStyle) {
                const m = {
                    radius: Math.min(u, a) / 2,
                    pointStyle: l.pointStyle,
                    rotation: l.rotation,
                    borderWidth: 1
                }, _ = s.leftForLtr(f, u) + u / 2, v = y + a / 2;
                t.strokeStyle = r.multiKeyBackground, t.fillStyle = r.multiKeyBackground, Pa(t, m, _, v), t.strokeStyle = o.borderColor, t.fillStyle = o.backgroundColor, Pa(t, m, _, v);
            } else {
                t.lineWidth = A(o.borderWidth) ? Math.max(...Object.values(o.borderWidth)) : o.borderWidth || 1, t.strokeStyle = o.borderColor, t.setLineDash(o.borderDash || []), t.lineDashOffset = o.borderDashOffset || 0;
                const m = s.leftForLtr(f, u), _ = s.leftForLtr(s.xPlus(f, 1), u - 2), v = ss(o.borderRadius);
                Object.values(v).some((g)=>g !== 0) ? (t.beginPath(), t.fillStyle = r.multiKeyBackground, Da(t, {
                    x: m,
                    y,
                    w: u,
                    h: a,
                    radius: v
                }), t.fill(), t.stroke(), t.fillStyle = o.backgroundColor, t.beginPath(), Da(t, {
                    x: _,
                    y: y + 1,
                    w: u - 2,
                    h: a - 2,
                    radius: v
                }), t.fill()) : (t.fillStyle = r.multiKeyBackground, t.fillRect(m, y, u, a), t.strokeRect(m, y, u, a), t.fillStyle = o.backgroundColor, t.fillRect(_, y + 1, u - 2, a - 2));
            }
            t.fillStyle = this.labelTextColors[i];
        }
        drawBody(t, n, i) {
            const { body: s } = this, { bodySpacing: r, bodyAlign: o, displayColors: l, boxHeight: a, boxWidth: u, boxPadding: c } = i, h = be(i.bodyFont);
            let f = h.lineHeight, p = 0;
            const y = ai(i.rtl, this.x, this.width), m = function(C) {
                n.fillText(C, y.x(t.x + p), t.y + f / 2), t.y += f + r;
            }, _ = y.textAlign(o);
            let v, g, x, b, w, S, k;
            for(n.textAlign = o, n.textBaseline = "middle", n.font = h.string, t.x = fr(this, _, i), n.fillStyle = i.bodyColor, H(this.beforeBody, m), p = l && _ !== "right" ? o === "center" ? u / 2 + c : u + 2 + c : 0, b = 0, S = s.length; b < S; ++b){
                for(v = s[b], g = this.labelTextColors[b], n.fillStyle = g, H(v.before, m), x = v.lines, l && x.length && (this._drawColorBox(n, t, b, y, i), f = Math.max(h.lineHeight, a)), w = 0, k = x.length; w < k; ++w)m(x[w]), f = h.lineHeight;
                H(v.after, m);
            }
            p = 0, f = h.lineHeight, H(this.afterBody, m), t.y -= r;
        }
        drawFooter(t, n, i) {
            const s = this.footer, r = s.length;
            let o, l;
            if (r) {
                const a = ai(i.rtl, this.x, this.width);
                for(t.x = fr(this, i.footerAlign, i), t.y += i.footerMarginTop, n.textAlign = a.textAlign(i.footerAlign), n.textBaseline = "middle", o = be(i.footerFont), n.fillStyle = i.footerColor, n.font = o.string, l = 0; l < r; ++l)n.fillText(s[l], a.x(t.x), t.y + o.lineHeight / 2), t.y += o.lineHeight + i.footerSpacing;
            }
        }
        drawBackground(t, n, i, s) {
            const { xAlign: r, yAlign: o } = this, { x: l, y: a } = t, { width: u, height: c } = i, { topLeft: h, topRight: f, bottomLeft: p, bottomRight: y } = ss(s.cornerRadius);
            n.fillStyle = s.backgroundColor, n.strokeStyle = s.borderColor, n.lineWidth = s.borderWidth, n.beginPath(), n.moveTo(l + h, a), o === "top" && this.drawCaret(t, n, i, s), n.lineTo(l + u - f, a), n.quadraticCurveTo(l + u, a, l + u, a + f), o === "center" && r === "right" && this.drawCaret(t, n, i, s), n.lineTo(l + u, a + c - y), n.quadraticCurveTo(l + u, a + c, l + u - y, a + c), o === "bottom" && this.drawCaret(t, n, i, s), n.lineTo(l + p, a + c), n.quadraticCurveTo(l, a + c, l, a + c - p), o === "center" && r === "left" && this.drawCaret(t, n, i, s), n.lineTo(l, a + h), n.quadraticCurveTo(l, a, l + h, a), n.closePath(), n.fill(), s.borderWidth > 0 && n.stroke();
        }
        _updateAnimationTarget(t) {
            const n = this.chart, i = this.$animations, s = i && i.x, r = i && i.y;
            if (s || r) {
                const o = Wi[t.position].call(this, this._active, this._eventPosition);
                if (!o) return;
                const l = this._size = ph(this, t), a = Object.assign({}, o, this._size), u = gh(n, t, a), c = mh(t, a, u, n);
                (s._to !== c.x || r._to !== c.y) && (this.xAlign = u.xAlign, this.yAlign = u.yAlign, this.width = l.width, this.height = l.height, this.caretX = o.x, this.caretY = o.y, this._resolveAnimations().update(this, c));
            }
        }
        _willRender() {
            return !!this.opacity;
        }
        draw(t) {
            const n = this.options.setContext(this.getContext());
            let i = this.opacity;
            if (!i) return;
            this._updateAnimationTarget(n);
            const s = {
                width: this.width,
                height: this.height
            }, r = {
                x: this.x,
                y: this.y
            };
            i = Math.abs(i) < .001 ? 0 : i;
            const o = et(n.padding), l = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
            n.enabled && l && (t.save(), t.globalAlpha = i, this.drawBackground(r, t, s, n), Pg(t, n.textDirection), r.y += o.top, this.drawTitle(r, t, n), this.drawBody(r, t, n), this.drawFooter(r, t, n), Dg(t, n.textDirection), t.restore());
        }
        getActiveElements() {
            return this._active || [];
        }
        setActiveElements(t, n) {
            const i = this._active, s = t.map(({ datasetIndex: l, index: a })=>{
                const u = this.chart.getDatasetMeta(l);
                if (!u) throw new Error("Cannot find a dataset at index " + l);
                return {
                    datasetIndex: l,
                    element: u.data[a],
                    index: a
                };
            }), r = !ao(i, s), o = this._positionChanged(s, n);
            (r || o) && (this._active = s, this._eventPosition = n, this._ignoreReplayEvents = !0, this.update(!0));
        }
        handleEvent(t, n, i = !0) {
            if (n && this._ignoreReplayEvents) return !1;
            this._ignoreReplayEvents = !1;
            const s = this.options, r = this._active || [], o = this._getActiveElements(t, r, n, i), l = this._positionChanged(o, t), a = n || !ao(o, r) || l;
            return a && (this._active = o, (s.enabled || s.external) && (this._eventPosition = {
                x: t.x,
                y: t.y
            }, this.update(!0, n))), a;
        }
        _getActiveElements(t, n, i, s) {
            const r = this.options;
            if (t.type === "mouseout") return [];
            if (!s) return n.filter((l)=>this.chart.data.datasets[l.datasetIndex] && this.chart.getDatasetMeta(l.datasetIndex).controller.getParsed(l.index) !== void 0);
            const o = this.chart.getElementsAtEventForMode(t, r.mode, r, i);
            return r.reverse && o.reverse(), o;
        }
        _positionChanged(t, n) {
            const { caretX: i, caretY: s, options: r } = this, o = Wi[r.position].call(this, t, n);
            return o !== !1 && (i !== o.x || s !== o.y);
        }
    }
    var Ho = {
        id: "tooltip",
        _element: xh,
        positioners: Wi,
        afterInit (e, t, n) {
            n && (e.tooltip = new xh({
                chart: e,
                options: n
            }));
        },
        beforeUpdate (e, t, n) {
            e.tooltip && e.tooltip.initialize(n);
        },
        reset (e, t, n) {
            e.tooltip && e.tooltip.initialize(n);
        },
        afterDraw (e) {
            const t = e.tooltip;
            if (t && t._willRender()) {
                const n = {
                    tooltip: t
                };
                if (e.notifyPlugins("beforeTooltipDraw", {
                    ...n,
                    cancelable: !0
                }) === !1) return;
                t.draw(e.ctx), e.notifyPlugins("afterTooltipDraw", n);
            }
        },
        afterEvent (e, t) {
            if (e.tooltip) {
                const n = t.replay;
                e.tooltip.handleEvent(t.event, n, t.inChartArea) && (t.changed = !0);
            }
        },
        defaults: {
            enabled: !0,
            external: null,
            position: "average",
            backgroundColor: "rgba(0,0,0,0.8)",
            titleColor: "#fff",
            titleFont: {
                weight: "bold"
            },
            titleSpacing: 2,
            titleMarginBottom: 6,
            titleAlign: "left",
            bodyColor: "#fff",
            bodySpacing: 2,
            bodyFont: {},
            bodyAlign: "left",
            footerColor: "#fff",
            footerSpacing: 2,
            footerMarginTop: 6,
            footerFont: {
                weight: "bold"
            },
            footerAlign: "left",
            padding: 6,
            caretPadding: 2,
            caretSize: 5,
            cornerRadius: 6,
            boxHeight: (e, t)=>t.bodyFont.size,
            boxWidth: (e, t)=>t.bodyFont.size,
            multiKeyBackground: "#fff",
            displayColors: !0,
            boxPadding: 0,
            borderColor: "rgba(0,0,0,0)",
            borderWidth: 0,
            animation: {
                duration: 400,
                easing: "easeOutQuart"
            },
            animations: {
                numbers: {
                    type: "number",
                    properties: [
                        "x",
                        "y",
                        "width",
                        "height",
                        "caretX",
                        "caretY"
                    ]
                },
                opacity: {
                    easing: "linear",
                    duration: 200
                }
            },
            callbacks: Jg
        },
        defaultRoutes: {
            bodyFont: "font",
            footerFont: "font",
            titleFont: "font"
        },
        descriptors: {
            _scriptable: (e)=>e !== "filter" && e !== "itemSort" && e !== "external",
            _indexable: !1,
            callbacks: {
                _scriptable: !1,
                _indexable: !1
            },
            animation: {
                _fallback: !1
            },
            animations: {
                _fallback: "animation"
            }
        },
        additionalOptionScopes: [
            "interaction"
        ]
    };
    const ob = (e, t, n, i)=>(typeof t == "string" ? (n = e.push(t) - 1, i.unshift({
            index: n,
            label: t
        })) : isNaN(t) && (n = null), n);
    function lb(e, t, n, i) {
        const s = e.indexOf(t);
        if (s === -1) return ob(e, t, n, i);
        const r = e.lastIndexOf(t);
        return s !== r ? n : s;
    }
    const ab = (e, t)=>e === null ? null : Qe(Math.round(e), 0, t);
    function _h(e) {
        const t = this.getLabels();
        return e >= 0 && e < t.length ? t[e] : e;
    }
    class Gu extends ki {
        static id = "category";
        static defaults = {
            ticks: {
                callback: _h
            }
        };
        constructor(t){
            super(t), this._startValue = void 0, this._valueRange = 0, this._addedLabels = [];
        }
        init(t) {
            const n = this._addedLabels;
            if (n.length) {
                const i = this.getLabels();
                for (const { index: s, label: r } of n)i[s] === r && i.splice(s, 1);
                this._addedLabels = [];
            }
            super.init(t);
        }
        parse(t, n) {
            if (W(t)) return null;
            const i = this.getLabels();
            return n = isFinite(n) && i[n] === t ? n : lb(i, t, F(n, t), this._addedLabels), ab(n, i.length - 1);
        }
        determineDataLimits() {
            const { minDefined: t, maxDefined: n } = this.getUserBounds();
            let { min: i, max: s } = this.getMinMax(!0);
            this.options.bounds === "ticks" && (t || (i = 0), n || (s = this.getLabels().length - 1)), this.min = i, this.max = s;
        }
        buildTicks() {
            const t = this.min, n = this.max, i = this.options.offset, s = [];
            let r = this.getLabels();
            r = t === 0 && n === r.length - 1 ? r : r.slice(t, n + 1), this._valueRange = Math.max(r.length - (i ? 0 : 1), 1), this._startValue = this.min - (i ? .5 : 0);
            for(let o = t; o <= n; o++)s.push({
                value: o
            });
            return s;
        }
        getLabelForValue(t) {
            return _h.call(this, t);
        }
        configure() {
            super.configure(), this.isHorizontal() || (this._reversePixels = !this._reversePixels);
        }
        getPixelForValue(t) {
            return typeof t != "number" && (t = this.parse(t)), t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
        }
        getPixelForTick(t) {
            const n = this.ticks;
            return t < 0 || t > n.length - 1 ? null : this.getPixelForValue(n[t].value);
        }
        getValueForPixel(t) {
            return Math.round(this._startValue + this.getDecimalForPixel(t) * this._valueRange);
        }
        getBasePixel() {
            return this.bottom;
        }
    }
    function ub(e, t) {
        const n = [], { bounds: s, step: r, min: o, max: l, precision: a, count: u, maxTicks: c, maxDigits: h, includeBounds: f } = e, p = r || 1, y = c - 1, { min: m, max: _ } = t, v = !W(o), g = !W(l), x = !W(u), b = (_ - m) / (h + 1);
        let w = xd((_ - m) / y / p) * p, S, k, C, E;
        if (w < 1e-14 && !v && !g) return [
            {
                value: m
            },
            {
                value: _
            }
        ];
        E = Math.ceil(_ / w) - Math.floor(m / w), E > y && (w = xd(E * w / y / p) * p), W(a) || (S = Math.pow(10, a), w = Math.ceil(w * S) / S), s === "ticks" ? (k = Math.floor(m / w) * w, C = Math.ceil(_ / w) * w) : (k = m, C = _), v && g && r && Ox((l - o) / r, w / 1e3) ? (E = Math.round(Math.min((l - o) / w, c)), w = (l - o) / E, k = o, C = l) : x ? (k = v ? o : k, C = g ? l : C, E = u - 1, w = (C - k) / E) : (E = (C - k) / w, ts(E, Math.round(E), w / 1e3) ? E = Math.round(E) : E = Math.ceil(E));
        const M = Math.max(_d(w), _d(k));
        S = Math.pow(10, W(a) ? M : a), k = Math.round(k * S) / S, C = Math.round(C * S) / S;
        let D = 0;
        for(v && (f && k !== o ? (n.push({
            value: o
        }), k < o && D++, ts(Math.round((k + D * w) * S) / S, o, wh(o, b, e)) && D++) : k < o && D++); D < E; ++D){
            const L = Math.round((k + D * w) * S) / S;
            if (g && L > l) break;
            n.push({
                value: L
            });
        }
        return g && f && C !== l ? n.length && ts(n[n.length - 1].value, l, wh(l, b, e)) ? n[n.length - 1].value = l : n.push({
            value: l
        }) : (!g || C === l) && n.push({
            value: C
        }), n;
    }
    function wh(e, t, { horizontal: n, minRotation: i }) {
        const s = Sn(i), r = (n ? Math.sin(s) : Math.cos(s)) || .001, o = .75 * t * ("" + e).length;
        return Math.min(t / r, o);
    }
    class cb extends ki {
        constructor(t){
            super(t), this.start = void 0, this.end = void 0, this._startValue = void 0, this._endValue = void 0, this._valueRange = 0;
        }
        parse(t, n) {
            return W(t) || (typeof t == "number" || t instanceof Number) && !isFinite(+t) ? null : +t;
        }
        handleTickRangeOptions() {
            const { beginAtZero: t } = this.options, { minDefined: n, maxDefined: i } = this.getUserBounds();
            let { min: s, max: r } = this;
            const o = (a)=>s = n ? s : a, l = (a)=>r = i ? r : a;
            if (t) {
                const a = yi(s), u = yi(r);
                a < 0 && u < 0 ? l(0) : a > 0 && u > 0 && o(0);
            }
            if (s === r) {
                let a = r === 0 ? 1 : Math.abs(r * .05);
                l(r + a), t || o(s - a);
            }
            this.min = s, this.max = r;
        }
        getTickLimit() {
            const t = this.options.ticks;
            let { maxTicksLimit: n, stepSize: i } = t, s;
            return i ? (s = Math.ceil(this.max / i) - Math.floor(this.min / i) + 1, s > 1e3 && (console.warn(`scales.${this.id}.ticks.stepSize: ${i} would result generating up to ${s} ticks. Limiting to 1000.`), s = 1e3)) : (s = this.computeTickLimit(), n = n || 11), n && (s = Math.min(n, s)), s;
        }
        computeTickLimit() {
            return Number.POSITIVE_INFINITY;
        }
        buildTicks() {
            const t = this.options, n = t.ticks;
            let i = this.getTickLimit();
            i = Math.max(2, i);
            const s = {
                maxTicks: i,
                bounds: t.bounds,
                min: t.min,
                max: t.max,
                precision: n.precision,
                step: n.stepSize,
                count: n.count,
                maxDigits: this._maxDigits(),
                horizontal: this.isHorizontal(),
                minRotation: n.minRotation || 0,
                includeBounds: n.includeBounds !== !1
            }, r = this._range || this, o = ub(s, r);
            return t.bounds === "ticks" && Nx(o, this, "value"), t.reverse ? (o.reverse(), this.start = this.max, this.end = this.min) : (this.start = this.min, this.end = this.max), o;
        }
        configure() {
            const t = this.ticks;
            let n = this.min, i = this.max;
            if (super.configure(), this.options.offset && t.length) {
                const s = (i - n) / Math.max(t.length - 1, 1) / 2;
                n -= s, i += s;
            }
            this._startValue = n, this._endValue = i, this._valueRange = i - n;
        }
        getLabelForValue(t) {
            return wg(t, this.chart.options.locale, this.options.ticks.format);
        }
    }
    class Vo extends cb {
        static id = "linear";
        static defaults = {
            ticks: {
                callback: bg.formatters.numeric
            }
        };
        determineDataLimits() {
            const { min: t, max: n } = this.getMinMax(!0);
            this.min = ke(t) ? t : 0, this.max = ke(n) ? n : 1, this.handleTickRangeOptions();
        }
        computeTickLimit() {
            const t = this.isHorizontal(), n = t ? this.width : this.height, i = Sn(this.options.ticks.minRotation), s = (t ? Math.sin(i) : Math.cos(i)) || .001, r = this._resolveTickFontOptions(0);
            return Math.ceil(n / Math.min(40, r.lineHeight / s));
        }
        getPixelForValue(t) {
            return t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
        }
        getValueForPixel(t) {
            return this._startValue + this.getDecimalForPixel(t) * this._valueRange;
        }
    }
    const Wo = {
        millisecond: {
            common: !0,
            size: 1,
            steps: 1e3
        },
        second: {
            common: !0,
            size: 1e3,
            steps: 60
        },
        minute: {
            common: !0,
            size: 6e4,
            steps: 60
        },
        hour: {
            common: !0,
            size: 36e5,
            steps: 24
        },
        day: {
            common: !0,
            size: 864e5,
            steps: 30
        },
        week: {
            common: !1,
            size: 6048e5,
            steps: 4
        },
        month: {
            common: !0,
            size: 2628e6,
            steps: 12
        },
        quarter: {
            common: !1,
            size: 7884e6,
            steps: 4
        },
        year: {
            common: !0,
            size: 3154e7
        }
    }, Oe = Object.keys(Wo);
    function bh(e, t) {
        return e - t;
    }
    function Sh(e, t) {
        if (W(t)) return null;
        const n = e._adapter, { parser: i, round: s, isoWeekday: r } = e._parseOpts;
        let o = t;
        return typeof i == "function" && (o = i(o)), ke(o) || (o = typeof i == "string" ? n.parse(o, i) : n.parse(o)), o === null ? null : (s && (o = s === "week" && (vi(r) || r === !0) ? n.startOf(o, "isoWeek", r) : n.startOf(o, s)), +o);
    }
    function kh(e, t, n, i) {
        const s = Oe.length;
        for(let r = Oe.indexOf(e); r < s - 1; ++r){
            const o = Wo[Oe[r]], l = o.steps ? o.steps : Number.MAX_SAFE_INTEGER;
            if (o.common && Math.ceil((n - t) / (l * o.size)) <= i) return Oe[r];
        }
        return Oe[s - 1];
    }
    function db(e, t, n, i, s) {
        for(let r = Oe.length - 1; r >= Oe.indexOf(n); r--){
            const o = Oe[r];
            if (Wo[o].common && e._adapter.diff(s, i, o) >= t - 1) return o;
        }
        return Oe[n ? Oe.indexOf(n) : 0];
    }
    function hb(e) {
        for(let t = Oe.indexOf(e) + 1, n = Oe.length; t < n; ++t)if (Wo[Oe[t]].common) return Oe[t];
    }
    function Ch(e, t, n) {
        if (!n) e[t] = !0;
        else if (n.length) {
            const { lo: i, hi: s } = Iu(n, t), r = n[i] >= t ? n[i] : n[s];
            e[r] = !0;
        }
    }
    function fb(e, t, n, i) {
        const s = e._adapter, r = +s.startOf(t[0].value, i), o = t[t.length - 1].value;
        let l, a;
        for(l = r; l <= o; l = +s.add(l, 1, i))a = n[l], a >= 0 && (t[a].major = !0);
        return t;
    }
    function jh(e, t, n) {
        const i = [], s = {}, r = t.length;
        let o, l;
        for(o = 0; o < r; ++o)l = t[o], s[l] = o, i.push({
            value: l,
            major: !1
        });
        return r === 0 || !n ? i : fb(e, i, s, n);
    }
    class Eh extends ki {
        static id = "time";
        static defaults = {
            bounds: "data",
            adapters: {},
            time: {
                parser: !1,
                unit: !1,
                round: !1,
                isoWeekday: !1,
                minUnit: "millisecond",
                displayFormats: {}
            },
            ticks: {
                source: "auto",
                callback: !1,
                major: {
                    enabled: !1
                }
            }
        };
        constructor(t){
            super(t), this._cache = {
                data: [],
                labels: [],
                all: []
            }, this._unit = "day", this._majorUnit = void 0, this._offsets = {}, this._normalized = !1, this._parseOpts = void 0;
        }
        init(t, n = {}) {
            const i = t.time || (t.time = {}), s = this._adapter = new u_._date(t.adapters.date);
            s.init(n), es(i.displayFormats, s.formats()), this._parseOpts = {
                parser: i.parser,
                round: i.round,
                isoWeekday: i.isoWeekday
            }, super.init(t), this._normalized = n.normalized;
        }
        parse(t, n) {
            return t === void 0 ? null : Sh(this, t);
        }
        beforeLayout() {
            super.beforeLayout(), this._cache = {
                data: [],
                labels: [],
                all: []
            };
        }
        determineDataLimits() {
            const t = this.options, n = this._adapter, i = t.time.unit || "day";
            let { min: s, max: r, minDefined: o, maxDefined: l } = this.getUserBounds();
            function a(u) {
                !o && !isNaN(u.min) && (s = Math.min(s, u.min)), !l && !isNaN(u.max) && (r = Math.max(r, u.max));
            }
            (!o || !l) && (a(this._getLabelBounds()), (t.bounds !== "ticks" || t.ticks.source !== "labels") && a(this.getMinMax(!1))), s = ke(s) && !isNaN(s) ? s : +n.startOf(Date.now(), i), r = ke(r) && !isNaN(r) ? r : +n.endOf(Date.now(), i) + 1, this.min = Math.min(s, r - 1), this.max = Math.max(s + 1, r);
        }
        _getLabelBounds() {
            const t = this.getLabelTimestamps();
            let n = Number.POSITIVE_INFINITY, i = Number.NEGATIVE_INFINITY;
            return t.length && (n = t[0], i = t[t.length - 1]), {
                min: n,
                max: i
            };
        }
        buildTicks() {
            const t = this.options, n = t.time, i = t.ticks, s = i.source === "labels" ? this.getLabelTimestamps() : this._generate();
            t.bounds === "ticks" && s.length && (this.min = this._userMin || s[0], this.max = this._userMax || s[s.length - 1]);
            const r = this.min, o = this.max, l = $x(s, r, o);
            return this._unit = n.unit || (i.autoSkip ? kh(n.minUnit, this.min, this.max, this._getLabelCapacity(r)) : db(this, l.length, n.minUnit, this.min, this.max)), this._majorUnit = !i.major.enabled || this._unit === "year" ? void 0 : hb(this._unit), this.initOffsets(s), t.reverse && l.reverse(), jh(this, l, this._majorUnit);
        }
        afterAutoSkip() {
            this.options.offsetAfterAutoskip && this.initOffsets(this.ticks.map((t)=>+t.value));
        }
        initOffsets(t = []) {
            let n = 0, i = 0, s, r;
            this.options.offset && t.length && (s = this.getDecimalForValue(t[0]), t.length === 1 ? n = 1 - s : n = (this.getDecimalForValue(t[1]) - s) / 2, r = this.getDecimalForValue(t[t.length - 1]), t.length === 1 ? i = r : i = (r - this.getDecimalForValue(t[t.length - 2])) / 2);
            const o = t.length < 3 ? .5 : .25;
            n = Qe(n, 0, o), i = Qe(i, 0, o), this._offsets = {
                start: n,
                end: i,
                factor: 1 / (n + 1 + i)
            };
        }
        _generate() {
            const t = this._adapter, n = this.min, i = this.max, s = this.options, r = s.time, o = r.unit || kh(r.minUnit, n, i, this._getLabelCapacity(n)), l = F(s.ticks.stepSize, 1), a = o === "week" ? r.isoWeekday : !1, u = vi(a) || a === !0, c = {};
            let h = n, f, p;
            if (u && (h = +t.startOf(h, "isoWeek", a)), h = +t.startOf(h, u ? "day" : o), t.diff(i, n, o) > 1e5 * l) throw new Error(n + " and " + i + " are too far apart with stepSize of " + l + " " + o);
            const y = s.ticks.source === "data" && this.getDataTimestamps();
            for(f = h, p = 0; f < i; f = +t.add(f, l, o), p++)Ch(c, f, y);
            return (f === i || s.bounds === "ticks" || p === 1) && Ch(c, f, y), Object.keys(c).sort(bh).map((m)=>+m);
        }
        getLabelForValue(t) {
            const n = this._adapter, i = this.options.time;
            return i.tooltipFormat ? n.format(t, i.tooltipFormat) : n.format(t, i.displayFormats.datetime);
        }
        format(t, n) {
            const s = this.options.time.displayFormats, r = this._unit, o = n || s[r];
            return this._adapter.format(t, o);
        }
        _tickFormatFunction(t, n, i, s) {
            const r = this.options, o = r.ticks.callback;
            if (o) return K(o, [
                t,
                n,
                i
            ], this);
            const l = r.time.displayFormats, a = this._unit, u = this._majorUnit, c = a && l[a], h = u && l[u], f = i[n], p = u && h && f && f.major;
            return this._adapter.format(t, s || (p ? h : c));
        }
        generateTickLabels(t) {
            let n, i, s;
            for(n = 0, i = t.length; n < i; ++n)s = t[n], s.label = this._tickFormatFunction(s.value, n, t);
        }
        getDecimalForValue(t) {
            return t === null ? NaN : (t - this.min) / (this.max - this.min);
        }
        getPixelForValue(t) {
            const n = this._offsets, i = this.getDecimalForValue(t);
            return this.getPixelForDecimal((n.start + i) * n.factor);
        }
        getValueForPixel(t) {
            const n = this._offsets, i = this.getDecimalForPixel(t) / n.factor - n.end;
            return this.min + i * (this.max - this.min);
        }
        _getLabelSize(t) {
            const n = this.options.ticks, i = this.ctx.measureText(t).width, s = Sn(this.isHorizontal() ? n.maxRotation : n.minRotation), r = Math.cos(s), o = Math.sin(s), l = this._resolveTickFontOptions(0).size;
            return {
                w: i * r + l * o,
                h: i * o + l * r
            };
        }
        _getLabelCapacity(t) {
            const n = this.options.time, i = n.displayFormats, s = i[n.unit] || i.millisecond, r = this._tickFormatFunction(t, 0, jh(this, [
                t
            ], this._majorUnit), s), o = this._getLabelSize(r), l = Math.floor(this.isHorizontal() ? this.width / o.w : this.height / o.h) - 1;
            return l > 0 ? l : 1;
        }
        getDataTimestamps() {
            let t = this._cache.data || [], n, i;
            if (t.length) return t;
            const s = this.getMatchingVisibleMetas();
            if (this._normalized && s.length) return this._cache.data = s[0].controller.getAllParsedValues(this);
            for(n = 0, i = s.length; n < i; ++n)t = t.concat(s[n].controller.getAllParsedValues(this));
            return this._cache.data = this.normalize(t);
        }
        getLabelTimestamps() {
            const t = this._cache.labels || [];
            let n, i;
            if (t.length) return t;
            const s = this.getLabels();
            for(n = 0, i = s.length; n < i; ++n)t.push(Sh(this, s[n]));
            return this._cache.labels = this._normalized ? t : this.normalize(t);
        }
        normalize(t) {
            return Vx(t.sort(bh));
        }
    }
    function pr(e, t, n) {
        let i = 0, s = e.length - 1, r, o, l, a;
        n ? (t >= e[i].pos && t <= e[s].pos && ({ lo: i, hi: s } = kn(e, "pos", t)), { pos: r, time: l } = e[i], { pos: o, time: a } = e[s]) : (t >= e[i].time && t <= e[s].time && ({ lo: i, hi: s } = kn(e, "time", t)), { time: r, pos: l } = e[i], { time: o, pos: a } = e[s]);
        const u = o - r;
        return u ? l + (a - l) * (t - r) / u : l;
    }
    class Ab extends Eh {
        static id = "timeseries";
        static defaults = Eh.defaults;
        constructor(t){
            super(t), this._table = [], this._minPos = void 0, this._tableRange = void 0;
        }
        initOffsets() {
            const t = this._getTimestampsForTable(), n = this._table = this.buildLookupTable(t);
            this._minPos = pr(n, this.min), this._tableRange = pr(n, this.max) - this._minPos, super.initOffsets(t);
        }
        buildLookupTable(t) {
            const { min: n, max: i } = this, s = [], r = [];
            let o, l, a, u, c;
            for(o = 0, l = t.length; o < l; ++o)u = t[o], u >= n && u <= i && s.push(u);
            if (s.length < 2) return [
                {
                    time: n,
                    pos: 0
                },
                {
                    time: i,
                    pos: 1
                }
            ];
            for(o = 0, l = s.length; o < l; ++o)c = s[o + 1], a = s[o - 1], u = s[o], Math.round((c + a) / 2) !== u && r.push({
                time: u,
                pos: o / (l - 1)
            });
            return r;
        }
        _generate() {
            const t = this.min, n = this.max;
            let i = super.getDataTimestamps();
            return (!i.includes(t) || !i.length) && i.splice(0, 0, t), (!i.includes(n) || i.length === 1) && i.push(n), i.sort((s, r)=>s - r);
        }
        _getTimestampsForTable() {
            let t = this._cache.all || [];
            if (t.length) return t;
            const n = this.getDataTimestamps(), i = this.getLabelTimestamps();
            return n.length && i.length ? t = this.normalize(n.concat(i)) : t = n.length ? n : i, t = this._cache.all = t, t;
        }
        getDecimalForValue(t) {
            return (pr(this._table, t) - this._minPos) / this._tableRange;
        }
        getValueForPixel(t) {
            const n = this._offsets, i = this.getDecimalForPixel(t) / n.factor - n.end;
            return pr(this._table, i * this._tableRange + this._minPos, !0);
        }
    }
    const em = "(prefers-color-scheme: dark)";
    function pb() {
        return window.matchMedia(em).matches ? "dark" : "light";
    }
    function Mh(e) {
        return e === "system" ? pb() : e;
    }
    function Uo(e) {
        document.documentElement.dataset.theme = e;
        const t = getComputedStyle(document.documentElement);
        return {
            grid: t.getPropertyValue("--chart-grid").trim(),
            text: t.getPropertyValue("--chart-text").trim()
        };
    }
    function gb() {
        const e = pe((s)=>s.theme), t = pe((s)=>s.setResolvedTheme), [n, i] = R.useState(()=>Mh(e));
        return R.useEffect(()=>{
            const s = ()=>i(Mh(e));
            if (s(), e !== "system") return;
            const r = window.matchMedia(em);
            return r.addEventListener("change", s), ()=>r.removeEventListener("change", s);
        }, [
            e
        ]), R.useEffect(()=>{
            const s = Uo(n);
            It.defaults.color = s.text, It.defaults.borderColor = s.grid, t(n);
        }, [
            n,
            t
        ]), n;
    }
    const tm = "label";
    function Th(e, t) {
        typeof e == "function" ? e(t) : e && (e.current = t);
    }
    function mb(e, t) {
        const n = e.options;
        n && t && Object.assign(n, t);
    }
    function nm(e, t) {
        e.labels = t;
    }
    function im(e, t, n = tm) {
        const i = [];
        e.datasets = t.map((s)=>{
            const r = e.datasets.find((o)=>o[n] === s[n]);
            return !r || !s.data || i.includes(r) ? {
                ...s
            } : (i.push(r), Object.assign(r, s), r);
        });
    }
    function yb(e, t = tm) {
        const n = {
            labels: [],
            datasets: []
        };
        return nm(n, e.labels), im(n, e.datasets, t), n;
    }
    function vb(e, t) {
        const { height: n = 150, width: i = 300, redraw: s = !1, datasetIdKey: r, type: o, data: l, options: a, plugins: u = [], fallbackContent: c, updateMode: h, ...f } = e, p = R.useRef(null), y = R.useRef(null), m = ()=>{
            p.current && (y.current = new It(p.current, {
                type: o,
                data: yb(l, r),
                options: a && {
                    ...a
                },
                plugins: u
            }), Th(t, y.current));
        }, _ = ()=>{
            Th(t, null), y.current && (y.current.destroy(), y.current = null);
        };
        return R.useEffect(()=>{
            !s && y.current && a && mb(y.current, a);
        }, [
            s,
            a
        ]), R.useEffect(()=>{
            !s && y.current && nm(y.current.config.data, l.labels);
        }, [
            s,
            l.labels
        ]), R.useEffect(()=>{
            !s && y.current && l.datasets && im(y.current.config.data, l.datasets, r);
        }, [
            s,
            l.datasets
        ]), R.useEffect(()=>{
            y.current && (s ? (_(), setTimeout(m)) : y.current.update(h));
        }, [
            s,
            a,
            l.labels,
            l.datasets,
            h
        ]), R.useEffect(()=>{
            y.current && (_(), setTimeout(m));
        }, [
            o
        ]), R.useEffect(()=>(m(), ()=>_()), []), d.jsx("canvas", {
            ref: p,
            role: "img",
            height: n,
            width: i,
            ...f,
            children: c
        });
    }
    const xb = R.forwardRef(vb);
    function sm(e, t) {
        return It.register(t), R.forwardRef((n, i)=>d.jsx(xb, {
                ...n,
                ref: i,
                type: e
            }));
    }
    const Qu = sm("line", l_), _b = sm("scatter", a_);
    It.register(Gu, Vo, Ao, An, Xu, Ho, $o, Yw);
    function wb({ pHitByRange: e, shots: t, thresholds: n }) {
        const i = R.useMemo(()=>{
            const l = Object.keys(e).map(Number).sort((h, f)=>h - f), a = (h, f)=>Ls(e[h], t)[f] * 100, u = {
                borderColor: "rgb(75, 192, 192)",
                backgroundColor: "rgba(75, 192, 192, 0.5)",
                tension: .1
            }, c = {
                borderColor: "transparent",
                backgroundColor: "rgba(75, 192, 192, 0.18)",
                pointRadius: 0,
                tension: .1
            };
            return {
                labels: l.map(String),
                datasets: [
                    {
                        label: "P(hit) %",
                        data: l.map((h)=>e[h] * 100),
                        ...u
                    },
                    {
                        label: "Upper",
                        data: l.map((h)=>a(h, "high")),
                        ...c,
                        fill: "+1"
                    },
                    {
                        label: "Lower",
                        data: l.map((h)=>a(h, "low")),
                        ...c,
                        fill: !1
                    },
                    ...n.map((h)=>({
                            label: `${h}%`,
                            data: l.map(()=>h),
                            borderColor: "rgba(255, 159, 64, 0.8)",
                            borderDash: [
                                6,
                                4
                            ],
                            borderWidth: 1,
                            pointRadius: 0,
                            fill: !1
                        }))
                ]
            };
        }, [
            e,
            t,
            n
        ]), s = pe((l)=>l.resolvedTheme), r = R.useMemo(()=>Uo(s), [
            s
        ]), o = {
            color: r.text,
            borderColor: r.grid,
            responsive: !0,
            maintainAspectRatio: !0,
            aspectRatio: 1,
            plugins: {
                legend: {
                    position: "top",
                    labels: {
                        filter: (l)=>![
                                "Upper",
                                "Lower"
                            ].includes(l.text ?? "")
                    }
                },
                title: {
                    display: !0,
                    text: "Hit Probability vs Range"
                }
            },
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    title: {
                        display: !0,
                        text: "P(hit) %"
                    }
                },
                x: {
                    title: {
                        display: !0,
                        text: "Range (yards)"
                    }
                }
            }
        };
        return d.jsx(Qu, {
            options: o,
            data: i
        });
    }
    It.register(Vo, Ao, An, Ho, $o);
    function Ph({ impactPoints: e, target: t, meanX: n, meanY: i, range: s, pHit: r }) {
        const [o, l] = R.useState([]);
        R.useEffect(()=>{
            let p = !1;
            return S0(t).then((y)=>{
                p || l(y);
            }).catch(()=>{
                p || l([]);
            }), ()=>{
                p = !0;
            };
        }, [
            t
        ]);
        const { chartData: a, axisLimit: u } = R.useMemo(()=>{
            const p = e, y = [
                {
                    x: n,
                    y: i
                }
            ];
            let m = 0, _ = 0;
            for (const g of p)m = Math.max(m, Math.abs(g.x)), _ = Math.max(_, Math.abs(g.y));
            for (const g of o)m = Math.max(m, Math.abs(g.x)), _ = Math.max(_, Math.abs(g.y));
            const v = Math.max(m, _) * 1.2;
            return {
                chartData: {
                    datasets: [
                        {
                            label: "Target Outline",
                            data: o,
                            borderColor: "rgb(255, 99, 132)",
                            backgroundColor: "rgba(255, 99, 132, 0.1)",
                            showLine: !0,
                            fill: !1,
                            pointRadius: 0,
                            borderWidth: 2
                        },
                        {
                            label: "Impact Points",
                            data: p,
                            backgroundColor: "rgba(53, 162, 235, 0.5)",
                            borderColor: "rgba(53, 162, 235, 0.8)",
                            pointRadius: 3,
                            pointHoverRadius: 5
                        },
                        {
                            label: "Mean Point of Impact",
                            data: y,
                            backgroundColor: "rgb(255, 206, 86)",
                            borderColor: "rgb(255, 159, 64)",
                            pointRadius: 15,
                            pointStyle: "crossRot",
                            pointHoverRadius: 18,
                            borderWidth: 4
                        }
                    ]
                },
                axisLimit: v
            };
        }, [
            e,
            o,
            n,
            i
        ]), c = pe((p)=>p.resolvedTheme), h = R.useMemo(()=>Uo(c), [
            c
        ]), f = R.useMemo(()=>({
                responsive: !0,
                maintainAspectRatio: !0,
                aspectRatio: 1,
                animation: !1,
                plugins: {
                    legend: {
                        position: "top"
                    },
                    title: {
                        display: !0,
                        text: `Impact Distribution at ${s} yards - P(hit) = ${(r * 100).toFixed(1)}%`
                    },
                    tooltip: {
                        callbacks: {
                            label: function(p) {
                                return p.dataset.label === "Impact Points" && p.parsed.x !== null && p.parsed.y !== null ? `(${p.parsed.x.toFixed(1)}", ${p.parsed.y.toFixed(1)}")` : p.dataset.label || "";
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        type: "linear",
                        position: "bottom",
                        min: -u,
                        max: u,
                        title: {
                            display: !0,
                            text: "Horizontal Displacement (inches)"
                        },
                        grid: {
                            color: h.grid
                        }
                    },
                    y: {
                        type: "linear",
                        min: -u,
                        max: u,
                        title: {
                            display: !0,
                            text: "Vertical Displacement (inches)"
                        },
                        grid: {
                            color: h.grid
                        }
                    }
                }
            }), [
            s,
            r,
            u,
            h
        ]);
        return d.jsx(_b, {
            options: f,
            data: a
        });
    }
    function bb({ result: e, thresholds: t }) {
        const n = Du(e.pHitByRange, e.iterations, t, e.transonicStart), i = e.ranges[e.ranges.length - 1], s = n.some((r)=>r.pastTransonic);
        return d.jsxs("div", {
            className: "zone-table table-scroll",
            children: [
                d.jsxs("table", {
                    children: [
                        d.jsx("thead", {
                            children: d.jsxs("tr", {
                                children: [
                                    d.jsx("th", {
                                        children: "P(hit)"
                                    }),
                                    d.jsx("th", {
                                        children: "Range"
                                    }),
                                    d.jsx("th", {
                                        children: "One-standard-error interval"
                                    })
                                ]
                            })
                        }),
                        d.jsx("tbody", {
                            children: n.map((r)=>d.jsxs("tr", {
                                    children: [
                                        d.jsxs("td", {
                                            children: [
                                                r.threshold,
                                                "%"
                                            ]
                                        }),
                                        d.jsxs("td", {
                                            className: "zone-range",
                                            children: [
                                                r.rangeText,
                                                r.pastTransonic && d.jsx("span", {
                                                    title: "Past the transonic start",
                                                    children: " †"
                                                })
                                            ]
                                        }),
                                        d.jsx("td", {
                                            children: r.intervalText || "—"
                                        })
                                    ]
                                }, r.threshold))
                        })
                    ]
                }),
                s && e.transonicStart !== null && d.jsxs("p", {
                    className: "form-note",
                    children: [
                        "† Past ",
                        e.transonicStart.toFixed(0),
                        " yd the bullet as entered is below Mach 1.2, where the drag model is weakest."
                    ]
                }),
                e.extension && d.jsx("p", {
                    className: "form-note",
                    children: Ru(e.extension, i, Math.min(...e.config.zoneThresholds))
                }),
                d.jsxs("p", {
                    className: "zone-meta",
                    children: [
                        e.iterations,
                        " shots · seed ",
                        e.seed
                    ]
                })
            ]
        });
    }
    function rm(e) {
        return `${(e * 100).toFixed(1)}%`;
    }
    function Sb(e, t) {
        const { low: n, high: i } = Ls(e, t);
        return `${rm(e)} (${(n * 100).toFixed(1)} to ${(i * 100).toFixed(1)})`;
    }
    function kb() {
        const { simulationResult: e, simulationProgress: t, isSimulating: n, monteCarloConfig: i } = pe(), [s, r] = R.useState(null), o = R.useMemo(()=>e?.ranges ?? [], [
            e
        ]), l = o.length - 1, a = s === null || s > l ? l : s, u = o[a], c = R.useMemo(()=>{
            if (!e || u === void 0) return null;
            const p = e.pointsByRange[u];
            return {
                total: lo(p.total),
                ballistic: lo(p.ballistic),
                points: p
            };
        }, [
            e,
            u
        ]), h = ()=>{
            if (!e) return;
            const p = new Date().toISOString().split("T")[0];
            $0(e, i.zoneThresholds, `monte-carlo-${p}.csv`);
        };
        if (n && t) return d.jsxs("div", {
            className: "simulation-results",
            children: [
                d.jsx("h2", {
                    children: "Running Simulation..."
                }),
                d.jsx("div", {
                    className: "progress-bar",
                    children: d.jsx("div", {
                        className: "progress-fill",
                        style: {
                            width: `${t.percentage}%`
                        }
                    })
                }),
                d.jsxs("p", {
                    children: [
                        t.completed,
                        " of about ",
                        t.total,
                        " shots · worst ±",
                        t.worstStandardErrorPoints.toFixed(1),
                        " points",
                        t.extendedTo !== void 0 && ` · extended to ${t.extendedTo} yd`
                    ]
                })
            ]
        });
        if (!e || !c || u === void 0) return d.jsx("div", {
            className: "simulation-results",
            children: d.jsx("p", {
                children: "No simulation data. Run Monte Carlo simulation to see results."
            })
        });
        const f = e.config.target;
        return d.jsxs("div", {
            className: "simulation-results",
            children: [
                d.jsx("h2", {
                    children: "Weapon Employment Zone"
                }),
                d.jsxs("p", {
                    className: "form-note",
                    children: [
                        "Target: ",
                        ks[f.shape]
                    ]
                }),
                d.jsx(bb, {
                    result: e,
                    thresholds: i.zoneThresholds
                }),
                d.jsxs("div", {
                    className: "range-picker",
                    children: [
                        d.jsxs("label", {
                            htmlFor: "range-slider",
                            children: [
                                "Show impacts at ",
                                u,
                                " yd"
                            ]
                        }),
                        d.jsx("input", {
                            id: "range-slider",
                            type: "range",
                            min: 0,
                            max: l,
                            step: 1,
                            value: a,
                            onChange: (p)=>r(Number(p.target.value))
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "charts-grid",
                    children: [
                        d.jsxs("div", {
                            className: "chart-container",
                            children: [
                                d.jsx("h3", {
                                    children: "External Ballistic Uncertainties"
                                }),
                                d.jsx("p", {
                                    className: "chart-note",
                                    children: "Everything except rifle precision"
                                }),
                                d.jsx(Ph, {
                                    impactPoints: c.points.ballistic,
                                    target: f,
                                    meanX: c.ballistic.mean.x,
                                    meanY: c.ballistic.mean.y,
                                    range: u,
                                    pHit: e.pHitBallisticByRange[u]
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "chart-container",
                            children: [
                                d.jsx("h3", {
                                    children: "Total Dispersion"
                                }),
                                d.jsx("p", {
                                    className: "chart-note",
                                    children: "Ballistic uncertainties + rifle precision (Mean Radius)"
                                }),
                                d.jsx(Ph, {
                                    impactPoints: c.points.total,
                                    target: f,
                                    meanX: c.total.mean.x,
                                    meanY: c.total.mean.y,
                                    range: u,
                                    pHit: e.pHitByRange[u]
                                })
                            ]
                        }),
                        d.jsxs("div", {
                            className: "chart-container",
                            children: [
                                d.jsx("h3", {
                                    children: "Hit Probability vs Range"
                                }),
                                d.jsx("p", {
                                    className: "chart-note",
                                    children: "Band is the one-standard-error interval; lines mark the hit probabilities in the range table"
                                }),
                                d.jsx(wb, {
                                    pHitByRange: e.pHitByRange,
                                    shots: e.iterations,
                                    thresholds: i.zoneThresholds
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "phit-table table-scroll",
                    children: [
                        d.jsx("h3", {
                            children: "Probability of Hit by Range"
                        }),
                        d.jsxs("table", {
                            children: [
                                d.jsx("thead", {
                                    children: d.jsxs("tr", {
                                        children: [
                                            d.jsx("th", {
                                                children: "Range (yd)"
                                            }),
                                            d.jsx("th", {
                                                children: "P(hit) (one-standard-error interval)"
                                            }),
                                            d.jsx("th", {
                                                children: "Ballistic only"
                                            })
                                        ]
                                    })
                                }),
                                d.jsx("tbody", {
                                    children: o.map((p)=>d.jsxs("tr", {
                                            className: p === u ? "selected-row" : "",
                                            children: [
                                                d.jsx("td", {
                                                    children: p
                                                }),
                                                d.jsx("td", {
                                                    children: Sb(e.pHitByRange[p], e.iterations)
                                                }),
                                                d.jsx("td", {
                                                    children: rm(e.pHitBallisticByRange[p])
                                                })
                                            ]
                                        }, p))
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "stats-text",
                    children: [
                        d.jsxs("h3", {
                            children: [
                                "Dispersion at ",
                                u,
                                " yards"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Computation Time:"
                                }),
                                " ",
                                (e.computationTime / 1e3).toFixed(2),
                                "s for",
                                " ",
                                e.iterations,
                                " shots"
                            ]
                        }),
                        e.rejectedDraws > 0 && d.jsxs("p", {
                            className: "warning",
                            children: [
                                e.rejectedDraws,
                                " drawn shots could not be solved and were redrawn. An uncertainty may be too wide for the inputs, or the furthest range may be near the bullet's reach."
                            ]
                        }),
                        d.jsx("h4", {
                            children: "External Ballistic Uncertainties:"
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Mean Impact X:"
                                }),
                                " ",
                                c.ballistic.mean.x.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Mean Impact Y:"
                                }),
                                " ",
                                c.ballistic.mean.y.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Std Dev X (horizontal):"
                                }),
                                " ",
                                c.ballistic.standardDeviation.x.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Std Dev Y (vertical):"
                                }),
                                " ",
                                c.ballistic.standardDeviation.y.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsx("h4", {
                            children: "Total Dispersion (Ballistic + Rifle Precision):"
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Mean Impact X:"
                                }),
                                " ",
                                c.total.mean.x.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Mean Impact Y:"
                                }),
                                " ",
                                c.total.mean.y.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Std Dev X (horizontal):"
                                }),
                                " ",
                                c.total.standardDeviation.x.toFixed(2),
                                " in"
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Std Dev Y (vertical):"
                                }),
                                " ",
                                c.total.standardDeviation.y.toFixed(2),
                                " in"
                            ]
                        })
                    ]
                }),
                d.jsx("div", {
                    className: "export-row",
                    children: d.jsx("button", {
                        type: "button",
                        className: "secondary",
                        onClick: h,
                        children: "Export CSV"
                    })
                })
            ]
        });
    }
    const Cn = (e)=>(e * 100).toFixed(1);
    function Cb(e) {
        return `${e.gain > 0 ? "+" : ""}${Cn(e.gain)} (${Cn(e.low)} to ${Cn(e.high)})`;
    }
    function Dh({ zone: e }) {
        return d.jsxs(d.Fragment, {
            children: [
                e.rangeText,
                e.pastTransonic && d.jsx("span", {
                    title: "Past the transonic start",
                    children: " †"
                }),
                e.intervalText && d.jsxs("span", {
                    className: "budget-interval",
                    children: [
                        " (",
                        e.intervalText,
                        ")"
                    ]
                })
            ]
        });
    }
    function jb() {
        const { budgetResult: e, budgetProgress: t, isBudgeting: n, monteCarloConfig: i } = pe();
        return d.jsx(Eb, {
            budgetResult: e,
            budgetProgress: t,
            isBudgeting: n,
            thresholds: i.zoneThresholds
        });
    }
    function Eb({ budgetResult: e, budgetProgress: t, isBudgeting: n, thresholds: i }) {
        const [s, r] = R.useState(null), [o, l] = R.useState(null), a = R.useMemo(()=>{
            if (!e) return 0;
            const m = s === null ? -1 : e.ranges.indexOf(s);
            return m >= 0 ? m : z0(e);
        }, [
            e,
            s
        ]), u = o !== null && i.includes(o) ? o : N0(i), c = R.useMemo(()=>e ? sg(e, a) : null, [
            e,
            a
        ]), h = R.useMemo(()=>e ? rg(e, u) : null, [
            e,
            u
        ]);
        if (n) return d.jsxs("div", {
            className: "error-budget",
            children: [
                d.jsx("h2", {
                    children: "Running Error Budget..."
                }),
                d.jsx("div", {
                    className: "progress-bar",
                    children: d.jsx("div", {
                        className: "progress-fill",
                        style: {
                            width: `${t?.percentage ?? 0}%`
                        }
                    })
                }),
                d.jsxs("p", {
                    children: [
                        t ? `${t.completed} of ${t.total} shots, each flown through 17 runs` : "Finding the range grid",
                        t?.extendedTo !== void 0 && ` · extended to ${t.extendedTo} yd`
                    ]
                })
            ]
        });
        if (!e || !c || !h) return null;
        const f = e.ranges[e.ranges.length - 1], p = h.baseline.pastTransonic || h.rows.some((m)=>m.without.pastTransonic), y = ()=>{
            const m = new Date().toISOString().split("T")[0];
            H0(e, i, `error-budget-${m}.csv`);
        };
        return d.jsxs("div", {
            className: "error-budget",
            children: [
                d.jsx("h2", {
                    children: "Error Budget"
                }),
                d.jsx("p", {
                    className: "form-note",
                    children: "Every shot is drawn once and scored 17 ways: with every source of error, with each one removed, and with each one alone. Gains do not add up, and a source can be masked by a larger one: removing it gains little until the larger one is dealt with."
                }),
                e.extension && d.jsx("p", {
                    className: "form-note",
                    children: Ru(e.extension, f, Math.min(...e.config.zoneThresholds))
                }),
                d.jsxs("div", {
                    className: "phit-table table-scroll",
                    children: [
                        d.jsx("h3", {
                            children: "At a range"
                        }),
                        d.jsxs("div", {
                            className: "range-picker",
                            children: [
                                d.jsx("label", {
                                    htmlFor: "budget-range",
                                    children: "Range"
                                }),
                                d.jsx("select", {
                                    id: "budget-range",
                                    value: c.range,
                                    onChange: (m)=>r(Number(m.target.value)),
                                    children: e.ranges.map((m)=>d.jsxs("option", {
                                            value: m,
                                            children: [
                                                m,
                                                " yd"
                                            ]
                                        }, m))
                                })
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                "At ",
                                c.range,
                                " yd, with every source: ",
                                d.jsxs("strong", {
                                    children: [
                                        "P(hit) ",
                                        Cn(c.pBaseline),
                                        "%"
                                    ]
                                }),
                                " (",
                                Cn(c.baselineInterval.low),
                                " to ",
                                Cn(c.baselineInterval.high),
                                "), spread",
                                " ",
                                c.baselineSpread.x.toFixed(1),
                                " in horizontal, ",
                                c.baselineSpread.y.toFixed(1),
                                " in vertical (1 σ)."
                            ]
                        }),
                        d.jsxs("table", {
                            children: [
                                d.jsx("thead", {
                                    children: d.jsxs("tr", {
                                        children: [
                                            d.jsx("th", {
                                                children: "Source"
                                            }),
                                            d.jsx("th", {
                                                children: "P(hit) without it"
                                            }),
                                            d.jsx("th", {
                                                children: "Gain, points (interval)"
                                            }),
                                            d.jsx("th", {
                                                children: "Alone: horizontal (in)"
                                            }),
                                            d.jsx("th", {
                                                children: "Alone: vertical (in)"
                                            })
                                        ]
                                    })
                                }),
                                d.jsx("tbody", {
                                    children: c.rows.map((m)=>d.jsxs("tr", {
                                            className: m.active ? "" : "budget-inactive",
                                            children: [
                                                d.jsx("td", {
                                                    title: m.source.detail,
                                                    children: m.source.label
                                                }),
                                                m.active ? d.jsxs(d.Fragment, {
                                                    children: [
                                                        d.jsxs("td", {
                                                            children: [
                                                                Cn(m.pWithout),
                                                                "%"
                                                            ]
                                                        }),
                                                        d.jsx("td", {
                                                            children: Cb(m.gain)
                                                        }),
                                                        d.jsx("td", {
                                                            children: m.spreadAlone.x.toFixed(1)
                                                        }),
                                                        d.jsx("td", {
                                                            children: m.spreadAlone.y.toFixed(1)
                                                        })
                                                    ]
                                                }) : d.jsx("td", {
                                                    colSpan: 4,
                                                    children: "not drawn: its uncertainty is 0"
                                                })
                                            ]
                                        }, m.source.id))
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "phit-table table-scroll",
                    children: [
                        d.jsx("h3", {
                            children: "At a hit probability"
                        }),
                        d.jsxs("div", {
                            className: "range-picker",
                            children: [
                                d.jsx("label", {
                                    htmlFor: "budget-threshold",
                                    children: "P(hit)"
                                }),
                                d.jsx("select", {
                                    id: "budget-threshold",
                                    value: u,
                                    onChange: (m)=>l(Number(m.target.value)),
                                    children: i.map((m)=>d.jsxs("option", {
                                            value: m,
                                            children: [
                                                m,
                                                "%"
                                            ]
                                        }, m))
                                })
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                u,
                                "%, with every source:",
                                " ",
                                d.jsx("strong", {
                                    children: d.jsx(Dh, {
                                        zone: h.baseline
                                    })
                                })
                            ]
                        }),
                        d.jsxs("table", {
                            children: [
                                d.jsx("thead", {
                                    children: d.jsxs("tr", {
                                        children: [
                                            d.jsx("th", {
                                                children: "Without"
                                            }),
                                            d.jsx("th", {
                                                children: "Range (interval)"
                                            }),
                                            d.jsx("th", {
                                                children: "Moved (yd)"
                                            })
                                        ]
                                    })
                                }),
                                d.jsx("tbody", {
                                    children: h.rows.map((m)=>d.jsxs("tr", {
                                            className: m.active ? "" : "budget-inactive",
                                            title: m.text,
                                            children: [
                                                d.jsx("td", {
                                                    title: m.source.detail,
                                                    children: m.source.label
                                                }),
                                                m.active ? d.jsxs(d.Fragment, {
                                                    children: [
                                                        d.jsx("td", {
                                                            children: d.jsx(Dh, {
                                                                zone: m.without
                                                            })
                                                        }),
                                                        d.jsx("td", {
                                                            children: m.moved === null ? "—" : `${m.moved > 0 ? "+" : ""}${m.moved.toFixed(0)}`
                                                        })
                                                    ]
                                                }) : d.jsx("td", {
                                                    colSpan: 2,
                                                    children: "not drawn: its uncertainty is 0"
                                                })
                                            ]
                                        }, m.source.id))
                                })
                            ]
                        }),
                        d.jsx("p", {
                            className: "form-note",
                            children: "Intervals are one standard error. A gain's interval comes from the shots that change between hit and miss when the source is removed, so it is narrower than the difference of two separate runs would be."
                        }),
                        p && e.transonicStart !== null && d.jsxs("p", {
                            className: "form-note",
                            children: [
                                "† Past ",
                                e.transonicStart.toFixed(0),
                                " yd the bullet as entered is below Mach 1.2, where the drag model is weakest."
                            ]
                        })
                    ]
                }),
                d.jsxs("div", {
                    className: "stats-text",
                    children: [
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Computation Time:"
                                }),
                                " ",
                                (e.computationTime / 1e3).toFixed(2),
                                "s for",
                                " ",
                                e.shots,
                                " shots in 17 runs · seed ",
                                e.seed
                            ]
                        }),
                        e.rejectedDraws > 0 && d.jsxs("p", {
                            className: "warning",
                            children: [
                                e.rejectedDraws,
                                " drawn shots could not be solved in every run and were redrawn, so the baseline here is not the normal run of this seed shot for shot."
                            ]
                        })
                    ]
                }),
                d.jsx("div", {
                    className: "export-row",
                    children: d.jsx("button", {
                        type: "button",
                        className: "secondary",
                        onClick: y,
                        children: "Export budget CSV"
                    })
                })
            ]
        });
    }
    function Mb() {
        return d.jsxs("div", {
            className: "information-content",
            children: [
                d.jsx("h2", {
                    children: "OpenWEZ - Ballistic Modeling Tool"
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Tool Overview"
                        }),
                        d.jsx("p", {
                            children: "OpenWEZ is a ballistic modeling tool that calculates projectile trajectories and estimates weapon employment zones through Monte Carlo simulation. The tool accounts for environmental conditions, projectile characteristics, and various sources of uncertainty."
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Solver"
                        }),
                        d.jsxs("p", {
                            children: [
                                "The solver integrates the point-mass equations of motion in SI with a fixed-step fourth-order Runge–Kutta: drag from the standard G1 or G7 drag functions through the ballistic coefficient, gravity, and the Coriolis acceleration, in a frame aligned with the line of sight, with the ICAO moist-air atmosphere and its lapse along the shot. The zero is found by solving the launch angles. Gyroscopic stability (Miller) drives the two published empirical corrections, spin drift and aerodynamic jump (Litz). Every hold is read from that integration; the Monte Carlo samples it directly. Derivations and sources are in",
                                d.jsx("code", {
                                    children: "docs/equations.md"
                                }),
                                "."
                            ]
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section disclaimer",
                    children: [
                        d.jsx("h3", {
                            children: "⚠️ Disclaimer"
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "This tool is provided for educational and informational purposes only."
                                }),
                                " OpenWEZ is experimental software developed for learning ballistics modeling techniques and should not be used as the sole basis for critical shooting applications."
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "No Warranty:"
                                }),
                                " The developers make no guarantees regarding the accuracy, reliability, or correctness of the ballistic calculations or simulation results. Output values may contain errors or deviate from real-world performance due to model simplifications, numerical approximations, or implementation limitations."
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Validation Required:"
                                }),
                                " Users are strongly encouraged to validate all outputs against established commercial ballistic software (such as Applied Ballistics, Strelok Pro, or JBM Ballistics) and real-world field testing. Do not rely on OpenWEZ predictions for hunting, competition, or tactical applications without independent verification."
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "User Responsibility:"
                                }),
                                " Safe firearm handling, proper ballistic data collection, and verification of trajectory predictions are the sole responsibility of the user. Always follow established safety protocols and use multiple sources of data for important applications."
                            ]
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Using the Tool"
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Trajectory Calculator:"
                                }),
                                ' Computes a single trajectory based on your inputs. Enter projectile characteristics (weight, ballistic coefficient, muzzle velocity), environmental conditions (temperature, pressure, wind), and rifle settings (zero range, sight height). Click "Calculate Trajectory" to see the ballistic path.'
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Trajectory Comparison:"
                                }),
                                " Compare up to 4 different loads side-by-side using the same environmental conditions and rifle settings. This tool helps you visualize how different bullet weights, velocities, and ballistic coefficients affect trajectory, drift, velocity retention, and energy delivery at various ranges."
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Monte Carlo Simulation:"
                                }),
                                ' Runs multiple trajectory simulations with random variations in wind, velocity, drag, range, cant and atmosphere to estimate hit probability on a target. Configure the stop rule, uncertainties, target shape (rectangle, circle, vitals ellipse or a body-and-head silhouette, with presets) and rifle precision (Mean Radius), then click "Run Monte Carlo" to see probabilistic results. The results open with the range for each hit probability you list (95, 75, 50 and 25 % unless you change them): the range at which the hit probability first falls below that figure, with the interval one standard error of the run puts on it. If the lowest probability is not reached by the maximum range, the run repeats on a longer range grid with the same seed until it is, unless you switch that off, and says where it stopped; this can take several times as long as the entered range would. Ranges marked † are past the point where the bullet falls to Mach 1.2, where the drag model is weakest.'
                            ]
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Error Budget"
                        }),
                        d.jsx("p", {
                            children: '"Error Budget" on the Monte Carlo tab shows what each source of error costs. The uncertainties are grouped into eight sources: muzzle velocity, drag, wind (speed and direction), range, air (temperature, pressure, humidity), angles (inclination, azimuth, latitude), cant and rifle dispersion. Every shot is drawn once and scored 17 ways: with every source, with each source removed, and with each source alone. Because all 17 see the same shots, a small difference between them is the source and not chance.'
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "At a range"
                                }),
                                " you choose, the table gives the hit probability without each source, the gain in percentage points over having them all, and the horizontal and vertical spread the source causes by itself. ",
                                d.jsx("strong", {
                                    children: "At a hit probability"
                                }),
                                " you choose, it gives the range to which you would keep that probability without each source. The first opens on the range nearest 50 %, where the sources matter most; the second on 75 %."
                            ]
                        }),
                        d.jsx("p", {
                            children: "Gains do not add up. Hit probability is not proportional to spread, so removing two sources gains something other than the sum of removing each, and a small source beside a large one shows almost no gain until the large one is dealt with: look at its spread alone as well. The budget uses a fixed shot count (5000 unless you change it) and the seed, target and ranges of the normal run, and takes roughly 30 times as long as that run. It is cleared when you change the profile or the simulation settings."
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Truing"
                        }),
                        d.jsxs("p", {
                            children: [
                                "The Truing section fits the profile to what you actually shot. Enter the range and the drop you observed there (in the table's unit, negative below the line of sight). While the bullet is supersonic at that range (Mach above 1.2) fit the ",
                                d.jsx("strong", {
                                    children: "muzzle velocity"
                                }),
                                "; at transonic and subsonic ranges, after the velocity is trued, fit the ",
                                d.jsx("strong", {
                                    children: "drag factor"
                                }),
                                ', a multiplier on the drag curve. The panel previews the fitted value and the trued drop; Apply writes it into the profile. A trued drag factor shows in the profile summary as "DF".'
                            ]
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Wind Convention"
                        }),
                        d.jsx("p", {
                            children: "Wind direction is specified using the following convention:"
                        }),
                        d.jsxs("ul", {
                            children: [
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "0 degrees"
                                        }),
                                        " = Headwind (blowing from the target toward the shooter)"
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "90 degrees"
                                        }),
                                        " = Right-to-left crosswind"
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "180 degrees"
                                        }),
                                        " = Tailwind (blowing from the shooter toward the target)"
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "270 degrees"
                                        }),
                                        " = Left-to-right crosswind"
                                    ]
                                })
                            ]
                        }),
                        d.jsx("p", {
                            children: "The wind is one constant value over the whole path. Real wind varies along it, and wind near the rifle moves the bullet more than the same wind near the target: 10 mph over the near half of 1000 yd drifts a 175 gr .308 about 66 in, over the far half about 39 in. Enter an average of the wind along the path that leans toward the wind at your end."
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Cant"
                        }),
                        d.jsx("p", {
                            children: "Cant is the rifle rolled about the line of sight, so the scope's vertical is no longer plumb. The Monte Carlo draws a cant angle for each shot and models a rifle that was zeroed level and is then rolled by that angle: a rifle tipped 1° to the right lands about 7.5 in right at 1000 yd for a 175 gr .308 with a 100 yd zero. The height changes far less, a quarter of an inch or under there, and can go either way: the roll costs a little elevation, and a hold for spin drift turns into a little more or less. The preset values (0.5°, 1° and 2° for high, medium and low confidence) are estimates; a bubble level justifies a smaller one. The trajectory table assumes a level rifle."
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Default Parameters"
                        }),
                        d.jsxs("ul", {
                            children: [
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Sight Height (Height Over Bore):"
                                        }),
                                        " Default is 1.5 inches. This represents the vertical distance from the center of the bore to the center of the scope or sights. Adjust this value if your rifle has a different configuration (higher scope mounts, offset iron sights, or chassis systems with raised optics)."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Bullet Length and Twist Rate:"
                                        }),
                                        " Together with diameter and weight they set the gyroscopic stability factor, which drives spin drift and aerodynamic jump. Defaults are a 1.20 in bullet from a 1:12 right-hand twist; enter a negative twist for a left-hand barrel."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Relative Humidity:"
                                        }),
                                        " Default 50%. It lowers air density a little (under 2% between 0% and 100% at moderate temperatures) and raises the speed of sound (up to about 1% in hot, humid air), which matters most near the speed of sound."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "BC Reference Atmosphere:"
                                        }),
                                        " A published BC is reduced to a standard sea-level atmosphere. Most current data, including Applied Ballistics and Berger, uses ICAO. Older tables and some makers use Army Standard Metro; choose it and the BC is multiplied by 0.982. Check the maker's own statement rather than assuming."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Stability (Sg):"
                                        }),
                                        " Shown above the trajectory table. Below 1.5 the bullet is marginally stable and its effective BC falls by about 3% for every 0.1 of Sg (Litz). The app warns and gives the estimate; it does not change the BC you entered."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Pressure Type:"
                                        }),
                                        " A ",
                                        d.jsx("em", {
                                            children: "station"
                                        }),
                                        " (absolute) reading, as a Kestrel or the Applied Ballistics app shows, is used directly and altitude is ignored. A ",
                                        d.jsx("em", {
                                            children: "sea-level corrected"
                                        }),
                                        " reading, as weather reports give, is reduced to station pressure at the altitude you enter. Mixing the two (a station reading plus an altitude) double-counts."
                                    ]
                                }),
                                d.jsxs("li", {
                                    children: [
                                        d.jsx("strong", {
                                            children: "Latitude, Azimuth, Inclination:"
                                        }),
                                        " Latitude and azimuth switch on the Coriolis correction (0 latitude = off). A latitude also sets gravity, which is 0.5% stronger at the poles than at the equator; with 0 the standard value is used. Inclination is the line-of-sight angle, uphill positive."
                                    ]
                                })
                            ]
                        })
                    ]
                }),
                d.jsxs("section", {
                    className: "info-section",
                    children: [
                        d.jsx("h3", {
                            children: "Rifle Precision: Mean Radius (MR)"
                        }),
                        d.jsx("p", {
                            children: "Mean Radius (MR) is a measure of rifle/ammunition precision that represents the average distance of shot impacts from the group center. Unlike other metrics (like group size or MOA), MR provides a more robust statistical measure of dispersion that is less sensitive to outliers and works well for modeling random shot placement in Monte Carlo simulations."
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Obtaining MR:"
                                }),
                                " Ideally, Mean Radius should be determined from actual shooting tests with your specific rifle and ammunition. Calculate it by measuring the distance of each shot from the group center and taking the average of those distances."
                            ]
                        }),
                        d.jsxs("p", {
                            children: [
                                d.jsx("strong", {
                                    children: "Approximate Conversion:"
                                }),
                                " If you only have Extreme Spread (ES), the widest centre-to-centre distance in a group, the factor depends on how many shots were in the group, because a larger group has had more chances to throw a wide shot:"
                            ]
                        }),
                        d.jsxs("div", {
                            className: "conversion-formula",
                            children: [
                                d.jsx("strong", {
                                    children: "3 shots: MR ≈ ES × 0.52"
                                }),
                                d.jsx("br", {}),
                                d.jsx("strong", {
                                    children: "5 shots: MR ≈ ES × 0.41"
                                }),
                                d.jsx("br", {}),
                                d.jsx("strong", {
                                    children: "10 shots: MR ≈ ES × 0.33"
                                }),
                                d.jsx("br", {}),
                                d.jsx("strong", {
                                    children: "20 shots: MR ≈ ES × 0.28"
                                })
                            ]
                        }),
                        d.jsx("p", {
                            className: "note",
                            children: "Note: These are averages for normally distributed shots, and one small group is a poor sample: the extreme spread of a single 3- or 5-shot group can easily be a third above or below its average. Measure several groups, or better, measure the mean radius directly."
                        })
                    ]
                })
            ]
        });
    }
    function Rh(e, t) {
        for(let n = 1; n < e.length; n++)if (e[n].mach < t) return e[n - 1].mach >= t ? e[n - 1].range : null;
        return null;
    }
    It.register(Gu, Vo, Ao, An, Xu, Ho, $o);
    const Tb = [
        {
            label: "Load 1",
            bulletWeight: 168,
            bulletLength: 1.215,
            muzzleVelocity: 2800,
            bc: .243,
            dragModel: "G7",
            enabled: !0
        },
        {
            label: "Load 2",
            bulletWeight: 175,
            bulletLength: 1.24,
            muzzleVelocity: 2650,
            bc: .262,
            dragModel: "G7",
            enabled: !1
        },
        {
            label: "Load 3",
            bulletWeight: 155,
            bulletLength: 1.13,
            muzzleVelocity: 2950,
            bc: .23,
            dragModel: "G7",
            enabled: !1
        },
        {
            label: "Load 4",
            bulletWeight: 150,
            bulletLength: 1.1,
            muzzleVelocity: 3e3,
            bc: .225,
            dragModel: "G7",
            enabled: !1
        }
    ], gr = [
        {
            border: "rgb(255, 99, 132)",
            bg: "rgba(255, 99, 132, 0.5)"
        },
        {
            border: "rgb(53, 162, 235)",
            bg: "rgba(53, 162, 235, 0.5)"
        },
        {
            border: "rgb(75, 192, 75)",
            bg: "rgba(75, 192, 75, 0.5)"
        },
        {
            border: "rgb(255, 159, 64)",
            bg: "rgba(255, 159, 64, 0.5)"
        }
    ];
    function Pb() {
        const { ballisticInputs: e, maxRange: t, rangeStep: n, setError: i, error: s } = pe(), [r, o] = R.useState(Tb), [l, a] = R.useState([]), [u, c] = R.useState(!1), [h, f] = R.useState("drop"), p = (x, b)=>{
            o((w)=>{
                const S = [
                    ...w
                ];
                return S[x] = {
                    ...S[x],
                    ...b
                }, S;
            });
        }, y = async ()=>{
            c(!0), i(null), await new Promise((x)=>setTimeout(x, 0));
            try {
                const x = r.filter((w)=>w.enabled);
                if (x.length === 0) {
                    i("Please enable at least one load to compare"), c(!1);
                    return;
                }
                const b = await Promise.all(x.map(async (w)=>{
                    const S = {
                        ...e,
                        bulletWeight: w.bulletWeight,
                        bulletLength: w.bulletLength,
                        muzzleVelocity: w.muzzleVelocity,
                        dragFactor: 1,
                        bc: {
                            value: w.bc,
                            dragModel: w.dragModel
                        }
                    }, k = await _0(S, t, n);
                    return {
                        label: w.label,
                        data: k
                    };
                }));
                a(b);
            } catch (x) {
                i(x instanceof Error ? x.message : "Comparison failed");
            } finally{
                c(!1);
            }
        }, m = ()=>{
            const x = new Date().toISOString().split("T")[0];
            W0(l, `trajectory-comparison-${x}.csv`);
        }, _ = {
            labels: l[0]?.data.map((x)=>x.range.toFixed(0)) || [],
            datasets: l.map((x, b)=>{
                let w;
                switch(h){
                    case "drop":
                        w = x.data.map((S)=>S.drop);
                        break;
                    case "drift":
                        w = x.data.map((S)=>S.drift);
                        break;
                    case "velocity":
                        w = x.data.map((S)=>S.velocity);
                        break;
                    case "energy":
                        w = x.data.map((S)=>S.energy);
                        break;
                    default:
                        w = x.data.map((S)=>S.drop);
                }
                return {
                    label: x.label,
                    data: w,
                    borderColor: gr[b % gr.length].border,
                    backgroundColor: gr[b % gr.length].bg,
                    borderWidth: 2,
                    pointRadius: 0
                };
            })
        }, v = ()=>{
            switch(h){
                case "drop":
                    return "Drop (inches)";
                case "drift":
                    return "Drift (inches)";
                case "velocity":
                    return "Velocity (fps)";
                case "energy":
                    return "Energy (ft-lbs)";
            }
        }, g = {
            responsive: !0,
            maintainAspectRatio: !1,
            interaction: {
                mode: "index",
                intersect: !1
            },
            plugins: {
                legend: {
                    position: "top"
                },
                title: {
                    display: !0,
                    text: `Load Comparison - ${h.charAt(0).toUpperCase() + h.slice(1)}`
                }
            },
            scales: {
                y: {
                    type: "linear",
                    display: !0,
                    position: "left",
                    title: {
                        display: !0,
                        text: v()
                    }
                },
                x: {
                    title: {
                        display: !0,
                        text: "Range (yards)"
                    }
                }
            }
        };
        return d.jsxs("div", {
            className: "trajectory-comparison",
            children: [
                d.jsxs("div", {
                    className: "comparison-controls",
                    children: [
                        d.jsx("h2", {
                            children: "Load Configurations"
                        }),
                        d.jsx("p", {
                            className: "info-text",
                            children: "Configure up to 4 different loads to compare. Environmental conditions and zero range are shared from the main inputs."
                        }),
                        d.jsx("div", {
                            className: "loads-grid",
                            children: r.map((x, b)=>d.jsxs("div", {
                                    className: `load-config ${x.enabled ? "enabled" : "disabled"}`,
                                    children: [
                                        d.jsxs("div", {
                                            className: "load-header",
                                            children: [
                                                d.jsx("input", {
                                                    type: "checkbox",
                                                    checked: x.enabled,
                                                    onChange: (w)=>p(b, {
                                                            enabled: w.target.checked
                                                        }),
                                                    id: `load-${b}-enabled`
                                                }),
                                                d.jsx("input", {
                                                    type: "text",
                                                    className: "load-label",
                                                    value: x.label,
                                                    onChange: (w)=>p(b, {
                                                            label: w.target.value
                                                        }),
                                                    placeholder: `Load ${b + 1}`
                                                })
                                            ]
                                        }),
                                        x.enabled && d.jsxs("div", {
                                            className: "load-inputs",
                                            children: [
                                                d.jsxs("div", {
                                                    className: "form-group",
                                                    children: [
                                                        d.jsx("label", {
                                                            children: "Bullet Weight (grains)"
                                                        }),
                                                        d.jsx("input", {
                                                            type: "number",
                                                            value: x.bulletWeight,
                                                            onChange: (w)=>{
                                                                const S = w.target.value;
                                                                p(b, {
                                                                    bulletWeight: S === "" ? 0 : Number(S)
                                                                });
                                                            },
                                                            onFocus: (w)=>w.target.select(),
                                                            onBlur: (w)=>{
                                                                (w.target.value === "" || isNaN(Number(w.target.value))) && p(b, {
                                                                    bulletWeight: 168
                                                                });
                                                            }
                                                        })
                                                    ]
                                                }),
                                                d.jsxs("div", {
                                                    className: "form-group",
                                                    children: [
                                                        d.jsx("label", {
                                                            children: "Bullet Length (in)"
                                                        }),
                                                        d.jsx("input", {
                                                            type: "number",
                                                            step: "0.001",
                                                            value: x.bulletLength,
                                                            onChange: (w)=>{
                                                                const S = w.target.value;
                                                                p(b, {
                                                                    bulletLength: S === "" ? 0 : Number(S)
                                                                });
                                                            },
                                                            onFocus: (w)=>w.target.select(),
                                                            onBlur: (w)=>{
                                                                (w.target.value === "" || isNaN(Number(w.target.value))) && p(b, {
                                                                    bulletLength: 1.2
                                                                });
                                                            }
                                                        })
                                                    ]
                                                }),
                                                d.jsxs("div", {
                                                    className: "form-group",
                                                    children: [
                                                        d.jsx("label", {
                                                            children: "Muzzle Velocity (fps)"
                                                        }),
                                                        d.jsx("input", {
                                                            type: "number",
                                                            value: x.muzzleVelocity,
                                                            onChange: (w)=>{
                                                                const S = w.target.value;
                                                                p(b, {
                                                                    muzzleVelocity: S === "" ? 0 : Number(S)
                                                                });
                                                            },
                                                            onFocus: (w)=>w.target.select(),
                                                            onBlur: (w)=>{
                                                                (w.target.value === "" || isNaN(Number(w.target.value))) && p(b, {
                                                                    muzzleVelocity: 2800
                                                                });
                                                            }
                                                        })
                                                    ]
                                                }),
                                                d.jsxs("div", {
                                                    className: "form-group",
                                                    children: [
                                                        d.jsx("label", {
                                                            children: "Drag Model"
                                                        }),
                                                        d.jsxs("select", {
                                                            value: x.dragModel,
                                                            onChange: (w)=>p(b, {
                                                                    dragModel: w.target.value
                                                                }),
                                                            children: [
                                                                d.jsx("option", {
                                                                    value: "G1",
                                                                    children: "G1 (Standard)"
                                                                }),
                                                                d.jsx("option", {
                                                                    value: "G7",
                                                                    children: "G7 (Boat Tail)"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                d.jsxs("div", {
                                                    className: "form-group",
                                                    children: [
                                                        d.jsxs("label", {
                                                            children: [
                                                                "BC (",
                                                                x.dragModel,
                                                                ")"
                                                            ]
                                                        }),
                                                        d.jsx("input", {
                                                            type: "number",
                                                            step: "0.001",
                                                            value: x.bc,
                                                            onChange: (w)=>{
                                                                const S = w.target.value;
                                                                p(b, {
                                                                    bc: S === "" ? 0 : Number(S)
                                                                });
                                                            },
                                                            onFocus: (w)=>w.target.select(),
                                                            onBlur: (w)=>{
                                                                (w.target.value === "" || isNaN(Number(w.target.value))) && p(b, {
                                                                    bc: .243
                                                                });
                                                            }
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, b))
                        }),
                        d.jsxs("div", {
                            className: "shared-params",
                            children: [
                                d.jsx("h3", {
                                    children: "Shared Parameters"
                                }),
                                d.jsxs("p", {
                                    children: [
                                        "Diameter: ",
                                        e.bulletDiameter,
                                        '" | Twist: 1:',
                                        e.twistRate,
                                        '" | Zero Range: ',
                                        e.zeroRange,
                                        " yards | Sight Height: ",
                                        e.sightHeight,
                                        '" | Wind: ',
                                        e.environment.windSpeed,
                                        " mph @ ",
                                        e.environment.windDirection,
                                        "° | Max Range: ",
                                        t,
                                        " yards | Step: ",
                                        n,
                                        " yards"
                                    ]
                                }),
                                d.jsx("p", {
                                    className: "note",
                                    children: "Modify these in the Trajectory Calculator tab. Each load is compared with a drag factor of 1 and its BC read against the ICAO atmosphere."
                                })
                            ]
                        }),
                        d.jsx("button", {
                            onClick: y,
                            disabled: u,
                            children: u ? "Computing..." : "Compare Trajectories"
                        }),
                        s && d.jsx("p", {
                            className: "form-note warning",
                            role: "alert",
                            children: s
                        })
                    ]
                }),
                l.length > 0 && d.jsxs("div", {
                    className: "comparison-results",
                    children: [
                        d.jsxs("div", {
                            className: "metric-selector",
                            children: [
                                d.jsx("button", {
                                    className: h === "drop" ? "active" : "",
                                    onClick: ()=>f("drop"),
                                    children: "Drop"
                                }),
                                d.jsx("button", {
                                    className: h === "drift" ? "active" : "",
                                    onClick: ()=>f("drift"),
                                    children: "Drift"
                                }),
                                d.jsx("button", {
                                    className: h === "velocity" ? "active" : "",
                                    onClick: ()=>f("velocity"),
                                    children: "Velocity"
                                }),
                                d.jsx("button", {
                                    className: h === "energy" ? "active" : "",
                                    onClick: ()=>f("energy"),
                                    children: "Energy"
                                })
                            ]
                        }),
                        d.jsx("div", {
                            className: "chart-container",
                            children: d.jsx(Qu, {
                                options: g,
                                data: _
                            }, h)
                        }),
                        d.jsxs("div", {
                            className: "comparison-table table-scroll",
                            children: [
                                d.jsx("h3", {
                                    children: "Detailed Comparison"
                                }),
                                d.jsx("div", {
                                    className: "table-wrapper",
                                    children: d.jsxs("table", {
                                        children: [
                                            d.jsxs("thead", {
                                                children: [
                                                    d.jsxs("tr", {
                                                        children: [
                                                            d.jsx("th", {
                                                                children: "Range (yd)"
                                                            }),
                                                            l.map((x, b)=>d.jsx("th", {
                                                                    colSpan: 4,
                                                                    className: "load-start",
                                                                    children: x.label
                                                                }, b))
                                                        ]
                                                    }),
                                                    d.jsxs("tr", {
                                                        children: [
                                                            d.jsx("th", {}),
                                                            l.map((x, b)=>d.jsxs(zr.Fragment, {
                                                                    children: [
                                                                        d.jsx("th", {
                                                                            children: "Drop"
                                                                        }),
                                                                        d.jsx("th", {
                                                                            children: "Drift"
                                                                        }),
                                                                        d.jsx("th", {
                                                                            children: "Vel"
                                                                        }),
                                                                        d.jsx("th", {
                                                                            className: "load-end",
                                                                            children: "Energy"
                                                                        })
                                                                    ]
                                                                }, `${x.label}-header-${b}`))
                                                        ]
                                                    })
                                                ]
                                            }),
                                            d.jsx("tbody", {
                                                children: (()=>{
                                                    const x = l.map((b)=>({
                                                            lastTransonic: Rh(b.data, 1.2),
                                                            lastSubsonic: Rh(b.data, 1)
                                                        }));
                                                    return l[0]?.data.map((b, w)=>{
                                                        const S = l[0].data[w].range;
                                                        return d.jsxs("tr", {
                                                            children: [
                                                                d.jsx("td", {
                                                                    style: {
                                                                        fontWeight: 600
                                                                    },
                                                                    children: S.toFixed(0)
                                                                }),
                                                                l.map((k, C)=>{
                                                                    const E = k.data?.[w];
                                                                    if (!E) return null;
                                                                    const M = x[C];
                                                                    let D = "";
                                                                    return S === M.lastTransonic ? D = "transonic-cell" : S === M.lastSubsonic && (D = "subsonic-cell"), d.jsxs(zr.Fragment, {
                                                                        children: [
                                                                            d.jsxs("td", {
                                                                                children: [
                                                                                    E.drop.toFixed(1),
                                                                                    '"'
                                                                                ]
                                                                            }),
                                                                            d.jsxs("td", {
                                                                                children: [
                                                                                    E.drift.toFixed(1),
                                                                                    '"'
                                                                                ]
                                                                            }),
                                                                            d.jsx("td", {
                                                                                className: D,
                                                                                children: E.velocity.toFixed(0)
                                                                            }),
                                                                            d.jsx("td", {
                                                                                className: "load-end",
                                                                                children: E.energy.toFixed(0)
                                                                            })
                                                                        ]
                                                                    }, `${k.label}-${w}-${C}`);
                                                                })
                                                            ]
                                                        }, w);
                                                    });
                                                })()
                                            })
                                        ]
                                    })
                                })
                            ]
                        }),
                        d.jsx("div", {
                            className: "export-row",
                            children: d.jsx("button", {
                                type: "button",
                                className: "secondary",
                                onClick: m,
                                children: "Export CSV"
                            })
                        })
                    ]
                })
            ]
        });
    }
    function Db({ onEdit: e }) {
        const { ballisticInputs: t } = pe(), n = t.environment, i = n.windSpeed > 0 ? `${n.windSpeed} mph @ ${n.windDirection}°` : "no wind";
        return d.jsxs("div", {
            className: "profile-summary",
            children: [
                d.jsxs("div", {
                    children: [
                        d.jsxs("strong", {
                            children: [
                                t.bulletWeight,
                                " gr ",
                                t.bulletDiameter,
                                " in ",
                                t.bc.dragModel,
                                " ",
                                t.bc.value
                            ]
                        }),
                        d.jsxs("span", {
                            children: [
                                t.muzzleVelocity.toFixed(0),
                                " fps · 1:",
                                Math.abs(t.twistRate),
                                " ",
                                t.twistRate < 0 ? "L" : "R",
                                " · zero ",
                                t.zeroRange,
                                " yd · SH ",
                                t.sightHeight,
                                " in",
                                t.dragFactor !== 1 ? ` · DF ${t.dragFactor.toFixed(3)}` : ""
                            ]
                        }),
                        d.jsxs("span", {
                            children: [
                                n.temperature,
                                " °F · ",
                                n.pressure,
                                " inHg (",
                                n.pressureType === "station" ? "station" : "sea level",
                                ") ·",
                                " ",
                                n.humidity,
                                " % RH · ",
                                i
                            ]
                        })
                    ]
                }),
                d.jsx("button", {
                    type: "button",
                    className: "link-button",
                    onClick: e,
                    children: "Edit"
                })
            ]
        });
    }
    let xn = null;
    function om() {
        xn || (xn = new Worker(new URL("/OpenWEZ/assets/monte-carlo.worker-YopMH5_y.js", import.meta.url), {
            type: "module"
        }));
    }
    function lm(e, t, n, i, s) {
        return xn || om(), new Promise((r, o)=>{
            if (!xn) {
                o(new Error("Worker not initialized"));
                return;
            }
            xn.onmessage = (l)=>{
                const a = l.data;
                a.type === "PROGRESS_UPDATE" ? s.onProgress?.(a.payload) : a.type === "SIMULATION_ERROR" ? (s.onError?.(a.payload), o(new Error(a.payload))) : a.type === t && r(a.payload);
            }, xn.onerror = (l)=>{
                const a = "Worker error: " + l.message;
                s.onError?.(a), o(new Error(a));
            }, xn.postMessage({
                type: e,
                payload: {
                    baseInputs: n,
                    config: i
                }
            });
        });
    }
    function Rb(e, t, n = {}) {
        return lm("RUN_SIMULATION", "SIMULATION_COMPLETE", e, t, n);
    }
    function zb(e, t, n = {}) {
        return lm("RUN_BUDGET", "BUDGET_COMPLETE", e, t, n);
    }
    const Dl = [
        "system",
        "light",
        "dark"
    ], mr = {
        system: "Auto",
        light: "Light",
        dark: "Dark"
    }, Ob = {
        system: "◐",
        light: "☀",
        dark: "☾"
    };
    function Nb() {
        const e = pe((i)=>i.theme), t = pe((i)=>i.setTheme), n = Dl[(Dl.indexOf(e) + 1) % Dl.length];
        return d.jsxs("button", {
            type: "button",
            className: "theme-toggle",
            onClick: ()=>t(n),
            "aria-label": `Theme: ${mr[e]}. Switch to ${mr[n]}`,
            title: `Theme: ${mr[e]}`,
            children: [
                d.jsx("span", {
                    "aria-hidden": "true",
                    children: Ob[e]
                }),
                " ",
                mr[e]
            ]
        });
    }
    It.register(Gu, Vo, Ao, An, Xu, Ho, $o);
    function Lb({ trajectory: e }) {
        const t = R.useMemo(()=>{
            const r = e.map((u)=>u.range.toFixed(0)), o = e.map((u)=>u.drop), l = e.map((u)=>u.drift), a = e.map((u)=>u.velocity);
            return {
                labels: r,
                datasets: [
                    {
                        label: "Bullet Drop (inches)",
                        data: o,
                        borderColor: "rgb(255, 99, 132)",
                        backgroundColor: "rgba(255, 99, 132, 0.5)",
                        yAxisID: "y"
                    },
                    {
                        label: "Wind Drift (inches)",
                        data: l,
                        borderColor: "rgb(75, 192, 192)",
                        backgroundColor: "rgba(75, 192, 192, 0.5)",
                        yAxisID: "y"
                    },
                    {
                        label: "Velocity (fps)",
                        data: a,
                        borderColor: "rgb(53, 162, 235)",
                        backgroundColor: "rgba(53, 162, 235, 0.5)",
                        yAxisID: "y1"
                    }
                ]
            };
        }, [
            e
        ]), n = pe((r)=>r.resolvedTheme), i = R.useMemo(()=>Uo(n), [
            n
        ]), s = {
            color: i.text,
            borderColor: i.grid,
            responsive: !0,
            interaction: {
                mode: "index",
                intersect: !1
            },
            plugins: {
                legend: {
                    position: "top"
                },
                title: {
                    display: !0,
                    text: "Ballistic Trajectory"
                }
            },
            scales: {
                y: {
                    type: "linear",
                    display: !0,
                    position: "left",
                    title: {
                        display: !0,
                        text: "Drop / Drift (inches)"
                    }
                },
                y1: {
                    type: "linear",
                    display: !0,
                    position: "right",
                    title: {
                        display: !0,
                        text: "Velocity (fps)"
                    },
                    grid: {
                        drawOnChartArea: !1
                    }
                }
            }
        };
        return d.jsx(Qu, {
            options: s,
            data: t
        });
    }
    const zh = 1e3;
    function Ib() {
        const [e, t] = R.useState(!1), [n, i] = R.useState(null), [s, r] = R.useState("trajectory"), o = R.useRef(null), l = R.useRef(null);
        gb();
        const a = (N = o)=>{
            window.matchMedia("(max-width: 768px)").matches && N.current?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, { ballisticInputs: u, trajectory: c, setTrajectory: h, setComputing: f, setError: p, isComputing: y, maxRange: m, rangeStep: _, monteCarloConfig: v, setSimulationResult: g, setSimulationProgress: x, setSimulating: b, isSimulating: w, setBudgetResult: S, setBudgetProgress: k, setBudgeting: C, isBudgeting: E, error: M } = pe(), D = (N)=>{
            p(null), r(N);
        }, L = M && d.jsx("p", {
            className: "form-note warning",
            role: "alert",
            children: M
        });
        R.useEffect(()=>{
            tg().then(()=>t(!0)).catch((N)=>i(N instanceof Error ? N.message : String(N))), om();
        }, []);
        const ie = async ()=>{
            if (!e) {
                p("WASM engine not ready");
                return;
            }
            if (!(_ > 0) || m / _ > zh) {
                p(`Step is too small for this range: the table is limited to ${zh} rows.`);
                return;
            }
            f(!0), p(null);
            try {
                const N = await ng(u, m, _);
                h(N.points, N.bands, N.stability), a();
            } catch (N) {
                p(N instanceof Error ? N.message : "Calculation failed");
            } finally{
                f(!1);
            }
        }, Ce = async ()=>{
            if (!e) {
                p("WASM engine not ready");
                return;
            }
            b(!0), p(null), x(null);
            try {
                const N = await Rb(u, v, {
                    onProgress: (T)=>x(T)
                });
                g(N), a();
            } catch (N) {
                p(N instanceof Error ? N.message : "Simulation failed");
            } finally{
                b(!1), x(null);
            }
        }, X = async ()=>{
            if (!e) {
                p("WASM engine not ready");
                return;
            }
            C(!0), p(null), k(null), a(l);
            try {
                const N = await zb(u, v, {
                    onProgress: (T)=>k(T)
                });
                S(N), a(l);
            } catch (N) {
                p(N instanceof Error ? N.message : "Error budget failed");
            } finally{
                C(!1), k(null);
            }
        }, q = w || E;
        return d.jsxs("div", {
            className: "app",
            children: [
                d.jsxs("header", {
                    children: [
                        d.jsx(Nb, {}),
                        d.jsx("h1", {
                            children: "OpenWEZ"
                        }),
                        d.jsx("p", {
                            children: "Weapon Employment Zone Ballistic Modeling"
                        }),
                        !e && !n && d.jsx("p", {
                            className: "warning",
                            children: "Loading ballistic engine..."
                        }),
                        n && d.jsxs("p", {
                            className: "warning",
                            role: "alert",
                            children: [
                                "The ballistic engine failed to load: ",
                                n,
                                ". Reload the page to try again."
                            ]
                        })
                    ]
                }),
                d.jsxs("nav", {
                    className: "tabs",
                    "aria-label": "Sections",
                    children: [
                        d.jsx("button", {
                            className: s === "trajectory" ? "active" : "",
                            onClick: ()=>D("trajectory"),
                            children: "Trajectory"
                        }),
                        d.jsx("button", {
                            className: s === "comparison" ? "active" : "",
                            onClick: ()=>D("comparison"),
                            children: "Compare Loads"
                        }),
                        d.jsx("button", {
                            className: s === "monte-carlo" ? "active" : "",
                            onClick: ()=>D("monte-carlo"),
                            children: "Monte Carlo"
                        }),
                        d.jsx("button", {
                            className: s === "information" ? "active" : "",
                            onClick: ()=>D("information"),
                            children: "Info"
                        })
                    ]
                }),
                d.jsx("main", {
                    children: s === "trajectory" ? d.jsxs(d.Fragment, {
                        children: [
                            d.jsxs("div", {
                                className: "controls",
                                children: [
                                    d.jsx(P0, {}),
                                    L,
                                    d.jsx("div", {
                                        className: "action-bar",
                                        children: d.jsx("button", {
                                            onClick: ie,
                                            disabled: y || !e,
                                            children: y ? "Computing..." : "Calculate Trajectory"
                                        })
                                    })
                                ]
                            }),
                            d.jsxs("div", {
                                className: "results",
                                ref: o,
                                children: [
                                    c && c.length > 0 && d.jsxs(d.Fragment, {
                                        children: [
                                            d.jsx(Lb, {
                                                trajectory: c
                                            }),
                                            d.jsx(G0, {})
                                        ]
                                    }),
                                    !c && d.jsx("p", {
                                        children: 'No trajectory data. Click "Calculate" to compute.'
                                    })
                                ]
                            })
                        ]
                    }) : s === "comparison" ? d.jsx("div", {
                        className: "comparison-tab",
                        children: d.jsx(Pb, {})
                    }) : s === "monte-carlo" ? d.jsxs(d.Fragment, {
                        children: [
                            d.jsxs("div", {
                                className: "controls",
                                children: [
                                    d.jsx(Db, {
                                        onEdit: ()=>D("trajectory")
                                    }),
                                    d.jsx(ex, {}),
                                    L,
                                    d.jsxs("div", {
                                        className: "action-bar",
                                        children: [
                                            d.jsx("button", {
                                                onClick: Ce,
                                                disabled: q || !e,
                                                children: w ? "Simulating..." : "Run Monte Carlo"
                                            }),
                                            d.jsx("button", {
                                                className: "alternate",
                                                onClick: X,
                                                disabled: q || !e,
                                                children: E ? "Budgeting..." : "Error Budget"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            d.jsxs("div", {
                                className: "results",
                                ref: o,
                                children: [
                                    d.jsx(kb, {}),
                                    d.jsx("div", {
                                        ref: l,
                                        children: d.jsx(jb, {})
                                    })
                                ]
                            })
                        ]
                    }) : d.jsx("div", {
                        className: "information-tab",
                        children: d.jsx(Mb, {})
                    })
                })
            ]
        });
    }
    Rl.createRoot(document.getElementById("root")).render(d.jsx(zr.StrictMode, {
        children: d.jsx(Ib, {})
    }));
})();
