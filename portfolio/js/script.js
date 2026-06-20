/* ============================================================
   JOSEPH MWAIBASA — PORTFOLIO SCRIPTS
   ============================================================
   Two small behaviors live here:
   1. toggleEntry() — expands/collapses each Experience entry
      when clicked.
   2. Mobile nav menu — opens/closes the hamburger menu on
      small screens.
   ============================================================ */

function toggleEntry(rowEl){
    const entry = rowEl.parentElement;
    const wasOpen = entry.classList.contains('open');
    document.querySelectorAll('.entry.open').forEach(e => e.classList.remove('open'));
    if(!wasOpen) entry.classList.add('open');
  }

  const navtoggle = document.getElementById('navtoggle');
  const navlinks = document.getElementById('navlinks');
  navtoggle.addEventListener('click', () => {
    const isOpen = navlinks.classList.toggle('open');
    navtoggle.setAttribute('aria-expanded', isOpen);
  });
  navlinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navlinks.classList.remove('open');
    navtoggle.setAttribute('aria-expanded', 'false');
  }));
