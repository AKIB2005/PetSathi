/**
 * PetSathi - Team & Actual Contributors Script
 * frontend/js/team.js
 *
 * Fetches the live contributor list from GitHub (Riya-Kharade/PetSathi) enriched
 * with local contributors.json metadata, excludes only Project Admin (Riya-Kharade),
 * includes all actual community contributors (including Darshan Sahare),
 * and handles Quick Navigation filtering and Reset Filters without page reloads.
 */

(function () {
  "use strict";

  const OWNER = "Riya-Kharade";
  const REPO = "PetSathi";

  // Fallback dataset matching contributors.json (excluding Project Admin Riya-Kharade)
  const FALLBACK_CONTRIBUTORS = [
    {
      login: "darshansahare",
      name: "Darshan Sahare",
      avatar_url: "https://avatars.githubusercontent.com/u/239850930?v=4",
      html_url: "https://github.com/darshansahare",
      contributions: 97,
      details: "Core navigation improvements, responsive UI redesigns, and dog/pet guide enhancements."
    },
    {
      login: "ankitkr104",
      name: "Ankit Kumar",
      avatar_url: "https://avatars.githubusercontent.com/u/179861827?v=4",
      html_url: "https://github.com/ankitkr104",
      contributions: 52,
      details: "Core pet care guides, canine breed documentation, and interactive feature development."
    },
    {
      login: "Khushi-agarwal1401",
      name: "Khushi Munna Kumar Agarwal",
      avatar_url: "https://avatars.githubusercontent.com/u/233539105?v=4",
      html_url: "https://github.com/Khushi-agarwal1401",
      contributions: 37,
      details: "UI consistency improvements, navigation refinements, and responsive page layouts."
    },
    {
      login: "sutanjoyb",
      name: "Sutanjoy Bhattacharjee",
      avatar_url: "https://avatars.githubusercontent.com/u/220499057?v=4",
      html_url: "https://github.com/sutanjoyb",
      contributions: 22,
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
      login: "Riya-Jain-here",
      name: "Riya Jain",
      avatar_url: "https://avatars.githubusercontent.com/u/120404043?v=4",
      html_url: "https://github.com/Riya-Jain-here",
      contributions: 15,
      details: "Homepage visual redesign, card consistency, and navigation styling."
    },
    {
      login: "Babin123456",
      name: "Babin Bid",
      avatar_url: "https://avatars.githubusercontent.com/u/265290994?v=4",
      html_url: "https://github.com/Babin123456",
      contributions: 14,
      details: "Pet companion resources, responsive design polish, and community documentation."
    },
    {
      login: "shahkhushi0307",
      name: "Khushi Shah",
      avatar_url: "https://avatars.githubusercontent.com/u/247197666?v=4",
      html_url: "https://github.com/shahkhushi0307",
      contributions: 14,
      details: "Open-source contributor supporting companion guides and page styling."
    },
    {
      login: "Suvanwita",
      name: "Suvanwita",
      avatar_url: "https://avatars.githubusercontent.com/u/65910761?v=4",
      html_url: "https://github.com/Suvanwita",
      contributions: 13,
      details: "Pet care content enhancements and multi-page UI refinements."
    },
    {
      login: "kunal-yelgate",
      name: "Kunal Yelgate",
      avatar_url: "https://avatars.githubusercontent.com/u/263134241?v=4",
      html_url: "https://github.com/kunal-yelgate",
      contributions: 11,
      details: "Full-stack portal styling, layouts, and interactive UI components."
    },
    {
      login: "divyanshAgarwal123",
      name: "Divyansh Agarwal",
      avatar_url: "https://avatars.githubusercontent.com/u/85987665?v=4",
      html_url: "https://github.com/divyanshAgarwal123",
      contributions: 9,
      details: "Interactive experiences and developer tooling improvements across PetSathi."
    },
    {
      login: "AKIB2005",
      name: "AkibOnStack",
      avatar_url: "https://avatars.githubusercontent.com/u/71378420?v=4",
      html_url: "https://github.com/AKIB2005",
      contributions: 7,
      details: "Open-source contributions to PetSathi pages and components."
    },
    {
      login: "sujitkr268",
      name: "Sujit Kumar",
      avatar_url: "https://avatars.githubusercontent.com/u/290832690?v=4",
      html_url: "https://github.com/sujitkr268",
      contributions: 7,
      details: "Full-stack web contributions and layout refinements."
    },
    {
      login: "Aryamuh-ynah",
      name: "Humayra Afia",
      avatar_url: "https://avatars.githubusercontent.com/u/115579731?v=4",
      html_url: "https://github.com/Aryamuh-ynah",
      contributions: 4,
      details: "Open-source contributor helping expand pet care resources."
    },
    {
      login: "nilesh0199",
      name: "Nilesh Thipe",
      avatar_url: "https://avatars.githubusercontent.com/u/205056958?v=4",
      html_url: "https://github.com/nilesh0199",
      contributions: 4,
      details: "Frontend improvements and community page enhancements."
    },
    {
      login: "suryansh24-coder",
      name: "Suryansh Tiwari",
      avatar_url: "https://avatars.githubusercontent.com/u/262996511?v=4",
      html_url: "https://github.com/suryansh24-coder",
      contributions: 3,
      details: "Code contributions and structured content updates."
    },
    {
      login: "aryanmanral062-bit",
      name: "Aryan Manral",
      avatar_url: "https://avatars.githubusercontent.com/u/227388051?v=4",
      html_url: "https://github.com/aryanmanral062-bit",
      contributions: 1,
      details: "Open-source contributor to PetSathi community pages."
    },
    {
      login: "nxn0",
      name: "Nandana",
      avatar_url: "https://avatars.githubusercontent.com/u/182074518?v=4",
      html_url: "https://github.com/nxn0",
      contributions: 1,
      details: "Open-source contributor supporting PetSathi guides."
    }
  ];

  let contributorsList = FALLBACK_CONTRIBUTORS.slice(0, 5);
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

  function isExcludedAdminOrBot(contributor) {
    const login = (contributor.login || contributor.username || "").toLowerCase().trim();
    const normalizedName = (contributor.name || "").toLowerCase().replace(/[^a-z]/g, "");
    if (!login && !normalizedName) return true;
    if (contributor.type === "Bot" || login.endsWith("[bot]")) return true;
    // Exclude only Project Admin Riya Kharade, keep all other contributors (including Riya Jain & Darshan Sahare)
    return login === "riya-kharade" || normalizedName === "riyakharade";
  }

  function parseNextLink(linkHeader) {
    if (!linkHeader) return null;
    const parts = linkHeader.split(",");
    for (const part of parts) {
      const m = part.match(/<([^>]+)>;\s*rel="next"/);
      if (m) return m[1];
    }
    return null;
  }

  function renderContributors(list) {
    const grid = document.getElementById("topContributorsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    list.forEach((contributor, index) => {
      const rank = index + 1;
      const displayName = contributor.name || contributor.login;
      const fallbackSvg = makeMonogramFallback(displayName);
      const rankIcon = rank <= 3 ? "fa-crown" : "fa-award";
      const rankClass = rank === 1 ? "contributor-rank-pill rank-1" : "contributor-rank-pill";
      const contribNum = Number(contributor.contributions || 0);
      const countText = `${contribNum.toLocaleString()} ${contribNum === 1 ? "Contribution" : "Contributions"}`;

      const card = document.createElement("article");
      card.className = "top-contributor-card";
      card.setAttribute(
        "data-search",
        `${displayName} ${contributor.login} ${contributor.details || ""} ${countText}`.toLowerCase()
      );

      card.innerHTML = `
        <span class="${rankClass}">
          <i class="fa-solid ${rankIcon}" aria-hidden="true"></i>
          Contributor #${rank}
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

  async function loadMetadataMap() {
    const map = new Map();
    FALLBACK_CONTRIBUTORS.forEach((c) => {
      map.set(c.login.toLowerCase(), c);
    });

    try {
      const res = await fetch("../data/contributors.json");
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.contributors)) {
          json.contributors.forEach((entry) => {
            const key = (entry.username || entry.login || "").toLowerCase().trim();
            if (!key) return;
            const prev = map.get(key) || {};
            const cleanName =
              key === "darshansahare"
                ? "Darshan Sahare"
                : entry.name && entry.name.toLowerCase() !== key
                  ? entry.name.trim()
                  : prev.name || entry.username;
            const cleanBio = entry.bio
              ? entry.bio.replace(/`[A-Z0-9]+`/g, "").replace(/\r?\n/g, " ").trim()
              : "";
            map.set(key, {
              ...prev,
              login: entry.username || prev.login,
              name: cleanName,
              avatar_url: entry.avatar_url || prev.avatar_url,
              html_url: entry.profile_url || prev.html_url,
              contributions: prev.contributions || entry.contributions || 0,
              details: prev.details || cleanBio || "Open-source contributor to PetSathi web pages and pet care guides."
            });
          });
        }
      }
    } catch {
      // Offline / file:// fallback uses FALLBACK_CONTRIBUTORS metadata
    }
    return map;
  }

  async function fetchAllGitHubContributors() {
    const all = [];
    const seen = new Set();
    let nextUrl = `https://api.github.com/repos/${encodeURIComponent(OWNER)}/${encodeURIComponent(REPO)}/contributors?per_page=100`;

    while (nextUrl) {
      const res = await fetch(nextUrl, {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (!res.ok) break;
      const page = await res.json();
      if (!Array.isArray(page) || page.length === 0) break;

      for (const item of page) {
        const key = (item.login || "").toLowerCase();
        if (key && !seen.has(key)) {
          seen.add(key);
          all.push(item);
        }
      }
      nextUrl = parseNextLink(res.headers.get("link"));
    }
    return all;
  }

  async function refreshContributors() {
    const metaMap = await loadMetadataMap();

    let rawGitHub = [];
    try {
      rawGitHub = await fetchAllGitHubContributors();
    } catch {
      rawGitHub = [];
    }

    if (rawGitHub.length > 0) {
      contributorsList = rawGitHub
        .filter((item) => !isExcludedAdminOrBot(item))
        .map((item) => {
          const key = (item.login || "").toLowerCase();
          const known = metaMap.get(key) || {};
          return {
            login: item.login,
            name: known.name || item.login,
            avatar_url: item.avatar_url || known.avatar_url,
            html_url: item.html_url || known.html_url || `https://github.com/${item.login}`,
            contributions: item.contributions || known.contributions || 0,
            details: known.details || "Open-source contributions to PetSathi features, UI fixes, and companion guides."
          };
        })
        .sort((a, b) => (b.contributions || 0) - (a.contributions || 0))
        .slice(0, 5);
    } else {
      contributorsList = Array.from(metaMap.values())
        .filter((item) => !isExcludedAdminOrBot(item))
        .sort((a, b) => (b.contributions || 0) - (a.contributions || 0))
        .slice(0, 5);
    }

    renderContributors(contributorsList);
    applyQuickFilters();
  }

  async function refreshAdminProfile() {
    const adminCardContainer = document.getElementById("adminCardContainer");
    if (!adminCardContainer) return;

    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(OWNER)}`, {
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
          feedback.textContent = `Showing ${visibleCards} contributor${visibleCards === 1 ? "" : "s"}.`;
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
    renderContributors(contributorsList);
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
    refreshContributors();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
