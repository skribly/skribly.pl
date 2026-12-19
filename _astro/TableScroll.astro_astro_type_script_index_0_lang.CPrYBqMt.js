import { n as e } from "./strings.CgUJPitm.js";
var t = `table`, n = 0;
function r(e) {
	if (!(e instanceof HTMLTableElement) || e.closest(`[data-sk-table="off"], astro-island, .sk-table--stack`) || `skTableReady` in e.dataset) return !1;
	let t = e.rows[0];
	return t !== void 0 && t.cells.length >= 2;
}
function i(e) {
	let t = e;
	for (let e = 0; t && e < 4; e += 1) {
		let e = t.previousElementSibling;
		for (; e;) {
			if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
			e = e.previousElementSibling;
		}
		t = t.parentElement;
	}
	return null;
}
function a(e, t) {
	let n = e.parentElement;
	if (n && n.matches(`.sk-table-wrap, .table-scroll, [data-scroll], .sk-table-scroll__box`) && n.children.length === 1) return n;
	let r = t.createElement(`div`);
	return r.className = `sk-table-scroll__box`, e.replaceWith(r), r.append(e), r;
}
function o(t, r = window, o = {}) {
	let s = r.document, c = e(function(e) {
		return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
	}(s), o);
	t.dataset.skTableReady = ``, n += 1;
	let l = a(t, s), u = s.createElement(`div`);
	u.className = `sk-table-scroll`, l.replaceWith(u), u.append(l), l.classList.add(`sk-table-scroll__box`);
	let d = s.createElement(`p`);
	d.className = `sk-table-scroll__hint`, d.id = `sk-table-hint-${n}`, d.textContent = c.tableHint, d.hidden = !0, u.before(d), function(e) {
		let t = Array.from(e.tBodies).flatMap((e) => Array.from(e.rows));
		return t.length > 0 && t.every((e) => e.cells[0]?.tagName === `TH`);
	}(t) && (t.dataset.skTableSticky = ``);
	let f = l.getAttribute(`aria-label`) ?? l.getAttribute(`aria-labelledby`), p = t.caption;
	p && !p.id && (p.id = `sk-table-caption-${n}`);
	let m = i(u), h = !1, g = 0, _ = () => {
		g = 0;
		let e = getComputedStyle(l).direction === `rtl`, t = l.scrollWidth - l.clientWidth, n = Math.abs(l.scrollLeft), r = t > 1;
		u.toggleAttribute(`data-sk-table-overflow`, r);
		let i = r && n > 1, a = r && n < t - 1;
		u.toggleAttribute(`data-sk-table-start`, e ? a : i), u.toggleAttribute(`data-sk-table-end`, e ? i : a), d.hidden = !r, d.style.visibility = h ? `hidden` : ``, r ? (l.tabIndex = 0, l.hasAttribute(`role`) || l.setAttribute(`role`, `region`), f || (p ? l.setAttribute(`aria-labelledby`, p.id) : l.setAttribute(`aria-label`, m ?? c.tableLabel)), l.setAttribute(`aria-describedby`, d.id)) : (l.removeAttribute(`tabindex`), l.removeAttribute(`aria-describedby`), f || (l.removeAttribute(`role`), l.removeAttribute(`aria-label`), l.removeAttribute(`aria-labelledby`)));
	}, v = () => {
		g === 0 && (g = r.requestAnimationFrame(_));
	};
	if (l.addEventListener(`scroll`, () => {
		h = !0, v();
	}, { passive: !0 }), typeof ResizeObserver == `function`) {
		let e = new ResizeObserver(v);
		e.observe(l), e.observe(t);
	}
	r.addEventListener(`resize`, v, { passive: !0 }), _();
}
(function(e = window, n = {}) {
	for (let i of e.document.querySelectorAll(t)) r(i) && o(i, e, n);
})(window);
