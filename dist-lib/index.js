import { cloneElement as e, forwardRef as t, useEffect as n, useId as r, useLayoutEffect as i, useRef as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { createPortal as l } from "react-dom";
// src/lib/utils/cx.ts
function u(...e) {
	return e.filter(Boolean).join(" ");
}
var d = {
	root: "_root_185uy_1",
	size_sm: "_size_sm_185uy_25",
	size_md: "_size_md_185uy_30",
	variant_primary: "_variant_primary_185uy_34",
	variant_secondary: "_variant_secondary_185uy_43",
	variant_ghost: "_variant_ghost_185uy_53",
	variant_danger: "_variant_danger_185uy_63",
	icon: "_icon_185uy_68",
	label: "_label_185uy_73"
}, 
// src/lib/components/Button/Button.tsx
f = t(function({ variant: e = "primary", size: t = "md", leftIcon: n, className: r, children: i, type: a = "button", ...o }, l) {
	return /* @__PURE__ */ c("button", {
		ref: l,
		type: a,
		className: u(d.root, d[`variant_${e}`], d[`size_${t}`], r),
		...o,
		children: [n ? /* @__PURE__ */ s("span", {
			className: d.icon,
			"aria-hidden": "true",
			children: n
		}) : null, /* @__PURE__ */ s("span", {
			className: d.label,
			children: i
		})]
	});
}), p = {
	root: "_root_cfeqc_1",
	header: "_header_cfeqc_16",
	title: "_title_cfeqc_21",
	desc: "_desc_cfeqc_26",
	body: "_body_cfeqc_32"
};
// src/lib/components/Card/Card.tsx
function m({ title: e, description: t, children: n }) {
	return /* @__PURE__ */ c("section", {
		className: p.root,
		"aria-label": e,
		children: [/* @__PURE__ */ c("header", {
			className: p.header,
			children: [/* @__PURE__ */ s("h2", {
				className: p.title,
				children: e
			}), t ? /* @__PURE__ */ s("p", {
				className: p.desc,
				children: t
			}) : null]
		}), /* @__PURE__ */ s("div", {
			className: p.body,
			children: n
		})]
	});
}
var h = {
	root: "_root_9xxyd_1",
	dialog: "_dialog_9xxyd_16",
	header: "_header_9xxyd_25",
	title: "_title_9xxyd_34",
	close: "_close_9xxyd_39",
	body: "_body_9xxyd_56"
};
// src/lib/components/Modal/Modal.tsx
function g({ open: e, ...t }) {
	return e ? l(/* @__PURE__ */ s(_, { ...t }), document.body) : null;
}
function _({ title: e, children: t, onClose: n, className: o }) {
	let l = a(null), d = r();
	return i(() => {
		let e = l.current;
		if (!e) return;
		let t = document.body.style.overflow;
		return e.showModal(), document.body.style.overflow = "hidden", () => {
			e.close(), document.body.style.overflow = t;
		};
	}, []), /* @__PURE__ */ s("dialog", {
		ref: l,
		className: h.root,
		"aria-labelledby": d,
		onCancel: (e) => {
			e.target === e.currentTarget && (e.preventDefault(), n());
		},
		onClose: () => {
			l.current && !l.current.open && n();
		},
		onMouseDown: (e) => {
			e.target === e.currentTarget && (e.preventDefault(), n());
		},
		children: /* @__PURE__ */ c("div", {
			className: u(h.dialog, o),
			children: [/* @__PURE__ */ c("header", {
				className: h.header,
				children: [/* @__PURE__ */ s("h2", {
					id: d,
					className: h.title,
					children: e
				}), /* @__PURE__ */ s("button", {
					className: h.close,
					type: "button",
					onClick: n,
					"aria-label": "Close",
					children: "×"
				})]
			}), /* @__PURE__ */ s("div", {
				className: h.body,
				children: t
			})]
		})
	});
}
var v = {
	root: "_root_9abno_1",
	label: "_label_9abno_6",
	input: "_input_9abno_12",
	input_error: "_input_error_9abno_28",
	hint: "_hint_9abno_32",
	error: "_error_9abno_37"
}, 
// src/lib/components/TextField/TextField.tsx
y = t(function({ label: e, hint: t, error: n, className: i, ...a }, o) {
	let l = r(), d = t ? `${l}-hint` : void 0, f = n ? `${l}-error` : void 0, p = [d, f].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ c("div", {
		className: u(v.root, i),
		children: [
			/* @__PURE__ */ s("label", {
				htmlFor: l,
				className: v.label,
				children: e
			}),
			/* @__PURE__ */ s("input", {
				ref: o,
				id: l,
				className: u(v.input, n && v.input_error),
				"aria-invalid": !!n || void 0,
				"aria-describedby": p,
				...a
			}),
			t ? /* @__PURE__ */ s("span", {
				id: d,
				className: v.hint,
				children: t
			}) : null,
			n ? /* @__PURE__ */ s("span", {
				id: f,
				className: v.error,
				role: "alert",
				children: n
			}) : null
		]
	});
}), b = {
	wrap: "_wrap_atw7o_1",
	tip: "_tip_atw7o_6",
	tipHidden: "_tipHidden_atw7o_33"
};
// src/lib/components/Tooltip/Tooltip.tsx
function x({ content: t, children: i }) {
	let a = r(), [l, d] = o(!1);
	return n(() => {
		if (!l) return;
		let e = (e) => {
			e.key === "Escape" && d(!1);
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [l]), /* @__PURE__ */ c("span", {
		className: b.wrap,
		onMouseEnter: () => d(!0),
		onMouseLeave: () => d(!1),
		onFocus: () => d(!0),
		onBlur: () => d(!1),
		children: [e(i, { "aria-describedby": u(i.props["aria-describedby"], a) }), /* @__PURE__ */ s("span", {
			id: a,
			role: "tooltip",
			className: l ? b.tip : b.tipHidden,
			children: t
		})]
	});
}
export { f as Button, m as Card, g as Modal, y as TextField, x as Tooltip };
