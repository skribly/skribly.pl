import { r as e } from "./motion.BJZ2ChkW.js";
function t({ y: e, previous: t, height: n, visible: r }) {
	if (e <= n * 1.5) return !1;
	let i = e - t;
	return Math.abs(i) < 8 ? r : i < 0;
}
var n = document.querySelector(`[data-sk-back-to-top]`);
n && function(n, r = window) {
	if (`skReady` in n.dataset) return;
	n.dataset.skReady = ``;
	let i = r.document, a = r.scrollY, o = 0, s = () => {
		o = 0;
		let e = r.scrollY, i = t({
			y: e,
			previous: a,
			height: r.innerHeight,
			visible: `visible` in n.dataset
		});
		(Math.abs(e - a) >= 8 || e <= r.innerHeight * 1.5) && (a = e), n.toggleAttribute(`data-visible`, i);
	};
	r.addEventListener(`scroll`, () => {
		o === 0 && (o = r.requestAnimationFrame(s));
	}, { passive: !0 }), n.addEventListener(`click`, () => {
		r.scrollTo({
			top: 0,
			behavior: e(r) ? `smooth` : `instant`
		});
		let t = function(e) {
			let t = e.querySelector(`.sk-skip-link`)?.getAttribute(`href`) ?? `#content`, n = t.startsWith(`#`) ? decodeURIComponent(t.slice(1)) : `content`;
			return e.getElementById(n) ?? e.getElementById(`content`);
		}(i);
		t && (t.hasAttribute(`tabindex`) || t.setAttribute(`tabindex`, `-1`), t.focus({ preventScroll: !0 }));
	}), s();
}(n);
