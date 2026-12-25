(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C2 = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C2(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X2() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X2;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C2({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X2;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C2 = a[m], n = m + 1, x = a[n];
            if (0 > g(C2, c)) n < e && 0 > g(x, C2) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C2, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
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
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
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
            return b + 5e3;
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
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C2 = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C2, f = cd.transition;
        cd.transition = null;
        try {
          C2 = 1, fd(a, b, c, d);
        } finally {
          C2 = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C2, f = cd.transition;
        cd.transition = null;
        try {
          C2 = 4, fd(a, b, c, d);
        } finally {
          C2 = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
      };
      var Nd = {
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
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C2;
          try {
            var c = eg;
            for (C2 = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C2 = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C2;
        C2 = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C2 = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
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
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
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
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X2 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X2, e = Xj;
            X2 = null;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X2.removeChild(c.stateNode));
            break;
          case 18:
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X2, c.stateNode));
            break;
          case 4:
            d = X2;
            e = Xj;
            X2 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X2 = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X2) throw Error(p(160));
            Zj(f, g, e);
            X2 = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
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
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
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
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C2;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C2;
        try {
          if (ok.transition = null, C2 = 1, a) return a();
        } finally {
          C2 = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C2, e = ok.transition;
        try {
          ok.transition = null, C2 = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C2 = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C2;
          C2 = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C2 = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C2;
          try {
            ok.transition = null;
            C2 = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C2 = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C2;
      };
      Ic = function(a, b) {
        var c = C2;
        try {
          return C2 = a, b();
        } finally {
          C2 = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // src/main.jsx
  var import_react4 = __toESM(require_react());
  var import_client = __toESM(require_client());

  // src/App.jsx
  var import_react3 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && array.indexOf(className) === index;
  }).join(" ");

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => {
      return (0, import_react.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className),
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
        ...props
      })
    );
    Component.displayName = `${iconName}`;
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/arrow-left.js
  var ArrowLeft = createLucideIcon("ArrowLeft", [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/calendar-clock.js
  var CalendarClock = createLucideIcon("CalendarClock", [
    ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M3 10h5", key: "r794hk" }],
    ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/calendar.js
  var Calendar = createLucideIcon("Calendar", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  var ChevronRight = createLucideIcon("ChevronRight", [
    ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  var CircleCheck = createLucideIcon("CircleCheck", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/cloud-off.js
  var CloudOff = createLucideIcon("CloudOff", [
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193", key: "yfwify" }],
    [
      "path",
      { d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07", key: "jlfiyv" }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/cloud.js
  var Cloud = createLucideIcon("Cloud", [
    ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/download.js
  var Download = createLucideIcon("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  var FileText = createLucideIcon("FileText", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/filter.js
  var Filter = createLucideIcon("Filter", [
    ["polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3", key: "1yg77f" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/key-round.js
  var KeyRound = createLucideIcon("KeyRound", [
    ["path", { d: "M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z", key: "167ctg" }],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/log-out.js
  var LogOut = createLucideIcon("LogOut", [
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
    ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
    ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/pencil.js
  var Pencil = createLucideIcon("Pencil", [
    ["path", { d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z", key: "5qss01" }],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  var Plus = createLucideIcon("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
  var RefreshCw = createLucideIcon("RefreshCw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/repeat.js
  var Repeat = createLucideIcon("Repeat", [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
  var RotateCcw = createLucideIcon("RotateCcw", [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/search.js
  var Search = createLucideIcon("Search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/settings-2.js
  var Settings2 = createLucideIcon("Settings2", [
    ["path", { d: "M20 7h-9", key: "3s1dr2" }],
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/trash-2.js
  var Trash2 = createLucideIcon("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/triangle-alert.js
  var TriangleAlert = createLucideIcon("TriangleAlert", [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/upload.js
  var Upload = createLucideIcon("Upload", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
    ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/x.js
  var X = createLucideIcon("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]);

  // src/sync.js
  var DB_NAME = "matrix";
  var STORE = "kv";
  var CACHE_KEY = "state";
  var CONFIG_KEY = "config";
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("could not open local database"));
    });
  }
  async function idbGet(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
      tx.onsuccess = () => resolve(tx.result === void 0 ? null : tx.result);
      tx.onerror = () => reject(tx.error);
    });
  }
  async function idbSet(key, value) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite").objectStore(STORE).put(value, key);
      tx.onsuccess = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }
  async function loadLocal() {
    try {
      const v = await idbGet(CACHE_KEY);
      return { ok: true, data: v ? JSON.parse(v) : null };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e), data: null };
    }
  }
  async function saveLocal(state) {
    try {
      await idbSet(CACHE_KEY, JSON.stringify(state));
      return { ok: true };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e) };
    }
  }
  async function loadConfig() {
    try {
      const v = await idbGet(CONFIG_KEY);
      return v ? JSON.parse(v) : null;
    } catch (e) {
      return null;
    }
  }
  async function saveConfig(cfg) {
    try {
      await idbSet(CONFIG_KEY, JSON.stringify(cfg));
      return { ok: true };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e) };
    }
  }
  async function clearConfig() {
    try {
      await idbSet(CONFIG_KEY, "");
      return { ok: true };
    } catch (e) {
      return { ok: false, error: String(e && e.message || e) };
    }
  }
  var API = "https://api.github.com";
  var FILE = "matrix-data.json";
  function headers(token) {
    return {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }
  function toBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin);
  }
  function fromBase64(b64) {
    const bin = atob(String(b64).replace(/\s/g, ""));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function describe(status, body) {
    if (status === 401) return { kind: "auth", message: "token rejected \u2014 it may be expired or revoked" };
    if (status === 403) return { kind: "auth", message: "access denied \u2014 check the token has Contents read and write on this repo" };
    if (status === 404) return { kind: "missing", message: "repository or matrix-data.json not found \u2014 check the owner and repo names" };
    if (status === 409) return { kind: "conflict", message: "another device wrote first" };
    if (status === 422) return { kind: "conflict", message: "file changed since it was read" };
    if (status >= 500) return { kind: "network", message: "GitHub is having trouble \u2014 will retry" };
    return { kind: "network", message: body && body.message || "request failed (" + status + ")" };
  }
  async function fetchRemote(cfg) {
    let res;
    try {
      res = await fetch(
        `${API}/repos/${cfg.owner}/${cfg.repo}/contents/${FILE}?ref=${cfg.branch || "main"}`,
        { headers: headers(cfg.token), cache: "no-store" }
      );
    } catch (e) {
      return { ok: false, kind: "network", message: "no connection" };
    }
    if (res.status === 404) return { ok: true, data: null, sha: null };
    if (!res.ok) {
      let body = null;
      try {
        body = await res.json();
      } catch (e) {
      }
      return { ok: false, ...describe(res.status, body) };
    }
    const json = await res.json();
    try {
      return { ok: true, data: JSON.parse(fromBase64(json.content)), sha: json.sha };
    } catch (e) {
      return { ok: false, kind: "corrupt", message: "the file in the repo isn't valid JSON" };
    }
  }
  async function pushRemote(cfg, state, sha, message) {
    let res;
    try {
      res = await fetch(`${API}/repos/${cfg.owner}/${cfg.repo}/contents/${FILE}`, {
        method: "PUT",
        headers: { ...headers(cfg.token), "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message || "Update tasks",
          content: toBase64(JSON.stringify(state, null, 2)),
          branch: cfg.branch || "main",
          ...sha ? { sha } : {}
        })
      });
    } catch (e) {
      return { ok: false, kind: "network", message: "no connection" };
    }
    if (!res.ok) {
      let body = null;
      try {
        body = await res.json();
      } catch (e) {
      }
      return { ok: false, ...describe(res.status, body) };
    }
    const json = await res.json();
    return { ok: true, sha: json.content && json.content.sha };
  }
  async function verify(cfg) {
    const r = await fetchRemote(cfg);
    if (!r.ok) return r;
    if (r.sha === null) {
      return {
        ok: false,
        kind: "missing",
        message: `connected, but ${FILE} isn't in that repo yet \u2014 create it with {"version":1,"tasks":[],"tags":[],"conflicts":[]}`
      };
    }
    return { ok: true };
  }

  // src/datemarker.js
  var MONTHS3 = [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec"
  ];
  var WEEKDAYS = {
    sun: 0,
    sunday: 0,
    mon: 1,
    monday: 1,
    tue: 2,
    tues: 2,
    tuesday: 2,
    wed: 3,
    weds: 3,
    wednesday: 3,
    thu: 4,
    thur: 4,
    thurs: 4,
    thursday: 4,
    fri: 5,
    friday: 5,
    sat: 6,
    saturday: 6
  };
  var MARKER_RE = /!([A-Za-z0-9/]+)/;
  var pad = (n) => String(n).padStart(2, "0");
  var iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  function startOfToday(now) {
    const d = now ? new Date(now) : /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function addDays(base, n) {
    const d = new Date(base);
    d.setDate(d.getDate() + n);
    return d;
  }
  function monthIndex(word) {
    const w = word.toLowerCase();
    const i = MONTHS3.indexOf(w.slice(0, 3));
    if (i === -1) return -1;
    const full = [
      "january",
      "february",
      "march",
      "april",
      "may",
      "june",
      "july",
      "august",
      "september",
      "october",
      "november",
      "december"
    ][i];
    return w === MONTHS3[i] || w === full ? i : -1;
  }
  function parseDateMarker(raw, now) {
    if (!raw) return null;
    const t = String(raw).toLowerCase().trim();
    const today2 = startOfToday(now);
    if (t === "today" || t === "tod") return iso(today2);
    if (t === "tomorrow" || t === "tmr" || t === "tom") return iso(addDays(today2, 1));
    if (t === "nextweek") return iso(addDays(today2, 7));
    if (t === "nextmonth") {
      const d = new Date(today2);
      const day = d.getDate();
      d.setDate(1);
      d.setMonth(d.getMonth() + 1);
      const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      d.setDate(Math.min(day, last));
      return iso(d);
    }
    if (Object.prototype.hasOwnProperty.call(WEEKDAYS, t)) {
      const target = WEEKDAYS[t];
      let delta = (target - today2.getDay() + 7) % 7;
      if (delta === 0) delta = 7;
      return iso(addDays(today2, delta));
    }
    let m = /^(?:in)?(\d{1,3})(d|day|days|w|week|weeks|m|month|months)$/.exec(t);
    if (m) {
      const n = parseInt(m[1], 10);
      const unit = m[2][0];
      if (unit === "d") return iso(addDays(today2, n));
      if (unit === "w") return iso(addDays(today2, n * 7));
      const d = new Date(today2);
      const day = d.getDate();
      d.setDate(1);
      d.setMonth(d.getMonth() + n);
      const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      d.setDate(Math.min(day, last));
      return iso(d);
    }
    m = /^([a-z]{3,9})(\d{1,2})$/.exec(t) || (() => {
      const r = /^(\d{1,2})([a-z]{3,9})$/.exec(t);
      return r ? [r[0], r[2], r[1]] : null;
    })();
    if (m) {
      const mi = monthIndex(m[1]);
      const day = parseInt(m[2], 10);
      if (mi >= 0 && day >= 1 && day <= 31) {
        let year = today2.getFullYear();
        let d = new Date(year, mi, day);
        if (d.getMonth() !== mi) return null;
        if (d < today2) d = new Date(year + 1, mi, day);
        return iso(d);
      }
    }
    m = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{2}|\d{4}))?$/.exec(t);
    if (m) {
      const mo = parseInt(m[1], 10) - 1;
      const day = parseInt(m[2], 10);
      if (mo < 0 || mo > 11 || day < 1 || day > 31) return null;
      if (m[3]) {
        let y = parseInt(m[3], 10);
        if (y < 100) y += 2e3;
        const d2 = new Date(y, mo, day);
        return d2.getMonth() === mo ? iso(d2) : null;
      }
      let d = new Date(today2.getFullYear(), mo, day);
      if (d.getMonth() !== mo) return null;
      if (d < today2) d = new Date(today2.getFullYear() + 1, mo, day);
      return iso(d);
    }
    return null;
  }
  function extractDateMarker(text, now) {
    const m = MARKER_RE.exec(String(text || ""));
    if (!m) return { date: null, token: null, rest: text, unknown: null };
    const date = parseDateMarker(m[1], now);
    if (!date) return { date: null, token: m[1], rest: text, unknown: m[1] };
    const rest = String(text).replace(m[0], "").replace(/\s+/g, " ").trim();
    return { date, token: m[1], rest, unknown: null };
  }

  // src/recurrence.js
  var FREQUENCIES = [
    { id: "weekly", label: "Weekly" },
    { id: "biweekly", label: "Bi-weekly" },
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Annually" }
  ];
  var FREQ_LABEL = Object.fromEntries(FREQUENCIES.map((f) => [f.id, f.label]));
  var SAFETY_MAX = 500;
  var pad2 = (n) => String(n).padStart(2, "0");
  var fmt = (y, m, d) => y + "-" + pad2(m + 1) + "-" + pad2(d);
  var daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  function parseFloating(s) {
    const [y, m, d] = String(s).split("-").map(Number);
    return { y, m: m - 1, d };
  }
  function occurrenceDate(start, freq, i) {
    if (!start || i < 0) return null;
    const { y, m, d } = parseFloating(start);
    if (Number.isNaN(y)) return null;
    if (freq === "weekly" || freq === "biweekly") {
      const dt = new Date(y, m, d);
      dt.setDate(dt.getDate() + (freq === "weekly" ? 7 : 14) * i);
      return fmt(dt.getFullYear(), dt.getMonth(), dt.getDate());
    }
    if (freq === "monthly") {
      const total = m + i;
      const ny = y + Math.floor(total / 12);
      const nm = (total % 12 + 12) % 12;
      return fmt(ny, nm, Math.min(d, daysInMonth(ny, nm)));
    }
    if (freq === "yearly") {
      const ny = y + i;
      return fmt(ny, m, Math.min(d, daysInMonth(ny, m)));
    }
    return null;
  }
  var instanceId = (seriesId, date) => seriesId + "::" + date;
  function generateDue(state, todayStr, stamp) {
    const series = state.series || [];
    if (!series.length) return state;
    const existing = new Set((state.tasks || []).map((t) => t.id));
    const added = [];
    let touched = false;
    const nextSeries = series.map((s) => {
      if (s.deletedAt || !s.start || !s.freq) return s;
      let i = s.nextIndex || 0;
      const from = i;
      let advanceTo = i;
      let guard = 0;
      let lookaheadUsed = false;
      while (guard++ < SAFETY_MAX) {
        const date = occurrenceDate(s.start, s.freq, i);
        if (!date) break;
        if (s.until && date > s.until) break;
        const future = date > todayStr;
        if (future) {
          if (lookaheadUsed) break;
          lookaheadUsed = true;
        }
        const id = instanceId(s.id, date);
        if (!existing.has(id)) {
          existing.add(id);
          added.push({
            id,
            seriesId: s.id,
            title: s.title,
            desc: s.desc || "",
            quad: s.quad,
            tags: (s.tags || []).slice(),
            due: date,
            done: false,
            completedAt: null,
            updatedAt: stamp
          });
        }
        i++;
        if (!future) advanceTo = i;
      }
      if (advanceTo !== from) {
        touched = true;
        return { ...s, nextIndex: advanceTo, updatedAt: stamp };
      }
      return s;
    });
    if (!added.length && !touched) return state;
    return { ...state, series: nextSeries, tasks: [...state.tasks || [], ...added] };
  }
  function mergeSeries(mine, theirs, pickNewer2) {
    const out = /* @__PURE__ */ new Map();
    (mine || []).forEach((r) => out.set(r.id, r));
    (theirs || []).forEach((r) => {
      const cur = out.get(r.id);
      if (!cur) {
        out.set(r.id, r);
        return;
      }
      const ce = cur.epoch || 0, re = r.epoch || 0;
      if (ce !== re) {
        out.set(r.id, ce > re ? cur : r);
        return;
      }
      const win = pickNewer2(cur, r);
      out.set(r.id, { ...win, nextIndex: Math.max(cur.nextIndex || 0, r.nextIndex || 0) });
    });
    return [...out.values()];
  }
  function describeSeries(s) {
    if (!s) return "";
    const base = FREQ_LABEL[s.freq] || "Repeats";
    if (!s.until) return base;
    const { y, m, d } = parseFloating(s.until);
    const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return base + " until " + MON[m] + " " + d + ", " + y;
  }

  // src/style.css
  (() => {
    const el = document.createElement("style");
    el.textContent = "@font-face{font-family:\"Matrix Text\";font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}\n@font-face{font-family:\"Matrix Head\";font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}\na{color:#e9c46a}a:hover{color:#f1d48c}\n.m,.m *{box-sizing:border-box}.m{--accent:#e9c46a;position:relative;height:100vh;height:100dvh;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);container-type:size;overflow:hidden;background:#12242c;color:#eef3f2;font:400 16px/1.4 \"Matrix Text\",sans-serif;color-scheme:dark}\n.m button,.m input,.m select,.m textarea{font:inherit;color:inherit;margin:0}.m button{cursor:pointer;background:none;border:0;padding:0;text-align:left}.m h1,.m h2,.m h3,.m p{margin:0}\n.m h1,.m h2,.m h3,.num,.tnum,.m .pri,.m .sec,.m .del,.m .un{font-family:\"Matrix Head\",sans-serif}\n.m :is(button,input,select,textarea,.op,.pane,.grid,.scroll,a):focus-visible{outline:2px solid var(--accent);outline-offset:-2px}.m .pri:focus-visible,.m .del.full:focus-visible,.m .tile:focus-visible,.band :focus-visible{outline-color:#12242c;outline-offset:-4px}\n.app{height:100%;display:flex;flex-direction:column}.bar{background:#264653;flex:none}\n.top{display:flex;align-items:center;padding:4px 4px 4px 12px}.ttl{flex:1;min-width:0}.ttl h1{font-size:18px;line-height:1.25;font-weight:600}.sub{font-size:13px;color:#b9cace}.sub.bad{color:#f7a58f}\n.m .ib{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:8px;color:#b9cace}.m .ib:hover{background:#35596a;color:#eef3f2}.m .ib:active{background:#416a7c}.ib .lbl,.sfind,.tagh,.tn{display:none}.m .hadd{display:none;color:var(--accent)}\n.find{flex:1;min-width:0;position:relative}.find svg{position:absolute;left:12px;top:12px;color:#b9cace;pointer-events:none}.m .find .f{width:100%;padding-left:40px}.seek .ttl{display:none}\n.fl{display:flex;height:44px}.tags{flex:1;min-width:0;display:flex;overflow-x:auto;padding:0 8px;scrollbar-width:none;padding-right:24px;scroll-padding:24px;mask-image:linear-gradient(to right,#000 calc(100% - 24px),transparent)}.fl .ctl{display:none}.ctl{flex:none;display:flex;padding-right:8px}\n.m .tf{flex:none;height:44px;padding:0 4px;font-size:14px}.tf>span{display:flex;align-items:center;padding:4px 8px;border-radius:6px;border:1px solid transparent}.tf:hover>span{background:#35596a}.tf:active>span{background:#416a7c}.tf[aria-pressed=true]>span{background:#1a323d;border-color:var(--accent)}.hs{width:12px;flex:none;font-weight:700}.ctl .tf>span{color:var(--accent);font-weight:600}\n.tiles{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:12px 12px 4px}\n.m .tile{min-height:60px;padding:8px 12px;border-radius:4px;background:var(--q);color:#12242c;display:flex;align-items:center;gap:8px;font:600 14px/1.25 \"Matrix Head\",sans-serif}.tile .tl{flex:1;min-width:0}.tile .tnum{font-size:22px;font-weight:700}.tile:first-child{border-top-left-radius:12px}.tile:nth-child(2){border-top-right-radius:12px}.tile:nth-child(3){border-bottom-left-radius:12px}.tile:last-child{border-bottom-right-radius:12px}\n.m .tile:hover{background:color-mix(in srgb,var(--q) 85%,#fff)}.m .tile:active{background:color-mix(in srgb,var(--q) 88%,#000)}.m .tiles.some .tile[aria-pressed=false]{background:color-mix(in srgb,var(--q) 22%,#1a323d);color:#eef3f2}.m .tiles.some .tile[aria-pressed=false]:hover{background:color-mix(in srgb,var(--q) 34%,#1a323d)}\n.scroll{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#5d7c88 transparent}\n.pane{min-width:0;padding-bottom:12px;scrollbar-width:thin;scrollbar-color:#5d7c88 transparent}.ph{position:sticky;top:0;background:#12242c;z-index:1}.ph h2{font-size:15px;line-height:1.25;font-weight:600}\n.m .ph button{width:100%;min-height:44px;padding:8px 12px;display:flex;align-items:center;gap:12px}.m .ph button:hover{background:#1a323d}.m .ph button:active{background:#264653}.num{flex:none;min-width:28px;padding:2px 4px;border-radius:4px;font-weight:700;font-size:14px;text-align:center;background:var(--q);color:#12242c}.cnt{margin-left:auto;font-size:14px;font-weight:400}.mx{display:none}.all{font-size:14px;font-weight:500;color:var(--accent);text-decoration:underline;text-underline-offset:3px;white-space:nowrap}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.m .tile,.m .ph button,.m .tf{position:relative}.skip{position:absolute;top:-80px;left:12px;z-index:8}.m .skip:focus{top:8px;outline:2px solid #12242c;outline-offset:-4px}\n.g{display:none;padding:12px 16px 4px;font-size:14px;line-height:1.3;font-weight:500;color:#b9cace}.row{display:flex;align-items:flex-start}.row:hover{background:rgba(255,255,255,.06)}.row:active{background:rgba(255,255,255,.1)}.m .ck{flex:none;width:52px;height:44px;margin-top:-2px;display:grid;place-items:center}.ck i{width:20px;height:20px;border-radius:6px;border:2px solid var(--q)}.ck:hover i{background:color-mix(in srgb,var(--q) 40%,transparent)}.ck:active i{background:var(--q)}\n.m .op{flex:1;min-width:0;min-height:44px;padding:8px 12px 8px 0;display:flex;flex-direction:column;align-items:flex-start}.tt{overflow-wrap:anywhere;line-height:24px}.meta{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;font-size:14px;line-height:24px;color:#b9cace}.due{display:inline-flex;align-items:center;gap:4px}.late{color:#f7a58f}\n.none{padding:8px 16px;color:#b9cace}.f{height:44px;min-width:0;background:#1a323d;border:1px solid #7f9aa4;border-radius:8px;padding:0 12px}.f:hover{border-color:#b9cace}.f::placeholder{color:#a9bcc2;opacity:1}\n.m .pri,.m .sec,.m .del{height:44px;padding:0 16px;border-radius:8px;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;flex:none}.m .pri{background:var(--accent);color:#12242c}.m .pri:hover{background:#f1d48c}.m .pri:active{background:#d0aa4f}.m .pri:disabled{background:#35596a;color:#dfe8e8;cursor:default}\n.m .sec{border:1px solid #7f9aa4;font-weight:400}.m .sec:hover{background:#35596a}.m .sec:active{background:#416a7c}.m .del{color:#f7a58f}.m .del:hover{background:#1a323d}.m .del:active{background:#12242c}.m .del.full{background:#e76f51;color:#12242c}.m .del.full:hover{background:#f08c72}.m .del.full:active{background:#dd6d50}\n.add{display:none;gap:4px 8px;padding:12px 16px}.lb{display:flex;flex-direction:column;gap:4px;font-size:14px;color:#b9cace;min-width:0}.m .lb>.f,.m .lb>textarea{font-size:16px;color:#eef3f2;width:100%}.m .lb textarea{padding:8px 12px;height:auto;resize:none;line-height:1.4}.add .pri{align-self:end}.pa{padding:8px 12px calc(16px + env(safe-area-inset-bottom));display:flex}.m .pa .pri{flex:1}.pa .ctl{padding:0}.m .pa .tf>span{font-size:15px;padding:8px}\n.bans{flex:none}.ban{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:8px 12px;background:#1d4d4b}.ban.bad{background:#55332f}.ban>span{flex:1;min-width:200px;font-size:15px}\n.scrim{position:absolute;inset:0;background:rgba(6,14,18,.68);display:flex;align-items:flex-end;justify-content:center;z-index:5}.scrim.up{z-index:7;align-items:center;padding:16px}.dlg{outline:none;width:100%;max-height:92%;overflow:auto;background:#264653;border-radius:12px 12px 0 0;padding:8px 16px 24px}.m .up .dlg{border-radius:12px;max-width:400px;padding:16px}.st{display:flex;flex-direction:column;gap:12px}.hd{display:flex;align-items:center}.hd h2{flex:1;font-size:18px;line-height:1.3;font-weight:600}\n.band{background:var(--q);color:#12242c;margin:-8px -16px 0;padding:6px 8px 6px 4px}.m .band .ck{margin:0}.band .ck i{border-color:#12242c}.band .ck:hover i{background:rgba(18,36,44,.3)}.band .ck:active i{background:#12242c}.m .band .ib{color:#12242c}.m .band .ib:hover{background:rgba(18,36,44,.16)}.m .band .ib:active{background:rgba(18,36,44,.28)}\n.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.dlg h3{font-size:16px;font-weight:600;padding-top:12px}.li{display:flex;align-items:center;gap:8px;min-height:44px}.grow{flex:1;min-width:0;overflow-wrap:anywhere}.dimt{color:#b9cace;font-size:14px}.wrap{display:flex;flex-wrap:wrap;gap:8px}.m .sw{width:44px;height:44px;display:grid;place-items:center;border-radius:8px}.sw:hover{background:#35596a}.sw:active{background:#416a7c}.sw i{width:24px;height:24px;border-radius:6px;display:grid;place-items:center;color:#12242c}\n.live{position:absolute;left:12px;right:12px;bottom:80px;margin:auto;max-width:440px;z-index:6}.toast{background:#1a323d;border:1px solid #7f9aa4;border-radius:8px;padding:0 8px 0 16px;min-height:48px;display:flex;align-items:center;gap:12px}.toast>span{flex:1;padding:8px 0}.m .un{height:44px;padding:0 12px;border-radius:8px;color:var(--accent);font-weight:600}.m .un:hover{background:#35596a}.m .un:active{background:#416a7c}\n.sign{height:100%;overflow:auto;display:flex;flex-direction:column;background:#264653}.pic{flex:none;height:220px}.pic svg{width:100%;height:100%;display:block}.sf{padding:24px 16px;width:100%;max-width:480px;margin:0 auto}.sf h1{font-size:24px;line-height:1.25;font-weight:600}.err{display:flex;gap:8px;color:#f7a58f}\n.ic{flex:none;display:block}.m .op{cursor:pointer}.m .pri:disabled:hover{background:#35596a}.m button:disabled,.m .f:disabled{cursor:default}.m :is(.sec,.del,.ib,.ck,.sw,.tf):disabled{opacity:.55;background:none}.m .f:disabled{opacity:.75}\n.sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tnm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tf>span{max-width:220px}.nt{padding:12px 4px;white-space:nowrap}.tg{overflow-wrap:anywhere}.brk{overflow-wrap:anywhere}\n.g button{display:flex;align-items:center;gap:6px;width:100%;min-height:24px;font-weight:500}.g .ic{transition:none}.g button[aria-expanded=false] .ic,.adv[aria-expanded=false] .ic{transform:rotate(-90deg)}.g button:hover,.adv:hover{color:#eef3f2;text-decoration:underline;text-underline-offset:3px}.g button:active,.adv:active{color:var(--accent)}.gn{font-weight:400}\n.m .ren{flex:1;margin:0 12px 0 0;border-color:var(--accent)}\n.lh{display:flex;gap:12px;min-width:0}.lh>label{flex:none}.hint{flex:1;min-width:0;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sug{position:relative}.sug .f{width:100%;font-size:16px;color:#eef3f2}\n.menu{position:absolute;z-index:9;left:0;top:48px;min-width:220px;max-width:100%;overflow:auto;background:#1a323d;border:1px solid #7f9aa4;border-radius:8px;padding:4px;color:#eef3f2;font-size:16px}.menu[hidden]{display:none}.lb>.menu{position:fixed;top:auto;left:auto;max-width:none}.menu [role=option],.m .menu>button{display:flex;align-items:center;gap:4px;width:100%;min-height:44px;padding:0 12px;border-radius:6px;cursor:pointer}.m .menu>button>span{flex:1}.menu [role=option]:hover,.m .menu>button:hover{background:#35596a}.menu [aria-selected=true]{background:#35596a}.menu [role=option]:active,.m .menu>button:active{background:#416a7c}.cover{position:fixed;inset:0;z-index:8}.ends{display:flex;align-items:flex-end;gap:8px;padding:8px;margin-top:4px;border-top:1px solid #7f9aa4}.ends .lb{flex:1}.m .ends .f{width:100%;font-size:16px;color:#eef3f2}\n.m .pick{background:#1a323d;border:1px solid #7f9aa4;padding:0 12px;display:flex;align-items:center;gap:8px;width:100%;font-size:16px;color:#eef3f2}.m .pick:hover{border-color:#b9cace}.m .pick:active{background:#264653}.pick>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.scrim{padding-bottom:var(--kb,0px)}.dlg{padding-bottom:calc(24px + env(safe-area-inset-bottom))}.dlg>*{flex:none}.end,.ends2{display:flex;justify-content:flex-end;gap:8px}.ends2{justify-content:space-between}.ah{font-size:18px}.m .ttl2{font-weight:600}.m .lb .notes{resize:vertical;min-height:80px}.links{display:flex;flex-direction:column}.links a{min-height:32px;padding:4px 0;overflow-wrap:anywhere}.chips{display:flex;flex-wrap:wrap;margin-left:-4px}.m .nw{gap:4px;color:var(--accent);font-weight:600}.chips0{display:flex;flex-wrap:wrap}.inl{display:flex;align-items:flex-end;gap:8px}.ren2{padding-bottom:8px}.m .ren2 .f{min-width:0}.slot:empty{margin-top:-12px}.dlg .h0{padding:0}.dn{padding:4px 0;content-visibility:auto;contain-intrinsic-size:auto 60px}.in{flex:none}.m .adv{display:flex;align-items:center;gap:8px;min-height:44px;width:100%}\n.ck i{display:grid;place-items:center}.band .ck[aria-checked=true] i{background:#12242c;color:#eef3f2}\n.pane.over{outline:3px solid #eef3f2;outline-offset:-3px}\n@container (max-width:699px){.ban>span+button:not(:last-child){order:3}.scrim~.live{bottom:auto;top:4px}.scrim~.live .toast>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}\n@media (pointer:coarse){.g button{min-height:44px}.links a{min-height:44px;padding:10px 0}}\n@container (max-width:359px){.top{min-height:72px}.two{grid-template-columns:minmax(0,1fr)}.m .tile{padding:8px;font-size:13px}}\n@container (min-width:700px){.scrim{align-items:center}.dlg{width:540px;border-radius:12px;padding:12px 24px 24px}.band{margin:-12px -24px 0;padding:8px 16px 8px 12px}}\n@container (min-width:1100px){.sign{flex-direction:row}.pic{flex:1;height:auto}.sf{flex:1;max-width:none;margin:auto;padding:24px 80px}.sf>*{max-width:440px}.sf h1{font-size:30px}}\n@container (min-width:700px) and (min-height:521px){.tiles,.pa{display:none}.top{padding:8px 12px 0 20px}.ttl h1{font-size:22px}.seek .ttl{display:block}.top .find{flex:0 1 320px}.tags{padding:0 24px 0 12px}.fl .ctl{display:flex}.scroll{display:contents}.add{display:grid;grid-template-columns:1fr 1.4fr 1.2fr auto;background:#264653}.add .t{grid-column:1/-1}.ban{padding:8px 20px}\n.grid{flex:1;min-height:0;display:grid;grid-template:repeat(2,minmax(0,1fr))/repeat(2,minmax(0,1fr));gap:12px;padding:12px}.grid.one{grid-template:minmax(0,1fr)/minmax(0,1fr)}.pane{background:#1e3844;border-radius:12px;overflow-y:auto}.ph{background:var(--q);color:#12242c}.ph h2{font-size:17px}.m .ph button{min-height:48px;padding:8px 16px}.m .ph button:hover{background:rgba(255,255,255,.18)}.m .ph button:active{background:rgba(18,36,44,.14)}.m .ph button:focus-visible{outline-color:#12242c;outline-offset:-4px}.ph .num{background:none;padding:0;font-size:20px;min-width:20px}.cnt{font-size:16px}.mx{display:block}.all{color:#12242c;font-size:15px}.g{display:block}.shut .row{display:none}.live{bottom:24px}}\n@container (min-width:1100px) and (min-height:521px){.app{display:grid;grid-template:auto auto minmax(0,1fr)/256px minmax(0,1fr)}.side{grid-area:1/1/4/2;display:flex;flex-direction:column;overflow-y:auto;padding:20px 12px 12px}.bans{grid-area:1/2}.addw{grid-area:2/2}.grid{grid-area:3/2;padding:0 16px 16px;gap:12px}\n.top{display:flex;flex-direction:column;align-items:stretch;padding:0;gap:0}.ttl{flex:none;padding:0 12px 20px}.top .sfind{display:block;flex:none;margin-bottom:12px}.top .xfind,.m .top .sbtn,.m .top .sx{display:none}.m .ib.nav{width:100%;display:flex;align-items:center;gap:12px;padding:0 12px;color:#eef3f2}.ib.nav .lbl{display:block}\n.fl{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;height:auto;padding-top:16px}.tagh{display:block;height:44px;line-height:44px;padding:0 12px;font-size:15px;font-weight:600}.tags{grid-area:2/1/3/3;flex-direction:column;padding:0;mask-image:none}.m .tags .tf{font-size:16px;padding:2px 0;width:100%}.m .tags .tf>span{padding:0 11px;height:40px;border-radius:8px}.tags .hs{width:20px}.tags .tn{display:block;margin-left:auto;color:#b9cace;font-size:14px}.fl .ctl{grid-area:1/2;padding:0}\n.add{background:none;padding:16px}.m .op{flex-flow:row wrap;gap:0 16px;padding-right:16px}.tt{max-width:100%}.meta{flex:1 0 auto;max-width:100%}.due{margin-left:auto}.live{left:268px}}\n@container (min-width:1300px) and (min-height:521px){.add{grid-template-columns:minmax(0,1fr) 160px 240px 170px auto}.add .t{grid-column:auto}}\n@container (min-width:1900px) and (min-height:521px){.app{grid-template-columns:304px minmax(0,1fr)}.m .tt,.none{font-size:18px}.ttl h1{font-size:25px}.sub{font-size:15px}.ph h2{font-size:20px}.meta,.g,.tags .tn{font-size:16px}.lb{font-size:15px}.live{left:316px}}\n@container (max-height:520px){.app{display:grid;grid-template:auto auto minmax(0,1fr)/minmax(200px,42%) minmax(0,1fr)}.scroll{display:contents}.fl .ctl{display:flex}.side{grid-area:1/1/2/3;display:flex}.bans{grid-area:2/1/3/3}.tiles{grid-area:3/1;padding:12px;align-content:start}.grid{grid-area:3/2;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#5d7c88 transparent}.addw,.pa{display:none}.sub{display:none}.top{display:contents}.ttl{order:0;flex:none;align-self:center;padding-left:12px}.ttl h1{font-size:16px}.fl{order:1;flex:1;min-width:0;align-self:center}.side .ib,.side .xfind{order:2;align-self:center}.sk .fl{display:none}.m .hadd{display:grid}.live{bottom:12px}.grid{padding-bottom:env(safe-area-inset-bottom)}}\n@media (forced-colors:active){.m .tile,.m .pri,.m .del.full{border:1px solid ButtonText}.m .tile[aria-pressed=true]{border:4px solid Highlight}.num{border:1px solid CanvasText}.pane{border:1px solid CanvasText}}\n\n/* Mac browsers size a zoomed window to the width the page asks for. This asks\n   for a wide one without making anything scroll sideways. */\n@media (hover:hover) and (pointer:fine) and (min-width:700px){#root{overflow:hidden;overflow:clip}#root::after{content:\"\";display:block;width:3840px;height:0}}\n";
    document.head.appendChild(el);
  })();

  // src/App.jsx
  var SCHEMA_VERSION = 3;
  var COMPLETED_RETENTION_DAYS = 730;
  var TOMBSTONE_RETENTION_DAYS = 60;
  var CONFLICT_RETENTION_DAYS = 30;
  var UNDO_WINDOW_MS = 1e4;
  var LOCAL_SAVE_DEBOUNCE_MS = 500;
  var REMOTE_PUSH_IDLE_MS = 3e4;
  var REMOTE_POLL_MS = 6e4;
  var TAG_PATTERN = /^[\w-]+$/;
  var QUADRANTS = [
    { id: "q1", numeral: "I", label: "Urgent & Important", color: "#e76f51" },
    { id: "q2", numeral: "II", label: "Not Urgent & Important", color: "#2a9d8f" },
    { id: "q3", numeral: "III", label: "Urgent & Unimportant", color: "#f4a261" },
    { id: "q4", numeral: "IV", label: "Not Urgent & Unimportant", color: "#8fb3bf" }
  ];
  var QMAP = Object.fromEntries(QUADRANTS.map((q) => [q.id, q]));
  var TAG_SWATCHES = [
    "#7d3b3b",
    "#6b6a3a",
    "#5b3f75",
    "#7a5230",
    "#3f5f52",
    "#2f5578",
    "#6d3a5e",
    "#4a4a4a",
    "#7a4a22",
    "#3d6b43"
  ];
  var EMPTY = { version: SCHEMA_VERSION, tasks: [], tags: [], series: [], conflicts: [] };
  var uid = () => typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
  var nowUTC = () => (/* @__PURE__ */ new Date()).toISOString();
  function useDayTick() {
    const [day, setDay] = (0, import_react3.useState)(() => (/* @__PURE__ */ new Date()).toDateString());
    (0, import_react3.useEffect)(() => {
      const check = () => {
        const d = (/* @__PURE__ */ new Date()).toDateString();
        setDay((prev) => prev === d ? prev : d);
      };
      const id = setInterval(check, 3e4);
      document.addEventListener("visibilitychange", check);
      window.addEventListener("focus", check);
      return () => {
        clearInterval(id);
        document.removeEventListener("visibilitychange", check);
        window.removeEventListener("focus", check);
      };
    }, []);
    return day;
  }
  var ageDays = (iso2) => iso2 ? (Date.now() - new Date(iso2).getTime()) / 864e5 : 0;
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function today() {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function parseDue(s) {
    if (!s) return null;
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function daysOut(s) {
    const d = parseDue(s);
    return d ? Math.round((d - today()) / 864e5) : null;
  }
  function bucketOf(t) {
    if (!t.due) return "No Date";
    const n = daysOut(t.due);
    if (n < 0) return "Overdue";
    if (n === 0) return "Today";
    if (n <= 7) return "Next 7 Days";
    return "Later";
  }
  var BUCKET_ORDER = ["Overdue", "Today", "Next 7 Days", "Later", "No Date"];
  function formatDue(s, terse) {
    if (!s) return "";
    const n = daysOut(s), d = parseDue(s);
    if (n === 0) return "Today";
    if (n === 1) return "Tomorrow";
    if (n > 1 && n <= 7) return DAYS[d.getDay()];
    if (d.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear())
      return d.getMonth() + 1 + "/" + d.getDate() + "/" + d.getFullYear();
    return MONTHS[d.getMonth()] + " " + d.getDate();
  }
  function timeAgo(ms) {
    if (!ms) return "never";
    const secs = Math.round((Date.now() - ms) / 1e3);
    if (secs < 15) return "just now";
    if (secs < 60) return secs + "s ago";
    const mins = Math.round(secs / 60);
    if (mins < 60) return mins + " min ago";
    const d = new Date(ms);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const sameDay = d.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
    return sameDay ? "at " + hh + ":" + mm : MONTHS[d.getMonth()] + " " + d.getDate() + " " + hh + ":" + mm;
  }
  function formatStamp(iso2) {
    if (!iso2) return "";
    const d = new Date(iso2);
    return MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }
  function sortTasks(list) {
    return [...list].sort((a, b) => {
      if (!a.due && !b.due) return 0;
      if (!a.due) return 1;
      if (!b.due) return -1;
      return a.due.localeCompare(b.due);
    });
  }
  var tagKey = (n) => String(n || "").toLowerCase();
  function purge(state) {
    return {
      ...state,
      tasks: state.tasks.filter((t) => {
        if (t.deletedAt) return ageDays(t.deletedAt) < TOMBSTONE_RETENTION_DAYS;
        if (t.done && t.completedAt) return ageDays(t.completedAt) < COMPLETED_RETENTION_DAYS;
        return true;
      }),
      tags: (state.tags || []).filter((t) => !t.deletedAt || ageDays(t.deletedAt) < TOMBSTONE_RETENTION_DAYS),
      /* Series templates are never purged while live - they spawn future
         occurrences, and the high-water mark they carry is what stops purged
         occurrences being regenerated. */
      series: (state.series || []).filter((r) => !r.deletedAt || ageDays(r.deletedAt) < TOMBSTONE_RETENTION_DAYS),
      conflicts: (state.conflicts || []).filter((c) => ageDays(c.capturedAt) < CONFLICT_RETENTION_DAYS)
    };
  }
  function pickNewer(a, b) {
    if (!a) return b;
    if (!b) return a;
    const at = a.deletedAt || a.updatedAt || "";
    const bt = b.deletedAt || b.updatedAt || "";
    return bt > at ? b : a;
  }
  function mergeById(mine, theirs, key) {
    const out = /* @__PURE__ */ new Map();
    (mine || []).forEach((r) => out.set(key(r), r));
    (theirs || []).forEach((r) => {
      const k = key(r);
      out.set(k, pickNewer(out.get(k), r));
    });
    return [...out.values()];
  }
  function mergeStates(mine, theirs) {
    return {
      version: SCHEMA_VERSION,
      tasks: mergeById(mine.tasks, theirs.tasks, (t) => t.id),
      tags: mergeById(mine.tags, theirs.tags, (t) => tagKey(t.name)),
      /* Series need their own rule: content is last-write-wins, but the
         generation high-water mark takes the max of both sides. */
      series: mergeSeries(mine.series, theirs.series, pickNewer),
      conflicts: mergeById(
        [...mine.conflicts || [], ...theirs.conflicts || []],
        [],
        (c) => c.id
      )
    };
  }
  var todayFloating = () => {
    const d = /* @__PURE__ */ new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  function reconcile(mine, theirs) {
    return purge(generateDue(mergeStates(mine, theirs), todayFloating(), nowUTC()));
  }
  function hasUnsent(mine, theirs) {
    /* True when this device holds something GitHub doesn't have yet. Only a
       missing or strictly newer record counts, never order or a tie, so two
       devices can't keep answering each other. */
    const stampOf = (r) => r.deletedAt || r.updatedAt || "";
    const ahead = (a, b, key, newer) => {
      const have = new Map((b || []).map((r) => [key(r), r]));
      return (a || []).some((r) => {
        const o = have.get(key(r));
        return !o || newer(r, o);
      });
    };
    const later = (r, o) => stampOf(r) > stampOf(o);
    return ahead(mine.tasks, theirs.tasks, (t) => t.id, later) || ahead(mine.tags, theirs.tags, (t) => tagKey(t.name), later) || ahead(mine.series, theirs.series, (r) => r.id, (r, o) => {
      const re = r.epoch || 0, oe = o.epoch || 0;
      if (re !== oe) return re > oe;
      return later(r, o) || (r.nextIndex || 0) > (o.nextIndex || 0);
    });
  }
  function replaceState(current, next, stamp) {
    /* An import has to win the next merge on every device. Imported records are
       re-stamped as the newest version, and anything the file doesn't contain
       is recorded as deleted rather than just left out. */
    const replaceList = (cur, imported, key, bury) => {
      const old = new Map((cur || []).map((r) => [key(r), r]));
      const seen = new Set((imported || []).map(key));
      const kept = (imported || []).map((r) => {
        const was = old.get(key(r));
        const out = { ...r, updatedAt: stamp };
        if (r.deletedAt) {
          if (!was || was.deletedAt) return r;
          out.deletedAt = stamp;
        }
        if (was && (was.epoch !== void 0 || r.epoch !== void 0)) {
          out.epoch = Math.max(was.epoch || 0, r.epoch || 0) + 1;
        }
        return out;
      });
      const removed = (cur || []).filter((r) => !seen.has(key(r))).map((r) => r.deletedAt ? r : { ...bury(r), deletedAt: stamp, updatedAt: stamp });
      return [...kept, ...removed];
    };
    return {
      ...next,
      tasks: replaceList(current.tasks, next.tasks, (t) => t.id, (t) => ({ id: t.id })),
      tags: replaceList(current.tags, next.tags, (t) => tagKey(t.name), (t) => t),
      series: replaceList(current.series, next.series, (r) => r.id, (r) => r)
    };
  }
  function purgePreview(state) {
    const t = state.tasks.filter((x) => x.deletedAt && ageDays(x.deletedAt) >= TOMBSTONE_RETENTION_DAYS || x.done && x.completedAt && ageDays(x.completedAt) >= COMPLETED_RETENTION_DAYS).length;
    const c = (state.conflicts || []).filter((x) => ageDays(x.capturedAt) >= CONFLICT_RETENTION_DAYS).length;
    const g = (state.tags || []).filter((x) => x.deletedAt && ageDays(x.deletedAt) >= TOMBSTONE_RETENTION_DAYS).length;
    const r = (state.series || []).filter((x) => x.deletedAt && ageDays(x.deletedAt) >= TOMBSTONE_RETENTION_DAYS).length;
    return { tasks: t + g + r, conflicts: c };
  }
  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  var csvCell = (v) => {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  function exportCompletedCsv(tasks) {
    const rows = [["Title", "Description", "Quadrant", "Tags", "Due", "Completed"]];
    tasks.filter((t) => t.done && !t.deletedAt).sort((a, b) => String(b.completedAt).localeCompare(String(a.completedAt))).forEach((t) => rows.push([
      t.title,
      t.desc || "",
      (QMAP[t.quad] || {}).label || t.quad,
      (t.tags || []).join(" "),
      t.due || "",
      t.completedAt || ""
    ]));
    return rows.map((r) => r.map(csvCell).join(",")).join("\n");
  }
  var ICONS = {
    search: ["m21 21-4.3-4.3", "M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"],
    cloud: ["M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"],
    done: ["M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z", "m9 12 2 2 4-4"],
    settings: ["M20 7h-9", "M14 17H5", "M20 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", "M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
    plus: ["M5 12h14", "M12 5v14"],
    x: ["M18 6 6 18", "m6 6 12 12"],
    alert: ["M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z", "M12 8v4", "M12 16h.01"],
    note: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4", "M10 9H8", "M16 13H8", "M16 17H8"],
    trash: ["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"],
    max: ["M8 3H5a2 2 0 0 0-2 2v3", "M21 8V5a2 2 0 0 0-2-2h-3", "M3 16v3a2 2 0 0 0 2 2h3", "M16 21h3a2 2 0 0 0 2-2v-3"],
    check: ["M20 6 9 17l-5-5"],
    pen: ["M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z", "m15 5 4 4"],
    down: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "m7 10 5 5 5-5", "M12 15V3"],
    up: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "m17 8-5-5-5 5", "M12 3v12"],
    out: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
    back: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
    repeat: ["m17 2 4 4-4 4", "M3 11v-1a4 4 0 0 1 4-4h14", "m7 22-4-4 4-4", "M21 13v1a4 4 0 0 1-4 4H3"],
    chevron: ["m6 9 6 6 6-6"]
  };
  function Ic({ n, s = 20, w = 2 }) {
    return /* @__PURE__ */ import_react3.default.createElement("svg", { "aria-hidden": "true", className: "ic", width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: w, strokeLinecap: "round", strokeLinejoin: "round" }, ICONS[n].map((d) => /* @__PURE__ */ import_react3.default.createElement("path", { key: d, d })));
  }
  var TAG_COLOURS = [
    { name: "Red", value: "#7d3b3b", tint: "#f29a9a" },
    { name: "Orange", value: "#7a5230", tint: "#e0a578" },
    { name: "Lime", value: "#6b6a3a", tint: "#c9d48a" },
    { name: "Green", value: "#3d6b43", tint: "#8fd0a0" },
    { name: "Teal", value: "#3f5f52", tint: "#6fd3cf" },
    { name: "Blue", value: "#2f5578", tint: "#7db4f0" },
    { name: "Purple", value: "#5b3f75", tint: "#c3a9ee" },
    { name: "Pink", value: "#6d3a5e", tint: "#ec9ac4" },
    { name: "Grey", value: "#4a4a4a", tint: "#b3b3b3" }
  ];
  var TAG_TINT = { "#7a4a22": "#e0a578" };
  TAG_COLOURS.forEach((c) => {
    TAG_TINT[c.value] = c.tint;
  });
  var tintOf = (color) => {
    const c = String(color || "#4a4a4a").toLowerCase();
    return TAG_TINT[c] || `color-mix(in srgb, ${c} 45%, #fff)`;
  };
  var countText = (n) => n + (n === 1 ? " task" : " tasks");
  var focusSoon = (find) => setTimeout(() => {
    const el = find();
    if (el) el.focus();
  }, 30);
  var topDialog = () => [...document.querySelectorAll(".dlg")].pop() || null;
  var rowById = (id) => [...document.querySelectorAll(".op")].find((e) => e.dataset.id === id) || null;
  function IconButton({ label, icon, size, className = "ib", nav, ...rest }) {
    return /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: nav ? className + " nav" : className, "aria-label": label, title: label, ...rest }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: icon, s: size }), nav && /* @__PURE__ */ import_react3.default.createElement("span", { className: "lbl", "aria-hidden": "true" }, label));
  }
  function Dialog({ title, label, onClose, children, band, before, alert, initialFocus }) {
    const ref = (0, import_react3.useRef)(null);
    const pressed = (0, import_react3.useRef)(false);
    const closeRef = (0, import_react3.useRef)(onClose);
    closeRef.current = onClose;
    const [opener] = (0, import_react3.useState)(() => document.activeElement);
    (0, import_react3.useEffect)(() => {
      const openerId = opener && opener.dataset ? opener.dataset.id : null;
      const first = initialFocus && initialFocus.current;
      (first || ref.current).focus();
      const onKey = (e) => {
        if (topDialog() !== ref.current) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeRef.current();
          return;
        }
        if (e.key !== "Tab") return;
        const items = [...ref.current.querySelectorAll("button,input,select,textarea,a[href]"), ...document.querySelectorAll(".live button")].filter((x) => !x.disabled && x.getClientRects().length);
        if (!items.length) return;
        const at = items.indexOf(document.activeElement);
        if (e.shiftKey ? at <= 0 : at === items.length - 1 || at < 0 && document.activeElement !== ref.current) {
          e.preventDefault();
          items[e.shiftKey ? items.length - 1 : 0].focus();
        }
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        setTimeout(() => {
          const now = document.activeElement;
          if (now && now !== document.body && now.isConnected) return;
          const to = opener && opener.isConnected && opener !== document.body ? opener : openerId && rowById(openerId) || topDialog() || document.querySelector(".ph button");
          if (to) to.focus();
        }, 0);
      };
    }, []);
    return /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: alert ? "scrim up" : "scrim",
        onMouseDown: (e) => {
          pressed.current = e.target === e.currentTarget;
        },
        onClick: (e) => {
          if (pressed.current && e.target === e.currentTarget) onClose();
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { ref, className: "dlg st", tabIndex: -1, role: alert ? "alertdialog" : "dialog", "aria-modal": "true", "aria-label": label || title, "aria-describedby": alert ? "confirm-text" : void 0, style: band ? { "--q": band } : void 0 }, alert ? /* @__PURE__ */ import_react3.default.createElement("h2", { className: "ah" }, title) : /* @__PURE__ */ import_react3.default.createElement("div", { className: band ? "hd band" : "hd" }, before, /* @__PURE__ */ import_react3.default.createElement("h2", null, title), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Close", icon: "x", onClick: onClose })), children)
    );
  }
  function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }) {
    const cancel = (0, import_react3.useRef)(null);
    return /* @__PURE__ */ import_react3.default.createElement(Dialog, { title, onClose: onCancel, alert: true, initialFocus: cancel }, /* @__PURE__ */ import_react3.default.createElement("p", { id: "confirm-text" }, message), /* @__PURE__ */ import_react3.default.createElement("div", { className: "end" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", ref: cancel, onClick: onCancel }, "Cancel"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "del full", onClick: onConfirm }, confirmLabel)));
  }
  function useDateMarker(text, setDue) {
    const applied = (0, import_react3.useRef)(null);
    const parsed = (0, import_react3.useMemo)(() => extractDateMarker(text), [text]);
    (0, import_react3.useEffect)(() => {
      if (parsed.date && parsed.token !== applied.current) {
        applied.current = parsed.token;
        setDue(parsed.date);
      }
      if (!parsed.token) applied.current = null;
    }, [parsed.date, parsed.token, setDue]);
    return parsed;
  }
  function useTagAutocomplete(value, tags) {
    const partial = (0, import_react3.useMemo)(() => {
      const m = /#([\w-]*)$/.exec(value);
      return m ? m[1] : null;
    }, [value]);
    const suggestions = (0, import_react3.useMemo)(() => {
      if (partial === null) return [];
      const p = partial.toLowerCase();
      return tags.filter((t) => t.name.toLowerCase().startsWith(p)).slice(0, 6);
    }, [partial, tags]);
    const invalid = (0, import_react3.useMemo)(() => {
      const found = value.match(/#([^\s#]+)/g) || [];
      return found.map((s) => s.slice(1)).filter((s) => !TAG_PATTERN.test(s));
    }, [value]);
    return { partial, suggestions, invalid };
  }
  function Form({ onGo, children, ...rest }) {
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        noValidate: true,
        onSubmit: (e) => {
          e.preventDefault();
          onGo();
        },
        onKeyDown: (e) => {
          if (e.key !== "Enter" || e.defaultPrevented || e.target.tagName !== "INPUT" || e.nativeEvent.isComposing) return;
          e.preventDefault();
          onGo();
        },
        onClick: (e) => {
          if (e.target.closest("[data-go]")) onGo();
        },
        ...rest
      },
      children
    );
  }
  function Field({ label, children, className }) {
    return /* @__PURE__ */ import_react3.default.createElement("label", { className: className ? "lb " + className : "lb" }, label, children);
  }
  function DateInput({ value, onChange, ...rest }) {
    return /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        className: "f",
        type: "date",
        value: value || "",
        onChange: (e) => onChange(e.target.value || null),
        onClick: (e) => {
          try {
            e.currentTarget.showPicker();
          } catch (err) {
          }
        },
        ...rest
      }
    );
  }
  function QuadrantField({ value, onChange, disabled }) {
    return /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Quadrant" }, /* @__PURE__ */ import_react3.default.createElement("select", { className: "f", value, disabled, onChange: (e) => onChange(e.target.value) }, QUADRANTS.map((q) => /* @__PURE__ */ import_react3.default.createElement("option", { key: q.id, value: q.id }, q.label))));
  }
  function RepeatField({ value, onChange, disabled, noneLabel = "Does not repeat" }) {
    const [place, setPlace] = (0, import_react3.useState)(null);
    const id = (0, import_react3.useRef)("rep" + Math.random().toString(36).slice(2, 8)).current;
    const trigger = (0, import_react3.useRef)(null);
    const menu = (0, import_react3.useRef)(null);
    const active = !!(value && value.freq);
    const shown = active ? describeSeries(value) : "Does not repeat";
    const close = (refocus) => {
      setPlace(null);
      if (refocus && trigger.current) trigger.current.focus();
    };
    const open = () => {
      const r = trigger.current.getBoundingClientRect();
      const width = Math.max(r.width, 260);
      const below = window.innerHeight - r.bottom;
      const up = below < 330 && r.top > below;
      setPlace({
        left: Math.max(8, Math.min(r.left, window.innerWidth - width - 8)),
        width,
        maxHeight: Math.max(140, (up ? r.top : below) - 16),
        ...up ? { bottom: window.innerHeight - r.top + 4 } : { top: r.bottom + 4 }
      });
    };
    (0, import_react3.useEffect)(() => {
      if (!place) return;
      if (menu.current) menu.current.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
      const shut = () => setPlace(null);
      window.addEventListener("resize", shut);
      return () => window.removeEventListener("resize", shut);
    }, [!!place]);
    const set = (patch) => onChange({ ...value || {}, ...patch });
    const option = (key, on, text, run) => /* @__PURE__ */ import_react3.default.createElement("button", { key, type: "button", "aria-pressed": on, onClick: run }, /* @__PURE__ */ import_react3.default.createElement("span", null, text), on && /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "check", s: 18, w: 3 }));
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "lb" }, /* @__PURE__ */ import_react3.default.createElement("span", { id: id + "l" }, "Repeat"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "f pick", id, ref: trigger, disabled, "aria-expanded": !!place, "aria-labelledby": id + "l " + id, title: shown, onClick: () => place ? close(true) : open() }, /* @__PURE__ */ import_react3.default.createElement("span", null, shown), /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "chevron", s: 16 })), place && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cover", onClick: () => close(true) }), /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        ref: menu,
        className: "menu",
        role: "group",
        "aria-label": "Repeat options",
        style: place,
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            close(true);
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            const all = [...menu.current.querySelectorAll("button")];
            const at = all.indexOf(document.activeElement);
            if (at < 0) return;
            e.preventDefault();
            all[(at + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus();
          }
        },
        onBlur: (e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPlace(null);
        }
      },
      option("none", !active, noneLabel, () => {
        close(true);
        onChange(null);
      }),
      FREQUENCIES.map((f) => option(f.id, active && value.freq === f.id, f.label, () => set({ freq: f.id }))),
      active && /* @__PURE__ */ import_react3.default.createElement("div", { className: "ends" }, /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Ends (optional)" }, /* @__PURE__ */ import_react3.default.createElement(DateInput, { value: value.until, onChange: (v) => set({ until: v || null }) })), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: () => close(true) }, "Done"))
    )));
  }
  function AddForm({ tags, tagMap, defaultQuad, onAdd, inSheet, inputRef }) {
    const [text, setText] = (0, import_react3.useState)("");
    const [due, setDue] = (0, import_react3.useState)("");
    const [quad, setQuad] = (0, import_react3.useState)(defaultQuad);
    const [repeat, setRepeat] = (0, import_react3.useState)(null);
    const [index, setIndex] = (0, import_react3.useState)(0);
    const own = (0, import_react3.useRef)(null);
    const input = inputRef || own;
    const { partial, suggestions, invalid } = useTagAutocomplete(text, tags);
    const marker = useDateMarker(text, setDue);
    const listId = inSheet ? "sheet-tags" : "bar-tags";
    (0, import_react3.useEffect)(() => setIndex(0), [suggestions.length]);
    const accept = (t) => {
      setText((d) => d.replace(/#([\w-]*)$/, "#" + t.name + " "));
      if (input.current) input.current.focus();
    };
    const fresh = (text.match(/#([\w-]+)/g) || []).map((s) => s.slice(1)).filter((n) => !tagMap[tagKey(n)] && n !== partial);
    let hint = "", bad = false;
    if (invalid.length) {
      hint = `Tags can only use letters, numbers and hyphens`;
      bad = true;
    } else if (marker.unknown) {
      hint = `!${marker.unknown} isn't a date, try !fri`;
      bad = true;
    } else if (fresh.length) hint = "New tag: " + fresh.join(", ");
    else if (marker.date) hint = "Due " + formatDue(marker.date);
    const submit = () => {
      if (onAdd(text, due, quad, repeat)) {
        setText("");
        setDue("");
        setRepeat(null);
      } else if (input.current) input.current.focus();
    };
    const onKeyDown = (e) => {
      if (!suggestions.length) return;
      const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? suggestions.length - 1 : 0;
      if (step) {
        e.preventDefault();
        setIndex((i) => (i + step) % suggestions.length);
      } else if (e.key === "Enter" || e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        accept(suggestions[index] || suggestions[0]);
      } else if (e.key === "Escape") {
        e.stopPropagation();
        setText((d) => d + " ");
      }
    };
    const main = /* @__PURE__ */ import_react3.default.createElement("div", { className: "lb t" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "lh" }, /* @__PURE__ */ import_react3.default.createElement("label", { htmlFor: listId + "-in" }, inSheet ? "Task" : "New task"), /* @__PURE__ */ import_react3.default.createElement("span", { role: "status", className: bad ? "hint late" : "hint", title: hint }, hint)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sug" }, /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        className: "f",
        id: listId + "-in",
        ref: input,
        value: text,
        autoComplete: "off",
        enterKeyHint: "done",
        placeholder: "# to tag, ! for a date",
        role: "combobox",
        "aria-autocomplete": "list",
        "aria-expanded": suggestions.length > 0,
        "aria-controls": listId,
        "aria-activedescendant": suggestions.length ? listId + index : void 0,
        onChange: (e) => setText(e.target.value),
        onKeyDown
      }
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "menu", id: listId, role: "listbox", "aria-label": "Matching tags", hidden: !suggestions.length }, suggestions.map((t, i) => /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        key: t.name,
        id: listId + i,
        role: "option",
        "aria-selected": i === index,
        onMouseDown: (e) => e.preventDefault(),
        onClick: () => accept(t)
      },
      /* @__PURE__ */ import_react3.default.createElement("b", { style: { color: tintOf(t.color) } }, "#"),
      t.name
    )))));
    const when = /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Due date" }, /* @__PURE__ */ import_react3.default.createElement(DateInput, { value: due, onChange: (v) => setDue(v || "") }));
    const where = /* @__PURE__ */ import_react3.default.createElement(QuadrantField, { value: quad, onChange: setQuad });
    const again = /* @__PURE__ */ import_react3.default.createElement(RepeatField, { value: repeat, onChange: setRepeat });
    return inSheet ? /* @__PURE__ */ import_react3.default.createElement(Form, { className: "st", onGo: submit }, main, where, /* @__PURE__ */ import_react3.default.createElement("div", { className: "two" }, when, again), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "pri" }, "Add task")) : /* @__PURE__ */ import_react3.default.createElement(Form, { className: "bar add", onGo: submit }, main, when, where, again, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "pri" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "plus", s: 18 }), "Add"));
  }
  function AddSheet({ onClose, ...form }) {
    const input = (0, import_react3.useRef)(null);
    return /* @__PURE__ */ import_react3.default.createElement(Dialog, { title: "Add Task", onClose, initialFocus: input }, /* @__PURE__ */ import_react3.default.createElement(AddForm, { ...form, inSheet: true, inputRef: input }));
  }
  function TagToggle({ tag, on, count, onClick, disabled }) {
    return /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "tf", "aria-pressed": on, disabled, onClick }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "hs", "aria-hidden": "true", style: { color: tintOf(tag.color) } }, on ? /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "check", s: 12, w: 3 }) : "#"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "tnm" }, tag.name), count !== void 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "tn" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, ", "), count, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, count === 1 ? " task" : " tasks"))));
  }
  function DetailPanel({ task, tags, onClose, onPatch, onDelete, onFinish, onNewTag, readOnly, series, onEndSeries, onMakeRecurring, onUpdateSeries }) {
    const q = QMAP[task.quad] || QUADRANTS[0];
    const [rows] = (0, import_react3.useState)(() => Math.min(8, Math.max(3, String(task.desc || "").split("\n").length)));
    const links = [...new Set(String(task.desc || "").match(/https?:\/\/[^\s]+/g) || [])];
    const has = (n) => (task.tags || []).some((x) => tagKey(x) === tagKey(n));
    const [newTag, setNewTag] = (0, import_react3.useState)(null);
    const [tagError, setTagError] = (0, import_react3.useState)("");
    const adder = (0, import_react3.useRef)(null);
    const stopTag = () => {
      setNewTag(null);
      setTagError("");
      focusSoon(() => adder.current);
    };
    const saveTag = () => {
      const r = onNewTag(task, newTag);
      if (r.ok) stopTag();
      else setTagError(r.error);
    };
    const flip = (n) => onPatch(task.id, { tags: has(n) ? task.tags.filter((x) => tagKey(x) !== tagKey(n)) : [...task.tags || [], n] });
    const finish = /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "ck", role: "checkbox", "aria-checked": !!task.done, "aria-label": "Complete this task", title: task.done ? "Put back on the board" : "Complete this task", disabled: readOnly, onClick: () => onFinish(task.id) }, /* @__PURE__ */ import_react3.default.createElement("i", null, task.done && /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "check", s: 14, w: 4 })));
    return /* @__PURE__ */ import_react3.default.createElement(Dialog, { title: "Task Details", onClose, band: q.color, before: finish }, /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Task" }, /* @__PURE__ */ import_react3.default.createElement("textarea", { className: "f ttl2", rows: 2, value: task.title, disabled: readOnly, onChange: (e) => onPatch(task.id, { title: e.target.value.replace(/\s*\n\s*/g, " ") }) })), /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Notes" }, /* @__PURE__ */ import_react3.default.createElement("textarea", { className: "f notes", rows, value: task.desc || "", disabled: readOnly, onChange: (e) => onPatch(task.id, { desc: e.target.value }) })), links.length > 0 && /* @__PURE__ */ import_react3.default.createElement("div", { className: "links", role: "group", "aria-label": "Links in the notes" }, links.map((u) => /* @__PURE__ */ import_react3.default.createElement("a", { key: u, href: u, target: "_blank", rel: "noopener noreferrer" }, u.replace(/^https?:\/\/(www\.)?/, ""), /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, " (opens in a new tab)")))), /* @__PURE__ */ import_react3.default.createElement(QuadrantField, { value: task.quad, disabled: readOnly, onChange: (v) => onPatch(task.id, { quad: v }) }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "two" }, /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Due date" }, /* @__PURE__ */ import_react3.default.createElement(DateInput, { value: task.due, disabled: readOnly, onChange: (v) => onPatch(task.id, { due: v }) })), /* @__PURE__ */ import_react3.default.createElement(
      RepeatField,
      {
        value: series ? { freq: series.freq, until: series.until || null } : null,
        disabled: readOnly || !series && task.done,
        noneLabel: series ? "Stop repeating" : "Does not repeat",
        onChange: (v) => {
          if (!v) {
            if (series) onEndSeries(series.id);
          } else if (series) onUpdateSeries(series.id, v);
          else onMakeRecurring(task.id, v);
        }
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "chips", role: "group", "aria-label": "Tags" }, tags.length ? tags.map((t) => /* @__PURE__ */ import_react3.default.createElement(TagToggle, { key: t.name, tag: t, on: has(t.name), disabled: readOnly, onClick: () => flip(t.name) })) : null, !readOnly && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "tf", ref: adder, "aria-expanded": newTag !== null, onClick: () => newTag === null ? setNewTag("") : stopTag() }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "nw" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "plus", s: 14, w: 3 }), "New tag"))), newTag !== null && /* @__PURE__ */ import_react3.default.createElement(Form, { className: "inl", onGo: saveTag }, /* @__PURE__ */ import_react3.default.createElement(Field, { label: "New tag name", className: "grow" }, /* @__PURE__ */ import_react3.default.createElement("input", { className: "f", autoFocus: true, autoCapitalize: "off", autoComplete: "off", value: newTag, onChange: (e) => setNewTag(e.target.value), onKeyDown: (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        stopTag();
      }
    } })), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "sec" }, "Add tag")), /* @__PURE__ */ import_react3.default.createElement("div", { role: "alert", className: "slot" }, tagError && /* @__PURE__ */ import_react3.default.createElement("div", { className: "err" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "alert" }), /* @__PURE__ */ import_react3.default.createElement("span", null, tagError))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "ends2" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "del", disabled: readOnly, onClick: () => onDelete(task.id) }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "trash", s: 18 }), "Delete"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "pri", onClick: onClose }, "Close")));
  }
  function TaskRow({ task, tagMap, late, canRename, readOnly, onFinish, onRename, onOpen }) {
    const [draft, setDraft] = (0, import_react3.useState)(null);
    const timer = (0, import_react3.useRef)(null);
    const input = (0, import_react3.useRef)(null);
    const editing = draft !== null;
    const title = task.title || "Untitled";
    (0, import_react3.useEffect)(() => () => clearTimeout(timer.current), []);
    (0, import_react3.useEffect)(() => {
      if (editing && input.current) {
        input.current.focus();
        input.current.select();
      }
    }, [editing]);
    const stop = (save, refocus) => {
      const v = (draft || "").trim();
      if (save && v && v !== task.title) onRename(task.id, v);
      setDraft(null);
      if (refocus) focusSoon(() => rowById(task.id));
    };
    return /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "row",
        draggable: canRename && !editing && !readOnly,
        onDragStart: (e) => {
          clearTimeout(timer.current);
          e.dataTransfer.setData("text/plain", task.id);
          e.dataTransfer.effectAllowed = "move";
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "ck", role: "checkbox", "aria-checked": false, "aria-label": "Complete " + title, disabled: readOnly, onClick: () => onFinish(task.id) }, /* @__PURE__ */ import_react3.default.createElement("i", null)),
      editing ? /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          ref: input,
          className: "f ren",
          "aria-label": "Rename " + title,
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onBlur: () => stop(true),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === "Escape") {
              e.stopPropagation();
              stop(e.key === "Enter", true);
            }
          }
        }
      ) : /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: "op",
          role: "button",
          tabIndex: 0,
          "data-id": task.id,
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen(task.id);
            }
          },
          onClick: (e) => {
            clearTimeout(timer.current);
            if (!canRename || readOnly || !e.detail) onOpen(task.id);
            else if (e.detail === 1) timer.current = setTimeout(() => onOpen(task.id), 190);
          },
          onDoubleClick: () => {
            clearTimeout(timer.current);
            if (canRename && !readOnly) setDraft(task.title || "");
          }
        },
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "tt" }, title),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "meta" }, task.desc ? /* @__PURE__ */ import_react3.default.createElement("span", { role: "img", "aria-label": "Has notes" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "note", s: 16 })) : null, task.seriesId ? /* @__PURE__ */ import_react3.default.createElement("span", { role: "img", "aria-label": "Repeats" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "repeat", s: 16 })) : null, (task.tags || []).map((n) => {
          const t = tagMap[tagKey(n)] || { name: n };
          return /* @__PURE__ */ import_react3.default.createElement("span", { key: n, className: "tg" }, /* @__PURE__ */ import_react3.default.createElement("b", { style: { color: tintOf(t.color) } }, "#"), t.name);
        }), task.due ? /* @__PURE__ */ import_react3.default.createElement("span", { className: late ? "due late" : "due" }, late && /* @__PURE__ */ import_react3.default.createElement("span", { role: "img", "aria-label": "Overdue" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "alert", s: 15 })), formatDue(task.due)) : null)
      )
    );
  }
  function Quadrant({ q, tasks, big, loading, emptyText, collapsed, toggleGroup, onFocus, onDrop, readOnly, ...row }) {
    const [over, setOver] = (0, import_react3.useState)(false);
    const depth = (0, import_react3.useRef)(0);
    const groups = (0, import_react3.useMemo)(() => {
      const g = {};
      sortTasks(tasks).forEach((t) => {
        const b = bucketOf(t);
        (g[b] = g[b] || []).push(t);
      });
      return BUCKET_ORDER.filter((b) => g[b]).map((b) => [b, g[b]]);
    }, [tasks]);
    const leave = () => {
      depth.current = 0;
      setOver(false);
    };
    return /* @__PURE__ */ import_react3.default.createElement(
      "section",
      {
        className: over ? "pane over" : "pane",
        "aria-label": q.label,
        style: { "--q": q.color },
        onDragEnter: () => {
          depth.current++;
          if (!readOnly) setOver(true);
        },
        onDragOver: (e) => {
          if (!readOnly) e.preventDefault();
        },
        onDragLeave: () => {
          if (--depth.current <= 0) leave();
        },
        onDrop: (e) => {
          e.preventDefault();
          leave();
          const id = e.dataTransfer.getData("text/plain");
          if (id && !readOnly) onDrop(id, q.id);
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "ph" }, /* @__PURE__ */ import_react3.default.createElement("h2", null, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "aria-expanded": big, title: big ? "Show all four quadrants" : "Show only this quadrant", onClick: onFocus }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "num", "aria-hidden": "true" }, q.numeral), /* @__PURE__ */ import_react3.default.createElement("span", null, q.label), /* @__PURE__ */ import_react3.default.createElement("span", { className: "cnt" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, ", "), loading ? "" : tasks.length, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, loading ? "loading" : tasks.length === 1 ? " task" : " tasks")), big ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "all" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, ", "), "Show all") : /* @__PURE__ */ import_react3.default.createElement("span", { className: "mx" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "max", s: 16 }))))),
      !tasks.length && /* @__PURE__ */ import_react3.default.createElement("div", { className: "none" }, emptyText),
      groups.map(([bucket, list]) => {
        const key = q.id + ":" + bucket;
        const shut = !!collapsed[key];
        return /* @__PURE__ */ import_react3.default.createElement("div", { key: bucket, className: shut ? "grp shut" : "grp" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "g" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "aria-expanded": !shut, onClick: () => toggleGroup(key) }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "chevron", s: 14 }), bucket, shut && /* @__PURE__ */ import_react3.default.createElement("span", { className: "gn" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, ", "), list.length, /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, " hidden")))), list.map((t) => /* @__PURE__ */ import_react3.default.createElement(TaskRow, { key: t.id, task: t, late: bucket === "Overdue", readOnly, ...row })));
      })
    );
  }
  function CompletedPanel({ tasks, tagMap, onRestore, onDelete, onClose, readOnly }) {
    const [q, setQ] = (0, import_react3.useState)("");
    const all = (0, import_react3.useMemo)(
      () => tasks.filter((t) => t.done && !t.deletedAt).sort((a, b) => String(b.completedAt).localeCompare(String(a.completedAt))),
      [tasks]
    );
    const needle = q.trim().toLowerCase();
    const list = needle ? all.filter((t) => (t.title + " " + (t.desc || "") + " " + (t.tags || []).join(" ")).toLowerCase().includes(needle)) : all;
    return /* @__PURE__ */ import_react3.default.createElement(Dialog, { title: "Completed Tasks", onClose }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "find in" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "search" }), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        className: "f",
        "aria-label": "Search completed tasks",
        placeholder: "Search completed tasks",
        value: q,
        onChange: (e) => setQ(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Escape" && q) {
            e.stopPropagation();
            setQ("");
          }
        }
      }
    )), /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt", role: "status" }, !all.length ? "Tasks you complete will show here." : needle ? list.length ? `${list.length} of ${all.length}` : "No matches" : countText(all.length)), /* @__PURE__ */ import_react3.default.createElement("div", null, list.map((t) => /* @__PURE__ */ import_react3.default.createElement("div", { key: t.id, className: "li dn" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "grow" }, t.title || "Untitled", /* @__PURE__ */ import_react3.default.createElement("br", null), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dimt" }, [formatStamp(t.completedAt), (QMAP[t.quad] || QUADRANTS[0]).label].filter(Boolean).join(", "), " ", (t.tags || []).map((n) => /* @__PURE__ */ import_react3.default.createElement("span", { key: n, className: "tg" }, /* @__PURE__ */ import_react3.default.createElement("b", { style: { color: tintOf((tagMap[tagKey(n)] || {}).color) } }, "#"), n, " ")))), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Put back " + (t.title || "task"), title: "Put back on the board", icon: "back", disabled: readOnly, onClick: () => onRestore(t) }), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Delete " + (t.title || "task"), title: "Delete", icon: "trash", disabled: readOnly, onClick: () => onDelete(t.id) })))), /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt" }, "Completed tasks are kept for 2 years, then removed automatically."));
  }
  function SettingsPanel({ tags, tasks, conflicts, onClose, onAddTag, onRenameTag, onRecolour, onDeleteTag, onExportJson, onExportCsv, onImport, importError, onForcePurge, purgeInfo, cfg, onDisconnect, onUpdateToken, seriesCount, counts, readOnly }) {
    const [newTag, setNewTag] = (0, import_react3.useState)("");
    const [error, setError] = (0, import_react3.useState)("");
    const [renaming, setRenaming] = (0, import_react3.useState)(null);
    const [renameText, setRenameText] = (0, import_react3.useState)("");
    const [colouring, setColouring] = (0, import_react3.useState)(null);
    const [advanced, setAdvanced] = (0, import_react3.useState)(false);
    const fileRef = (0, import_react3.useRef)(null);
    const stopRename = (name) => {
      setRenaming(null);
      setError("");
      focusSoon(() => document.querySelector(`[data-ren="${name}"]`));
    };
    const add = () => {
      const r = onAddTag(newTag);
      setError(r.ok ? "" : r.error);
      if (r.ok) setNewTag("");
    };
    const save = (name) => {
      const r = onRenameTag(name, renameText);
      if (r.ok) stopRename(renameText.trim().replace(/^#/, ""));
      else setError(r.error);
    };
    const problem = (text) => /* @__PURE__ */ import_react3.default.createElement("div", { className: "err" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "alert" }), /* @__PURE__ */ import_react3.default.createElement("span", null, text));
    return /* @__PURE__ */ import_react3.default.createElement(Dialog, { title: "Settings", onClose }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "h0" }, "Tags"), /* @__PURE__ */ import_react3.default.createElement(Form, { className: "inl", onGo: add }, /* @__PURE__ */ import_react3.default.createElement(Field, { label: "New tag name", className: "grow" }, /* @__PURE__ */ import_react3.default.createElement("input", { className: "f", value: newTag, autoCapitalize: "off", autoComplete: "off", disabled: readOnly, onChange: (e) => setNewTag(e.target.value) })), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "sec", disabled: readOnly }, "Add")), /* @__PURE__ */ import_react3.default.createElement("div", { role: "alert", className: "slot" }, error && problem(error)), /* @__PURE__ */ import_react3.default.createElement("div", null, !tags.length && /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt" }, "No tags yet. Add one here, or type # and a name in a new task."), tags.map((t) => /* @__PURE__ */ import_react3.default.createElement("div", { key: t.name }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "li" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sw", "aria-expanded": colouring === t.name, "aria-label": "Colour for " + t.name, title: "Change colour", disabled: readOnly, onClick: () => setColouring(colouring === t.name ? null : t.name) }, /* @__PURE__ */ import_react3.default.createElement("i", { style: { background: tintOf(t.color) } })), /* @__PURE__ */ import_react3.default.createElement("span", { className: "grow" }, t.name), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dimt" }, countText(counts[tagKey(t.name)] || 0)), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Rename " + t.name, title: "Rename", icon: "pen", size: 18, "data-ren": t.name, disabled: readOnly, onClick: () => {
      setRenaming(t.name);
      setRenameText(t.name);
      setError("");
    } }), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Delete " + t.name, title: "Delete", icon: "trash", size: 18, disabled: readOnly, onClick: () => onDeleteTag(t.name) })), colouring === t.name && /* @__PURE__ */ import_react3.default.createElement("div", { className: "chips0", role: "group", "aria-label": "Colours for " + t.name }, TAG_COLOURS.map((c) => {
      const on = tintOf(t.color) === c.tint;
      return /* @__PURE__ */ import_react3.default.createElement("button", { key: c.name, type: "button", className: "sw", "aria-pressed": on, "aria-label": c.name, title: c.name, onClick: () => onRecolour(t.name, c.value) }, /* @__PURE__ */ import_react3.default.createElement("i", { style: { background: c.tint } }, on && /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "check", s: 16, w: 3 })));
    })), renaming === t.name && /* @__PURE__ */ import_react3.default.createElement(Form, { className: "inl ren2", onGo: () => save(t.name) }, /* @__PURE__ */ import_react3.default.createElement("input", { className: "f grow", autoFocus: true, "aria-label": "New name for " + t.name, autoCapitalize: "off", autoComplete: "off", value: renameText, onFocus: (e) => e.target.select(), onChange: (e) => setRenameText(e.target.value), onKeyDown: (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        stopRename(t.name);
      }
    } }), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "pri" }, "Save"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: () => stopRename(t.name) }, "Cancel"))))), /* @__PURE__ */ import_react3.default.createElement("h3", null, "Backup"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt" }, "Keep a copy somewhere other than this browser."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wrap" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: onExportJson }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "down", s: 18 }), "Export backup"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", disabled: readOnly, onClick: () => fileRef.current && fileRef.current.click() }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "up", s: 18 }), "Import backup"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: onExportCsv }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "down", s: 18 }), "Completed list (CSV)")), /* @__PURE__ */ import_react3.default.createElement("input", { ref: fileRef, type: "file", accept: "application/json,.json", hidden: true, "aria-label": "Backup file", onChange: (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) onImport(f);
      e.target.value = "";
    } }), /* @__PURE__ */ import_react3.default.createElement("div", { role: "alert", className: "slot" }, importError && problem(importError)), /* @__PURE__ */ import_react3.default.createElement("h3", null, "Sync"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "brk" }, cfg ? `Connected to ${cfg.owner}/${cfg.repo}` : "Not connected."), cfg && /* @__PURE__ */ import_react3.default.createElement("div", { className: "wrap" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: onUpdateToken }, "Update token"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: onDisconnect }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "out", s: 18 }), "Disconnect this device")), /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "adv", "aria-expanded": advanced, onClick: () => setAdvanced(!advanced) }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "chevron", s: 16 }), "Advanced")), advanced && /* @__PURE__ */ import_react3.default.createElement("div", { className: "st" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt" }, tasks.length, " records, ", seriesCount, " repeating tasks, ", conflicts.length, " conflicts, data version ", SCHEMA_VERSION, ". Completed tasks are kept for ", COMPLETED_RETENTION_DAYS, " days, and records of deleted ones for ", TOMBSTONE_RETENTION_DAYS, "."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt" }, "Cleaning up now would remove ", purgeInfo.tasks + purgeInfo.conflicts, " old ", purgeInfo.tasks + purgeInfo.conflicts === 1 ? "record" : "records", "."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wrap" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", disabled: readOnly, onClick: onForcePurge }, "Clean up old records"))));
  }
  function Toast({ undo, note, onUndo, onExpire, onNote, onShow }) {
    const show = undo && (!note || undo.at >= note.at) ? undo : note;
    const expire = (0, import_react3.useRef)(null);
    expire.current = () => show === undo ? onExpire() : onNote(null);
    (0, import_react3.useEffect)(() => {
      if (!show) return;
      const id = setTimeout(() => expire.current(), Math.max(0, UNDO_WINDOW_MS - (Date.now() - show.at)));
      return () => clearTimeout(id);
    }, [show]);
    const isUndo = show && show === undo;
    const text = !show ? "" : !isUndo ? show.text : undo.kind === "complete" ? "Completed: " + undo.title : undo.kind === "delete" ? "Deleted: " + undo.title : undo.title;
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "live", role: "status" }, show && /* @__PURE__ */ import_react3.default.createElement("div", { className: "toast" }, /* @__PURE__ */ import_react3.default.createElement("span", null, text), isUndo && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "un", onClick: () => onUndo(undo) }, "Undo"), !isUndo && show.hidden && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "un", onClick: onShow }, "Show")));
  }
  function Banner({ message, action, onAction, onDismiss, good }) {
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: good ? "ban" : "ban bad", role: good ? "status" : "alert" }, /* @__PURE__ */ import_react3.default.createElement("span", null, message), action && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: good ? "pri" : "sec", onClick: onAction }, action), onDismiss && /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Dismiss", icon: "x", onClick: onDismiss }));
  }
  function BoardPicture() {
    const tile = (x, y, color, long, short, ticked) => /* @__PURE__ */ import_react3.default.createElement("g", { key: color }, /* @__PURE__ */ import_react3.default.createElement("rect", { x: x - 400 * (x < 120), y: y - 400 * (y < 120), width: "520", height: "520", fill: color }), /* @__PURE__ */ import_react3.default.createElement("g", { fill: "none", stroke: "#12242c", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ import_react3.default.createElement("rect", { x: x + 24, y: y + 38, width: "17", height: "17", rx: "4" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: `M${x + 52} ${y + 46.5}h${long}` }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: x + 24, y: y + 68, width: "17", height: "17", rx: "4" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: `M${x + 52} ${y + 76.5}h${short}` }), ticked && /* @__PURE__ */ import_react3.default.createElement("path", { d: `m${x + 28} ${y + 76 - (y < 120 ? 30 : 0)} 4 5 11-15` })));
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "pic" }, /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 240 240", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "A task board split into four coloured quadrants" }, tile(0, 0, QUADRANTS[0].color, 44, 28, true), tile(120, 0, QUADRANTS[1].color, 32, 46), tile(0, 120, QUADRANTS[2].color, 30, 42, true), tile(120, 120, QUADRANTS[3].color, 44, 24)));
  }
  function Setup({ initial, onDone, onCancel }) {
    const [owner, setOwner] = (0, import_react3.useState)(initial && initial.owner || "");
    const [repo, setRepo] = (0, import_react3.useState)(initial && initial.repo || "matrix-data");
    const [token, setToken] = (0, import_react3.useState)("");
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const [error, setError] = (0, import_react3.useState)("");
    const connect = async () => {
      if (busy) return;
      setError("");
      const cfg = { owner: owner.trim(), repo: repo.trim(), token: token.trim(), branch: "main" };
      if (!cfg.owner || !cfg.repo || !cfg.token) {
        setError("Fill in all three fields to connect.");
        return;
      }
      setBusy(true);
      const r = await verify(cfg);
      setBusy(false);
      if (!r.ok) {
        setError(sentence(r.message));
        return;
      }
      await saveConfig(cfg);
      onDone(cfg);
    };
    const plain = { className: "f", autoCapitalize: "off", autoCorrect: "off", spellCheck: false };
    return /* @__PURE__ */ import_react3.default.createElement("main", { className: "sign" }, /* @__PURE__ */ import_react3.default.createElement(BoardPicture, null), /* @__PURE__ */ import_react3.default.createElement(Form, { className: "sf st", onGo: connect }, /* @__PURE__ */ import_react3.default.createElement("h1", null, onCancel ? "Update your token" : "Connect your tasks"), /* @__PURE__ */ import_react3.default.createElement("p", null, onCancel ? "Paste a new GitHub access token. Your tasks stay where they are." : "Your tasks are kept in your own private GitHub repository. These details stay in this browser and are only sent to GitHub."), /* @__PURE__ */ import_react3.default.createElement(Field, { label: "GitHub username" }, /* @__PURE__ */ import_react3.default.createElement("input", { ...plain, autoComplete: "username", value: owner, onChange: (e) => setOwner(e.target.value) })), /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Private repository name" }, /* @__PURE__ */ import_react3.default.createElement("input", { ...plain, value: repo, onChange: (e) => setRepo(e.target.value) })), /* @__PURE__ */ import_react3.default.createElement(Field, { label: "Access token" }, /* @__PURE__ */ import_react3.default.createElement("input", { ...plain, type: "password", autoComplete: "off", "aria-describedby": "tokhelp", placeholder: "github_pat_...", value: token, onChange: (e) => setToken(e.target.value) })), /* @__PURE__ */ import_react3.default.createElement("div", { role: "alert", className: "slot" }, error && /* @__PURE__ */ import_react3.default.createElement("div", { className: "err" }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "alert" }), /* @__PURE__ */ import_react3.default.createElement("span", null, error))), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "data-go": true, className: "pri", disabled: busy }, busy ? "Checking\u2026" : "Connect"), onCancel && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "sec", onClick: onCancel }, "Back to my tasks"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt", id: "tokhelp" }, "The token only needs permission to read and write Contents in this one repository. You can cancel it in GitHub at any time.")));
  }
  var sentence = (s) => {
    const t = String(s || "").replace(/ \u2014 /g, ". ").replace(/(^|\. )([a-z])/g, (m, a, b) => a + b.toUpperCase());
    return /[.!?]$/.test(t) ? t : t + ".";
  };
  function App() {
    const [state, setState] = (0, import_react3.useState)(EMPTY);
    const [ready, setReady] = (0, import_react3.useState)(false);
    const [readOnly, setReadOnly] = (0, import_react3.useState)(false);
    const [cfg, setCfg] = (0, import_react3.useState)(null);
    const [needsSetup, setNeedsSetup] = (0, import_react3.useState)(false);
    const [syncing, setSyncing] = (0, import_react3.useState)(false);
    const [remoteError, setRemoteError] = (0, import_react3.useState)(null);
    const [incoming, setIncoming] = (0, import_react3.useState)(null);
    const [lastSync, setLastSync] = (0, import_react3.useState)(null);
    const [pending, setPending] = (0, import_react3.useState)(false);
    const [clockTick, setClockTick] = (0, import_react3.useState)(0);
    const [collapsed, setCollapsed] = (0, import_react3.useState)({});
    const [activeTags, setActiveTags] = (0, import_react3.useState)([]);
    const [filterMode, setFilterMode] = (0, import_react3.useState)("or");
    const [query, setQuery] = (0, import_react3.useState)("");
    const [searchOpen, setSearchOpen] = (0, import_react3.useState)(false);
    const [focusQuad, setFocusQuad] = (0, import_react3.useState)(null);
    const [isMobile, setIsMobile] = (0, import_react3.useState)(false);
    const [detailId, setDetailId] = (0, import_react3.useState)(null);
    const [adding, setAdding] = (0, import_react3.useState)(false);
    const [showCompleted, setShowCompleted] = (0, import_react3.useState)(false);
    const [showSettings, setShowSettings] = (0, import_react3.useState)(false);
    const [undo, setUndo] = (0, import_react3.useState)(null);
    const [confirm, setConfirm] = (0, import_react3.useState)(null);
    const [saveError, setSaveError] = (0, import_react3.useState)(null);
    const [importError, setImportError] = (0, import_react3.useState)("");
    const dayStamp = useDayTick();
    const stateRef = (0, import_react3.useRef)(state);
    const saveTimer = (0, import_react3.useRef)(null);
    const pushTimer = (0, import_react3.useRef)(null);
    const bootstrapped = (0, import_react3.useRef)(false);
    const shaRef = (0, import_react3.useRef)(null);
    const cfgRef = (0, import_react3.useRef)(null);
    const dirtyRef = (0, import_react3.useRef)(false);
    const inFlight = (0, import_react3.useRef)(false);
    const failingSince = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      cfgRef.current = cfg;
    }, [cfg]);
    (0, import_react3.useEffect)(() => {
      stateRef.current = state;
    }, [state]);
    (0, import_react3.useEffect)(() => {
      const check = () => setIsMobile(window.innerWidth < 820);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }, []);
    const normalise = (d) => ({
      version: SCHEMA_VERSION,
      tags: d.tags || [],
      series: d.series || [],
      conflicts: d.conflicts || [],
      tasks: (d.tasks || []).map((t) => ({ desc: "", updatedAt: nowUTC(), ...t }))
    });
    (0, import_react3.useEffect)(() => {
      (async () => {
        const local = await loadLocal();
        if (!local.ok) setSaveError(local.error);
        if (local.data) {
          if ((local.data.version || 1) > SCHEMA_VERSION) {
            setState({ ...EMPTY, ...local.data });
            setReadOnly(true);
          } else {
            setState(reconcile(EMPTY, normalise(local.data)));
          }
        }
        const saved = await loadConfig();
        if (saved && saved.token) {
          setCfg(saved);
        } else {
          setNeedsSetup(true);
        }
        setReady(true);
      })();
    }, []);
    const flush = (0, import_react3.useCallback)(async () => {
      clearTimeout(saveTimer.current);
      if (readOnly) return;
      const r = await saveLocal(stateRef.current);
      setSaveError(r.ok ? null : r.error || "unknown storage error");
    }, [readOnly]);
    const scheduleSave = (0, import_react3.useCallback)((immediate) => {
      clearTimeout(saveTimer.current);
      if (immediate) {
        flush();
        return;
      }
      saveTimer.current = setTimeout(flush, LOCAL_SAVE_DEBOUNCE_MS);
    }, [flush]);
    (0, import_react3.useEffect)(() => {
      if (!ready) return;
      if (!bootstrapped.current) {
        bootstrapped.current = true;
        return;
      }
      scheduleSave(false);
    }, [state, ready, scheduleSave]);
    (0, import_react3.useEffect)(() => {
      const onHide = () => {
        if (document.visibilityState === "hidden") flush();
      };
      document.addEventListener("visibilitychange", onHide);
      window.addEventListener("pagehide", flush);
      return () => {
        document.removeEventListener("visibilitychange", onHide);
        window.removeEventListener("pagehide", flush);
      };
    }, [flush]);
    const editing = !!(detailId || adding || confirm || showSettings);
    const editingRef = (0, import_react3.useRef)(editing);
    (0, import_react3.useEffect)(() => {
      editingRef.current = editing;
    }, [editing]);
    const noteFailure = (r) => {
      if (r.kind === "auth" || r.kind === "missing" || r.kind === "corrupt") {
        setRemoteError({ hard: true, message: r.message });
        failingSince.current = null;
        return;
      }
      if (!failingSince.current) failingSince.current = Date.now();
      setRemoteError({
        hard: Date.now() - failingSince.current > 12e4,
        message: r.message
      });
    };
    const clearFailure = () => {
      failingSince.current = null;
      setRemoteError(null);
    };
    const pull = (0, import_react3.useCallback)(async (opts) => {
      const c = cfgRef.current;
      if (!c || readOnly) return;
      setSyncing(true);
      const r = await fetchRemote(c);
      setSyncing(false);
      if (!r.ok) {
        noteFailure(r);
        return;
      }
      clearFailure();
      setLastSync(Date.now());
      if (!r.data) {
        shaRef.current = r.sha;
        dirtyRef.current = true;
        return;
      }
      if ((r.data.version || 1) > SCHEMA_VERSION) {
        setReadOnly(true);
        return;
      }
      const theirs = normalise(r.data);
      const merged = reconcile(stateRef.current, theirs);
      const sendRest = () => {
        /* An edit made offline, or whose save failed, is still waiting. */
        if (hasUnsent(merged, theirs)) markDirty(!dirtyRef.current);
      };
      const changed = JSON.stringify(merged) !== JSON.stringify(stateRef.current);
      if (!changed) {
        shaRef.current = r.sha;
        setIncoming(null);
        sendRest();
        return;
      }
      if (editingRef.current && !(opts && opts.force)) {
        /* Keep the old sha while these changes wait. A save made in the
           meantime is then rejected by GitHub and merged, not overwritten. */
        setIncoming(normalise(r.data));
        return;
      }
      shaRef.current = r.sha;
      setState(merged);
      setIncoming(null);
      sendRest();
      dirtyRef.current = true;
      scheduleSave(true);
    }, [readOnly, scheduleSave]);
    const push = (0, import_react3.useCallback)(async () => {
      const c = cfgRef.current;
      if (!c || readOnly || inFlight.current || !dirtyRef.current) return;
      inFlight.current = true;
      setSyncing(true);
      let sent = stateRef.current;
      let r = await pushRemote(c, sent, shaRef.current, "Update tasks");
      if (!r.ok && r.kind === "conflict") {
        const latest = await fetchRemote(c);
        if (latest.ok && latest.data) {
          const merged = reconcile(stateRef.current, normalise(latest.data));
          setState(merged);
          setIncoming(null);
          stateRef.current = merged;
          sent = merged;
          shaRef.current = latest.sha;
          await saveLocal(merged);
          r = await pushRemote(c, merged, latest.sha, "Update tasks (merged)");
        }
      }
      inFlight.current = false;
      setSyncing(false);
      if (!r.ok) {
        noteFailure(r);
        return;
      }
      clearFailure();
      shaRef.current = r.sha;
      setLastSync(Date.now());
      if (stateRef.current !== sent) {
        /* Something changed while this save was on its way: send that too. */
        clearTimeout(pushTimer.current);
        pushTimer.current = setTimeout(push, 400);
        return;
      }
      dirtyRef.current = false;
      setPending(false);
    }, [readOnly]);
    const markDirty = (0, import_react3.useCallback)((immediate) => {
      dirtyRef.current = true;
      setPending(true);
      clearTimeout(pushTimer.current);
      pushTimer.current = setTimeout(push, immediate ? 400 : REMOTE_PUSH_IDLE_MS);
    }, [push]);
    (0, import_react3.useEffect)(() => {
      const id = setInterval(() => setClockTick((n) => n + 1), 2e4);
      return () => clearInterval(id);
    }, []);
    (0, import_react3.useEffect)(() => {
      if (!ready) return;
      setState((st) => {
        const next = generateDue(st, todayFloating(), nowUTC());
        if (next === st) return st;
        scheduleSave(true);
        markDirty(true);
        return next;
      });
    }, [dayStamp, ready]);
    (0, import_react3.useEffect)(() => {
      if (cfg && ready) pull();
    }, [cfg, ready, pull]);
    (0, import_react3.useEffect)(() => {
      if (!cfg) return;
      const tick = () => {
        if (document.visibilityState === "visible") pull();
      };
      const id = setInterval(tick, REMOTE_POLL_MS);
      return () => clearInterval(id);
    }, [cfg, pull]);
    (0, import_react3.useEffect)(() => {
      const onHide = () => {
        if (document.visibilityState === "hidden") push();
      };
      const onShow = () => {
        if (document.visibilityState === "visible") pull();
      };
      document.addEventListener("visibilitychange", onHide);
      document.addEventListener("visibilitychange", onShow);
      window.addEventListener("pagehide", push);
      return () => {
        document.removeEventListener("visibilitychange", onHide);
        document.removeEventListener("visibilitychange", onShow);
        window.removeEventListener("pagehide", push);
      };
    }, [push, pull]);
    const acceptIncoming = () => {
      if (!incoming) return;
      setState((s) => reconcile(s, incoming));
      setIncoming(null);
      scheduleSave(true);
    };
    const disconnect = async () => {
      await clearConfig();
      setCfg(null);
      setNeedsSetup(true);
    };
    const tasks = state.tasks;
    const tags = (0, import_react3.useMemo)(() => state.tags.filter((t) => !t.deletedAt), [state.tags]);
    const tagMap = (0, import_react3.useMemo)(
      () => Object.fromEntries(tags.map((t) => [tagKey(t.name), t])),
      [tags]
    );
    const visible = (0, import_react3.useMemo)(() => {
      const q = query.trim().toLowerCase();
      const wanted = activeTags.map(tagKey);
      return tasks.filter((t) => {
        if (t.deletedAt || t.done) return false;
        if (wanted.length) {
          const has = (t.tags || []).map(tagKey);
          const match = filterMode === "and" ? wanted.every((x) => has.includes(x)) : wanted.some((x) => has.includes(x));
          if (!match) return false;
        }
        if (q && !(t.title + " " + (t.desc || "")).toLowerCase().includes(q)) return false;
        return true;
      });
    }, [tasks, activeTags, filterMode, query]);
    const mutate = (fn, immediate) => {
      setState((s) => fn(s));
      scheduleSave(immediate);
      markDirty(immediate);
    };
    const overTasks = (fn) => (s) => ({ ...s, tasks: fn(s.tasks) });
    const patch = (id, fields, immediate) => mutate(overTasks((ts) => ts.map((t) => t.id === id ? { ...t, ...fields, updatedAt: nowUTC() } : t)), immediate);
    const move = (id, quad) => patch(id, { quad }, true);
    const rename = (id, title) => patch(id, { title }, true);
    const toggle = (id) => {
      const t = tasks.find((x) => x.id === id);
      if (!t) return;
      const finishing = !t.done;
      patch(id, { done: finishing, completedAt: finishing ? nowUTC() : null }, true);
      setUndo(finishing ? { kind: "complete", id, title: t.title, at: Date.now() } : null);
    };
    const restore = (id) => {
      patch(id, { done: false, completedAt: null }, true);
      setUndo(null);
    };
    const doDelete = (id) => {
      const snapshot = tasks.find((x) => x.id === id);
      if (!snapshot) return;
      mutate(overTasks((ts) => ts.map((t) => t.id === id ? { id: t.id, deletedAt: nowUTC(), updatedAt: nowUTC() } : t)), true);
      setUndo({ kind: "delete", id, title: snapshot.title, at: Date.now(), snapshot });
      setDetailId(null);
    };
    const requestDelete = (id) => {
      const t = tasks.find((x) => x.id === id);
      if (!t) return;
      setConfirm({
        title: "Delete this task?",
        message: `"${t.title}" will be removed. You'll have ten seconds to undo.`,
        confirmLabel: "Delete",
        run: () => doDelete(id)
      });
    };
    const runUndo = (u) => {
      if (u.kind === "delete") {
        mutate(overTasks((ts) => ts.map((t) => t.id === u.id ? { ...u.snapshot, updatedAt: nowUTC() } : t)), true);
      } else if (u.kind === "tag") {
        mutate((s) => ({ ...s, tags: u.snapshot.tags, tasks: u.snapshot.tasks }), true);
      } else {
        restore(u.id);
      }
      setUndo(null);
    };
    const toggleGroup = (k) => setCollapsed((p) => ({ ...p, [k]: !p[k] }));
    const endSeries = (id) => {
      const found = (state.series || []).find((r) => r.id === id);
      setConfirm({
        title: "Stop this from repeating?",
        message: found ? `No new occurrences will be created after this. Tasks already on the board stay where they are.` : "No new occurrences will be created.",
        confirmLabel: "End series",
        run: () => mutate((st) => ({
          ...st,
          series: (st.series || []).map((r) => r.id === id ? { ...r, deletedAt: nowUTC(), updatedAt: nowUTC() } : r)
        }), true)
      });
    };
    const makeRecurring = (id, repeat) => {
      if (!repeat || !repeat.freq) return;
      const t = tasks.find((x) => x.id === id);
      if (!t || t.done) return;
      const stamp2 = nowUTC();
      const today2 = todayFloating();
      const start = t.due || today2;
      const seriesId = uid();
      let next = 0;
      if (start < today2) {
        next = 1;
        while (next < 600 && occurrenceDate(start, repeat.freq, next) < today2) next++;
      }
      const series = {
        id: seriesId,
        title: t.title,
        quad: t.quad,
        tags: (t.tags || []).slice(),
        desc: t.desc || "",
        freq: repeat.freq,
        start,
        until: repeat.until || null,
        nextIndex: next,
        epoch: 0,
        updatedAt: stamp2
      };
      const first = instanceId(seriesId, start);
      mutate((st) => generateDue({
        ...st,
        series: [...st.series || [], series],
        tasks: st.tasks.map((x) => x.id === id ? { id, deletedAt: stamp2, updatedAt: stamp2 } : x).concat([{ ...t, id: first, seriesId, due: start, updatedAt: stamp2 }])
      }, today2, stamp2), true);
      setDetailId(first);
    };
    const updateSeries = (id, repeat) => {
      if (!repeat || !repeat.freq) return;
      const stamp2 = nowUTC();
      const today2 = todayFloating();
      mutate((st) => {
        const s = (st.series || []).find((r) => r.id === id && !r.deletedAt);
        if (!s) return st;
        const until = repeat.until || null;
        if (repeat.freq === s.freq && until === (s.until || null)) return st;
        let nextS = { ...s, until, updatedAt: stamp2 };
        if (repeat.freq !== s.freq) {
          const dates = st.tasks.filter((x) => x.seriesId === id && !x.deletedAt && x.due).map((x) => x.due).sort();
          nextS = {
            ...nextS,
            freq: repeat.freq,
            start: dates.length ? dates[dates.length - 1] : today2,
            nextIndex: 1,
            epoch: (s.epoch || 0) + 1
          };
        }
        return generateDue({
          ...st,
          series: st.series.map((r) => r.id === id ? nextS : r)
        }, today2, stamp2);
      }, true);
    };
    const validateTag = (name, exceptKey) => {
      const n = String(name || "").trim().replace(/^#/, "");
      if (!n) return { ok: false, error: "Tag name can't be empty." };
      if (!TAG_PATTERN.test(n)) return { ok: false, error: "Letters, numbers and hyphens only." };
      const clash = tags.find((t) => !t.deletedAt && tagKey(t.name) === tagKey(n) && tagKey(t.name) !== exceptKey);
      if (clash) return { ok: false, error: `"${clash.name}" already exists.` };
      return { ok: true, name: n };
    };
    const addTag = (name) => {
      const v = validateTag(name);
      if (!v.ok) return v;
      mutate((s) => {
        const buried = s.tags.find((t) => t.deletedAt && tagKey(t.name) === tagKey(v.name));
        if (buried) {
          return {
            ...s,
            tags: s.tags.map((t) => t === buried ? { name: v.name, color: t.color, updatedAt: nowUTC() } : t)
          };
        }
        return {
          ...s,
          tags: [...s.tags, {
            name: v.name,
            color: TAG_SWATCHES[s.tags.length % TAG_SWATCHES.length],
            updatedAt: nowUTC()
          }]
        };
      }, true);
      return { ok: true };
    };
    const renameTag = (oldName, next) => {
      const v = validateTag(next, tagKey(oldName));
      if (!v.ok) return v;
      if (v.name === oldName) return { ok: true };
      mutate((s) => ({
        ...s,
        tags: s.tags.map((t) => t.name === oldName ? { ...t, name: v.name, updatedAt: nowUTC() } : t),
        tasks: s.tasks.map((t) => t.tags ? { ...t, tags: t.tags.map((x) => tagKey(x) === tagKey(oldName) ? v.name : x) } : t)
      }), true);
      setActiveTags((p) => p.map((x) => tagKey(x) === tagKey(oldName) ? v.name : x));
      return { ok: true };
    };
    const recolour = (name, color) => mutate((s) => ({ ...s, tags: s.tags.map((t) => t.name === name ? { ...t, color, updatedAt: nowUTC() } : t) }), true);
    const requestDeleteTag = (name) => {
      const n = tasks.filter((t) => !t.deletedAt && (t.tags || []).some((x) => tagKey(x) === tagKey(name))).length;
      const snapshot = { tags: state.tags, tasks: state.tasks };
      setConfirm({
        title: `Delete the "${name}" tag?`,
        message: n === 0 ? "No tasks are using it." : `${n} task${n === 1 ? "" : "s"} will lose this tag, counting completed ones. You'll have ten seconds to undo.`,
        confirmLabel: "Delete tag",
        run: () => {
          mutate((s) => ({
            ...s,
            tags: s.tags.map((t) => tagKey(t.name) === tagKey(name) ? { name: t.name, color: t.color, deletedAt: nowUTC(), updatedAt: nowUTC() } : t),
            tasks: s.tasks.map((t) => t.tags ? {
              ...t,
              tags: t.tags.filter((x) => tagKey(x) !== tagKey(name)),
              updatedAt: (t.tags || []).some((x) => tagKey(x) === tagKey(name)) ? nowUTC() : t.updatedAt
            } : t)
          }), true);
          setActiveTags((p) => p.filter((x) => tagKey(x) !== tagKey(name)));
          setUndo({ kind: "tag", title: `Tag "${name}" deleted`, at: Date.now(), snapshot });
        }
      });
    };
    const createTask = (raw, due, quad, repeat) => {
      const s = (raw || "").trim();
      if (!s) return false;
      const found = [];
      const marked = extractDateMarker(s);
      const title = String(marked.date ? marked.rest : s).replace(/#([\w-]+)/g, (_, n) => {
        found.push(n);
        return "";
      }).replace(/\s+/g, " ").trim();
      if (!title) return false;
      if (!due && marked.date) due = marked.date;
      const canonical = found.map((n) => tagMap[tagKey(n)] ? tagMap[tagKey(n)].name : n);
      const fresh = [];
      canonical.forEach((n) => {
        if (!tagMap[tagKey(n)] && !fresh.some((f) => tagKey(f) === tagKey(n))) fresh.push(n);
      });
      const stamp2 = nowUTC();
      const withTags = (st) => [...st.tags, ...fresh.map((n, i) => ({
        name: n,
        color: TAG_SWATCHES[(st.tags.length + i) % TAG_SWATCHES.length],
        updatedAt: stamp2
      }))];
      if (repeat && repeat.freq) {
        const start = due || todayFloating();
        const series = {
          id: uid(),
          title,
          quad,
          tags: canonical,
          desc: "",
          freq: repeat.freq,
          start,
          until: repeat.until || null,
          nextIndex: 0,
          updatedAt: stamp2
        };
        mutate((st) => generateDue(
          { ...st, tags: withTags(st), series: [...st.series || [], series] },
          todayFloating(),
          stamp2
        ), true);
        return true;
      }
      mutate((st) => ({
        ...st,
        tags: withTags(st),
        tasks: [...st.tasks, {
          id: uid(),
          title,
          quad,
          tags: canonical,
          due: due || null,
          desc: "",
          done: false,
          completedAt: null,
          updatedAt: stamp2
        }]
      }), true);
      return true;
    };
    const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const exportJson = () => download(`matrix-${stamp}.json`, JSON.stringify(stateRef.current, null, 2), "application/json");
    const exportCsv = () => download(`matrix-completed-${stamp}.csv`, exportCompletedCsv(tasks), "text/csv");
    const importJson = (file) => {
      setImportError("");
      const reader = new FileReader();
      reader.onload = () => {
        let parsed;
        try {
          parsed = JSON.parse(String(reader.result));
        } catch (e) {
          setImportError("That file isn't a matrix export. Nothing was changed.");
          return;
        }
        if (!parsed || !Array.isArray(parsed.tasks)) {
          setImportError("That file isn't a matrix export. Nothing was changed.");
          return;
        }
        if ((parsed.version || 1) > SCHEMA_VERSION) {
          setImportError("That file was made by a newer version of the app. Refresh this page, then try again. Nothing was changed.");
          return;
        }
        const live = (list) => list.filter((t) => !t.deletedAt).length;
        const have = live(tasks);
        setConfirm({
          title: "Replace everything?",
          message: `This replaces your ${have} current task${have === 1 ? "" : "s"} with ${live(parsed.tasks)} from the file, on every device. Export first if you want a copy.`,
          confirmLabel: "Replace",
          run: () => {
            const next = reconcile(EMPTY, normalise(parsed));
            mutate((s) => replaceState(s, next, nowUTC()), true);
            setUndo(null);
            setShowSettings(false);
          }
        });
      };
      reader.onerror = () => setImportError("That file couldn't be read. Nothing was changed.");
      reader.readAsText(file);
    };
    const forcePurge = () => mutate((s) => purge(s), true);
    const detail = tasks.find((t) => t.id === detailId && !t.deletedAt) || null;
    const purgeInfo = (0, import_react3.useMemo)(() => purgePreview(state), [state]);
    const [note, setNote] = (0, import_react3.useState)(null);
    const [newToken, setNewToken] = (0, import_react3.useState)(false);
    const [justAdded, setJustAdded] = (0, import_react3.useState)(null);
    (0, import_react3.useEffect)(() => {
      if (!justAdded) return;
      setJustAdded(null);
      const t = tasks.find((x) => !justAdded.has(x.id) && !x.deletedAt);
      if (!t) return;
      const filtered = !visible.includes(t);
      const elsewhere = focusQuad && focusQuad !== t.quad;
      setNote({
        text: filtered ? "Task added, hidden by your filter" : elsewhere ? "Task added to " + QMAP[t.quad].label : "Task added",
        hidden: !!(filtered || elsewhere),
        at: Date.now()
      });
    }, [justAdded]);
    const searchBtn = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      const vv = window.visualViewport;
      if (!vv) return;
      const fit = () => {
        const gap = window.innerHeight - vv.height - vv.offsetTop;
        document.documentElement.style.setProperty("--kb", (vv.scale < 1.05 && gap > 100 ? Math.round(gap) : 0) + "px");
      };
      vv.addEventListener("resize", fit);
      vv.addEventListener("scroll", fit);
      return () => {
        vv.removeEventListener("resize", fit);
        vv.removeEventListener("scroll", fit);
      };
    }, []);
    const openCounts = (0, import_react3.useMemo)(() => {
      const m = {};
      tasks.forEach((t) => {
        if (!t.deletedAt && !t.done) (t.tags || []).forEach((n) => {
          m[tagKey(n)] = (m[tagKey(n)] || 0) + 1;
        });
      });
      return m;
    }, [tasks]);
    if (ready && needsSetup && !cfg || newToken) {
      return /* @__PURE__ */ import_react3.default.createElement("div", { className: "m" }, /* @__PURE__ */ import_react3.default.createElement(
        Setup,
        {
          initial: cfg,
          onCancel: newToken ? () => setNewToken(false) : null,
          onDone: (c) => {
            setCfg(c);
            setNeedsSetup(false);
            setNewToken(false);
            setTimeout(push, 800);
          }
        }
      ));
    }
    const loading = !ready || !!cfg && !lastSync && !remoteError && !tasks.length;
    const narrowed = activeTags.length > 0 || !!query.trim();
    const anyOpen = tasks.some((t) => !t.deletedAt && !t.done);
    const status = !ready || loading ? "Loading your tasks\u2026" : !cfg ? "Not connected" : syncing ? "Syncing\u2026" : remoteError ? remoteError.hard ? "Not synced" : "Not synced, " + remoteError.message.split(" \u2014 ")[0] : pending ? "Changes not synced yet" : lastSync ? "Synced " + timeAgo(lastSync) : "Not synced yet";
    const clearFilters = () => {
      setActiveTags([]);
      setQuery("");
      setNote(null);
    };
    const closeSearch = () => {
      setQuery("");
      setSearchOpen(false);
      focusSoon(() => searchBtn.current && searchBtn.current.getClientRects().length ? searchBtn.current : null);
    };
    const focusNear = (id) => {
      const all = [...document.querySelectorAll(".op")];
      const at = all.findIndex((e) => e.dataset.id === id);
      const next = all[at + 1] || all[at - 1];
      const to = next && next.dataset.id;
      setTimeout(() => {
        const el = to && rowById(to) || document.querySelector(".ph button");
        if (el && !topDialog()) el.focus();
      }, 60);
    };
    const finishTask = (id) => {
      const t = tasks.find((x) => x.id === id);
      if (t && !t.done) {
        focusNear(id);
        setDetailId(null);
      }
      toggle(id);
    };
    const addTask = (raw, due, quad, repeat) => {
      if (!createTask(raw, due, quad, repeat)) return false;
      setJustAdded(new Set(tasks.map((t) => t.id)));
      return true;
    };
    const filterRow = (cls) => /* @__PURE__ */ import_react3.default.createElement("div", { className: cls }, activeTags.length > 1 && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "tf", title: "Switch between any and all of these tags", onClick: () => setFilterMode((m) => m === "or" ? "and" : "or") }, /* @__PURE__ */ import_react3.default.createElement("span", null, filterMode === "or" ? "Match any" : "Match all")), narrowed && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "tf", onClick: clearFilters }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Clear")));
    const searchInput = (extra) => /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "search" }), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        className: "f",
        "aria-label": "Search tasks",
        placeholder: "Search tasks",
        value: query,
        onChange: (e) => setQuery(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Escape") closeSearch();
        },
        ...extra
      }
    ));
    const hardMessage = remoteError && remoteError.hard ? remoteError.message : "";
    const tokenTrouble = /token|repo/i.test(hardMessage);
    const formProps = { tags, tagMap, onAdd: addTask };
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "m" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "app", inert: detail || showCompleted || showSettings || adding || confirm ? "" : void 0 }, /* @__PURE__ */ import_react3.default.createElement("header", { className: searchOpen ? "bar side sk" : "bar side" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "pri skip", onClick: () => document.querySelector(".ph button").focus() }, "Skip to tasks"), /* @__PURE__ */ import_react3.default.createElement("div", { className: searchOpen ? "top seek" : "top" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "ttl" }, /* @__PURE__ */ import_react3.default.createElement("h1", null, "Eisenhower Matrix"), /* @__PURE__ */ import_react3.default.createElement("div", { className: remoteError ? "sub bad" : "sub", title: remoteError ? sentence(remoteError.message) : lastSync ? "Last synced " + new Date(lastSync).toLocaleTimeString() : void 0 }, status)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "find sfind" }, searchInput()), searchOpen ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "find xfind" }, searchInput({ autoFocus: true })), /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Close search", icon: "x", className: "ib sx", onClick: closeSearch })) : /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "ib sbtn", ref: searchBtn, "aria-label": "Search", title: "Search", onClick: () => setSearchOpen(true) }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "search" })), /* @__PURE__ */ import_react3.default.createElement(IconButton, { nav: true, label: "Sync now", icon: "cloud", disabled: !cfg, onClick: () => push().then(() => pull({ force: true })) }), /* @__PURE__ */ import_react3.default.createElement(IconButton, { nav: true, label: "Completed tasks", icon: "done", onClick: () => setShowCompleted(true) }), /* @__PURE__ */ import_react3.default.createElement(IconButton, { nav: true, label: "Settings", icon: "settings", onClick: () => setShowSettings(true) }), !readOnly && /* @__PURE__ */ import_react3.default.createElement(IconButton, { label: "Add task", icon: "plus", className: "ib hadd", onClick: () => setAdding(true) })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fl" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "tagh" }, "Tags"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "tags", role: "group", "aria-label": "Filter by tag" }, tags.length ? tags.map((t) => {
      const on = activeTags.includes(t.name);
      return /* @__PURE__ */ import_react3.default.createElement(TagToggle, { key: t.name, tag: t, on, count: openCounts[tagKey(t.name)] || 0, onClick: () => setActiveTags((p) => on ? p.filter((x) => x !== t.name) : [...p, t.name]) });
    }) : /* @__PURE__ */ import_react3.default.createElement("p", { className: "dimt nt" }, loading ? "" : "Type # in a task to tag it")), filterRow("ctl"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bans" }, readOnly && /* @__PURE__ */ import_react3.default.createElement(Banner, { message: "This data was saved by a newer version of the app, so editing is off. Refresh the page to update.", action: "Refresh", onAction: () => window.location.reload() }), saveError && /* @__PURE__ */ import_react3.default.createElement(Banner, { message: `Your changes couldn't be saved on this device (${saveError}). They may be lost when you close this tab.`, action: "Export backup", onAction: exportJson, onDismiss: () => setSaveError(null) }), hardMessage && /* @__PURE__ */ import_react3.default.createElement(Banner, { message: `Not syncing. ${sentence(hardMessage)} New changes are saved on this device only.`, action: tokenTrouble ? "Update token" : null, onAction: () => setNewToken(true), onDismiss: () => setRemoteError(null) }), incoming && /* @__PURE__ */ import_react3.default.createElement(Banner, { good: true, message: "Changes from another device are ready.", action: "Apply", onAction: () => {
      acceptIncoming();
      setNote({ text: "Changes applied", at: Date.now() });
    } })), !readOnly && /* @__PURE__ */ import_react3.default.createElement("section", { className: "addw", "aria-label": "Add a task" }, /* @__PURE__ */ import_react3.default.createElement(AddForm, { ...formProps, defaultQuad: "q1" })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "scroll" }, /* @__PURE__ */ import_react3.default.createElement("nav", { className: focusQuad ? "tiles some" : "tiles", "aria-label": "Quadrants" }, QUADRANTS.map((q) => {
      const on = focusQuad === q.id;
      const n = visible.filter((t) => t.quad === q.id).length;
      return /* @__PURE__ */ import_react3.default.createElement("button", { key: q.id, type: "button", className: "tile", "aria-pressed": on, style: { "--q": q.color }, title: on ? "Show all four quadrants" : "Show only this quadrant", onClick: () => setFocusQuad(on ? null : q.id) }, on && /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "check", s: 18, w: 3 }), /* @__PURE__ */ import_react3.default.createElement("span", { className: "tl" }, q.label), /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, ", "), /* @__PURE__ */ import_react3.default.createElement("span", { className: "tnum" }, loading ? "" : n), /* @__PURE__ */ import_react3.default.createElement("span", { className: "sr" }, loading ? "loading" : n === 1 ? " task" : " tasks"));
    })), /* @__PURE__ */ import_react3.default.createElement("main", { className: focusQuad ? "grid one" : "grid" }, QUADRANTS.filter((q) => !focusQuad || q.id === focusQuad).map((q) => /* @__PURE__ */ import_react3.default.createElement(
      Quadrant,
      {
        key: q.id,
        q,
        tasks: visible.filter((t) => t.quad === q.id),
        big: focusQuad === q.id,
        loading,
        emptyText: loading ? "Loading\u2026" : narrowed ? "No matches" : !anyOpen && q.id === "q1" ? "Add your first task to get started." : "No tasks",
        collapsed,
        toggleGroup,
        onFocus: () => setFocusQuad(focusQuad ? null : q.id),
        onDrop: move,
        tagMap,
        canRename: !isMobile,
        readOnly,
        onFinish: finishTask,
        onRename: rename,
        onOpen: setDetailId
      }
    )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bar pa" }, filterRow("ctl"), !readOnly && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", className: "pri", onClick: () => setAdding(true) }, /* @__PURE__ */ import_react3.default.createElement(Ic, { n: "plus", s: 18 }), "Add task"))), detail && /* @__PURE__ */ import_react3.default.createElement(
      DetailPanel,
      {
        task: detail,
        tags,
        readOnly,
        onClose: () => setDetailId(null),
        onPatch: patch,
        onDelete: requestDelete,
        onFinish: finishTask,
        onNewTag: (task, name) => {
          const clean = String(name || "").trim().replace(/^#/, "");
          const known = tagMap[tagKey(clean)];
          const added = known ? { ok: true } : addTag(clean);
          const tagName = known ? known.name : clean;
          if (added.ok && !(task.tags || []).some((x) => tagKey(x) === tagKey(tagName))) patch(task.id, { tags: [...task.tags || [], tagName] }, true);
          return added;
        },
        series: detail.seriesId ? (state.series || []).find((r) => r.id === detail.seriesId && !r.deletedAt) : null,
        onEndSeries: endSeries,
        onMakeRecurring: makeRecurring,
        onUpdateSeries: updateSeries
      }
    ), showCompleted && /* @__PURE__ */ import_react3.default.createElement(
      CompletedPanel,
      {
        tasks,
        tagMap,
        readOnly,
        onRestore: (t) => {
          restore(t.id);
          setNote({ text: "Back on the board: " + t.title, at: Date.now() });
        },
        onDelete: requestDelete,
        onClose: () => setShowCompleted(false)
      }
    ), showSettings && /* @__PURE__ */ import_react3.default.createElement(
      SettingsPanel,
      {
        tags,
        tasks,
        counts: openCounts,
        conflicts: state.conflicts || [],
        readOnly,
        onClose: () => {
          setShowSettings(false);
          setImportError("");
        },
        onAddTag: addTag,
        onRenameTag: renameTag,
        onRecolour: recolour,
        onDeleteTag: requestDeleteTag,
        onExportJson: exportJson,
        onExportCsv: exportCsv,
        onImport: importJson,
        importError,
        onForcePurge: forcePurge,
        purgeInfo,
        cfg,
        onUpdateToken: () => {
          setShowSettings(false);
          setNewToken(true);
        },
        onDisconnect: () => setConfirm({
          title: "Disconnect this device?",
          message: pending || remoteError ? "Some changes haven't reached GitHub yet. They stay in this browser, but your other devices won't get them until you connect again." : "Everything has synced, so your tasks are safe in GitHub. You will need your access token to connect again.",
          confirmLabel: "Disconnect",
          run: () => {
            setShowSettings(false);
            disconnect();
          }
        }),
        seriesCount: (state.series || []).filter((r) => !r.deletedAt).length
      }
    ), adding && /* @__PURE__ */ import_react3.default.createElement(AddSheet, { ...formProps, defaultQuad: focusQuad || "q1", onAdd: (...a) => {
      const ok = addTask(...a);
      if (ok) setAdding(false);
      return ok;
    }, onClose: () => setAdding(false) }), confirm && /* @__PURE__ */ import_react3.default.createElement(
      ConfirmDialog,
      {
        title: confirm.title,
        message: confirm.message,
        confirmLabel: confirm.confirmLabel,
        onCancel: () => setConfirm(null),
        onConfirm: () => {
          if (detailId) focusNear(detailId);
          confirm.run();
          setConfirm(null);
        }
      }
    ), /* @__PURE__ */ import_react3.default.createElement(Toast, { undo, note, onUndo: runUndo, onExpire: () => setUndo(null), onNote: setNote, onShow: () => {
      clearFilters();
      setFocusQuad(null);
    } }));
  }

  // src/main.jsx
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ import_react4.default.createElement(App, null));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-left.js:
lucide-react/dist/esm/icons/calendar-clock.js:
lucide-react/dist/esm/icons/calendar.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/circle-check.js:
lucide-react/dist/esm/icons/cloud-off.js:
lucide-react/dist/esm/icons/cloud.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/file-text.js:
lucide-react/dist/esm/icons/filter.js:
lucide-react/dist/esm/icons/key-round.js:
lucide-react/dist/esm/icons/log-out.js:
lucide-react/dist/esm/icons/pencil.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/icons/repeat.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/settings-2.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/icons/triangle-alert.js:
lucide-react/dist/esm/icons/upload.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.383.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

/*! Fonts included above:

Atkinson Hyperlegible Next and Lexend, used under the SIL Open Font License 1.1:

Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors (https://github.com/googlefonts/atkinson-hyperlegible-next) AtkinsonHyperlegibleNext-Italic[wght].ttf: Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors (https://github.com/googlefonts/atkinson-hyperlegible-next)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

----

Copyright 2019 The Lexend Project Authors (https://github.com/googlefonts/lexend)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
*/
