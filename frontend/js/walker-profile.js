/* ==========================================================================
   PetSathi - Walker Profile Page Interactive Logic (frontend/js/walker-profile.js)
   ========================================================================== */

(function () {
  "use strict";

  const SAMPLE_WALKERS = [
    {
      id: "sample-aarav-mehta",
      name: "Aarav Mehta",
      location: "Koregaon Park, Pune",
      city: "Pune",
      experienceYears: 4,
      rating: "4.9",
      reviewsCount: 38,
      services: ["Daily Leash Walks", "Solo Walks", "Senior Dog Strolls"],
      petSizes: ["Medium", "Large"],
      timingsText: "Mon–Sat · 6:30 AM – 9:30 AM & 5:00 PM – 8:00 PM",
      languages: "English, Hindi, Marathi",
      skills: "Pet First Aid Certified, Leash Reactivity Handling",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      bio: "Calm, patient dog handler experienced with energetic Retrievers, Indies, and gentle senior dogs needing unhurried neighbourhood walks.",
      fullDescription:
        "I have spent the last four years walking medium and large breeds around Koregaon Park and Kalyani Nagar. Every walk includes hydration checks, shaded routes, and a quick summary message after drop-off.",
      testimonials: [
        {
          author: "Neha R. (Sample Review)",
          text: "Aarav handles our 7-year-old Labrador with so much patience and always sticks to morning timings."
        }
      ]
    },
    {
      id: "sample-priya-nair",
      name: "Priya Nair",
      location: "Bandra West, Mumbai",
      city: "Mumbai",
      experienceYears: 5,
      rating: "5.0",
      reviewsCount: 52,
      services: ["Puppy Care", "Daily Leash Walks", "Pet Sitting"],
      petSizes: ["Small", "Medium"],
      timingsText: "Daily · 7:00 AM – 11:00 AM",
      languages: "English, Hindi, Malayalam",
      skills: "Positive Reinforcement Basics, Puppy Socialization",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      bio: "Specializes in small breeds, shy rescues, and structured puppy leash-training routines along quiet tree-lined lanes.",
      fullDescription:
        "With five years of experience caring for Beagles, Shih Tzus, Dachshunds, and young puppies, I focus on safe harness checks, gentle pace control, and positive reinforcement during every walk.",
      testimonials: [
        {
          author: "Rohan S. (Sample Review)",
          text: "Priya helped our 5-month-old Beagle build confidence on the leash within just two weeks."
        }
      ]
    },
    {
      id: "sample-kabir-sharma",
      name: "Kabir Sharma",
      location: "Indiranagar, Bengaluru",
      city: "Bengaluru",
      experienceYears: 3,
      rating: "4.8",
      reviewsCount: 29,
      services: ["Daily Leash Walks", "Solo Walks", "Pet Sitting"],
      petSizes: ["Small", "Medium", "Large"],
      timingsText: "Mon–Fri · 4:30 PM – 8:30 PM",
      languages: "English, Hindi, Kannada",
      skills: "Shelter Volunteer (2 yrs), High-Energy Breed Conditioning",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      bio: "Active evening walker for high-energy Huskies, Boxers, and Indies who thrive on brisk, structured exercise.",
      fullDescription:
        "Former shelter volunteer comfortable with all dog sizes and temperaments. I keep solo walks focused and distraction-free, avoiding crowded traffic junctions.",
      testimonials: [
        {
          author: "Ananya K. (Sample Review)",
          text: "Kabir is punctual, attentive to street triggers, and great with energetic Indie dogs."
        }
      ]
    },
    {
      id: "sample-meera-deshmukh",
      name: "Meera Deshmukh",
      location: "Aundh, Pune",
      city: "Pune",
      experienceYears: 6,
      rating: "4.9",
      reviewsCount: 61,
      services: ["Senior Dog Strolls", "Puppy Care", "Daily Leash Walks"],
      petSizes: ["Small", "Medium"],
      timingsText: "Daily · 6:30 AM – 9:30 AM & 5:30 PM – 7:30 PM",
      languages: "English, Marathi, Hindi",
      skills: "Senior Mobility Care, Canine Body Language",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
      bio: "Dedicated to gentle, low-impact strolls for senior dogs with joint stiffness and young puppies learning outdoor manners.",
      fullDescription:
        "Over six years of caring for senior Pugs, Cocker Spaniels, and recovering pets. I tailor every walk distance and rest break to your veterinarian's guidance.",
      testimonials: [
        {
          author: "Dr. Siddharth P. (Sample Review)",
          text: "Meera is wonderfully observant and never rushes our 11-year-old Cocker Spaniel."
        }
      ]
    },
    {
      id: "sample-vikram-rao",
      name: "Vikram Rao",
      location: "Jubilee Hills, Hyderabad",
      city: "Hyderabad",
      experienceYears: 2,
      rating: "4.7",
      reviewsCount: 19,
      services: ["Daily Leash Walks", "Solo Walks"],
      petSizes: ["Medium", "Large"],
      timingsText: "Sat–Sun · 6:00 AM – 10:00 AM & 5:00 PM – 8:00 PM",
      languages: "English, Telugu, Hindi",
      skills: "Large Breed Harness Handling, Hydration & Heat Safety",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      bio: "Weekend specialist offering extended morning park walks for Golden Retrievers, German Shepherds, and active hounds.",
      fullDescription:
        "I focus on early-morning and post-sunset walks to protect paws from warm pavements, carrying fresh water and waste bags on every outing.",
      testimonials: [
        {
          author: "Divya M. (Sample Review)",
          text: "Reliable weekend walker who knows all the shaded park trails around Jubilee Hills."
        }
      ]
    },
    {
      id: "sample-sanya-kapoor",
      name: "Sanya Kapoor",
      location: "Vasant Kunj, Delhi NCR",
      city: "Delhi NCR",
      experienceYears: 4,
      rating: "4.9",
      reviewsCount: 44,
      services: ["Puppy Care", "Pet Sitting", "Daily Leash Walks", "Senior Dog Strolls"],
      petSizes: ["Small", "Medium", "Large"],
      timingsText: "Mon–Sat · 7:00 AM – 9:30 AM & 5:00 PM – 7:30 PM",
      languages: "English, Hindi, Punjabi",
      skills: "Pet First Aid, Multi-Dog Household Experience",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      bio: "Warm, dependable pet carer offering solo walks, puppy potty breaks, and calm companionship for anxious pets.",
      fullDescription:
        "Experienced with both small apartment breeds and large family dogs across South Delhi. Prioritizes double-checked collars, calm greetings, and consistent daily routines.",
      testimonials: [
        {
          author: "Karan T. (Sample Review)",
          text: "Sanya treats our Indie and Shih Tzu like family and never misses an update."
        }
      ]
    }
  ];

  let walkers = [...SAMPLE_WALKERS];
  let uploadedPhotoDataUrl = "";
  let activeQuickSize = "all";
  let activeQuickService = "all";

  const gridEl = document.getElementById("walkerProfilesGrid");
  const resultCountEl = document.getElementById("walkerResultCount");
  const emptyStateEl = document.getElementById("walkerEmptyState");
  const filterForm = document.getElementById("walkerFilterForm");
  const searchInput = document.getElementById("walkerSearchInput");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const categoryPills = document.querySelectorAll(".guides-nav-grid .guide-nav-item");

  const regForm = document.getElementById("walkerRegistrationForm");
  const successBanner = document.getElementById("registrationSuccessBanner");
  const successText = document.getElementById("registrationSuccessText");
  const resetRegBtn = document.getElementById("resetRegistrationBtn");

  const photoInput = document.getElementById("walkerPhotoInput");
  const triggerUploadBtn = document.getElementById("triggerPhotoUploadBtn");
  const removePhotoBtn = document.getElementById("removePhotoBtn");
  const uploadBtnLabel = document.getElementById("uploadBtnLabel");
  const photoPreviewImg = document.getElementById("photoPreviewImg");
  const photoPlaceholder = document.getElementById("photoPlaceholder");
  const selectedFileName = document.getElementById("selectedFileName");
  const photoError = document.getElementById("photoError");
  const leftProfilePanel = document.getElementById("groupProfilePhoto");
  const photoDropzone = document.getElementById("photoDropzone");

  const liveCardAvatar = document.getElementById("liveCardAvatar");
  const liveCardPlaceholder = document.getElementById("liveCardPlaceholder");
  const liveCardName = document.getElementById("liveCardName");
  const liveCardLocation = document.getElementById("liveCardLocation");
  const liveCardBio = document.getElementById("liveCardBio");
  const liveCardExp = document.getElementById("liveCardExp");
  const liveCardLang = document.getElementById("liveCardLang");
  const liveCardAvail = document.getElementById("liveCardAvail");
  const liveCardTags = document.getElementById("liveCardTags");

  const detailModal = document.getElementById("walkerDetailModal");
  const modalContent = document.getElementById("walkerModalContent");
  const closeModalBtn = document.getElementById("closeWalkerModalBtn");

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderWalkers(list) {
    if (!gridEl) return;

    if (resultCountEl) {
      resultCountEl.textContent =
        list.length === 1
          ? "Showing 1 sample walker profile"
          : `Showing ${list.length} sample walker profiles`;
    }

    if (list.length === 0) {
      gridEl.innerHTML = "";
      if (emptyStateEl) emptyStateEl.hidden = false;
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;

    gridEl.innerHTML = list
      .map((walker) => {
        const avatarMarkup = walker.photo
          ? `<img src="${escapeHtml(walker.photo)}" alt="${escapeHtml(walker.name)} profile photo" class="wp-card-avatar" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';">
             <div class="wp-card-avatar-fallback" style="display:none;" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`
          : `<div class="wp-card-avatar-fallback" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`;

        const tagLabel = walker.isSessionPreview ? "Session Preview" : "Sample Profile";
        const ratingMarkup = walker.isSessionPreview
          ? `<span class="wp-rating-score"><i class="fa-solid fa-sparkles" aria-hidden="true"></i> New Preview</span>`
          : `<span class="wp-rating-score"><i class="fa-solid fa-star" aria-hidden="true"></i> ${escapeHtml(walker.rating)} <small>(${walker.reviewsCount} sample reviews)</small></span>`;

        const tags = [
          ...walker.services.slice(0, 2),
          ...walker.petSizes.map((s) => `${s} Breeds`)
        ]
          .slice(0, 4)
          .map((tag) => `<span class="wp-tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="wp-walker-card">
            <div class="wp-card-top">
              ${avatarMarkup}
              <div class="wp-card-identity">
                <span class="wp-card-demo-tag">${tagLabel}</span>
                <h3>${escapeHtml(walker.name)}</h3>
                <p class="wp-card-loc">
                  <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                  <span>${escapeHtml(walker.location)}</span>
                </p>
              </div>
            </div>

            <div class="wp-card-rating-row">
              ${ratingMarkup}
              <span class="wp-exp-pill">${walker.experienceYears}+ yrs exp</span>
            </div>

            <p class="wp-card-bio">${escapeHtml(walker.bio)}</p>

            <div class="wp-card-meta">
              <span><i class="fa-solid fa-clock" aria-hidden="true"></i> ${escapeHtml(walker.timingsText)}</span>
              <span><i class="fa-solid fa-language" aria-hidden="true"></i> ${escapeHtml(walker.languages)}</span>
            </div>

            <div class="wp-card-tags">${tags}</div>

            <button type="button" class="button wp-view-btn" data-walker-id="${escapeHtml(walker.id)}">
              <span>View Profile</span>
            </button>
          </article>
        `;
      })
      .join("");
  }

  function applyFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();

    const filtered = walkers.filter((walker) => {
      if (query) {
        const haystack = [
          walker.name,
          walker.location,
          walker.city,
          walker.bio,
          walker.languages,
          walker.skills || "",
          ...walker.services,
          ...walker.petSizes
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      if (activeQuickSize !== "all" && !walker.petSizes.includes(activeQuickSize)) {
        return false;
      }

      if (activeQuickService !== "all" && !walker.services.includes(activeQuickService)) {
        return false;
      }

      return true;
    });

    renderWalkers(filtered);
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    activeQuickSize = "all";
    activeQuickService = "all";

    categoryPills.forEach((pill, index) => {
      pill.classList.toggle("active", index === 0);
    });

    renderWalkers(walkers);
  }

  if (filterForm) {
    filterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyFilters();
    });
  }

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      categoryPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      activeQuickSize = pill.getAttribute("data-quick-size") || "all";
      activeQuickService = pill.getAttribute("data-quick-service") || "all";

      applyFilters();
    });
  });

  function setPhotoPreview(dataUrl, fileName) {
    uploadedPhotoDataUrl = dataUrl;

    if (dataUrl) {
      if (photoPreviewImg) {
        photoPreviewImg.src = dataUrl;
        photoPreviewImg.hidden = false;
      }
      if (photoPlaceholder) photoPlaceholder.hidden = true;
      if (liveCardAvatar) {
        liveCardAvatar.src = dataUrl;
        liveCardAvatar.hidden = false;
      }
      if (liveCardPlaceholder) liveCardPlaceholder.hidden = true;
      if (removePhotoBtn) removePhotoBtn.hidden = false;
      if (uploadBtnLabel) uploadBtnLabel.textContent = "Change Photo";
      if (selectedFileName) selectedFileName.textContent = fileName || "Selected photo";
    } else {
      if (photoPreviewImg) {
        photoPreviewImg.src = "";
        photoPreviewImg.hidden = true;
      }
      if (photoPlaceholder) photoPlaceholder.hidden = false;
      if (liveCardAvatar) {
        liveCardAvatar.src = "";
        liveCardAvatar.hidden = true;
      }
      if (liveCardPlaceholder) liveCardPlaceholder.hidden = false;
      if (removePhotoBtn) removePhotoBtn.hidden = true;
      if (uploadBtnLabel) uploadBtnLabel.textContent = "Choose Photo";
      if (selectedFileName) selectedFileName.textContent = "Default placeholder active";
      if (photoInput) photoInput.value = "";
    }
  }

  function handlePhotoFile(file) {
    if (!file) return;

    if (leftProfilePanel) leftProfilePanel.classList.remove("has-error");
    if (photoError) photoError.textContent = "";

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    const maxBytes = 2 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      if (leftProfilePanel) leftProfilePanel.classList.add("has-error");
      if (photoError) photoError.textContent = "Please choose a JPG, JPEG, PNG, or WEBP image.";
      return;
    }

    if (file.size > maxBytes) {
      if (leftProfilePanel) leftProfilePanel.classList.add("has-error");
      if (photoError) photoError.textContent = "Image exceeds 2 MB. Please upload a smaller file.";
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      setPhotoPreview(event.target.result, file.name);
    };
    reader.readAsDataURL(file);
  }

  if (triggerUploadBtn && photoInput) {
    triggerUploadBtn.addEventListener("click", () => photoInput.click());
    photoInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoFile(e.target.files[0]);
      }
    });
  }

  if (removePhotoBtn) {
    removePhotoBtn.addEventListener("click", () => {
      if (leftProfilePanel) leftProfilePanel.classList.remove("has-error");
      if (photoError) photoError.textContent = "";
      setPhotoPreview("", "");
    });
  }

  if (photoDropzone) {
    ["dragenter", "dragover"].forEach((evt) => {
      photoDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        photoDropzone.classList.add("is-dragover");
      });
    });

    ["dragleave", "drop"].forEach((evt) => {
      photoDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        photoDropzone.classList.remove("is-dragover");
      });
    });

    photoDropzone.addEventListener("drop", (e) => {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handlePhotoFile(e.dataTransfer.files[0]);
      }
    });
  }

  function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
  }

  function updateLivePreviewCard() {
    const nameVal = (document.getElementById("regFullName")?.value || "").trim();
    const locVal = (document.getElementById("regLocation")?.value || "").trim();
    const expVal = document.getElementById("regExperience")?.value || "";
    const timingsVal = document.getElementById("regTimings")?.value || "";
    const langVal = (document.getElementById("regLanguages")?.value || "").trim();
    const introVal = (document.getElementById("regIntro")?.value || "").trim();
    const introCountEl = document.getElementById("regIntroCount");

    if (introCountEl) introCountEl.textContent = String(introVal.length);
    if (liveCardName) liveCardName.textContent = nameVal || "Your Name";
    if (liveCardLocation) liveCardLocation.textContent = locVal || "Your City / Area";
    if (liveCardExp) liveCardExp.textContent = expVal ? `${expVal}+ yrs` : "1+ yrs";
    if (liveCardLang) liveCardLang.textContent = langVal || "English, Hindi";
    if (liveCardAvail) liveCardAvail.textContent = timingsVal || "Flexible schedule";
    if (liveCardBio) {
      liveCardBio.textContent =
        introVal ||
        "Your short introduction will appear here so pet owners can learn how you care for pets during walks.";
    }

    const services = getCheckedValues("services");
    const sizes = getCheckedValues("petSizes");
    const tags = [
      ...(services.length ? services.slice(0, 2) : ["Daily Leash Walks"]),
      ...(sizes.length ? sizes.map((s) => `${s} Breeds`) : ["Medium Breeds"])
    ].slice(0, 4);

    if (liveCardTags) {
      liveCardTags.innerHTML = tags.map((t) => `<span class="wp-tag">${escapeHtml(t)}</span>`).join("");
    }
  }

  if (regForm) {
    regForm.addEventListener("input", updateLivePreviewCard);
    regForm.addEventListener("change", updateLivePreviewCard);
  }

  function setFieldError(groupId, errorId, message) {
    const group = document.getElementById(groupId);
    const err = document.getElementById(errorId);
    if (group) group.classList.toggle("has-error", Boolean(message));
    if (err) err.textContent = message || "";
  }

  function validateRegistrationForm() {
    let isValid = true;

    const fullName = (document.getElementById("regFullName")?.value || "").trim();
    const email = (document.getElementById("regEmail")?.value || "").trim();
    const phone = (document.getElementById("regPhone")?.value || "").trim();
    const location = (document.getElementById("regLocation")?.value || "").trim();
    const experience = document.getElementById("regExperience")?.value || "";
    const timings = document.getElementById("regTimings")?.value || "";
    const services = getCheckedValues("services");
    const petSizes = getCheckedValues("petSizes");
    const days = getCheckedValues("days");
    const languages = (document.getElementById("regLanguages")?.value || "").trim();
    const intro = (document.getElementById("regIntro")?.value || "").trim();

    if (fullName.length < 2) {
      setFieldError("groupRegName", "regNameError", "Enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError("groupRegName", "regNameError", "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("groupRegEmail", "regEmailError", "Enter a valid email address.");
      isValid = false;
    } else {
      setFieldError("groupRegEmail", "regEmailError", "");
    }

    if (phone.replace(/\D/g, "").length < 10) {
      setFieldError("groupRegPhone", "regPhoneError", "Enter a valid 10-digit mobile number.");
      isValid = false;
    } else {
      setFieldError("groupRegPhone", "regPhoneError", "");
    }

    if (location.length < 2) {
      setFieldError("groupRegLocation", "regLocationError", "Enter your city or neighbourhood.");
      isValid = false;
    } else {
      setFieldError("groupRegLocation", "regLocationError", "");
    }

    if (!experience) {
      setFieldError("groupRegExperience", "regExperienceError", "Select your walking experience.");
      isValid = false;
    } else {
      setFieldError("groupRegExperience", "regExperienceError", "");
    }

    if (!timings) {
      setFieldError("groupRegTimings", "regTimingsError", "Select your preferred timings.");
      isValid = false;
    } else {
      setFieldError("groupRegTimings", "regTimingsError", "");
    }

    if (!services.length) {
      setFieldError("groupRegServices", "regServicesError", "Select at least one service.");
      isValid = false;
    } else {
      setFieldError("groupRegServices", "regServicesError", "");
    }

    if (!petSizes.length) {
      setFieldError("groupRegSizes", "regSizesError", "Select at least one preferred pet size.");
      isValid = false;
    } else {
      setFieldError("groupRegSizes", "regSizesError", "");
    }

    if (!days.length) {
      setFieldError("groupRegDays", "regDaysError", "Select at least one available day.");
      isValid = false;
    } else {
      setFieldError("groupRegDays", "regDaysError", "");
    }

    if (languages.length < 2) {
      setFieldError("groupRegLanguages", "regLanguagesError", "Enter the languages you speak.");
      isValid = false;
    } else {
      setFieldError("groupRegLanguages", "regLanguagesError", "");
    }

    if (intro.length < 15) {
      setFieldError("groupRegIntro", "regIntroError", "Write a short introduction (at least 15 characters).");
      isValid = false;
    } else {
      setFieldError("groupRegIntro", "regIntroError", "");
    }

    return isValid;
  }

  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateRegistrationForm()) return;

      const fullName = document.getElementById("regFullName").value.trim();
      const location = document.getElementById("regLocation").value.trim();
      const cityPart = location.split(",").pop().trim() || location;
      const experienceYears = Number(document.getElementById("regExperience").value);
      const timings = document.getElementById("regTimings").value;
      const services = getCheckedValues("services");
      const petSizes = getCheckedValues("petSizes");
      const days = getCheckedValues("days");
      const languages = document.getElementById("regLanguages").value.trim();
      const intro = document.getElementById("regIntro").value.trim();
      const skills = (document.getElementById("regSkills")?.value || "").trim();

      const newWalker = {
        id: `session-${Date.now()}`,
        name: fullName,
        location,
        city: cityPart,
        experienceYears,
        rating: "New",
        reviewsCount: 0,
        services,
        petSizes,
        timingsText: `${days.join(", ")} · ${timings}`,
        languages,
        skills: skills || "Caring & Attentive Pet Handling",
        photo: uploadedPhotoDataUrl,
        bio: intro,
        fullDescription: intro,
        isSessionPreview: true,
        testimonials: []
      };

      walkers = [newWalker, ...walkers];
      resetAllFilters();

      if (successText) {
        successText.textContent = `${fullName}'s walker profile has been added to the directory above for this browser session.`;
      }
      if (successBanner) {
        successBanner.hidden = false;
        successBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  if (resetRegBtn && regForm) {
    resetRegBtn.addEventListener("click", () => {
      regForm.reset();
      setPhotoPreview("", "");
      updateLivePreviewCard();
      if (successBanner) successBanner.hidden = true;
    });
  }

  function openWalkerModal(walkerId) {
    const walker = walkers.find((w) => w.id === walkerId);
    if (!walker || !detailModal || !modalContent) return;

    const avatarHtml = walker.photo
      ? `<img src="${escapeHtml(walker.photo)}" alt="${escapeHtml(walker.name)}" class="wp-modal-avatar">`
      : `<div class="wp-card-avatar-fallback" style="width:88px;height:88px;font-size:1.8rem;" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`;

    const testimonialsHtml =
      walker.testimonials && walker.testimonials.length
        ? walker.testimonials
            .map(
              (t) => `
              <div class="wp-testimonial-card">
                <p>"${escapeHtml(t.text)}"</p>
                <small>— ${escapeHtml(t.author)}</small>
              </div>`
            )
            .join("")
        : `<p style="color:var(--wp-muted);font-size:0.9rem;">No sample reviews yet—this is a newly created session preview profile.</p>`;

    modalContent.innerHTML = `
      <div class="wp-modal-header">
        ${avatarHtml}
        <div>
          <span class="wp-card-demo-tag">${walker.isSessionPreview ? "Session Preview" : "Sample Walker Profile"}</span>
          <h2 id="modalWalkerName">${escapeHtml(walker.name)}</h2>
          <p class="wp-card-loc"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> <span>${escapeHtml(walker.location)}</span></p>
        </div>
      </div>

      <p style="font-size:0.96rem;line-height:1.65;color:var(--wp-ink);">${escapeHtml(walker.fullDescription)}</p>

      <div class="wp-modal-grid">
        <div class="wp-modal-fact">
          <strong>Experience</strong>
          <span>${walker.experienceYears}+ Years of Pet Walking</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Schedule &amp; Timings</strong>
          <span>${escapeHtml(walker.timingsText)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Services Offered</strong>
          <span>${escapeHtml(walker.services.join(", "))}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Preferred Pet Sizes</strong>
          <span>${escapeHtml(walker.petSizes.map((s) => `${s} Breeds`).join(", "))}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Languages Spoken</strong>
          <span>${escapeHtml(walker.languages)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Skills &amp; Training</strong>
          <span>${escapeHtml(walker.skills || "Attentive Leash Handling")}</span>
        </div>
      </div>

      <div class="wp-modal-section">
        <h3>Sample Owner Feedback</h3>
        ${testimonialsHtml}
      </div>

      <div class="wp-enquiry-box">
        <h3>Send a Walk Enquiry to ${escapeHtml(walker.name)}</h3>
        <p>Demo Preview: Compose a message outlining your dog's breed, age, and preferred walk time.</p>
        <form class="wp-enquiry-form" id="modalEnquiryForm">
          <input type="text" class="wp-input" id="enquiryOwnerName" placeholder="Your Name" required>
          <input type="text" class="wp-input" id="enquiryPetDetails" placeholder="Pet Breed & Age (e.g. 3-year-old Golden Retriever)" required>
          <textarea class="wp-input" id="enquiryNotes" rows="3" placeholder="Preferred walk timings and any special instructions..." required></textarea>
          <button type="submit" class="button button-small">Preview Enquiry</button>
          <div class="wp-enquiry-feedback" id="modalEnquiryFeedback" hidden></div>
        </form>
      </div>
    `;

    detailModal.hidden = false;
    document.body.style.overflow = "hidden";

    const enquiryForm = document.getElementById("modalEnquiryForm");
    const enquiryFeedback = document.getElementById("modalEnquiryFeedback");
    if (enquiryForm && enquiryFeedback) {
      enquiryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const owner = document.getElementById("enquiryOwnerName").value.trim();
        const pet = document.getElementById("enquiryPetDetails").value.trim();
        enquiryFeedback.hidden = false;
        enquiryFeedback.innerHTML = `<strong>Enquiry Preview Ready:</strong> Thank you, ${escapeHtml(owner)}! Your walk request for <em>${escapeHtml(pet)}</em> is formatted for ${escapeHtml(walker.name)} (Demo preview only—no live booking sent).`;
      });
    }
  }

  function closeWalkerModal() {
    if (!detailModal) return;
    detailModal.hidden = true;
    document.body.style.overflow = "";
  }

  if (gridEl) {
    gridEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".wp-view-btn");
      if (btn) {
        const id = btn.getAttribute("data-walker-id");
        if (id) openWalkerModal(id);
      }
    });
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeWalkerModal);
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) closeWalkerModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailModal && !detailModal.hidden) {
      closeWalkerModal();
    }
  });

  const accordionTriggers = document.querySelectorAll(".wp-accordion-trigger");
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".wp-accordion-item");
      const panel = item ? item.querySelector(".wp-accordion-panel") : null;
      const isOpen = item?.classList.contains("is-open");

      accordionTriggers.forEach((otherTrigger) => {
        const otherItem = otherTrigger.closest(".wp-accordion-item");
        const otherPanel = otherItem ? otherItem.querySelector(".wp-accordion-panel") : null;
        otherItem?.classList.remove("is-open");
        otherTrigger.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isOpen && item && panel) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  renderWalkers(walkers);
  updateLivePreviewCard();
})();