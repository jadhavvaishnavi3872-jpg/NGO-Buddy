/* ============================================================
   NGO BUDDY – BOARD JS
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {

  // Init feather icons (only for non-modal elements)
  if (typeof feather !== 'undefined') feather.replace();

  var grid        = document.getElementById('needsBoardGrid');
  var emptyState  = document.getElementById('boardEmpty');
  var resultCount = document.getElementById('resultCount');
  var searchInput = document.getElementById('searchInput');
  var sortSelect  = document.getElementById('sortSelect');
  var clearBtn    = document.getElementById('clearFilters');
  var resetBtn    = document.getElementById('resetFilters');
  var applyBtn    = document.getElementById('applyFilters');
  var gridViewBtn = document.getElementById('gridView');
  var listViewBtn = document.getElementById('listView');

  if (!grid) return; // not on board page

  var allCards = Array.from(grid.querySelectorAll('.nb-card'));

  /* ── FILTERS ──────────────────────────────────────────── */
  function getChecked(id) {
    return Array.from(document.querySelectorAll('#' + id + ' input[type=checkbox]:checked'))
      .map(function(cb) { return cb.value; });
  }

  function runFilters() {
    var search   = searchInput ? searchInput.value.toLowerCase().trim() : '';
    var location = (document.getElementById('locationInput') || {value:''}).value.toLowerCase().trim();
    var cats   = getChecked('catFilter');
    var urg    = getChecked('urgencyFilter');
    var types  = getChecked('typeFilter');
    var visible = 0;

    allCards.forEach(function(card) {
      var cat  = card.dataset.category || '';
      var u    = card.dataset.urgency  || '';
      var t    = card.dataset.type     || '';
      var text = card.textContent.toLowerCase();
      var loc  = (card.querySelector('.nbc-org span') || {textContent:''}).textContent.toLowerCase();

      var show = (!cats.length   || cats.includes(cat))
              && (!urg.length    || urg.includes(u))
              && (!types.length  || types.includes(t))
              && (!search        || text.includes(search))
              && (!location      || loc.includes(location));

      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });

    if (resultCount)
      resultCount.innerHTML = 'Showing <strong>' + visible + '</strong> need' + (visible !== 1 ? 's' : '');

    if (emptyState) {
      emptyState.classList.toggle('hidden', visible > 0);
      grid.style.display = visible > 0 ? '' : 'none';
    }
  }

  /* ── SORT ─────────────────────────────────────────────── */
  function sortCards(value) {
    var sorted = allCards.slice().sort(function(a, b) {
      if (value === 'urgent') {
        var order = { urgent: 0, moderate: 1, low: 2 };
        return (order[a.dataset.urgency] || 3) - (order[b.dataset.urgency] || 3);
      }
      if (value === 'progress') {
        function getPct(el) {
          var f = el.querySelector('.nbc-prog-fill');
          return f ? parseInt(f.style.width) : 0;
        }
        return getPct(b) - getPct(a);
      }
      return 0;
    });
    sorted.forEach(function(card) { grid.appendChild(card); });
  }

  /* ── EVENT LISTENERS ──────────────────────────────────── */
  if (searchInput) searchInput.addEventListener('input', runFilters);
  if (sortSelect)  sortSelect.addEventListener('change', function() { sortCards(sortSelect.value); runFilters(); });
  if (applyBtn)    applyBtn.addEventListener('click', runFilters);

  document.querySelectorAll('#catFilter input, #urgencyFilter input, #typeFilter input')
    .forEach(function(cb) { cb.addEventListener('change', runFilters); });

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      document.querySelectorAll('#catFilter input, #urgencyFilter input, #typeFilter input')
        .forEach(function(cb) { cb.checked = true; });
      if (searchInput) searchInput.value = '';
      var loc = document.getElementById('locationInput');
      if (loc) loc.value = '';
      runFilters();
    });
  }
  if (resetBtn) resetBtn.addEventListener('click', function() { if (clearBtn) clearBtn.click(); });

  /* ── VIEW TOGGLE ──────────────────────────────────────── */
  if (gridViewBtn) {
    gridViewBtn.addEventListener('click', function() {
      grid.classList.remove('list-view');
      gridViewBtn.classList.add('active');
      if (listViewBtn) listViewBtn.classList.remove('active');
    });
  }
  if (listViewBtn) {
    listViewBtn.addEventListener('click', function() {
      grid.classList.add('list-view');
      listViewBtn.classList.add('active');
      if (gridViewBtn) gridViewBtn.classList.remove('active');
    });
  }

  /* ── MOBILE SIDEBAR ───────────────────────────────────── */
  var sidebar       = document.getElementById('boardSidebar');
  var mobileBtn     = document.getElementById('mobileFilterBtn');
  var mobileOverlay = document.getElementById('mobileFilterOverlay');

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }
  if (mobileBtn) {
    mobileBtn.addEventListener('click', function() {
      if (sidebar) sidebar.classList.add('open');
      if (mobileOverlay) mobileOverlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeSidebar);

  /* ── DONATE BUTTON — opens the modal defined in HTML ──── */
  grid.addEventListener('click', function(e) {
    var donateBtn = e.target.closest('.nbc-donate-btn');
    var saveBtn   = e.target.closest('.nbc-save-btn');

    if (donateBtn) {
      var card  = donateBtn.closest('.nb-card');
      var title = card ? (card.querySelector('h3') || {textContent:''}).textContent : '';
      // openDonateModal is defined as a global function in needs-board.html
      if (typeof openDonateModal === 'function') openDonateModal(title);
    }

    if (saveBtn) {
      saveBtn.classList.toggle('saved');
      if (saveBtn.classList.contains('saved')) {
        saveBtn.style.background = '#4F46E5';
        saveBtn.style.color = '#fff';
        saveBtn.style.borderColor = '#4F46E5';
      } else {
        saveBtn.style.background = '';
        saveBtn.style.color = '';
        saveBtn.style.borderColor = '';
      }
    }
  });

  /* ── PROGRESS BAR ANIMATION ───────────────────────────── */
  var progObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var fill = entry.target.querySelector('.nbc-prog-fill');
        if (fill) {
          var w = fill.style.width;
          fill.style.width = '0%';
          setTimeout(function() { fill.style.width = w; }, 150);
        }
        progObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  allCards.forEach(function(c) { progObserver.observe(c); });

  /* ── INIT ─────────────────────────────────────────────── */
  sortCards('urgent');
  runFilters();

});
