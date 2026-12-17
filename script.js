document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const viewMoreBtn = document.getElementById('viewMoreBtn');

  let showingAll = false;
  let currentFilter = 'all';

  function updateProjectsView() {
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const isExtra = card.classList.contains('extra-project');

      if (currentFilter === 'all') {
        if (isExtra && !showingAll) {
          card.classList.add('hidden');
        } else {
          card.classList.remove('hidden');
        }
      } else {
        if (category === currentFilter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });

    if (viewMoreBtn) {
      viewMoreBtn.style.display = currentFilter === 'all' ? 'inline-block' : 'none';
      viewMoreBtn.textContent = showingAll ? 'Show Less ↑' : 'View More Projects →';
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentFilter = btn.getAttribute('data-filter');
      updateProjectsView();
    });
  });

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      updateProjectsView();
    });
  }

  updateProjectsView();
});