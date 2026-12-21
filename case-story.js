(() => {
  function openLinkedEvidence() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const notes = target.closest('[data-case-notes]');
    if (notes && !notes.open) {
      notes.open = true;
      target.scrollIntoView();
    }
  }

  window.addEventListener('hashchange', openLinkedEvidence);
  openLinkedEvidence();
})();
