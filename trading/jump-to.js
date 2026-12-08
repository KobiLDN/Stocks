/* jump-to.js — "Jump to" dropdown for phones (#22).
   Traders and Encyclopedia hide their side menu below 780px. This builds a
   dropdown from that same menu (#sidebarNav: .sidebar-category headings become
   groups, .nav-pill links become options), so it never drifts from the menu.
   Shown only below 780px (styles in ../styles/site.css). */
(function () {
  var scroller = document.querySelector('.page-main');
  var usesPageMain = !!(scroller && (getComputedStyle(scroller).overflowY === 'auto' || getComputedStyle(scroller).overflowY === 'scroll'));

  // Height of the sticky bars inside the scroll container above the dropdown:
  // when inside Stocks .page-main, <header> sits outside .page-main, so only count .search-bar.
  function stickyTop() {
    var h = 0;
    var sels = usesPageMain ? ['.search-bar'] : ['header', '.search-bar'];
    sels.forEach(function (q) {
      var e = document.querySelector(q);
      if (e && getComputedStyle(e).display !== 'none') h += e.offsetHeight;
    });
    return h;
  }

  function build() {
    var nav = document.getElementById('sidebarNav');
    var main = document.querySelector('main.container');
    if (!nav || !main || document.getElementById('jumpTo')) return;

    var wrap = document.createElement('div');
    wrap.className = 'jump-wrap';
    var label = document.createElement('label');
    label.setAttribute('for', 'jumpTo');
    label.textContent = 'Jump to';
    var sel = document.createElement('select');
    sel.id = 'jumpTo';
    var first = document.createElement('option');
    first.value = '';
    first.textContent = 'Choose a section…';
    sel.appendChild(first);

    var group = null;
    Array.prototype.forEach.call(nav.children, function (n) {
      if (n.classList.contains('sidebar-category')) {
        group = document.createElement('optgroup');
        group.label = n.textContent.trim();
        sel.appendChild(group);
      } else if (n.tagName === 'A' && (n.getAttribute('href') || '').charAt(0) === '#') {
        var o = document.createElement('option');
        o.value = n.getAttribute('href').slice(1);
        o.textContent = n.textContent.replace(/\s+/g, ' ').trim();
        (group || sel).appendChild(o);
      }
    });

    sel.addEventListener('change', function () {
      var t = sel.value && document.getElementById(sel.value);
      if (!t) return;
      var offset = stickyTop() + wrap.offsetHeight + 8;
      if (usesPageMain) {
        var scTop = scroller.getBoundingClientRect().top;
        var y = t.getBoundingClientRect().top - scTop + scroller.scrollTop - offset;
        scroller.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        var yw = t.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: yw, behavior: 'smooth' });
      }
      if (history.replaceState) history.replaceState(null, '', '#' + sel.value);
    });

    wrap.appendChild(label);
    wrap.appendChild(sel);
    main.insertBefore(wrap, main.firstChild);

    // Sit just under the sticky bars
    function place() { wrap.style.top = stickyTop() + 'px'; }
    place();
    window.addEventListener('resize', place);

    // Keep the dropdown on the section being read (placeholder above the first)
    var ids = Array.prototype.map.call(sel.querySelectorAll('option'), function (o) { return o.value; }).filter(Boolean);
    var ticking = false;
    function sync() {
      ticking = false;
      if (getComputedStyle(wrap).display === 'none') return;
      var baseTop = usesPageMain ? scroller.getBoundingClientRect().top : 0;
      var line = baseTop + stickyTop() + wrap.offsetHeight + 24, current = '';
      ids.forEach(function (id) {
        var t = document.getElementById(id);
        if (t && t.getBoundingClientRect().top <= line) current = id;
      });
      if (sel.value !== current) sel.value = current;
    }
    var scrollTarget = usesPageMain ? scroller : window;
    scrollTarget.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(sync); }
    }, { passive: true });
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
