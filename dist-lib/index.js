import { cloneElement as e, useEffect as t, useId as n, useState as r } from "react";
import { createPortal as i } from "react-dom";
//#region \0rolldown/runtime.js
var a = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), o = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region src/lib/utils/cx.ts
function s(...e) {
	return e.filter(Boolean).join(" ");
}
var c = {
	root: "_root_1wron_1",
	size_sm: "_size_sm_1wron_23",
	size_md: "_size_md_1wron_28",
	variant_primary: "_variant_primary_1wron_32",
	variant_secondary: "_variant_secondary_1wron_41",
	variant_ghost: "_variant_ghost_1wron_51",
	variant_danger: "_variant_danger_1wron_61",
	icon: "_icon_1wron_66",
	label: "_label_1wron_71"
}, l = /* @__PURE__ */ a(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), u = /* @__PURE__ */ a(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === k ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case w: return "Suspense";
				case T: return "SuspenseList";
				case O: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case S: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case C:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case E: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case D:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === D) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = A.A;
			return e === null ? null : e.getOwner();
		}
		function s() {
			return Error("react-stack-top-frame");
		}
		function c(e) {
			if (j.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				P || (P = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return F[e] || (F[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, s, u) {
			var f = n.children;
			if (f !== void 0) if (o) if (M(f)) {
				for (o = 0; o < f.length; o++) p(f[o]);
				Object.freeze && Object.freeze(f);
			} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
			else p(f);
			if (j.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", R[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), R[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), c(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, a(), s, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === D && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = o("react"), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), O = Symbol.for("react.activity"), k = Symbol.for("react.client.reference"), A = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Object.prototype.hasOwnProperty, M = Array.isArray, N = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var P, F = {}, I = h.react_stack_bottom_frame.bind(h, s)(), L = N(i(s)), R = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		};
	})();
})), d = (/* @__PURE__ */ a(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = l() : t.exports = u();
})))();
function f({ variant: e = "primary", size: t = "md", leftIcon: n, className: r, children: i, type: a = "button", ...o }) {
	return /* @__PURE__ */ (0, d.jsxs)("button", {
		type: a,
		className: s(c.root, c[`variant_${e}`], c[`size_${t}`], r),
		...o,
		children: [n ? /* @__PURE__ */ (0, d.jsx)("span", {
			className: c.icon,
			"aria-hidden": "true",
			children: n
		}) : null, /* @__PURE__ */ (0, d.jsx)("span", {
			className: c.label,
			children: i
		})]
	});
}
var p = {
	root: "_root_1p9oz_1",
	header: "_header_1p9oz_14",
	title: "_title_1p9oz_19",
	desc: "_desc_1p9oz_24",
	body: "_body_1p9oz_30"
};
//#endregion
//#region src/lib/components/Card/Card.tsx
function m({ title: e, description: t, children: n }) {
	return /* @__PURE__ */ (0, d.jsxs)("section", {
		className: p.root,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, d.jsxs)("header", {
			className: p.header,
			children: [/* @__PURE__ */ (0, d.jsx)("h2", {
				className: p.title,
				children: e
			}), t ? /* @__PURE__ */ (0, d.jsx)("p", {
				className: p.desc,
				children: t
			}) : null]
		}), /* @__PURE__ */ (0, d.jsx)("div", {
			className: p.body,
			children: n
		})]
	});
}
var h = {
	backdrop: "_backdrop_ws2z9_1",
	dialog: "_dialog_ws2z9_10",
	header: "_header_ws2z9_19",
	title: "_title_ws2z9_28",
	close: "_close_ws2z9_33",
	body: "_body_ws2z9_50"
};
//#endregion
//#region src/lib/components/Modal/Modal.tsx
function g({ open: e, title: n, children: r, onClose: a, className: o }) {
	return t(() => {
		if (!e) return;
		let t = (e) => {
			e.key === "Escape" && a();
		};
		return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
	}, [e, a]), e ? i(/* @__PURE__ */ (0, d.jsx)("div", {
		className: h.backdrop,
		onMouseDown: a,
		role: "presentation",
		children: /* @__PURE__ */ (0, d.jsxs)("div", {
			className: s(h.dialog, o),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": n,
			onMouseDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, d.jsxs)("header", {
				className: h.header,
				children: [/* @__PURE__ */ (0, d.jsx)("h2", {
					className: h.title,
					children: n
				}), /* @__PURE__ */ (0, d.jsx)("button", {
					className: h.close,
					type: "button",
					onClick: a,
					"aria-label": "Close",
					children: "×"
				})]
			}), /* @__PURE__ */ (0, d.jsx)("div", {
				className: h.body,
				children: r
			})]
		})
	}), document.body) : null;
}
var _ = {
	root: "_root_1tka5_1",
	label: "_label_1tka5_6",
	input: "_input_1tka5_12",
	input_error: "_input_error_1tka5_26",
	hint: "_hint_1tka5_30",
	error: "_error_1tka5_35"
};
//#endregion
//#region src/lib/components/TextField/TextField.tsx
function v({ label: e, hint: t, error: r, className: i, ...a }) {
	let o = n(), c = t ? `${o}-hint` : void 0, l = r ? `${o}-error` : void 0, u = [c, l].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ (0, d.jsxs)("label", {
		className: s(_.root, i),
		children: [
			/* @__PURE__ */ (0, d.jsx)("span", {
				className: _.label,
				children: e
			}),
			/* @__PURE__ */ (0, d.jsx)("input", {
				id: o,
				className: s(_.input, r && _.input_error),
				"aria-invalid": !!r || void 0,
				"aria-describedby": u,
				...a
			}),
			t ? /* @__PURE__ */ (0, d.jsx)("span", {
				id: c,
				className: _.hint,
				children: t
			}) : null,
			r ? /* @__PURE__ */ (0, d.jsx)("span", {
				id: l,
				className: _.error,
				role: "alert",
				children: r
			}) : null
		]
	});
}
var y = {
	wrap: "_wrap_1jagj_1",
	tip: "_tip_1jagj_6",
	tipHidden: "_tipHidden_1jagj_22"
};
//#endregion
//#region src/lib/components/Tooltip/Tooltip.tsx
function b({ content: t, children: i }) {
	let a = n(), [o, s] = r(!1), c = e(i, {
		"aria-describedby": a,
		onMouseEnter: (e) => {
			i.props.onMouseEnter?.(e), s(!0);
		},
		onMouseLeave: (e) => {
			i.props.onMouseLeave?.(e), s(!1);
		},
		onFocus: (e) => {
			i.props.onFocus?.(e), s(!0);
		},
		onBlur: (e) => {
			i.props.onBlur?.(e), s(!1);
		}
	});
	return /* @__PURE__ */ (0, d.jsxs)("span", {
		className: y.wrap,
		children: [c, /* @__PURE__ */ (0, d.jsx)("span", {
			id: a,
			role: "tooltip",
			className: o ? y.tip : y.tipHidden,
			children: t
		})]
	});
}
//#endregion
export { f as Button, m as Card, g as Modal, v as TextField, b as Tooltip };
