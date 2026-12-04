(() => {
  "use strict";

  const endpoint = "https://api.github.com/repos/Riya-Kharade/PetSathi/contributors?per_page=100";
  const adminId = 191875350;
  const snapshotDate = "December 4, 2026";
  // Complete GitHub response as of snapshotDate; kept separate from the certificate registry.
  const snapshot = [
    ["Riya-Kharade",191875350,188,"Riya Kharade"],
    ["darshansahare",239850930,126,"Darshan Sahare"],
    ["ankitkr104",179861827,57,"Ankit Kumar"],
    ["Khushi-agarwal1401",233539105,37,"Khushi Munna Kumar Agarwal"],
    ["sutanjoyb",220499057,22,"Sutanjoy Bhattacharjee"],
    ["divyanshAgarwal123",85987665,17,"Divyansh Agarwal"],
    ["srushtib03",182391751,17,"Srushti Banugade"],
    ["Riya-Jain-here",120404043,15,"Riya Jain"],
    ["Babin123456",265290994,14,"Babin Bid"],
    ["shahkhushi0307",247197666,14,"Khushi Shah"],
    ["Suvanwita",65910761,13,"Suvanwita"],
    ["sumittiwari1302",251316528,12],
    ["kunal-yelgate",263134241,11,"Kunal Yelgate"],
    ["AKIB2005",71378420,7,"AkibOnStack"],
    ["sujitkr268",290832690,7,"Sujit Kumar"],
    ["naveenshankar172-dev",237420299,6],
    ["bhavyasingh-sa",176571887,5],
    ["Aryamuh-ynah",115579731,4,"Humayra Afia"],
    ["nilesh0199",205056958,4,"Nilesh Thipe"],
    ["suryansh24-coder",262996511,3,"Suryansh Tiwari"],
    ["aryanmanral062-bit",227388051,2,"Aryan Manral"],
    ["nxn0",182074518,1,"Nandana"]
  ].map(([login, id, contributions, name]) => ({
    login, id, contributions, name, type: "User",
    avatar_url: `https://avatars.githubusercontent.com/u/${id}?v=4`,
    html_url: `https://github.com/${login}`
  }));

  const knownNames = new Map(snapshot.map(({ id, name }) => [id, name]));
  const search = document.getElementById("contrib-search");
  const template = document.getElementById("contributor-card-template");
  const adminSection = document.getElementById("admin-section");
  const contributorSection = document.getElementById("contributors-section");
  const adminContainer = document.getElementById("admin-container");
  const contributorContainer = document.getElementById("contributors-container");
  const source = document.getElementById("contribution-source");
  const number = new Intl.NumberFormat("en");
  let admin;
  let leaderboard;

  async function fetchAllContributors() {
    const contributors = [];
    const visited = new Set();
    const signal = AbortSignal.timeout(12000);
    let url = endpoint;

    while (url) {
      if (visited.has(url)) throw new Error("Repeated GitHub contributor page");
      visited.add(url);
      const response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        signal
      });
      if (!response.ok) throw new Error(`GitHub contributors: ${response.status}`);

      const page = await response.json();
      if (!Array.isArray(page) || page.length === 0) {
        throw new Error("Unexpected GitHub contributor page");
      }
      contributors.push(...page);
      url = response.headers.get("link")?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
    }
    return contributors;
  }

  function normalize(records) {
    const users = new Map();
    const logins = new Set();

    for (const record of records) {
      if (record?.type !== "User") continue;
      const login = record.login?.toLowerCase();
      if (!login || /\[bot\]$/.test(login)) continue;
      if (!Number.isSafeInteger(record.id) || !Number.isSafeInteger(record.contributions) ||
          record.contributions < 0 || !record.avatar_url || !record.html_url) {
        throw new Error("Incomplete GitHub contributor identity");
      }
      if (users.has(record.id) || logins.has(login)) continue;
      logins.add(login);
      const isAdmin = record.id === adminId;
      users.set(record.id, {
        ...record,
        isAdmin,
        name: knownNames.get(record.id) || record.login,
        role: isAdmin ? "Project Admin & Maintainer" :
          login === "darshansahare" ? "Contributor" : "Open Source Contributor"
      });
    }
    return [...users.values()];
  }

  function makeCard(person) {
    const card = template.content.firstElementChild.cloneNode(true);
    const avatar = card.querySelector(".contrib-avatar");
    const badge = card.querySelector(".contrib-badge-rank");
    if (person.rank) {
      badge.textContent = `#${person.rank}`;
      badge.dataset.rank = person.rank;
    } else {
      badge.remove();
    }

    avatar.addEventListener("error", () => {
      avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=286849&color=ffffff`;
    }, { once: true });
    avatar.src = person.avatar_url;
    card.querySelector(".contrib-name").textContent = person.name;
    card.querySelector(".contrib-username").textContent = `@${person.login}`;
    const role = card.querySelector(".contrib-role-pill");
    role.textContent = person.role;
    role.classList.add(person.isAdmin ? "role-admin" : "role-contributor");
    const count = person.contributions;
    card.querySelector(".contrib-meta span").textContent =
      `${number.format(count)} contribution${count === 1 ? "" : "s"}`;
    card.querySelector(".btn-github").href = person.html_url;
    const certificateLink = card.querySelector(".btn-cert-link");
    certificateLink.setAttribute("aria-label", `Open Certificate Portal for ${person.name}`);
    certificateLink.title = "Open Certificate Portal";
    return card;
  }

  function applySearch() {
    const term = search.value.trim().toLowerCase();
    const matches = person =>
      [person.name, person.login, person.role].some(value => value.toLowerCase().includes(term));
    const showAdmin = matches(admin);
    const shown = leaderboard.filter(matches);

    adminContainer.replaceChildren(...(showAdmin ? [makeCard(admin)] : []));
    contributorContainer.replaceChildren(...shown.map(makeCard));
    adminSection.hidden = !showAdmin;
    contributorSection.hidden = shown.length === 0;

    const visibleCount = shown.length + Number(showAdmin);
    document.getElementById("empty-results").hidden = visibleCount > 0;
    document.getElementById("visible-count").textContent = number.format(visibleCount);
  }

  function showContributors(records) {
    const people = normalize(records);
    const owner = people.find(person => person.isAdmin);
    if (!owner) throw new Error("GitHub list did not contain the project admin");
    admin = owner;
    leaderboard = people.filter(person => !person.isAdmin)
      .sort((a, b) => b.contributions - a.contributions || a.login.localeCompare(b.login, "en"))
      .map((person, index) => ({ ...person, rank: index + 1 }));

    document.getElementById("total-contribs-count").textContent = number.format(people.length);
    const total = people.reduce((sum, person) => sum + person.contributions, 0);
    document.getElementById("total-contributions").textContent = number.format(total);
    applySearch();
  }

  search.addEventListener("input", applySearch);
  showContributors(snapshot);
  source.textContent = `Showing the ${snapshotDate} GitHub snapshot while checking for updates.`;

  fetchAllContributors().then(records => {
    showContributors(records);
    source.textContent = "All-time GitHub repository totals include the project admin. NSoC certificate eligibility is separate.";
  }).catch(() => {
    source.textContent = `Live GitHub data unavailable. Showing the ${snapshotDate} all-time snapshot. NSoC certificate eligibility is separate.`;
  });
})();
