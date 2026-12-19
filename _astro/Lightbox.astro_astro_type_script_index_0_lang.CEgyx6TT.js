import { r as e } from "./motion.BJZ2ChkW.js";
import { n as t } from "./strings.CgUJPitm.js";
var n = 1.5, r = {
	scale: 1,
	x: 0,
	y: 0
};
function i(e) {
	return Math.min(5, Math.max(1, e));
}
function a(e, t, n) {
	let a = i(e.scale);
	if (a === 1) return r;
	let o = Math.max(0, (n.width * a - t.width) / 2), s = Math.max(0, (n.height * a - t.height) / 2);
	return {
		scale: a,
		x: Math.min(o, Math.max(-o, e.x)),
		y: Math.min(s, Math.max(-s, e.y))
	};
}
function o(e, t, n, r, o) {
	let s = i(t), c = s / e.scale;
	return a({
		scale: s,
		x: n.x - (n.x - e.x) * c,
		y: n.y - (n.y - e.y) * c
	}, r, o);
}
function s(e, t, n, r, i) {
	return a({
		...e,
		x: e.x + t,
		y: e.y + n
	}, r, i);
}
function c(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function l(e, t, n) {
	return Math.min(n - 1, Math.max(0, e + t));
}
var u = `main img, [data-sk-lightbox] img`, d = `http://www.w3.org/2000/svg`, f = 48, p = {
	"action.close": [`M18 6 6 18`, `m6 6 12 12`],
	"action.add": [`M5 12h14`, `M12 5v14`],
	"action.remove": [`M5 12h14`],
	"action.reset": [`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, `M3 3v5h5`],
	"chevron.left": [`m15 18-6-6 6-6`],
	"chevron.right": [`m9 18 6-6-6-6`]
};
function m(e, t) {
	let n = e.createElementNS(d, `svg`);
	for (let [e, r] of Object.entries({
		"aria-hidden": `true`,
		class: `sk-icon`,
		"data-icon": t,
		focusable: `false`,
		viewBox: `0 0 24 24`,
		width: `20`,
		height: `20`,
		fill: `none`,
		stroke: `currentColor`,
		"stroke-width": `1.75`,
		"stroke-linecap": `round`,
		"stroke-linejoin": `round`
	})) n.setAttribute(e, r);
	for (let r of p[t]) {
		let t = e.createElementNS(d, `path`);
		t.setAttribute(`d`, r), n.append(t);
	}
	return n;
}
function h(e) {
	return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
}
function g(e) {
	return !(!(e instanceof HTMLImageElement) || e.closest(`[data-sk-lightbox="off"]`) || e.closest(`a[href], button, header, footer, nav, dialog, astro-island, .sk-lightbox`) || !e.hasAttribute(`alt`) || e.alt.trim() === `` || e.getAttribute(`role`) === `presentation` || e.getAttribute(`aria-hidden`) === `true`);
}
function _(e) {
	let t = e.closest(`figure`)?.querySelector(`figcaption`)?.textContent?.trim() ?? ``;
	return {
		image: e,
		src: e.dataset.skFull || e.currentSrc || e.src,
		alt: e.alt,
		caption: t
	};
}
function v(e, t = document) {
	let n = e.closest(`[data-sk-lightbox-group]`);
	if (!n) {
		let t = e.closest(`figure`)?.parentElement;
		t && t.querySelectorAll(`:scope > figure`).length > 1 && (n = t);
	}
	if (!n) return [e];
	let r = [...n.querySelectorAll(`img`)].filter(g);
	return r.includes(e) && t ? r : [e];
}
function y(e, n = {}) {
	if (`skLightboxReady` in e.dataset) return;
	let r = t(h(e.ownerDocument), n);
	e.dataset.skLightboxReady = ``, e.setAttribute(`role`, `button`), e.setAttribute(`aria-haspopup`, `dialog`), e.setAttribute(`aria-label`, `${r.lightboxOpen}: ${e.alt}`), e.hasAttribute(`tabindex`) || (e.tabIndex = 0);
}
var b = null;
function x(i, u = window, d = {}) {
	let p = u.document, g = t(h(p), d), y = v(i).map(_), x = Math.max(0, y.findIndex((e) => e.image === i)), S = y.length, C = r, w = new Map(), T = null, E = 0, D = 0;
	b?.close();
	let O = p.createElement(`dialog`);
	O.className = `sk-lightbox`, O.setAttribute(`aria-label`, g.lightboxDialog);
	let k = (e, t, n = ``) => {
		let r = p.createElement(`button`);
		return r.type = `button`, r.className = `sk-icon-button sk-lightbox__button ${n}`.trim(), r.setAttribute(`aria-label`, t), r.append(m(p, e)), r;
	}, A = p.createElement(`div`);
	A.className = `sk-lightbox__bar`;
	let j = p.createElement(`p`);
	j.className = `sk-lightbox__position`, j.setAttribute(`aria-live`, `polite`);
	let M = k(`action.remove`, g.lightboxZoomOut), N = k(`action.reset`, g.lightboxZoomReset), P = k(`action.add`, g.lightboxZoomIn), F = k(`action.close`, g.lightboxClose);
	A.append(j, M, N, P, F);
	let I = p.createElement(`div`);
	I.className = `sk-lightbox__stage`;
	let L = p.createElement(`img`);
	L.className = `sk-lightbox__image`, L.draggable = !1, I.append(L);
	let R = k(`chevron.left`, g.lightboxPrevious, `sk-lightbox__previous`), z = k(`chevron.right`, g.lightboxNext, `sk-lightbox__next`), B = p.createElement(`div`);
	B.className = `sk-lightbox__middle`, B.append(I);
	let V = p.createElement(`p`);
	V.className = `sk-lightbox__caption`;
	let H = p.createElement(`nav`);
	H.className = `sk-lightbox__thumbs`, H.setAttribute(`aria-label`, g.lightboxThumbnails);
	let U = p.createElement(`ul`), W = y.map((e, t) => {
		let n = p.createElement(`li`), r = p.createElement(`button`);
		r.type = `button`, r.setAttribute(`aria-label`, `${g.lightboxShow} ${t + 1}: ${e.alt}`);
		let i = p.createElement(`img`);
		return i.alt = ``, i.draggable = !1, i.src = e.src, r.append(i), r.addEventListener(`click`, () => Y(t)), n.append(r), U.append(n), r;
	});
	H.append(U), S > 1 && B.append(R, z), O.append(A, B, V), S > 1 && O.append(H);
	let G = () => {
		let e = I.getBoundingClientRect();
		return {
			stage: {
				width: e.width,
				height: e.height
			},
			fitted: {
				width: L.offsetWidth,
				height: L.offsetHeight
			}
		};
	}, K = (e) => {
		let t = I.getBoundingClientRect();
		return {
			x: e.clientX - t.left - t.width / 2,
			y: e.clientY - t.top - t.height / 2
		};
	}, q = () => {
		L.style.transform = `translate(${C.x}px, ${C.y}px) scale(${C.scale})`, O.toggleAttribute(`data-zoomed`, C.scale > 1), M.disabled = C.scale <= 1, N.disabled = C.scale <= 1, P.disabled = C.scale >= 5;
	}, J = (e) => {
		C = e, q();
	}, Y = (e) => {
		x = l(e, 0, S);
		let t = y[x];
		L.src = t.src, L.alt = t.alt, V.textContent = t.caption, V.hidden = t.caption === ``, j.textContent = `${x + 1} / ${S}`, j.hidden = S < 2, R.disabled = x === 0, z.disabled = x === S - 1, W.forEach((e, t) => {
			t === x ? e.setAttribute(`aria-current`, `true`) : e.removeAttribute(`aria-current`);
		}), W[x]?.scrollIntoView?.({
			block: `nearest`,
			inline: `center`
		}), J(r);
	}, X = (e) => {
		let t = l(x, e, S);
		t !== x && Y(t);
	}, Z = (e) => {
		if (D = Date.now(), C.scale > 1) J(r);
		else {
			let { stage: t, fitted: n } = G();
			J(o(r, 2.5, K(e), t, n));
		}
	}, Q = (e) => {
		let { stage: t, fitted: n } = G();
		J(function(e, t, n, r, i) {
			return o(e, e.scale * t, n, r, i);
		}(C, e, {
			x: 0,
			y: 0
		}, t, n));
	};
	P.addEventListener(`click`, () => Q(n)), M.addEventListener(`click`, () => Q(1 / n)), N.addEventListener(`click`, () => J(r)), R.addEventListener(`click`, () => X(-1)), z.addEventListener(`click`, () => X(1)), F.addEventListener(`click`, () => O.close()), I.addEventListener(`wheel`, (e) => {
		e.preventDefault();
		let { stage: t, fitted: n } = G();
		J(o(C, C.scale * Math.exp(-e.deltaY * .0015 * (e.ctrlKey ? 4 : 1)), K(e), t, n));
	}, { passive: !1 }), I.addEventListener(`pointerdown`, (e) => {
		I.setPointerCapture?.(e.pointerId), w.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let [t, n] = [...w.values()];
		T = {
			start: {
				x: e.clientX,
				y: e.clientY
			},
			origin: C,
			pinch: t && n ? c(t, n) : 0,
			moved: !1
		};
	}), I.addEventListener(`pointermove`, (e) => {
		if (!w.has(e.pointerId) || !T) return;
		w.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let { stage: t, fitted: n } = G(), [r, i] = [...w.values()];
		if (r && i && T.pinch > 0) {
			let e = function(e, t) {
				return {
					x: (e.x + t.x) / 2,
					y: (e.y + t.y) / 2
				};
			}(r, i), a = I.getBoundingClientRect(), s = {
				x: e.x - a.left - a.width / 2,
				y: e.y - a.top - a.height / 2
			};
			T.moved = !0, J(o(T.origin, T.origin.scale * (c(r, i) / T.pinch), s, t, n));
			return;
		}
		let s = e.clientX - T.start.x, l = e.clientY - T.start.y;
		Math.abs(s) + Math.abs(l) > 4 && (T.moved = !0), T.origin.scale > 1 && J(a({
			...T.origin,
			x: T.origin.x + s,
			y: T.origin.y + l
		}, t, n));
	});
	let $ = (e) => {
		let t = T, n = w.size > 1;
		if (w.delete(e.pointerId), t) {
			if (w.size > 0) {
				let [e] = [...w.values()];
				e && (T = {
					start: e,
					origin: C,
					pinch: 0,
					moved: !0
				});
			} else if (T = null, !n) {
				if (t.origin.scale === 1 && C.scale === 1) {
					let n = function(e, t) {
						return Math.abs(e) < 48 || Math.abs(e) < Math.abs(t) * 1.5 ? 0 : e < 0 ? 1 : -1;
					}(e.clientX - t.start.x, e.clientY - t.start.y);
					if (n !== 0) {
						X(n);
						return;
					}
				}
				!t.moved && e.target === I ? O.close() : !t.moved && e.pointerType !== `mouse` && (e.timeStamp - E < 320 ? (E = 0, Z(e)) : E = e.timeStamp);
			}
		}
	};
	return I.addEventListener(`pointerup`, $), I.addEventListener(`pointercancel`, $), I.addEventListener(`dblclick`, (e) => {
		Date.now() - D > 500 && Z(e);
	}), O.addEventListener(`keydown`, (e) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let t = C.scale > 1, { stage: i, fitted: a } = G();
		switch (e.key) {
			case `+`:
			case `=`:
				Q(n);
				break;
			case `-`:
			case `_`:
				Q(1 / n);
				break;
			case `0`:
				J(r);
				break;
			case `ArrowLeft`:
				t ? J(s(C, f, 0, i, a)) : X(-1);
				break;
			case `ArrowRight`:
				t ? J(s(C, -48, 0, i, a)) : X(1);
				break;
			case `ArrowUp`:
				if (!t) return;
				J(s(C, 0, f, i, a));
				break;
			case `ArrowDown`:
				if (!t) return;
				J(s(C, 0, -48, i, a));
				break;
			case `Home`:
				X(-S);
				break;
			case `End`:
				X(S);
				break;
			default: return;
		}
		e.preventDefault();
	}), O.addEventListener(`click`, (e) => {
		e.target === O && O.close();
	}), O.addEventListener(`close`, () => {
		O.remove(), b === O && (b = null), p.documentElement.classList.remove(`sk-lightbox-open`), i.isConnected && i.focus({ preventScroll: !0 });
	}), p.body.append(O), b = O, p.documentElement.classList.add(`sk-lightbox-open`), O.dataset.motion = e(u) ? `on` : `off`, Y(x), O.showModal(), F.focus({ preventScroll: !0 }), O;
}
(function(e = document, t = window, n = {}) {
	let r = (e) => {
		for (let t of e.querySelectorAll(u)) g(t) && y(t, n);
	};
	r(e);
	let i = 0;
	new MutationObserver(() => {
		i === 0 && (i = t.requestAnimationFrame(() => {
			i = 0, r(e);
		}));
	}).observe(e.body, {
		childList: !0,
		subtree: !0
	});
	let a = (e) => {
		let r = e instanceof Element ? e.closest(`img[data-sk-lightbox-ready]`) : null;
		return r ? (x(r, t, n), !0) : !1;
	};
	e.addEventListener(`click`, (e) => {
		e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || a(e.target);
	}), e.addEventListener(`keydown`, (e) => {
		(e.key === `Enter` || e.key === ` `) && a(e.target) && e.preventDefault();
	});
})(document, window);
