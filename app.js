const schools = [
  { rank: 1, name: "MIT", type: "Private", cs: 4.5, early: 5.3, intl: 2.6, intlNoAid: 2.6, intlAid: 2.6, location: "Cambridge, MA", earlyRoute: "EA", aidPolicy: "Need-blind for international applicants" },
  { rank: 2, name: "Stanford", type: "Private", cs: 3.6, early: 6.2, intl: 1.9, intlNoAid: 2.4, intlAid: 1.3, location: "Stanford, CA", earlyRoute: "REA", aidPolicy: "Need-aware for international applicants" },
  { rank: 3, name: "Carnegie Mellon SCS", type: "Private", cs: 4.2, early: 5.2, intl: 2.4, intlNoAid: 3.0, intlAid: 1.5, location: "Pittsburgh, PA", earlyRoute: "ED", aidPolicy: "Aid-sensitive international estimate" },
  { rank: 4, name: "UC Berkeley EECS/CS", type: "Public", cs: 4.6, location: "Berkeley, CA", earlyRoute: "None", residency: { inStateCs: 5.8, outStateCs: 3.6, internationalCs: 2.4, internationalCsNoAid: 2.5, internationalCsAid: 1.1 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 5, name: "UIUC Grainger CS", type: "Public", cs: 4.0, early: 4.8, location: "Champaign, IL", earlyRoute: "EA", residency: { inStateCs: 6.5, outStateCs: 3.4, internationalCs: 2.4, internationalCsNoAid: 2.7, internationalCsAid: 1.2 }, aidPolicy: "Aid-sensitive for international planning; excludes CS+X" },
  { rank: 6, name: "Georgia Tech CS", type: "Public", cs: 8.5, early: 10.5, location: "Atlanta, GA", earlyRoute: "EA", residency: { inStateCs: 20.0, outStateCs: 6.5, internationalCs: 4.4, internationalCsNoAid: 4.7, internationalCsAid: 2.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 7, name: "Washington CS", type: "Public", cs: 3.8, location: "Seattle, WA", earlyRoute: "None", residency: { inStateCs: 25.0, outStateCs: 3.2, internationalCs: 2.2, internationalCsNoAid: 2.4, internationalCsAid: 1.0 }, aidPolicy: "Direct-to-major CS is highly selective" },
  { rank: 8, name: "Cornell CS", type: "Private", cs: 5.8, early: 12.0, intl: 3.3, intlNoAid: 4.0, intlAid: 2.0, location: "Ithaca, NY", earlyRoute: "ED", aidPolicy: "International aid can be admission-sensitive" },
  { rank: 9, name: "Princeton CS", type: "Private", cs: 4.3, early: 9.0, intl: 2.5, intlNoAid: 2.5, intlAid: 2.5, location: "Princeton, NJ", earlyRoute: "SCEA", aidPolicy: "Need-blind for international applicants" },
  { rank: 10, name: "Caltech CS", type: "Private", cs: 3.0, early: 3.7, intl: 1.7, intlNoAid: 2.1, intlAid: 1.1, location: "Pasadena, CA", earlyRoute: "REA", aidPolicy: "Aid-sensitive international estimate" },
  { rank: 11, name: "UT Austin CS", type: "Public", cs: 5.5, early: 5.8, location: "Austin, TX", earlyRoute: "Priority", residency: { inStateCs: 8.0, outStateCs: 2.8, internationalCs: 2.0, internationalCsNoAid: 2.2, internationalCsAid: 0.9 }, aidPolicy: "Very limited international aid" },
  { rank: 12, name: "Michigan CS", type: "Public", cs: 7.0, early: 8.5, location: "Ann Arbor, MI", earlyRoute: "EA", residency: { inStateCs: 12.0, outStateCs: 5.6, internationalCs: 3.8, internationalCsNoAid: 4.2, internationalCsAid: 1.8 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 13, name: "UCLA CS", type: "Public", cs: 3.9, location: "Los Angeles, CA", earlyRoute: "None", residency: { inStateCs: 4.5, outStateCs: 3.3, internationalCs: 2.2, internationalCsNoAid: 2.4, internationalCsAid: 1.0 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 14, name: "UC San Diego CS", type: "Public", cs: 7.0, location: "La Jolla, CA", earlyRoute: "None", residency: { inStateCs: 8.0, outStateCs: 6.0, internationalCs: 4.0, internationalCsNoAid: 4.3, internationalCsAid: 1.8 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 15, name: "Columbia CS", type: "Private", cs: 3.8, early: 9.5, intl: 2.2, intlNoAid: 2.7, intlAid: 1.4, location: "New York, NY", earlyRoute: "ED", aidPolicy: "Need-aware for international applicants" },
  { rank: 16, name: "Harvard CS", type: "Private", cs: 3.6, early: 8.2, intl: 2.1, intlNoAid: 2.1, intlAid: 2.1, location: "Cambridge, MA", earlyRoute: "REA", aidPolicy: "Need-blind for international applicants" },
  { rank: 17, name: "Purdue CS", type: "Public", cs: 12.0, early: 14.0, location: "West Lafayette, IN", earlyRoute: "EA", residency: { inStateCs: 18.0, outStateCs: 10.0, internationalCs: 6.5, internationalCsNoAid: 7.0, internationalCsAid: 3.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 18, name: "Maryland CS", type: "Public", cs: 8.0, early: 9.5, location: "College Park, MD", earlyRoute: "EA", residency: { inStateCs: 13.0, outStateCs: 6.5, internationalCs: 4.2, internationalCsNoAid: 4.6, internationalCsAid: 2.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 19, name: "Wisconsin CS", type: "Public", cs: 10.0, early: 11.5, location: "Madison, WI", earlyRoute: "EA", residency: { inStateCs: 16.0, outStateCs: 8.5, internationalCs: 5.5, internationalCsNoAid: 6.0, internationalCsAid: 2.6 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 20, name: "Yale CS", type: "Private", cs: 3.8, early: 8.7, intl: 2.2, intlNoAid: 2.2, intlAid: 2.2, location: "New Haven, CT", earlyRoute: "SCEA", aidPolicy: "Need-blind for international applicants" },
];

const applicantSelect = document.querySelector("#applicant-type");
const roundSelect = document.querySelector("#round-type");
const chart = document.querySelector("#bar-chart");
const grid = document.querySelector("#school-grid");

function formatRate(rate) {
  return `${rate.toFixed(rate < 10 ? 1 : 0)}%`;
}

function applicantLabel(value) {
  return {
    domesticCs: "Domestic CS",
    inStateCs: "In-state CS",
    outStateCs: "Out-of-state CS",
    internationalCs: "International CS",
    internationalCsAid: "International CS + aid",
    internationalCsNoAid: "International CS, no aid",
  }[value];
}

function estimateFor(school, applicantType, roundType) {
  let estimate = school.cs;
  let note = "CS-major estimate.";

  if (school.type === "Public") {
    if (applicantType === "domesticCs") {
      estimate = school.cs;
      note = "Blended domestic CS estimate; use residency options for publics.";
    } else {
      estimate = school.residency[applicantType] ?? school.residency.internationalCs;
      note = `${applicantLabel(applicantType)} public CS estimate.`;
    }
  } else if (applicantType === "internationalCs") {
    estimate = school.intl;
    note = "International CS estimate.";
  } else if (applicantType === "internationalCsAid") {
    estimate = school.intlAid;
    note = school.intlAid === school.intlNoAid ? "International CS with aid; school is modeled as need-blind." : "International CS with aid estimate.";
  } else if (applicantType === "internationalCsNoAid") {
    estimate = school.intlNoAid;
    note = school.intlAid === school.intlNoAid ? "International CS without aid; school is modeled as need-blind." : "International CS without aid estimate.";
  }

  if (roundType === "early") {
    if (school.earlyRoute === "None") {
      note = `${note} No separate early route.`;
    } else if (applicantType.includes("international") && school.type === "Public") {
      estimate = Math.min(estimate * 1.08, school.early ?? estimate);
      note = `${note} Early route: ${school.earlyRoute}.`;
    } else {
      estimate = school.early ?? estimate * 1.12;
      note = `${note} Early route: ${school.earlyRoute}.`;
    }
  }

  return { estimate: Math.max(0.4, Math.min(estimate, 45)), note };
}

function render() {
  const applicantType = applicantSelect.value;
  const roundType = roundSelect.value;
  const enriched = schools
    .map((school) => ({ ...school, ...estimateFor(school, applicantType, roundType) }))
    .sort((a, b) => a.estimate - b.estimate);
  const median = [...enriched].sort((a, b) => a.estimate - b.estimate)[Math.floor(enriched.length / 2)].estimate;

  document.querySelector("#public-count").textContent = schools.filter((school) => school.type === "Public").length;
  document.querySelector("#public-count-icon").textContent = schools.filter((school) => school.type === "Public").length;
  document.querySelector("#median-rate").textContent = formatRate(median);
  document.querySelector("#median-context").textContent = `${applicantLabel(applicantType)} selection`;
  document.querySelector("#most-selective").textContent = enriched[0].name;
  document.querySelector("#most-selective-rate").textContent = `${formatRate(enriched[0].estimate)} estimate`;
  document.querySelector("#chart-title").textContent = `${applicantLabel(applicantType)} · ${roundType === "early" ? "early deadline" : "overall / regular"} view`;
  document.querySelector("#selection-note").textContent = `${applicantLabel(applicantType)} estimates are selected. ${roundType === "early" ? "Early route effects are included where applicable." : "Overall / regular view is selected."}`;

  chart.innerHTML = enriched.map((school) => `
    <div class="bar-row">
      <span class="rank">${school.rank}</span>
      <div class="school-name">${school.name}</div>
      <div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--rate: ${school.estimate};"></div></div>
      <div class="rate-value">${formatRate(school.estimate)}</div>
    </div>
  `).join("");

  grid.innerHTML = enriched.map((school) => `
    <article class="school-card" data-rank="${school.rank}">
      <div class="card-top">
        <div><h3>${school.name}</h3><span class="type-badge">${school.type}</span></div>
        <span class="rank">${school.rank}</span>
      </div>
      <span class="estimate">${formatRate(school.estimate)}</span>
      <div class="meta">
        <div><span class="meta-label">CS baseline</span><strong>${formatRate(school.cs)}</strong></div>
        <div><span class="meta-label">Aid policy</span><strong>${school.aidPolicy.includes("Need-blind") ? "Need-blind" : "Aid-sensitive"}</strong></div>
      </div>
      <p class="note">${school.location}. ${school.note} ${school.aidPolicy}.</p>
    </article>
  `).join("");
}

applicantSelect.addEventListener("change", render);
roundSelect.addEventListener("change", render);
render();
