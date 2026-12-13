/**
 * PetSathi - Pet Care Services Page Interactive Search, Filter & Reset
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("pcSearchInput");
    const searchClearBtn = document.getElementById("pcSearchClear");
    const resetBtn = document.getElementById("pcResetBtn");
    const noResultsResetBtn = document.getElementById("pcNoResultsReset");
    const feedbackEl = document.getElementById("pcSearchFeedback");
    const noResultsEl = document.getElementById("pcNoResults");
    const filterItems = document.querySelectorAll(".guide-nav-item[data-filter]");
    const cards = Array.from(document.querySelectorAll(".pc-searchable-card"));
    const sectionBlocks = Array.from(
      document.querySelectorAll("section[data-section-group]")
    );

    let activeFilter = "all";
    let searchQuery = "";

    function applyFilters() {
      const query = searchQuery.trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach(function (card) {
        const group = card.dataset.group || "";
        const keywords = (card.dataset.keywords || "").toLowerCase();
        const text = (card.textContent || "").toLowerCase();

        const matchesGroup =
          activeFilter === "all" || activeFilter === group;
        const matchesQuery =
          !query || text.includes(query) || keywords.includes(query);

        const show = matchesGroup && matchesQuery;
        card.style.display = show ? "" : "none";
        if (show) visibleCount += 1;
      });

      sectionBlocks.forEach(function (sec) {
        const secGroup = sec.dataset.sectionGroup || "";
        const secCards = cards.filter(function (c) {
          return c.dataset.group === secGroup;
        });
        const anyVisible = secCards.some(function (c) {
          return c.style.display !== "none";
        });
        sec.style.display = anyVisible ? "" : "none";
      });

      if (searchClearBtn) {
        searchClearBtn.hidden = searchQuery.length === 0;
      }

      if (noResultsEl) {
        noResultsEl.hidden = visibleCount > 0;
      }

      if (feedbackEl) {
        if (query || activeFilter !== "all") {
          feedbackEl.textContent = `Showing ${visibleCount} of ${cards.length} pet care item${
            cards.length === 1 ? "" : "s"
          }${query ? ` for "${searchQuery.trim()}"` : ""}`;
        } else {
          feedbackEl.textContent = "";
        }
      }
    }

    function setActiveFilter(nextFilter) {
      activeFilter = nextFilter || "all";
      filterItems.forEach(function (item) {
        const isActive = item.dataset.filter === activeFilter;
        item.classList.toggle("active", isActive);
        if (item.getAttribute("role") === "tab") {
          item.setAttribute("aria-selected", isActive ? "true" : "false");
        }
      });
      applyFilters();
    }

    function resetAll() {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      setActiveFilter("all");
    }

    filterItems.forEach(function (item) {
      item.addEventListener("click", function () {
        const filter = item.dataset.filter;
        if (filter) {
          setActiveFilter(filter);
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        applyFilters();
      });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && searchInput.value) {
          searchQuery = "";
          searchInput.value = "";
          applyFilters();
        }
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", function () {
        searchQuery = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAll);
    }

    if (noResultsResetBtn) {
      noResultsResetBtn.addEventListener("click", resetAll);
    }

    applyFilters();
  });
})();
