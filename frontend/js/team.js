/**
 * PetSathi - Team & Top 5 Contributors Script
 * frontend/js/team.js
 *
 * Renders the Project Admin profile, Top 5 Contributors (excluding Project Admin and Darshan Sahare),
 * Quick Navigation filtering, search, and Reset Filters functionality without page reloads.
 */

(function () {
  "use strict";

  const ADMIN_USERNAME = "riya-kharade";
  const EXCLUDED_USERS = new Set([
    "riya-kharade",
    "darshansahare",
    "darshan sahare",
    "darshan"
  ]);

  // Verified Top Contributors data (ordered by contributions, excluding admin & excluded user)
  const TOP_CONTRIBUTORS_FALLBACK = [
    {
      login: "ankitkr104",
      name: "Ankit Kumar",
      avatar_url: "https://avatars.githubusercontent.com/u/179861827?v=4",
      html_url: "https://github.com/ankitkr104",
      contributions: 45,
      details: "Core pet care guides, canine breed documentation, and interactive feature development."
    },
    {
      login: "Khushi-agarwal1401",
      name: "Khushi Agarwal",
      avatar_url: "https://avatars.githubusercontent.com/u/233539105?v=4",
      html_url: "https://github.com/Khushi-agarwal1401",
      contributions: 31,
      details: "UI consistency improvements, navigation refinements, and responsive page layouts."
    },
    {
      login: "sutanjoyb",
      name: "Sutanjoy Bhattacharjee",
      avatar_url: "https://avatars.githubusercontent.com/u/220499057?v=4",
      html_url: "https://github.com/sutanjoyb",
      contributions: 20,
      details: "Dog breed directory, bird & reptile care pages, and visual component architecture."
    },
    {
      login: "srushtib03",
      name: "Srushti Banugade",
      avatar_url: "https://avatars.githubusercontent.com/u/182391751?v=4",
      html_url: "https://github.com/srushtib03",
      contributions: 17,
      details: "Frontend wellness pages, interactive cards, and accessible content structure."
    },
    {
      login: "Babin123456",
      name: "Babin Bid",
      avatar_url: "https://avatars.githubusercontent.com/u/265290994?v=4",
      html_url: "https://github.com/Babin123456",
      contributions: 14,
      details: "Pet companion resources, responsive design polish, and community documentation."
    }
  ];

  const EXTRA_FALLBACK_DETAILS = {
    "riya-jain-here": {
      name: "Riya Jain",
      details: "Homepage visual redesign, card consistency, and navigation styling."
    },
    "suvanwita": {
      name: "Suvanwita",
      details: "Pet care content enhancements and multi-page UI refinements."
    },
    "kunal-yelgate": {
      name: "Kunal Yelgate",
      details: "Full-stack portal styling, layouts, and interactive UI components."
    }
  };

  let topFiveContributors = TOP_CONTRIBUTORS_FALLBACK.slice(0, 5);
  let activeFilter = "all";
  let searchQuery = "";

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function makeMonogramFallback(name) {
    const initials = (name || "PS")
      .split(/[\s-_]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#286849"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="DM Sans, Arial, sans-serif" font-size="42" font-weight="700">${initials || "PS"}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function isExcludedUser(contributor) {
    const login = (contributor.login || contributor.username || "").toLowerCase().trim();
    const name = (contributor.name || "").toLowerCase().trim();
    if (!login && !name) return true;
    if (contributor.type === "Bot" || login.endsWith("[bot]")) return true;
    return EXCLUDED_USERS.has(login) || EXCLUDED_USERS.has(name);
  }

  function renderTopContributors(list) {
    const grid = document.getElementById("topContributorsGrid");
    if (!grid) return;

    grid.innerHTML = "";
    const topFive = list.slice(0, 5);

    topFive.forEach((contributor, index) => {
      const rank = index + 1;
      const displayName = contributor.name || contributor.login;
      const fallbackSvg = makeMonogramFallback(displayName);
      const rankIcon = rank === 1 ? "fa-crown" : "fa-award";
      const rankClass = rank === 1 ? "contributor-rank-pill rank-1" : "contributor-rank-pill";
      const countText = `${Number(contributor.contributions || 0).toLocaleString()} Contributions`;

      const card = document.createElement("article");
      card.className = "top-contributor-card";
      card.setAttribute(
        "data-search",
        `${displayName} ${contributor.login} ${contributor.details || ""} ${countText}`.toLowerCase()
      );

      card.innerHTML = `
        <span class="${rankClass}">
          <i class="fa-solid ${rankIcon}" aria-hidden="true"></i>
          Top #${rank} Contributor
        </span>
        <div class="contributor-avatar-frame">
          <img
            src="${escapeHtml(contributor.avatar_url || fallbackSvg)}"
            alt="${escapeHtml(displayName)} profile picture"
            class="contributor-profile-img"
            loading="eager"
          />
        </div>
        <h3 class="contributor-card-name">${escapeHtml(displayName)}</h3>
        <span class="contributor-card-handle">@${escapeHtml(contributor.login)}</span>
        <div class="contributor-stats-badge">
          <i class="fa-solid fa-code-commit" aria-hidden="true"></i>
          <span>${escapeHtml(countText)}</span>
        </div>
        <p class="contributor-contribution-desc">${escapeHtml(contributor.details || "Open-source contributor to PetSathi web pages and pet care guides.")}</p>
        <a
          href="${escapeHtml(contributor.html_url || `https://github.com/${contributor.login}`)}"
          target="_blank"
          rel="noopener noreferrer"
          class="contributor-profile-cta"
        >
          <i class="fa-brands fa-github" aria-hidden="true"></i> View Profile
        </a>
      `;

      const img = card.querySelector("img");
      if (img) {
        img.addEventListener("error", () => {
          img.src = fallbackSvg;
        }, { once: true });
      }

      grid.appendChild(card);
    });
  }

  async function refreshContributorsFromGitHub() {
    try {
      const response = await fetch("https://api.github.com/repos/Riya-Kharade/PetSathi/contributors?per_page=30", {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (!response.ok) return;

      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) return;

      const fallbackMap = new Map(
        TOP_CONTRIBUTORS_FALLBACK.map((c) => [c.login.toLowerCase(), c])
      );

      const filtered = data
        .filter((item) => !isExcludedUser(item))
        .sort((a, b) => (b.contributions || 0) - (a.contributions || 0))
        .slice(0, 5)
        .map((item) => {
          const key = (item.login || "").toLowerCase();
          const known = fallbackMap.get(key);
          const extra = EXTRA_FALLBACK_DETAILS[key];
          return {
            login: item.login,
            name: (known && known.name) || (extra && extra.name) || item.login,
            avatar_url: item.avatar_url || (known && known.avatar_url),
            html_url: item.html_url || `https://github.com/${item.login}`,
            contributions: item.contributions || (known && known.contributions) || 0,
            details:
              (known && known.details) ||
              (extra && extra.details) ||
              "Open-source contributions to PetSathi features, UI fixes, and companion guides."
          };
        });

      if (filtered.length > 0) {
        topFiveContributors = filtered;
        renderTopContributors(topFiveContributors);
        applyQuickFilters();
      }
    } catch {
      // Keep verified TOP_CONTRIBUTORS_FALLBACK seamlessly when offline or rate-limited
    }
  }

  async function refreshAdminProfile() {
    const adminCardContainer = document.getElementById("adminCardContainer");
    if (!adminCardContainer) return;

    try {
      const res = await fetch(`https://api.github.com/users/${ADMIN_USERNAME}`, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (!res.ok) return;
      const user = await res.json();
      if (!user || !user.login) return;

      const nameEl = adminCardContainer.querySelector(".admin-name");
      const bioEl = adminCardContainer.querySelector(".admin-bio");
      const avatarEl = adminCardContainer.querySelector(".admin-avatar");
      if (nameEl && user.name) nameEl.textContent = user.name;
      if (bioEl && user.bio) bioEl.textContent = user.bio;
      if (avatarEl && user.avatar_url) avatarEl.src = user.avatar_url;
    } catch {
      // Retain built-in fallback admin profile card
    }
  }

  function applyQuickFilters() {
    const sections = document.querySelectorAll(".team-filter-section");
    const cards = document.querySelectorAll(".top-contributor-card");
    const query = searchQuery.trim().toLowerCase();

    const clearBtn = document.getElementById("teamSearchClear");
    const resetBtn = document.getElementById("teamResetBtn");
    const feedback = document.getElementById("teamSearchFeedback");
    const noResultsBox = document.getElementById("noResultsBox");

    if (clearBtn) {
      clearBtn.style.display = query.length > 0 ? "block" : "none";
    }

    if (resetBtn) {
      resetBtn.classList.toggle("has-filters", query.length > 0 || activeFilter !== "all");
    }

    let visibleSections = 0;
    let visibleCards = 0;

    sections.forEach((sec) => {
      const cat = sec.getAttribute("data-section-category") || "";
      const categoryMatches = activeFilter === "all" || cat === activeFilter;

      if (cat === "contributors") {
        let matchedCardInSection = 0;
        cards.forEach((card) => {
          const text = `${card.getAttribute("data-search") || ""} ${card.textContent}`.toLowerCase();
          const cardMatches = categoryMatches && (!query || text.includes(query));
          card.style.display = cardMatches ? "flex" : "none";
          if (cardMatches) {
            matchedCardInSection++;
            visibleCards++;
          }
        });
        const showSec = categoryMatches && (!query || matchedCardInSection > 0);
        sec.style.display = showSec ? "" : "none";
        if (showSec) visibleSections++;
      } else {
        const text = sec.textContent.toLowerCase();
        const showSec = categoryMatches && (!query || text.includes(query));
        sec.style.display = showSec ? "" : "none";
        if (showSec) visibleSections++;
      }
    });

    if (noResultsBox) {
      const hasNone = visibleSections === 0;
      noResultsBox.classList.toggle("is-visible", hasNone);
      const contribSec = document.getElementById("contributors-section");
      if (hasNone && contribSec) {
        contribSec.style.display = "";
      }
    }

    if (feedback) {
      if (query || activeFilter !== "all") {
        feedback.style.display = "block";
        if (visibleSections === 0) {
          feedback.textContent = `No matches found for "${query || activeFilter}". Press Reset Filters to view all sections.`;
        } else if (activeFilter === "contributors") {
          feedback.textContent = `Showing ${visibleCards} of Top ${topFiveContributors.length} Contributors.`;
        } else {
          feedback.textContent = `Showing ${visibleSections} matching section${visibleSections === 1 ? "" : "s"}.`;
        }
      } else {
        feedback.style.display = "none";
        feedback.textContent = "";
      }
    }
  }

  function resetAllFilters() {
    activeFilter = "all";
    searchQuery = "";

    const searchInput = document.getElementById("teamQuickSearch");
    if (searchInput) searchInput.value = "";

    document.querySelectorAll(".guides-nav-grid .guide-nav-item").forEach((btn) => {
      const isAll = btn.getAttribute("data-filter") === "all";
      btn.classList.toggle("active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    applyQuickFilters();
  }

  function init() {
    renderTopContributors(topFiveContributors);
    applyQuickFilters();

    const searchInput = document.getElementById("teamQuickSearch");
    const clearBtn = document.getElementById("teamSearchClear");
    const resetBtn = document.getElementById("teamResetBtn");
    const noResultsResetBtn = document.getElementById("noResultsResetBtn");
    const navButtons = document.querySelectorAll(".guides-nav-grid .guide-nav-item");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        applyQuickFilters();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        searchQuery = "";
        applyQuickFilters();
      });
    }

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        navButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });

        applyQuickFilters();

        if (activeFilter !== "all") {
          const targetSel = btn.getAttribute("data-target");
          const targetEl = targetSel ? document.querySelector(targetSel) : null;
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    });

    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
    if (noResultsResetBtn) noResultsResetBtn.addEventListener("click", resetAllFilters);

    refreshAdminProfile();
    refreshContributorsFromGitHub();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
