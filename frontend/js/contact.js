/**
 * ============================================================================
 * PetSathi - Contact Us Interactive Logic (frontend/js/contact.js)
 * Handles client-side form validation, real-time error states, character
 * counting, and animated success feedback without external dependencies.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const successBanner = document.getElementById("contactSuccessBanner");
  const submitBtn = document.getElementById("submitBtn");
  const sendAnotherBtn = document.getElementById("sendAnotherBtn");
  const charCount = document.getElementById("charCount");

  // Form Fields
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const subjectSelect = document.getElementById("subject");
  const messageTextarea = document.getElementById("message");

  // Error Message Containers
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  if (!contactForm) return;

  // --------------------------------------------------------------------------
  // 1. Validation Helper Functions
  // --------------------------------------------------------------------------

  /**
   * Validates Full Name
   * Must be at least 2 characters and contain only letters, spaces, hyphens, and apostrophes.
   */
  function validateName(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please enter your full name.";
    }
    if (trimmed.length < 2) {
      return "Full name must be at least 2 characters long.";
    }
    // Allow letters (including international characters), spaces, hyphens, apostrophes, and periods
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-.]+$/;
    if (!nameRegex.test(trimmed)) {
      return "Please enter a valid name using letters and spaces only.";
    }
    return "";
  }

  /**
   * Validates Email Address
   * Standard RFC 5322 compatible regex check.
   */
  function validateEmail(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please enter your email address.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return "Please enter a valid email address (e.g., name@example.com).";
    }
    return "";
  }

  /**
   * Validates Subject
   * Must select an option other than empty/placeholder.
   */
  function validateSubject(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please select a subject for your message.";
    }
    return "";
  }

  /**
   * Validates Message
   * Must be at least 10 characters long.
   */
  function validateMessage(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please write your message.";
    }
    if (trimmed.length < 10) {
      return `Your message is too short (${trimmed.length}/10 characters minimum).`;
    }
    if (trimmed.length > 1000) {
      return `Your message exceeds the 1,000 character limit (${trimmed.length}/1000).`;
    }
    return "";
  }

  /**
   * Helper to set or clear error on a form group
   */
  function setFieldError(inputEl, errorEl, errorMessage) {
    const group = inputEl.closest(".form-group");
    if (!group) return;

    if (errorMessage) {
      group.classList.add("has-error");
      inputEl.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = errorMessage;
      }
    } else {
      group.classList.remove("has-error");
      inputEl.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Real-Time Input Listeners & Character Counter
  // --------------------------------------------------------------------------

  // Full Name live validation
  if (fullNameInput) {
    fullNameInput.addEventListener("input", () => {
      if (fullNameInput.closest(".form-group").classList.contains("has-error")) {
        setFieldError(fullNameInput, nameError, validateName(fullNameInput.value));
      }
    });
    fullNameInput.addEventListener("blur", () => {
      setFieldError(fullNameInput, nameError, validateName(fullNameInput.value));
    });
  }

  // Email live validation
  if (emailInput) {
    emailInput.addEventListener("input", () => {
      if (emailInput.closest(".form-group").classList.contains("has-error")) {
        setFieldError(emailInput, emailError, validateEmail(emailInput.value));
      }
    });
    emailInput.addEventListener("blur", () => {
      setFieldError(emailInput, emailError, validateEmail(emailInput.value));
    });
  }

  // Subject change validation
  if (subjectSelect) {
    subjectSelect.addEventListener("change", () => {
      setFieldError(subjectSelect, subjectError, validateSubject(subjectSelect.value));
    });
  }

  // Message character counter & live validation
  if (messageTextarea) {
    messageTextarea.addEventListener("input", () => {
      const len = messageTextarea.value.length;
      if (charCount) {
        charCount.textContent = String(len);
        if (len > 1000) {
          charCount.style.color = "var(--contact-error)";
        } else {
          charCount.style.color = "inherit";
        }
      }
      if (messageTextarea.closest(".form-group").classList.contains("has-error")) {
        setFieldError(messageTextarea, messageError, validateMessage(messageTextarea.value));
      }
    });
    messageTextarea.addEventListener("blur", () => {
      setFieldError(messageTextarea, messageError, validateMessage(messageTextarea.value));
    });
  }

  // --------------------------------------------------------------------------
  // 3. Form Submission Handling
  // --------------------------------------------------------------------------

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    const nameErr = validateName(fullNameInput?.value);
    const emailErr = validateEmail(emailInput?.value);
    const subjectErr = validateSubject(subjectSelect?.value);
    const messageErr = validateMessage(messageTextarea?.value);

    setFieldError(fullNameInput, nameError, nameErr);
    setFieldError(emailInput, emailError, emailErr);
    setFieldError(subjectSelect, subjectError, subjectErr);
    setFieldError(messageTextarea, messageError, messageErr);

    // If any field has an error, focus the first one
    if (nameErr) {
      fullNameInput?.focus();
      return;
    }
    if (emailErr) {
      emailInput?.focus();
      return;
    }
    if (subjectErr) {
      subjectSelect?.focus();
      return;
    }
    if (messageErr) {
      messageTextarea?.focus();
      return;
    }

    // Capture submitted values for personalized confirmation
    const submittedName = fullNameInput.value.trim();
    const submittedEmail = emailInput.value.trim();
    const subjectText = subjectSelect.options[subjectSelect.selectedIndex]?.text || "Inquiry";

    // Show loading state on button
    if (submitBtn) {
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending message...</span>`;

      // Simulate network response
      setTimeout(() => {
        // Hide form and show success banner
        contactForm.classList.add("hidden");
        if (successBanner) {
          successBanner.classList.add("visible");

          // Update personalized message in banner if placeholder element exists
          const successDetails = document.getElementById("successDetails");
          if (successDetails) {
            successDetails.innerHTML = `Thank you, <strong>${escapeHtml(submittedName)}</strong>! We have received your message regarding "<em>${escapeHtml(subjectText)}</em>". Our team will reply to <strong>${escapeHtml(submittedEmail)}</strong> within 24 hours.`;
          }

          successBanner.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 600);
    }
  });

  // --------------------------------------------------------------------------
  // 4. Send Another Message Reset Handler
  // --------------------------------------------------------------------------

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", () => {
      // Clear form inputs
      contactForm.reset();

      // Reset character count
      if (charCount) {
        charCount.textContent = "0";
        charCount.style.color = "inherit";
      }

      // Clear any remaining errors
      setFieldError(fullNameInput, nameError, "");
      setFieldError(emailInput, emailError, "");
      setFieldError(subjectSelect, subjectError, "");
      setFieldError(messageTextarea, messageError, "");

      // Swap visibility back to form
      if (successBanner) {
        successBanner.classList.remove("visible");
      }
      contactForm.classList.remove("hidden");

      // Focus first input for accessibility
      fullNameInput?.focus();
    });
  }

  // Quick Navigation Search & Filter for Contact Channels
  const searchForm = document.getElementById("contact-search-form");
  const searchInput = document.getElementById("contact-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const resetEmptyBtn = document.getElementById("reset-contact-search");
  const searchFeedback = document.getElementById("search-feedback");
  const filterButtons = document.querySelectorAll("[data-contact-category]");
  const contactGrid = document.getElementById("contact-grid");
  const infoColumn = document.getElementById("contact-info-column");
  const formPanel = document.getElementById("contact-form-panel");
  const noResultsBox = document.getElementById("contact-no-results");
  const filterCards = Array.from(document.querySelectorAll(".contact-filter-card"));

  let activeContactCategory = "all";

  function applyContactFilter(shouldScroll) {
    if (!filterCards.length) return;
    const rawQuery = (searchInput?.value || "").trim();
    const query = rawQuery.toLowerCase();
    const tokens = query.split(/\s+/).filter(Boolean);

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.contactCategory === activeContactCategory;
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("visible", Boolean(rawQuery));
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle("has-filters", Boolean(rawQuery) || activeContactCategory !== "all");
    }

    let visibleCount = 0;
    filterCards.forEach((card) => {
      const cat = card.dataset.contactFilter || "";
      const hay = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
      const catMatch = activeContactCategory === "all" || cat === activeContactCategory;
      const textMatch = tokens.length === 0 || tokens.every((t) => hay.includes(t));
      const show = catMatch && textMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    const formVisible = formPanel && !formPanel.hidden;
    const rightVisible = filterCards.some((card) => card !== formPanel && !card.hidden);
    if (infoColumn) infoColumn.hidden = !rightVisible;
    if (contactGrid) {
      contactGrid.hidden = visibleCount === 0;
      contactGrid.classList.toggle("is-single-col", (formVisible && !rightVisible) || (!formVisible && rightVisible));
    }
    if (noResultsBox) noResultsBox.hidden = visibleCount > 0;

    if (searchFeedback) {
      if (visibleCount === 0) {
        searchFeedback.style.display = "block";
        searchFeedback.textContent = `No contact options matching "${rawQuery}".`;
      } else if (rawQuery) {
        searchFeedback.style.display = "block";
        searchFeedback.textContent = `Showing ${visibleCount} matching support section${visibleCount === 1 ? "" : "s"} for "${rawQuery}".`;
      } else {
        searchFeedback.style.display = "none";
        searchFeedback.textContent = "";
      }
    }

    if (shouldScroll && visibleCount > 0) {
      const target = document.getElementById("contact-topics");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetContactFilters() {
    if (searchInput) searchInput.value = "";
    activeContactCategory = "all";
    applyContactFilter(false);
    searchInput?.focus();
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => applyContactFilter(false));
  }
  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      applyContactFilter(true);
    });
  }
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeContactCategory = btn.dataset.contactCategory || "all";
      applyContactFilter(activeContactCategory !== "all");
    });
  });
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      applyContactFilter(false);
      searchInput?.focus();
    });
  }
  if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetContactFilters);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetContactFilters);

  // --------------------------------------------------------------------------
  // 5. Utility: Simple HTML Escaper
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
