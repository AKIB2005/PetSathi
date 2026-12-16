(() => {
  const searchBox = document.getElementById('guide-search-box');
  const clearBtn = document.getElementById('clear-search-btn');
  const resetBtn = document.getElementById('reset-filters-btn');
  const feedbackEl = document.getElementById('search-feedback');
  const navItems = [...document.querySelectorAll('.guides-nav-strip .guide-nav-item')];
  const petCards = [...document.querySelectorAll('.walker-card')];
  const bookingCards = [...document.querySelectorAll('.booking-card')];
  const emptyEl = document.getElementById('walker-empty');

  let activePet = 'all';

  function updateCards() {
    const raw = searchBox ? searchBox.value : '';
    const query = raw.trim().toLocaleLowerCase();

    if (clearBtn) clearBtn.classList.toggle('visible', query.length > 0);
    if (resetBtn) resetBtn.classList.toggle('has-filters', query.length > 0 || activePet !== 'all');

    let caregiverMatches = 0;
    for (const card of petCards) {
      const petMatch = activePet === 'all' || card.dataset.pet === activePet;
      const textMatch = !query || card.textContent.toLocaleLowerCase().includes(query);
      const visible = petMatch && textMatch;
      card.hidden = !visible;
      if (visible) caregiverMatches++;
    }

    let bookingMatches = 0;
    for (const card of bookingCards) {
      const textMatch = !query || card.textContent.toLocaleLowerCase().includes(query);
      card.hidden = !textMatch;
      if (textMatch) bookingMatches++;
    }

    if (emptyEl) emptyEl.hidden = caregiverMatches !== 0;

    if (feedbackEl) {
      if (!query && activePet === 'all') {
        feedbackEl.style.display = 'none';
        feedbackEl.textContent = '';
      } else if (query) {
        const total = caregiverMatches + bookingMatches;
        feedbackEl.style.display = 'block';
        feedbackEl.textContent = total > 0
          ? `Showing ${total} matching result${total === 1 ? '' : 's'} for "${raw.trim()}"`
          : `No matching caregivers or bookings found for "${raw.trim()}". Click Reset to view all.`;
      } else {
        feedbackEl.style.display = 'block';
        feedbackEl.textContent = `Showing ${caregiverMatches} caregiver ${caregiverMatches === 1 ? 'category' : 'categories'}`;
      }
    }
  }

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navItems.forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      if (item.dataset.pet) {
        activePet = item.dataset.pet;
      } else {
        activePet = 'all';
      }
      updateCards();
    });
  });

  if (searchBox) {
    searchBox.addEventListener('input', updateCards);
  }

  function resetAll() {
    if (searchBox) searchBox.value = '';
    activePet = 'all';
    navItems.forEach((el) => el.classList.toggle('active', el.dataset.pet === 'all'));
    updateCards();
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchBox) {
        searchBox.value = '';
        searchBox.focus();
      }
      updateCards();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAll);
  }

  updateCards();
})();
