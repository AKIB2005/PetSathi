document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const clearSearchButton = document.getElementById("clear-search");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const searchFeedback = document.getElementById("search-feedback");

  const resultsGrid = document.getElementById("results-grid");
  const resultsHeading = document.getElementById("results-heading");
  const resultsCount = document.getElementById("results-count");

  const categoryButtons = document.querySelectorAll(".category-filter");
  const sortSelect = document.getElementById("sort-select");

  const noResults = document.getElementById("no-results");
  const resetButton = document.getElementById("reset-search");

  const suggestionButtons = document.querySelectorAll("[data-suggestion]");

  if (
    !searchForm ||
    !searchInput ||
    !resultsGrid ||
    !resultsHeading ||
    !resultsCount
  ) {
    console.error("PetSathi search page: Required elements were not found.");
    return;
  }

  const resultCards = Array.from(
    resultsGrid.querySelectorAll(".search-result-card")
  );

  let activeCategory = "all";

  // Read the initial search keyword from the URL.
  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("q") || "";

  searchInput.value = initialQuery;

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  }

  function getCardSearchText(card) {
    const title = card.querySelector("h3")?.textContent || "";
    const description = card.querySelector(".dog-card-body p")?.textContent || "";
    const keywords = card.dataset.search || "";

    return normalizeText(
      `${title} ${description} ${keywords} ${card.dataset.category || ""}`
    );
  }

  function calculateRelevance(card, tokens) {
    const title = normalizeText(card.querySelector("h3")?.textContent || "");
    const searchText = getCardSearchText(card);

    return tokens.reduce((score, token) => {
      if (title.includes(token)) return score + 5;
      if (searchText.includes(token)) return score + 2;
      return score;
    }, 0);
  }

  function updateSearchURL(query) {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set("q", query.trim());
    } else {
      url.searchParams.delete("q");
    }

    window.history.replaceState({}, "", url);
  }

  function updateCategoryButtons() {
    categoryButtons.forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function updateHeading(query) {
    resultsHeading.replaceChildren();
    if (query) {
      resultsHeading.append(document.createTextNode("Results for "));
      const em = document.createElement("em");
      em.textContent = `"${searchInput.value.trim()}"`;
      resultsHeading.appendChild(em);
    } else {
      resultsHeading.append(document.createTextNode("Find Trusted Care for "));
      const em = document.createElement("em");
      em.textContent = "Every Pet.";
      resultsHeading.appendChild(em);
    }
  }

  function updateClearAndResetButtons(query) {
    const hasQuery = Boolean(query);
    const hasActiveFilters = hasQuery || activeCategory !== "all";

    if (clearSearchButton) {
      clearSearchButton.classList.toggle("visible", hasQuery);
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle("has-filters", hasActiveFilters);
    }
  }

  function renderResults() {
    const query = normalizeText(searchInput.value);
    const tokens = query.split(" ").filter(Boolean);
    const sortMode = sortSelect ? sortSelect.value : "relevance";

    let matchingCards = [];

    resultCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const cardText = getCardSearchText(card);

      const categoryMatches =
        activeCategory === "all" || cardCategory === activeCategory;

      const searchMatches =
        tokens.length === 0 || tokens.every((token) => cardText.includes(token));

      const isVisible = categoryMatches && searchMatches;
      card.hidden = !isVisible;

      if (isVisible) {
        matchingCards.push(card);
      }
    });

    matchingCards.sort((a, b) => {
      const titleA = normalizeText(a.querySelector("h3")?.textContent || "");
      const titleB = normalizeText(b.querySelector("h3")?.textContent || "");

      if (sortMode === "az") return titleA.localeCompare(titleB);
      if (sortMode === "za") return titleB.localeCompare(titleA);

      if (tokens.length > 0) {
        const scoreA = calculateRelevance(a, tokens);
        const scoreB = calculateRelevance(b, tokens);
        if (scoreA !== scoreB) return scoreB - scoreA;
      }

      return Number(a.dataset.order) - Number(b.dataset.order);
    });

    matchingCards.forEach((card) => {
      resultsGrid.appendChild(card);
    });

    updateHeading(query);
    updateClearAndResetButtons(query);
    updateCategoryButtons();

    const totalResults = matchingCards.length;

    if (totalResults === 0) {
      resultsCount.textContent = "No matching guides found.";
      noResults.hidden = false;
      resultsGrid.hidden = true;
      if (searchFeedback) {
        searchFeedback.style.display = "block";
        searchFeedback.textContent = query
          ? `No pet guides matching "${searchInput.value.trim()}". Try searching "dogs", "cats", "birds", or "care".`
          : "No guides in this filter.";
      }
    } else {
      resultsGrid.hidden = false;
      noResults.hidden = true;

      if (query) {
        const msg = `Found ${totalResults} helpful result${totalResults === 1 ? "" : "s"} for "${searchInput.value.trim()}".`;
        resultsCount.textContent = msg;
        if (searchFeedback) {
          searchFeedback.style.display = "block";
          searchFeedback.textContent = msg;
        }
      } else if (activeCategory !== "all") {
        const msg = `Showing ${totalResults} result${totalResults === 1 ? "" : "s"} in this category.`;
        resultsCount.textContent = msg;
        if (searchFeedback) {
          searchFeedback.style.display = "none";
          searchFeedback.textContent = "";
        }
      } else {
        resultsCount.textContent = `Showing all ${totalResults} pet guides and services.`;
        if (searchFeedback) {
          searchFeedback.style.display = "none";
          searchFeedback.textContent = "";
        }
      }
    }

    updateSearchURL(searchInput.value);
  }

  function resetAllFilters() {
    searchInput.value = "";
    activeCategory = "all";
    if (sortSelect) sortSelect.value = "relevance";
    renderResults();
    searchInput.focus();
  }

  searchInput.addEventListener("input", renderResults);

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderResults();
    searchInput.blur();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";
      renderResults();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", renderResults);
  }

  if (clearSearchButton) {
    clearSearchButton.addEventListener("click", () => {
      searchInput.value = "";
      renderResults();
      searchInput.focus();
    });
  }

  suggestionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      searchInput.value = button.dataset.suggestion || "";
      activeCategory = "all";
      renderResults();
      const target = document.getElementById("search-topics");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", resetAllFilters);
  }

  if (resetButton) {
    resetButton.addEventListener("click", resetAllFilters);
  }

  renderResults();
});
