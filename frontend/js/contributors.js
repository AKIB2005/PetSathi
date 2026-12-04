(() => {
  "use strict";

  const endpoint = "https://api.github.com/repos/Riya-Kharade/PetSathi/contributors?per_page=100";
  const adminId = 191875350;
  // Complete GitHub response as of December 4, 2026; kept separate from the certificate registry.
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
  const template = document.getElementById("contributor-card-template");
  const adminTemplate = document.getElementById("admin-card-template");
  const adminContainer = document.getElementById("admin-container");
  const contributorContainer = document.getElementById("contributors-container");
  const number = new Intl.NumberFormat("en");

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
    const card = (person.isAdmin ? adminTemplate : template).content.firstElementChild.cloneNode(true);
    const avatar = card.querySelector(".contrib-avatar");
    if (!person.isAdmin) {
      const badge = card.querySelector(".contrib-badge-rank");
      badge.textContent = `#${person.rank}`;
      badge.dataset.rank = person.rank;
    }

    avatar.addEventListener("error", () => {
      avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=286849&color=ffffff`;
    }, { once: true });
    avatar.src = person.avatar_url;
    card.querySelector(".contrib-name").textContent = person.name;
    card.querySelector(".contrib-username").textContent = `@${person.login}`;
    card.querySelector(person.isAdmin ? "[data-admin-role]" : ".contrib-role-pill").textContent = person.role;
    const count = person.contributions;
    card.querySelector("[data-contribution-count] span").textContent =
      `${number.format(count)} contribution${count === 1 ? "" : "s"}`;
    card.querySelector("[data-profile-link]").href = person.html_url;
    const certificateLink = card.querySelector(".btn-cert-link");
    certificateLink.setAttribute("aria-label", `Open Certificate Portal for ${person.name}`);
    certificateLink.title = "Open Certificate Portal";
    return card;
  }

  function showContributors(records) {
    const people = normalize(records);
    const owner = people.find(person => person.isAdmin);
    if (!owner) throw new Error("GitHub list did not contain the project admin");
    const leaderboard = people.filter(person => !person.isAdmin)
      .sort((a, b) => b.contributions - a.contributions || a.login.localeCompare(b.login, "en"))
      .map((person, index) => ({ ...person, rank: index + 1 }));

    adminContainer.replaceChildren(makeCard(owner));
    contributorContainer.replaceChildren(...leaderboard.map(makeCard));
  }

  showContributors(snapshot);
  fetchAllContributors().then(showContributors).catch(() => {
    // Keep the complete snapshot if the live request fails.
  });
})();
