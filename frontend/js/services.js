/**
 * PetSathi — Services Page Functionality (services.js)
 * Provides interactive Quick Navigation category filtering, live search,
 * reset handlers, and accessible FAQ accordion behavior for frontend/pages/services.html
 */

document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------------------------------------------------
  // 1. Quick Navigation Filtering, Real-time Search & Reset
  // -------------------------------------------------------------------------
  const filterTabs = document.querySelectorAll(".filter-tab");
  const serviceCards = document.querySelectorAll(".service-card");
  const searchInput = document.getElementById("serviceSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const navResetBtn = document.getElementById("navResetFiltersBtn");
  const searchFeedback = document.getElementById("searchFeedback");
  const noResults = document.getElementById("servicesNoResults");
  const resetBtn = document.getElementById("resetFilterBtn");
  const directorySection = document.getElementById("services-directory");

  let activeCategory = "all";
  let searchQuery = "";

  function applyFilters() {
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const cardCategory = (card.getAttribute("data-category") || "").toLowerCase();
      const cardTags = (card.getAttribute("data-tags") || "").toLowerCase();
      const cardTitle = (card.querySelector(".service-card-title")?.textContent || "").toLowerCase();
      const cardDesc = (card.querySelector(".service-card-desc")?.textContent || "").toLowerCase();

      const combinedText = `${cardTitle} ${cardDesc} ${cardTags} ${cardCategory}`;

      const matchesCategory =
        activeCategory === "all" || cardCategory === activeCategory;
      const matchesSearch =
        searchQuery === "" || combinedText.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    const hasActiveFilter = Boolean(searchQuery) || activeCategory !== "all";

    // Update live search/filter feedback
    if (searchFeedback) {
      if (hasActiveFilter) {
        searchFeedback.style.display = "block";
        searchFeedback.textContent =
          visibleCount === 0
            ? `No services found matching "${searchQuery || activeCategory}". Try another keyword or reset filters.`
            : `Showing ${visibleCount} matching service${visibleCount === 1 ? "" : "s"}.`;
      } else {
        searchFeedback.style.display = "none";
        searchFeedback.textContent = "";
      }
    }

    // Update No Results display
    if (noResults) {
      noResults.classList.toggle("visible", visibleCount === 0);
    }

    // Toggle clear search button visibility
    if (clearSearchBtn) {
      clearSearchBtn.style.display = searchQuery ? "inline-flex" : "none";
    }

    // Highlight Quick Navigation reset button when filters or search are active
    if (navResetBtn) {
      navResetBtn.classList.toggle("has-filters", hasActiveFilter);
    }
  }

  function resetAllFilters() {
    activeCategory = "all";
    searchQuery = "";
    if (searchInput) searchInput.value = "";

    filterTabs.forEach((tab) => {
      const isAll = tab.getAttribute("data-filter") === "all";
      tab.classList.toggle("active", isAll);
      tab.setAttribute("aria-pressed", isAll ? "true" : "false");
    });

    applyFilters();
  }

  // Filter Tabs Event Listeners
  if (filterTabs.length > 0) {
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        filterTabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-pressed", "false");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-pressed", "true");

        activeCategory = tab.getAttribute("data-filter") || "all";
        applyFilters();

        if (activeCategory !== "all" && directorySection) {
          const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          directorySection.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      });
    });
  }

  // Live Search Event Listener
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    });

    // Pressing Escape clears search
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        searchQuery = "";
        applyFilters();
      }
    });
  }

  // Clear Search Button
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      searchQuery = "";
      applyFilters();
    });
  }

  // Reset Filters Buttons (Quick Navigation + Empty State)
  if (navResetBtn) {
    navResetBtn.addEventListener("click", resetAllFilters);
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }

  applyFilters();

  // -------------------------------------------------------------------------
  // 2. Interactive Accessible FAQ Accordion
  // -------------------------------------------------------------------------
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const answer = item?.querySelector(".faq-answer");
      if (!item || !answer) return;

      const isExpanded = button.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".faq-item").forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
          const otherBtn = otherItem.querySelector(".faq-question");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        }
      });

      if (isExpanded) {
        item.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("active");
        button.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // -------------------------------------------------------------------------
  // 3. Smooth scroll for internal links
  // -------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
});
