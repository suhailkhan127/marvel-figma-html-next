// ===== Mobile nav =====
(function () {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const backdrop = document.querySelector('.nav-backdrop');
  const header = document.querySelector('.header');
  const body = document.body;

  function openNav() {
    if (header) nav.style.top = header.getBoundingClientRect().bottom + 'px'; // drop the menu below the header
    nav.classList.add('open'); if (backdrop) backdrop.classList.add('open'); body.classList.add('nav-lock');
  }
  function closeNav() { nav.classList.remove('open'); if (backdrop) backdrop.classList.remove('open'); body.classList.remove('nav-lock'); }

  if (burger) burger.addEventListener('click', function () { nav.classList.contains('open') ? closeNav() : openNav(); });
  document.querySelectorAll('[data-close-nav]').forEach(el => el.addEventListener('click', function (e) { e.preventDefault(); closeNav(); }));

  // Accordion for submenu items (mobile)
  document.querySelectorAll('.nav__item.has-sub > .nav__link').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.matchMedia('(max-width: 768px)').matches) {
        e.preventDefault();
        const item = link.parentElement;
        item.classList.toggle('open');
      }
    });
  });
})();

// ===== Location dropdown (Visit Us) =====
(function () {
  const picker = document.getElementById('locpick');
  if (!picker) return;
  const toggle = picker.querySelector('.locpick__toggle');
  const label = toggle.querySelector('span');
  const details = document.querySelectorAll('[data-loc-detail]');
  const mapFrame = document.getElementById('visitMap');

  toggle.addEventListener('click', function (e) {
    e.preventDefault();
    picker.classList.toggle('open');
  });

  picker.querySelectorAll('[data-loc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const loc = btn.dataset.loc;
      details.forEach(function (d) { d.hidden = (d.dataset.locDetail !== loc); });
      if (label) label.textContent = btn.textContent;
      if (mapFrame && btn.dataset.map) mapFrame.src = btn.dataset.map;
      picker.classList.remove('open');
    });
  });

  document.addEventListener('click', function (e) {
    if (!picker.contains(e.target)) picker.classList.remove('open');
  });
})();

// ===== FAQ / accordion =====
(function () {
  document.querySelectorAll('.acc__q').forEach(function (q) {
    q.addEventListener('click', function () {
      q.parentElement.classList.toggle('open');
    });
  });
})();

// ===== Slick carousels (sections with prev/next arrows) =====
if (window.jQuery && jQuery.fn.slick) {
  jQuery(function ($) {
    function carousel(gridSel, footSel, show, resp, extra) {
      $(gridSel).each(function () {
        var $g = $(this);
        var $foot = $g.closest('section').find(footSel);
        if (!$foot.length) return; // only turn into a carousel when arrows exist
        // slick needs more slides than are visible to actually scroll; if the
        // section has exactly enough to fill the row, clone them so arrows/swipe work
        while ($g.children().length <= show) {
          $g.children().clone(true).appendTo($g);
        }
        $g.slick($.extend({ slidesToShow: show, slidesToScroll: 1, arrows: false, infinite: true, draggable: true, swipeToSlide: true, responsive: resp }, extra || {}));
        $foot.find('.nav-arrow').eq(0).on('click', function (e) { e.preventDefault(); $g.slick('slickPrev'); });
        $foot.find('.nav-arrow').eq(1).on('click', function (e) { e.preventDefault(); $g.slick('slickNext'); });
      });
    }
    var r3 = [{ breakpoint: 1024, settings: { slidesToShow: 2 } }, { breakpoint: 640, settings: { slidesToShow: 1 } }];
    carousel('.treat__grid', '.treat__foot', 4, r3);
    carousel('.smiles__grid', '.smiles__foot', 3, r3, { draggable: false, swipe: false }); // dragging a card runs the before/after compare
    carousel('.team__grid', '.team__foot', 3, r3);
    carousel('.blog__grid', '.blog__foot', 2, [{ breakpoint: 768, settings: { slidesToShow: 1 } }]);
    carousel('.follow__grid', '.follow__foot', 5, [{ breakpoint: 1024, settings: { slidesToShow: 3 } }, { breakpoint: 640, settings: { slidesToShow: 2 } }]);
  });
}

// ===== Before/After compare sliders (.bacard__media) =====
(function () {
  var active = null;
  function pct(m, x) { var r = m.getBoundingClientRect(); var p = (x - r.left) / r.width * 100; return Math.max(0, Math.min(100, p)); }
  function apply(m, p) {
    var b = m.querySelector('.bacard__before'), d = m.querySelector('.bacard__divider'), h = m.querySelector('.bacard__handle');
    if (b) b.style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
    if (d) d.style.left = p + '%';
    if (h) h.style.left = p + '%';
  }
  document.addEventListener('mousedown', function (e) { var m = e.target.closest && e.target.closest('.bacard__media'); if (m) { active = m; apply(m, pct(m, e.clientX)); e.preventDefault(); } });
  document.addEventListener('mousemove', function (e) { if (active) apply(active, pct(active, e.clientX)); });
  document.addEventListener('mouseup', function () { active = null; });
  document.addEventListener('touchstart', function (e) { var m = e.target.closest && e.target.closest('.bacard__media'); if (m) { active = m; apply(m, pct(m, e.touches[0].clientX)); } }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (active) apply(active, pct(active, e.touches[0].clientX)); }, { passive: true });
  document.addEventListener('touchend', function () { active = null; });
})();

// ===== Team bio modal =====
(function () {
  const modal = document.getElementById('team-modal');
  if (!modal) return;
  const body = document.body;
  const imgEl = modal.querySelector('.tmodal__img img');
  const nameEl = modal.querySelector('#tmName');
  const qualEl = modal.querySelector('#tmQual');
  const bioEl = modal.querySelector('#tmBio');
  function open(card) {
    imgEl.src = card.dataset.img;
    nameEl.textContent = card.dataset.name;
    qualEl.textContent = card.dataset.qual || '';
    bioEl.innerHTML = (card.dataset.bio || '').split('||').map(t => '<p>' + t.trim() + '</p>').join('');
    modal.classList.add('open'); body.classList.add('modal-lock');
  }
  function close() { modal.classList.remove('open'); body.classList.remove('modal-lock'); }
  document.querySelectorAll('.tmcard[data-name]').forEach(c => c.addEventListener('click', e => { e.preventDefault(); open(c); }));
  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// ===== Orthodontic Budget Calculator =====
(function () {
  const root = document.querySelector('.calc');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const costN = $('#calcCost'), costR = $('#calcCostR');
  const depN = $('#calcDep'), depR = $('#calcDepR');
  const timeN = $('#calcTime'), timeR = $('#calcTimeR');
  const priceEl = $('#calcPrice'), perEl = $('#calcPer'), instEl = $('#calcInst');
  const freqBtns = root.querySelectorAll('.calc__freq button');
  const optEls = root.querySelectorAll('.calc__opt');
  let freq = 'monthly', option = 'monthly';
  const F = { monthly: { mult: 1, label: 'Per Month' }, biweekly: { mult: 2, label: 'Per Fortnight' }, weekly: { mult: 4, label: 'Per Week' } };

  function render() {
    const c = +costN.value || 0, d = Math.min(+depN.value || 0, c), m = +timeN.value || 1;
    timeN.value = m; // keep numeric
    const financed = Math.max(0, c - d);
    if (option === 'full') {
      priceEl.textContent = '$' + c.toLocaleString();
      perEl.textContent = 'Pay In Full';
      instEl.textContent = 'Total 1 Instalment';
      return;
    }
    const inst = Math.max(1, Math.round(m * F[freq].mult));
    priceEl.textContent = '$' + Math.round(financed / inst).toLocaleString();
    perEl.textContent = F[freq].label;
    instEl.textContent = 'Total ' + inst + ' Instalments';
  }
  function link(numEl, rangeEl) {
    rangeEl.addEventListener('input', () => { numEl.value = rangeEl.value; render(); });
    numEl.addEventListener('input', () => { rangeEl.value = numEl.value; render(); });
  }
  link(costN, costR); link(depN, depR); link(timeN, timeR);
  timeR.addEventListener('input', () => { $('#calcTimeLabel').textContent = timeR.value + ' Months'; });

  freqBtns.forEach(b => b.addEventListener('click', () => {
    freqBtns.forEach(x => x.classList.remove('active'));
    b.classList.add('active'); freq = b.dataset.freq; render();
  }));
  optEls.forEach(o => o.addEventListener('click', () => {
    optEls.forEach(x => x.classList.remove('active'));
    o.classList.add('active'); option = o.dataset.opt; render();
  }));
  render();
})();
