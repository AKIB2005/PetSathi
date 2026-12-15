/* ==========================================================================
   PETSATHI REVIEWS & COMMUNITY FEEDBACK
   Frontend-only interactive preview and form validation
   ========================================================================== */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const reviewGrid = document.getElementById("reviewGrid");

    const averageRating = document.getElementById("averageRating");
    const averageStars = document.getElementById("averageStars");
    const reviewCount = document.getElementById("reviewCount");

    const form = document.getElementById("reviewForm");
    if (!reviewGrid || !form) return;

    const nameInput = document.getElementById("reviewerName");
    const emailInput = document.getElementById("reviewerEmail");
    const titleInput = document.getElementById("reviewTitle");
    const messageInput = document.getElementById("reviewMessage");
    const titleCount = document.getElementById("titleCount");
    const messageCount = document.getElementById("messageCount");

    const ratingHint = document.getElementById("ratingHint");
    const successMessage = document.getElementById("formSuccess");
    const successHeading = document.getElementById("formSuccessHeading");
    const successBody = document.getElementById("formSuccessBody");

    const quickNavItems = Array.from(
      document.querySelectorAll(".guides-nav-grid .guide-nav-item")
    );
    const searchBox = document.getElementById("guide-search-box");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const resetFiltersBtn = document.getElementById("reset-filters-btn");
    const searchFeedback = document.getElementById("search-feedback");

    quickNavItems.forEach((item) => {
      item.addEventListener("click", () => {
        quickNavItems.forEach((nav) => nav.classList.remove("active"));
        item.classList.add("active");
      });
    });

    const initialCards = Array.from(reviewGrid.querySelectorAll(".review-card"));
    const reviews = initialCards.map((card, index) => ({
      element: card,
      rating: Number(card.dataset.rating) || 0,
      date: card.dataset.reviewDate || "2026-01-01",
      order: index
    }));

    function applyReviewSearch() {
      if (!searchBox) return;
      const rawQuery = searchBox.value.trim();
      const query = rawQuery.toLowerCase();

      if (clearSearchBtn) {
        clearSearchBtn.style.display = query ? "block" : "none";
      }
      if (resetFiltersBtn) {
        resetFiltersBtn.classList.toggle("has-filters", Boolean(query));
      }

      if (!query) {
        if (searchFeedback) {
          searchFeedback.style.display = "none";
          searchFeedback.textContent = "";
        }
        quickNavItems.forEach((item) => {
          item.style.display = "";
        });
        reviews.forEach((item) => {
          item.element.style.display = "";
        });
        return;
      }

      quickNavItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? "inline-flex" : "none";
      });

      let matchCount = 0;
      reviews.forEach((item) => {
        const text = item.element.textContent.toLowerCase();
        const isMatch = text.includes(query);
        item.element.style.display = isMatch ? "" : "none";
        if (isMatch) matchCount += 1;
      });

      if (searchFeedback) {
        searchFeedback.style.display = "block";
        searchFeedback.textContent =
          matchCount === 0
            ? `No reviews matching "${rawQuery}". Try searching "walking", "care", "guides", or a reviewer name.`
            : `Showing ${matchCount} matching review${matchCount === 1 ? "" : "s"}.`;
      }
    }

    if (searchBox) {
      searchBox.addEventListener("input", applyReviewSearch);
    }

    if (clearSearchBtn && searchBox) {
      clearSearchBtn.addEventListener("click", () => {
        searchBox.value = "";
        applyReviewSearch();
        searchBox.focus();
      });
    }

    if (resetFiltersBtn && searchBox) {
      resetFiltersBtn.addEventListener("click", () => {
        searchBox.value = "";
        quickNavItems.forEach((nav, idx) => nav.classList.toggle("active", idx === 0));
        applyReviewSearch();
        searchBox.focus();
      });
    }

    let nextOrder = reviews.length;

    const starLabels = {
      1: "1 star — needs improvement",
      2: "2 stars — fair",
      3: "3 stars — good",
      4: "4 stars — very good",
      5: "5 stars — excellent"
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function getSelectedRating() {
      const selected = form.querySelector('input[name="rating"]:checked');
      return selected ? Number(selected.value) : 0;
    }

    function getInitials(name) {
      return (
        name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part.charAt(0).toUpperCase())
          .join("") || "P"
      );
    }

    function createStarIcons(ratingValue) {
      const fragment = document.createDocumentFragment();
      const clamped = Math.max(0, Math.min(5, ratingValue));

      for (let i = 1; i <= 5; i += 1) {
        const star = document.createElement("i");
        star.className =
          i <= clamped ? "fa-solid fa-star" : "fa-solid fa-star star-muted";
        star.setAttribute("aria-hidden", "true");
        fragment.appendChild(star);
      }
      return fragment;
    }

    function setFieldError(field, message, errorId) {
      const wrapper = field ? field.closest(".form-field") : null;
      const error = document.getElementById(errorId);

      if (wrapper) {
        wrapper.classList.toggle("has-error", Boolean(message));
      }
      if (error) {
        error.textContent = message;
      }
    }

    function updateCounters() {
      if (titleCount && titleInput) {
        titleCount.textContent = `${titleInput.value.length}/80`;
      }
      if (messageCount && messageInput) {
        messageCount.textContent = `${messageInput.value.length}/500`;
      }
    }

    function updateRatingSummary() {
      const total = reviews.length;
      const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
      const average = total ? sum / total : 0;

      if (averageRating) {
        averageRating.textContent = total ? average.toFixed(1) : "0.0";
      }

      if (averageStars) {
        averageStars.replaceChildren(createStarIcons(Math.round(average)));
        averageStars.setAttribute(
          "aria-label",
          `Average rating ${average.toFixed(1)} out of 5`
        );
      }

      if (reviewCount) {
        reviewCount.textContent = `${total} ${
          total === 1 ? "community entry" : "community entries"
        }`;
      }

      for (let value = 5; value >= 1; value -= 1) {
        const matching = reviews.filter((r) => r.rating === value).length;
        const row = document.querySelector(`[data-rating-row="${value}"]`);
        if (!row) continue;

        const fill = row.querySelector(".rating-fill");
        const count = row.querySelector("strong");

        if (fill) {
          fill.style.width = total ? `${(matching / total) * 100}%` : "0%";
        }
        if (count) {
          count.textContent = String(matching);
        }
      }
    }

    function makeReviewCard(name, rating, title, message) {
      const article = document.createElement("article");
      article.className = "review-card";
      article.dataset.rating = String(rating);

      const today = new Date();
      const dateText = today.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
      const dateValue = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
      ].join("-");
      article.dataset.reviewDate = dateValue;

      // Top profile & date row
      const top = document.createElement("div");
      top.className = "review-card-top";

      const profile = document.createElement("div");
      profile.className = "reviewer-profile";

      const avatar = document.createElement("div");
      avatar.className = "review-avatar avatar-user";
      avatar.setAttribute("role", "img");
      avatar.setAttribute("aria-label", `${name} avatar`);
      avatar.textContent = getInitials(name);

      const identity = document.createElement("div");

      const heading = document.createElement("h3");
      heading.textContent = name;

      const service = document.createElement("span");
      service.className = "review-service";
      const tagIcon = document.createElement("i");
      tagIcon.className = "fa-solid fa-tag";
      tagIcon.setAttribute("aria-hidden", "true");
      service.append(tagIcon, document.createTextNode(" Visitor preview (unverified)"));

      identity.append(heading, service);
      profile.append(avatar, identity);

      const date = document.createElement("span");
      date.className = "review-date";
      const calIcon = document.createElement("i");
      calIcon.className = "fa-regular fa-calendar";
      calIcon.setAttribute("aria-hidden", "true");
      const time = document.createElement("time");
      time.dateTime = dateValue;
      time.textContent = dateText;
      date.append(calIcon, document.createTextNode(" "), time);

      top.append(profile, date);

      // Star rating
      const ratingLine = document.createElement("div");
      ratingLine.className = "review-card-rating";
      ratingLine.setAttribute("aria-label", `${rating} out of 5 stars`);

      const stars = document.createElement("span");
      stars.className = "review-stars";
      stars.setAttribute("aria-hidden", "true");
      stars.appendChild(createStarIcons(rating));

      const score = document.createElement("b");
      score.textContent = `${rating}.0 / 5`;

      ratingLine.append(stars, score);

      // Title
      const titleEl = document.createElement("h4");
      titleEl.className = "review-title";
      titleEl.textContent = title;

      // Description
      const paragraph = document.createElement("p");
      paragraph.className = "review-text";
      paragraph.textContent = message;

      article.append(top, ratingLine, titleEl, paragraph);
      return article;
    }

    function validateForm() {
      let valid = true;

      const name = nameInput.value.trim();
      const email = emailInput ? emailInput.value.trim() : "";
      const rating = getSelectedRating();
      const title = titleInput ? titleInput.value.trim() : "";
      const message = messageInput.value.trim();

      if (name.length < 2) {
        setFieldError(nameInput, "Please enter your name (at least 2 characters).", "nameError");
        valid = false;
      } else if (name.length > 50) {
        setFieldError(nameInput, "Name must be 50 characters or fewer.", "nameError");
        valid = false;
      } else {
        setFieldError(nameInput, "", "nameError");
      }

      if (emailInput) {
        if (!email) {
          setFieldError(emailInput, "Please enter your email address.", "emailError");
          valid = false;
        } else if (!emailPattern.test(email)) {
          setFieldError(emailInput, "Please enter a valid email address (e.g. name@example.com).", "emailError");
          valid = false;
        } else {
          setFieldError(emailInput, "", "emailError");
        }
      }

      const ratingError = document.getElementById("ratingError");
      if (!rating) {
        if (ratingError) {
          ratingError.textContent = "Please choose a star rating.";
        }
        valid = false;
      } else if (ratingError) {
        ratingError.textContent = "";
      }

      if (titleInput) {
        if (title.length < 3) {
          setFieldError(titleInput, "Please add a short title (at least 3 characters).", "titleError");
          valid = false;
        } else if (title.length > 80) {
          setFieldError(titleInput, "Review title must be 80 characters or fewer.", "titleError");
          valid = false;
        } else {
          setFieldError(titleInput, "", "titleError");
        }
      }

      if (message.length < 15) {
        setFieldError(messageInput, "Please write at least 15 characters describing your experience.", "messageError");
        valid = false;
      } else if (message.length > 500) {
        setFieldError(messageInput, "Review must be 500 characters or fewer.", "messageError");
        valid = false;
      } else {
        setFieldError(messageInput, "", "messageError");
      }

      return valid;
    }

    form.querySelectorAll('input[name="rating"]').forEach((input) => {
      input.addEventListener("change", () => {
        const rating = getSelectedRating();
        if (ratingHint) {
          ratingHint.textContent = starLabels[rating] || "Select a star rating.";
        }
        const error = document.getElementById("ratingError");
        if (error) error.textContent = "";
      });
    });

    const inputBindings = [
      [nameInput, "nameError"],
      [emailInput, "emailError"],
      [titleInput, "titleError"],
      [messageInput, "messageError"]
    ];

    inputBindings.forEach(([field, errorId]) => {
      if (!field) return;
      field.addEventListener("input", () => {
        if (field.value.trim()) {
          setFieldError(field, "", errorId);
        }
        updateCounters();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!validateForm()) {
        const firstInvalid = form.querySelector(".has-error input, .has-error textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = nameInput.value.trim();
      const rating = getSelectedRating();
      const title = titleInput ? titleInput.value.trim() : "Visitor feedback";
      const message = messageInput.value.trim();

      // Notice email is validated above but never written into the public DOM card.
      const card = makeReviewCard(name, rating, title, message);

      reviewGrid.prepend(card);

      reviews.unshift({
        element: card,
        rating,
        date: card.dataset.reviewDate,
        order: nextOrder++
      });

      updateRatingSummary();
      applyReviewSearch();

      form.reset();
      updateCounters();

      if (ratingHint) {
        ratingHint.textContent = "Select a star rating.";
      }

      if (successMessage) {
        if (successHeading) {
          successHeading.textContent = `Thank you for sharing, ${name}!`;
        }
        if (successBody) {
          successBody.textContent =
            "Your feedback was added above as an unverified preview for this browser session (your email is kept private). Reviews are not marked verified until moderated.";
        }
        successMessage.hidden = false;
        successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    updateCounters();
    updateRatingSummary();
  });
})();
