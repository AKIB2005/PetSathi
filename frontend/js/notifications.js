/**
 * PetSathi - Notifications Page Script
 * Handles notification listing, read/unread states, filtering,
 * confirmation dialogs, related-page links, and empty-state handling.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "petsathi_notifications_data";

  // Sample platform notifications covering all supported categories
  const SAMPLE_NOTIFICATIONS = [
    {
      id: 1,
      category: "care",
      categoryLabel: "Pet Care Update",
      iconClass: "fa-solid fa-stethoscope",
      title: "Vaccination Booster Due for Bruno",
      description: "Bruno's annual Rabies & DHPP booster vaccination is scheduled for next Tuesday, Nov 10. Remember to bring his health passport to the clinic.",
      timestamp: "Today, 10:30 AM",
      read: false,
      actionLabel: "Open Health Guide",
      actionHref: "pets/dogs/health.html"
    },
    {
      id: 2,
      category: "walking",
      categoryLabel: "Pet Walking Update",
      iconClass: "fa-solid fa-person-walking",
      title: "Morning Walk Completed with Bella",
      description: "Walker Priya completed a 45-minute stroll (2.4 km) around Green Meadows Park. Bella had plenty of water and was very energetic!",
      timestamp: "Today, 08:45 AM",
      read: false,
      actionLabel: "Open Walking Guide",
      actionHref: "pets/dogs/walking.html"
    },
    {
      id: 3,
      category: "booking",
      categoryLabel: "Booking Update",
      iconClass: "fa-solid fa-calendar-check",
      title: "Booking Confirmed: Weekend Pet Sitting",
      description: "Your reservation for Luna with caregiver Amit from Nov 14 to Nov 16 has been confirmed. Confirmation #PS-8921.",
      timestamp: "Yesterday, 04:15 PM",
      read: false,
      actionLabel: "Open My Booking",
      actionHref: "services/booking.html"
    },
    {
      id: 4,
      category: "announcement",
      categoryLabel: "Platform Announcement",
      iconClass: "fa-solid fa-bullhorn",
      title: "New Feature: Live Route Walk Tracking",
      description: "You can now track your pet's walking route in real time with our newly launched GPS walk tracker and photo milestones feature.",
      timestamp: "Yesterday, 01:20 PM",
      read: true,
      actionLabel: "Explore Walkers",
      actionHref: "services/walker.html"
    },
    {
      id: 5,
      category: "care",
      categoryLabel: "Pet Care Update",
      iconClass: "fa-solid fa-bowl-food",
      title: "Nutrition & Diet Transition Milestone",
      description: "Day 5 of Rocky's grain-free food transition completed. Increase ratio to 75% new mix starting with tonight's dinner bowl.",
      timestamp: "Oct 31, 2026, 06:30 PM",
      read: true,
      actionLabel: "Open Nutrition Guide",
      actionHref: "pets/dogs/food.html"
    },
    {
      id: 6,
      category: "walking",
      categoryLabel: "Pet Walking Update",
      iconClass: "fa-solid fa-paw",
      title: "Upcoming Walk: Evening Stroll with Rahul",
      description: "Walker Rahul will arrive at 05:30 PM for Simba's evening park route. Please keep the leash and harness ready by the front door.",
      timestamp: "Oct 30, 2026, 03:00 PM",
      read: true,
      actionLabel: "View Walker Profile",
      actionHref: "services/walker-profile.html"
    },
    {
      id: 7,
      category: "booking",
      categoryLabel: "Booking Update",
      iconClass: "fa-solid fa-scissors",
      title: "Booking Rescheduled: Grooming & Spa Slot",
      description: "Your pet grooming appointment for Milo at PawSpa has been successfully moved to Saturday, Nov 8 at 11:00 AM.",
      timestamp: "Oct 29, 2026, 02:15 PM",
      read: true,
      actionLabel: "Open Pet Care",
      actionHref: "services/pet-care.html"
    },
    {
      id: 8,
      category: "announcement",
      categoryLabel: "Community Announcement",
      iconClass: "fa-solid fa-snowflake",
      title: "Winter Care Webinar for Pet Parents",
      description: "Join certified veterinary doctors this Saturday at 5 PM for our free live community session on winter paw safety, heating, and diet.",
      timestamp: "Oct 28, 2026, 11:00 AM",
      read: true,
      actionLabel: "About PetSathi",
      actionHref: "about.html"
    }
  ];

  const CATEGORY_ICON_FALLBACK = {
    care: "fa-solid fa-heart-pulse",
    walking: "fa-solid fa-person-walking",
    booking: "fa-solid fa-calendar-check",
    announcement: "fa-solid fa-bullhorn"
  };

  const CATEGORY_LINK_FALLBACK = {
    care: { label: "Open Pet Care", href: "services/pet-care.html" },
    walking: { label: "Find a Walker", href: "walker/index.html" },
    booking: { label: "Open My Booking", href: "services/booking.html" },
    announcement: { label: "About PetSathi", href: "about.html" }
  };

  // Application State
  let notifications = [];
  let currentFilter = "all";
  let currentSearch = "";
  let pendingConfirmAction = null;

  // DOM Elements
  let notificationsListEl;
  let emptyStateEl;
  let markAllReadBtn;
  let clearAllBtn;
  let resetDemoBtn;
  let filterTabs;
  let searchInputEl;
  let searchClearBtn;
  let resetFiltersBtn;
  let searchFeedbackEl;
  let statUnreadCountEl;
  let statTotalCountEl;
  let navUnreadDot;
  let toastEl;
  let toastMessageEl;
  let statusSummaryEl;
  let confirmModalEl;
  let confirmModalTitleEl;
  let confirmModalDescEl;
  let confirmCancelBtn;
  let confirmProceedBtn;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getNotificationIconClass(notif) {
    if (notif && notif.iconClass) return notif.iconClass;
    return CATEGORY_ICON_FALLBACK[notif && notif.category] || "fa-solid fa-bell";
  }

  function getRelatedLink(notif) {
    if (notif && notif.actionHref && notif.actionLabel) {
      return { href: notif.actionHref, label: notif.actionLabel };
    }
    return CATEGORY_LINK_FALLBACK[notif && notif.category] || null;
  }

  /**
   * Load notifications from sessionStorage or fallback to default sample set
   */
  function loadNotifications() {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          notifications = parsed;
          return;
        }
      }
    } catch (e) {
      console.warn("sessionStorage not available, using in-memory sample state.", e);
    }
    notifications = JSON.parse(JSON.stringify(SAMPLE_NOTIFICATIONS));
  }

  /**
   * Save notifications to sessionStorage
   */
  function saveNotifications() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
      return true;
    } catch (e) {
      console.warn("Unable to save notifications to sessionStorage.", e);
      showToast("Unable to persist changes in browser storage.", "fa-solid fa-triangle-exclamation", true);
      return false;
    }
  }

  /**
   * Show a fleeting toast notification
   */
  let toastTimeout = null;
  function showToast(message, iconClass = "fa-solid fa-circle-check", isError = false) {
    if (!toastEl) return;
    if (toastMessageEl) toastMessageEl.textContent = message;

    const iconWrap = toastEl.querySelector(".toast-icon");
    if (iconWrap) {
      iconWrap.innerHTML = `<i class="${escapeHtml(iconClass)}" aria-hidden="true"></i>`;
    }

    toastEl.classList.toggle("toast-error", Boolean(isError));
    toastEl.classList.add("show");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /**
   * Confirmation Modal Helpers
   */
  function openConfirmModal({ title, description, confirmLabel, onConfirm }) {
    if (!confirmModalEl) {
      onConfirm();
      return;
    }
    if (confirmModalTitleEl) confirmModalTitleEl.textContent = title;
    if (confirmModalDescEl) confirmModalDescEl.textContent = description;
    if (confirmProceedBtn) confirmProceedBtn.textContent = confirmLabel || "Confirm";
    pendingConfirmAction = onConfirm;
    confirmModalEl.hidden = false;
    if (confirmCancelBtn) confirmCancelBtn.focus();
  }

  function closeConfirmModal() {
    if (!confirmModalEl) return;
    confirmModalEl.hidden = true;
    pendingConfirmAction = null;
  }

  /**
   * Update header, hero stats, and filter counts
   */
  function updateCounters() {
    const totalCount = notifications.length;
    const unreadCount = notifications.filter(n => !n.read).length;
    const readCount = totalCount - unreadCount;

    if (statUnreadCountEl) statUnreadCountEl.textContent = unreadCount;
    if (statTotalCountEl) statTotalCountEl.textContent = totalCount;

    if (navUnreadDot) {
      if (unreadCount > 0) {
        navUnreadDot.classList.remove("hidden");
        navUnreadDot.setAttribute("title", `${unreadCount} unread notifications`);
      } else {
        navUnreadDot.classList.add("hidden");
        navUnreadDot.removeAttribute("title");
      }
    }

    const countMap = {
      countAll: totalCount,
      countUnread: unreadCount,
      countRead: readCount,
      countCare: notifications.filter(n => n.category === "care").length,
      countWalking: notifications.filter(n => n.category === "walking").length,
      countBooking: notifications.filter(n => n.category === "booking").length,
      countAnnouncement: notifications.filter(n => n.category === "announcement").length
    };

    Object.entries(countMap).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    if (markAllReadBtn) {
      if (unreadCount === 0 || totalCount === 0) {
        markAllReadBtn.disabled = true;
        markAllReadBtn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i><span>All Caught Up</span>`;
      } else {
        markAllReadBtn.disabled = false;
        markAllReadBtn.innerHTML = `<i class="fa-solid fa-check-double" aria-hidden="true"></i><span>Mark All as Read</span>`;
      }
    }

    if (clearAllBtn && resetDemoBtn) {
      if (totalCount === 0) {
        clearAllBtn.style.display = "none";
        resetDemoBtn.style.display = "inline-flex";
      } else {
        clearAllBtn.style.display = "inline-flex";
        resetDemoBtn.style.display = "none";
      }
    }
  }

  /**
   * Filter notifications based on active category/status and search query
   */
  function getFilteredNotifications() {
    let list;
    switch (currentFilter) {
      case "unread":
        list = notifications.filter(n => !n.read);
        break;
      case "read":
        list = notifications.filter(n => n.read);
        break;
      case "care":
        list = notifications.filter(n => n.category === "care");
        break;
      case "walking":
        list = notifications.filter(n => n.category === "walking");
        break;
      case "booking":
        list = notifications.filter(n => n.category === "booking");
        break;
      case "announcement":
        list = notifications.filter(n => n.category === "announcement");
        break;
      case "all":
      default:
        list = notifications;
        break;
    }

    const query = currentSearch.trim().toLowerCase();
    if (!query) return list;

    return list.filter(n => {
      const haystack = [
        n.title,
        n.description,
        n.categoryLabel,
        n.timestamp,
        n.actionLabel
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  /**
   * Render notifications list or empty state
   */
  function render() {
    updateCounters();

    const filtered = getFilteredNotifications();

    if (statusSummaryEl) {
      const filterLabels = {
        all: "All Notifications",
        unread: "Unread Notifications",
        read: "Read Notifications",
        care: "Pet Care Updates",
        walking: "Pet Walking Updates",
        booking: "Booking Updates",
        announcement: "Announcements"
      };
      const label = filterLabels[currentFilter] || "Notifications";
      const queryPart = currentSearch.trim()
        ? ` matching "${escapeHtml(currentSearch.trim())}"`
        : "";
      statusSummaryEl.innerHTML = `Showing <span class="active-filter-label">${filtered.length} ${escapeHtml(label)}${queryPart}</span>`;
    }

    if (searchFeedbackEl) {
      const trimmed = currentSearch.trim();
      if (trimmed || currentFilter !== "all") {
        searchFeedbackEl.textContent = `Showing ${filtered.length} of ${notifications.length} notification${notifications.length === 1 ? "" : "s"}${trimmed ? ` for "${trimmed}"` : ""}`;
      } else {
        searchFeedbackEl.textContent = "";
      }
    }

    if (searchClearBtn) {
      searchClearBtn.hidden = currentSearch.length === 0;
    }

    if (filtered.length === 0) {
      notificationsListEl.style.display = "none";
      emptyStateEl.style.display = "block";

      const emptyTitle = document.getElementById("emptyStateTitle");
      const emptyDesc = document.getElementById("emptyStateDesc");
      const emptyActionBtn = document.getElementById("emptyStateActionBtn");

      if (notifications.length === 0) {
        if (emptyTitle) emptyTitle.textContent = "You're All Caught Up!";
        if (emptyDesc) emptyDesc.textContent = "There are currently no notifications. You can restore sample alerts to explore the notification center or return home.";
        if (emptyActionBtn) {
          emptyActionBtn.innerHTML = `<i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>Restore Sample Notifications</span>`;
          emptyActionBtn.onclick = resetSampleNotifications;
        }
      } else if (currentSearch.trim()) {
        if (emptyTitle) emptyTitle.textContent = "No Matching Notifications Found";
        if (emptyDesc) emptyDesc.textContent = `No notifications matched "${currentSearch.trim()}". Try a different keyword or reset search and filters.`;
        if (emptyActionBtn) {
          emptyActionBtn.innerHTML = `<i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>Reset Search &amp; Filters</span>`;
          emptyActionBtn.onclick = resetSearchAndFilters;
        }
      } else if (currentFilter === "unread") {
        if (emptyTitle) emptyTitle.textContent = "You're All Caught Up!";
        if (emptyDesc) emptyDesc.textContent = "No unread notifications at the moment. Great job staying on top of your pet's schedule.";
        if (emptyActionBtn) {
          emptyActionBtn.innerHTML = `<i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>View All Notifications</span>`;
          emptyActionBtn.onclick = () => setFilter("all");
        }
      } else {
        if (emptyTitle) emptyTitle.textContent = "No Notifications Here";
        if (emptyDesc) emptyDesc.textContent = "There are no notifications matching this filter right now.";
        if (emptyActionBtn) {
          emptyActionBtn.innerHTML = `<i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>View All Notifications</span>`;
          emptyActionBtn.onclick = () => setFilter("all");
        }
      }
      return;
    }

    emptyStateEl.style.display = "none";
    notificationsListEl.style.display = "flex";
    notificationsListEl.innerHTML = "";

    filtered.forEach(notif => {
      const card = document.createElement("article");
      card.className = `notif-card ${notif.read ? "read" : "unread"}`;
      card.dataset.id = notif.id;
      card.dataset.cat = notif.category;

      const iconClass = getNotificationIconClass(notif);
      const relatedLink = getRelatedLink(notif);

      card.innerHTML = `
        <div class="notif-icon-col" aria-hidden="true">
          <i class="${escapeHtml(iconClass)}"></i>
        </div>
        <div class="notif-content-col">
          <div class="notif-meta-row">
            <span class="cat-badge cat-badge-${escapeHtml(notif.category)}">${escapeHtml(notif.categoryLabel)}</span>
            <span class="notif-time">
              <i class="fa-regular fa-clock" aria-hidden="true"></i>
              <time>${escapeHtml(notif.timestamp)}</time>
            </span>
            <span class="notif-unread-indicator">
              <span class="notif-pulse-dot" aria-hidden="true"></span>
              Unread
            </span>
            <span class="notif-read-indicator">
              <i class="fa-solid fa-check" aria-hidden="true"></i>
              Read
            </span>
          </div>
          <h2 class="notif-title">${escapeHtml(notif.title)}</h2>
          <p class="notif-description">${escapeHtml(notif.description)}</p>
          <div class="notif-card-actions">
            <div class="notif-card-actions-left">
              ${
                !notif.read
                  ? `<button type="button" class="btn-card-action btn-card-read" data-action="mark-read" data-id="${notif.id}">
                       <i class="fa-solid fa-check" aria-hidden="true"></i>
                       <span>Mark as Read</span>
                     </button>`
                  : `<button type="button" class="btn-card-action btn-card-unread" data-action="mark-unread" data-id="${notif.id}">
                       <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
                       <span>Mark as Unread</span>
                     </button>`
              }
              ${
                relatedLink
                  ? `<a class="btn-card-action btn-card-link" href="${escapeHtml(relatedLink.href)}">
                       <span>${escapeHtml(relatedLink.label)}</span>
                       <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                     </a>`
                  : ""
              }
            </div>
            <button type="button" class="btn-card-action btn-card-delete" data-action="delete" data-id="${notif.id}" title="Delete notification">
              <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
              <span>Delete</span>
            </button>
          </div>
        </div>
      `;

      notificationsListEl.appendChild(card);
    });
  }

  /**
   * Mark single notification as read
   */
  function markAsRead(id) {
    const item = notifications.find(n => n.id === id);
    if (!item || item.read) return;

    item.read = true;
    saveNotifications();
    render();
    showToast(`Marked "${item.title}" as read`, "fa-solid fa-circle-check");
  }

  /**
   * Mark single notification as unread
   */
  function markAsUnread(id) {
    const item = notifications.find(n => n.id === id);
    if (!item || !item.read) return;

    item.read = false;
    saveNotifications();
    render();
    showToast(`Marked "${item.title}" as unread`, "fa-solid fa-envelope");
  }

  /**
   * Mark all notifications as read
   */
  function markAllAsRead() {
    const unreadCount = notifications.filter(n => !n.read).length;
    if (unreadCount === 0) return;

    notifications.forEach(n => {
      n.read = true;
    });

    saveNotifications();
    render();
    showToast(`All ${unreadCount} notifications marked as read`, "fa-solid fa-check-double");
  }

  /**
   * Delete single notification (with confirmation)
   */
  function requestDeleteNotification(id) {
    const item = notifications.find(n => n.id === id);
    if (!item) return;

    openConfirmModal({
      title: "Delete Notification?",
      description: `Are you sure you want to delete "${item.title}"? This action cannot be undone.`,
      confirmLabel: "Delete",
      onConfirm: () => {
        const index = notifications.findIndex(n => n.id === id);
        if (index === -1) return;
        const removed = notifications.splice(index, 1)[0];
        saveNotifications();
        render();
        showToast(`Deleted "${removed.title}"`, "fa-solid fa-trash-can");
      }
    });
  }

  /**
   * Clear all notifications (with confirmation)
   */
  function requestClearAllNotifications() {
    if (notifications.length === 0) return;
    const count = notifications.length;

    openConfirmModal({
      title: "Clear All Notifications?",
      description: `This will remove all ${count} notifications from your list. You can restore sample alerts anytime from the empty state.`,
      confirmLabel: "Clear All",
      onConfirm: () => {
        notifications = [];
        saveNotifications();
        render();
        showToast(`Cleared ${count} notifications`, "fa-solid fa-trash-can");
      }
    });
  }

  /**
   * Restore default sample notifications
   */
  function resetSampleNotifications() {
    notifications = JSON.parse(JSON.stringify(SAMPLE_NOTIFICATIONS));
    currentFilter = "all";
    currentSearch = "";
    if (searchInputEl) searchInputEl.value = "";
    updateActiveFilterTab("all");
    saveNotifications();
    render();
    showToast("Restored sample notifications", "fa-solid fa-rotate-left");
  }

  /**
   * Clear search query and reset category filter back to All
   */
  function resetSearchAndFilters() {
    const hadChanges = currentFilter !== "all" || currentSearch.trim() !== "";
    currentFilter = "all";
    currentSearch = "";
    if (searchInputEl) searchInputEl.value = "";
    updateActiveFilterTab("all");
    render();
    if (hadChanges) {
      showToast("Search and filters reset", "fa-solid fa-rotate-left");
    }
  }

  /**
   * Set active filter category
   */
  function setFilter(filter) {
    currentFilter = filter;
    updateActiveFilterTab(filter);
    render();
  }

  function updateActiveFilterTab(filter) {
    if (!filterTabs) return;
    filterTabs.forEach(tab => {
      if (tab.dataset.filter === filter) {
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
      } else {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      }
    });
  }

  /**
   * Bind event listeners
   */
  function initEvents() {
    if (filterTabs) {
      filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
          setFilter(tab.dataset.filter);
        });
      });
    }

    if (searchInputEl) {
      searchInputEl.addEventListener("input", () => {
        currentSearch = searchInputEl.value;
        render();
      });
      searchInputEl.addEventListener("keydown", e => {
        if (e.key === "Escape" && searchInputEl.value) {
          currentSearch = "";
          searchInputEl.value = "";
          render();
        }
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", () => {
        currentSearch = "";
        if (searchInputEl) {
          searchInputEl.value = "";
          searchInputEl.focus();
        }
        render();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", resetSearchAndFilters);
    }

    if (markAllReadBtn) {
      markAllReadBtn.addEventListener("click", markAllAsRead);
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", requestClearAllNotifications);
    }

    if (resetDemoBtn) {
      resetDemoBtn.addEventListener("click", resetSampleNotifications);
    }

    if (notificationsListEl) {
      notificationsListEl.addEventListener("click", e => {
        const button = e.target.closest("button[data-action]");
        if (!button) return;

        const action = button.dataset.action;
        const id = parseInt(button.dataset.id, 10);

        if (action === "mark-read") {
          markAsRead(id);
        } else if (action === "mark-unread") {
          markAsUnread(id);
        } else if (action === "delete") {
          requestDeleteNotification(id);
        }
      });
    }

    if (confirmCancelBtn) {
      confirmCancelBtn.addEventListener("click", closeConfirmModal);
    }

    if (confirmProceedBtn) {
      confirmProceedBtn.addEventListener("click", () => {
        const action = pendingConfirmAction;
        closeConfirmModal();
        if (typeof action === "function") action();
      });
    }

    if (confirmModalEl) {
      confirmModalEl.addEventListener("click", e => {
        if (e.target === confirmModalEl) closeConfirmModal();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && confirmModalEl && !confirmModalEl.hidden) {
        closeConfirmModal();
      }
    });
  }

  /**
   * Initialization on DOM ready
   */
  document.addEventListener("DOMContentLoaded", () => {
    notificationsListEl = document.getElementById("notificationsList");
    emptyStateEl = document.getElementById("emptyState");
    markAllReadBtn = document.getElementById("markAllReadBtn");
    clearAllBtn = document.getElementById("clearAllBtn");
    resetDemoBtn = document.getElementById("resetDemoBtn");
    filterTabs = document.querySelectorAll(".filter-tab");
    searchInputEl = document.getElementById("notifSearchInput");
    searchClearBtn = document.getElementById("notifSearchClear");
    resetFiltersBtn = document.getElementById("notifResetBtn");
    searchFeedbackEl = document.getElementById("notifSearchFeedback");
    statUnreadCountEl = document.getElementById("statUnreadCount");
    statTotalCountEl = document.getElementById("statTotalCount");
    navUnreadDot = document.getElementById("navUnreadDot");
    toastEl = document.getElementById("notifToast");
    toastMessageEl = document.getElementById("toastMessage");
    statusSummaryEl = document.getElementById("statusSummary");
    confirmModalEl = document.getElementById("confirmModal");
    confirmModalTitleEl = document.getElementById("confirmModalTitle");
    confirmModalDescEl = document.getElementById("confirmModalDesc");
    confirmCancelBtn = document.getElementById("confirmCancelBtn");
    confirmProceedBtn = document.getElementById("confirmProceedBtn");

    loadNotifications();
    initEvents();
    render();
  });
})();
