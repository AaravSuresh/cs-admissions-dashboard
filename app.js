const schools = [
  { rank: 1, name: "MIT", type: "Private", cs: 4.5, early: 5.3, intl: 2.6, intlNoAid: 2.6, intlAid: 2.6, overall: 4.5, overallEarly: 5.3, overallIntl: 2.6, overallIntlNoAid: 2.6, overallIntlAid: 2.6, location: "Cambridge, MA", earlyRoute: "EA", aidPolicy: "Need-blind for international applicants" },
  { rank: 2, name: "Stanford", type: "Private", cs: 3.6, early: 6.2, intl: 1.9, intlNoAid: 2.4, intlAid: 1.3, overall: 3.9, overallEarly: 7.0, overallIntl: 2.2, overallIntlNoAid: 2.8, overallIntlAid: 1.5, location: "Stanford, CA", earlyRoute: "REA", aidPolicy: "Need-aware for international applicants" },
  { rank: 3, name: "Carnegie Mellon SCS", type: "Private", cs: 4.2, early: 5.2, intl: 2.4, intlNoAid: 3.0, intlAid: 1.5, overall: 11.3, overallEarly: 13.0, overallIntl: 6.5, overallIntlNoAid: 7.3, overallIntlAid: 4.0, location: "Pittsburgh, PA", earlyRoute: "ED", aidPolicy: "Aid-sensitive international estimate" },
  { rank: 4, name: "UC Berkeley EECS/CS", type: "Public", cs: 4.6, overall: 11.0, location: "Berkeley, CA", earlyRoute: "None", residency: { inStateCs: 5.8, outStateCs: 3.6, internationalCs: 2.4, internationalCsNoAid: 2.5, internationalCsAid: 1.1, inStateOverall: 13.5, outStateOverall: 7.8, internationalOverall: 5.2, internationalOverallNoAid: 5.4, internationalOverallAid: 2.6 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 5, name: "UIUC Grainger CS", type: "Public", cs: 4.0, early: 4.8, overall: 43.7, overallEarly: 48.0, location: "Champaign, IL", earlyRoute: "EA", residency: { inStateCs: 6.5, outStateCs: 3.4, internationalCs: 2.4, internationalCsNoAid: 2.7, internationalCsAid: 1.2, inStateOverall: 54.0, outStateOverall: 32.0, internationalOverall: 22.0, internationalOverallNoAid: 23.0, internationalOverallAid: 11.0 }, aidPolicy: "Aid-sensitive for international planning; excludes CS+X" },
  { rank: 6, name: "Georgia Tech CS", type: "Public", cs: 8.5, early: 10.5, overall: 13.8, overallEarly: 19.0, location: "Atlanta, GA", earlyRoute: "EA", residency: { inStateCs: 20.0, outStateCs: 6.5, internationalCs: 4.4, internationalCsNoAid: 4.7, internationalCsAid: 2.0, inStateOverall: 33.0, outStateOverall: 10.0, internationalOverall: 8.0, internationalOverallNoAid: 8.4, internationalOverallAid: 3.8 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 7, name: "Washington CS", type: "Public", cs: 3.8, overall: 43.0, location: "Seattle, WA", earlyRoute: "None", residency: { inStateCs: 25.0, outStateCs: 3.2, internationalCs: 2.2, internationalCsNoAid: 2.4, internationalCsAid: 1.0, inStateOverall: 52.0, outStateOverall: 34.0, internationalOverall: 28.0, internationalOverallNoAid: 29.0, internationalOverallAid: 13.0 }, aidPolicy: "Direct-to-major CS is highly selective" },
  { rank: 8, name: "Cornell CS", type: "Private", cs: 5.8, early: 12.0, intl: 3.3, intlNoAid: 4.0, intlAid: 2.0, overall: 8.4, overallEarly: 17.0, overallIntl: 4.8, overallIntlNoAid: 5.6, overallIntlAid: 2.9, location: "Ithaca, NY", earlyRoute: "ED", aidPolicy: "International aid can be admission-sensitive" },
  { rank: 9, name: "Princeton CS", type: "Private", cs: 4.3, early: 9.0, intl: 2.5, intlNoAid: 2.5, intlAid: 2.5, overall: 4.6, overallEarly: 10.0, overallIntl: 2.6, overallIntlNoAid: 2.6, overallIntlAid: 2.6, location: "Princeton, NJ", earlyRoute: "SCEA", aidPolicy: "Need-blind for international applicants" },
  { rank: 10, name: "Caltech CS", type: "Private", cs: 3.0, early: 3.7, intl: 1.7, intlNoAid: 2.1, intlAid: 1.1, overall: 3.1, overallEarly: 4.0, overallIntl: 1.8, overallIntlNoAid: 2.2, overallIntlAid: 1.2, location: "Pasadena, CA", earlyRoute: "REA", aidPolicy: "Aid-sensitive international estimate" },
  { rank: 11, name: "UT Austin CS", type: "Public", cs: 5.5, early: 5.8, overall: 31.0, overallEarly: 31.0, location: "Austin, TX", earlyRoute: "Priority", residency: { inStateCs: 8.0, outStateCs: 2.8, internationalCs: 2.0, internationalCsNoAid: 2.2, internationalCsAid: 0.9, inStateOverall: 34.0, outStateOverall: 10.0, internationalOverall: 8.0, internationalOverallNoAid: 8.4, internationalOverallAid: 3.4 }, aidPolicy: "Very limited international aid" },
  { rank: 12, name: "Michigan CS", type: "Public", cs: 7.0, early: 8.5, overall: 18.0, overallEarly: 22.0, location: "Ann Arbor, MI", earlyRoute: "EA", residency: { inStateCs: 12.0, outStateCs: 5.6, internationalCs: 3.8, internationalCsNoAid: 4.2, internationalCsAid: 1.8, inStateOverall: 33.0, outStateOverall: 13.0, internationalOverall: 9.0, internationalOverallNoAid: 9.5, internationalOverallAid: 4.2 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 13, name: "UCLA CS", type: "Public", cs: 3.9, overall: 9.0, location: "Los Angeles, CA", earlyRoute: "None", residency: { inStateCs: 4.5, outStateCs: 3.3, internationalCs: 2.2, internationalCsNoAid: 2.4, internationalCsAid: 1.0, inStateOverall: 9.5, outStateOverall: 8.3, internationalOverall: 6.1, internationalOverallNoAid: 6.4, internationalOverallAid: 2.8 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 14, name: "UC San Diego CS", type: "Public", cs: 7.0, overall: 24.7, location: "La Jolla, CA", earlyRoute: "None", residency: { inStateCs: 8.0, outStateCs: 6.0, internationalCs: 4.0, internationalCsNoAid: 4.3, internationalCsAid: 1.8, inStateOverall: 25.0, outStateOverall: 23.0, internationalOverall: 16.0, internationalOverallNoAid: 16.8, internationalOverallAid: 7.5 }, aidPolicy: "Limited aid for nonresidents/international applicants" },
  { rank: 15, name: "Columbia CS", type: "Private", cs: 3.8, early: 9.5, intl: 2.2, intlNoAid: 2.7, intlAid: 1.4, overall: 3.9, overallEarly: 11.0, overallIntl: 2.3, overallIntlNoAid: 2.9, overallIntlAid: 1.5, location: "New York, NY", earlyRoute: "ED", aidPolicy: "Need-aware for international applicants" },
  { rank: 16, name: "Harvard CS", type: "Private", cs: 3.6, early: 8.2, intl: 2.1, intlNoAid: 2.1, intlAid: 2.1, overall: 3.7, overallEarly: 8.7, overallIntl: 2.1, overallIntlNoAid: 2.1, overallIntlAid: 2.1, location: "Cambridge, MA", earlyRoute: "REA", aidPolicy: "Need-blind for international applicants" },
  { rank: 17, name: "Purdue CS", type: "Public", cs: 12.0, early: 14.0, overall: 50.0, overallEarly: 54.0, location: "West Lafayette, IN", earlyRoute: "EA", residency: { inStateCs: 18.0, outStateCs: 10.0, internationalCs: 6.5, internationalCsNoAid: 7.0, internationalCsAid: 3.0, inStateOverall: 58.0, outStateOverall: 46.0, internationalOverall: 36.0, internationalOverallNoAid: 37.0, internationalOverallAid: 17.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 18, name: "Maryland CS", type: "Public", cs: 8.0, early: 9.5, overall: 44.0, overallEarly: 48.0, location: "College Park, MD", earlyRoute: "EA", residency: { inStateCs: 13.0, outStateCs: 6.5, internationalCs: 4.2, internationalCsNoAid: 4.6, internationalCsAid: 2.0, inStateOverall: 50.0, outStateOverall: 36.0, internationalOverall: 28.0, internationalOverallNoAid: 29.0, internationalOverallAid: 13.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 19, name: "Wisconsin CS", type: "Public", cs: 10.0, early: 11.5, overall: 43.0, overallEarly: 47.0, location: "Madison, WI", earlyRoute: "EA", residency: { inStateCs: 16.0, outStateCs: 8.5, internationalCs: 5.5, internationalCsNoAid: 6.0, internationalCsAid: 2.6, inStateOverall: 60.0, outStateOverall: 38.0, internationalOverall: 30.0, internationalOverallNoAid: 31.0, internationalOverallAid: 14.0 }, aidPolicy: "Aid-sensitive for international planning" },
  { rank: 20, name: "Yale CS", type: "Private", cs: 3.8, early: 8.7, intl: 2.2, intlNoAid: 2.2, intlAid: 2.2, overall: 3.9, overallEarly: 9.0, overallIntl: 2.2, overallIntlNoAid: 2.2, overallIntlAid: 2.2, location: "New Haven, CT", earlyRoute: "SCEA", aidPolicy: "Need-blind for international applicants" },
];

const engineeringRoutes = {
  "MIT": { ce: 4.5, intl: 2.6, intlAid: 2.6, intlNoAid: 2.6, commonFirstYear: true, uncommitted: 4.5, route: "Common first-year engineering" },
  "Stanford": { ce: 3.9, intl: 2.2, intlAid: 1.5, intlNoAid: 2.8, commonFirstYear: true, uncommitted: 3.9, route: "Explore engineering before declaring" },
  "Carnegie Mellon SCS": { ce: 8.0, intl: 4.5, intlAid: 2.8, intlNoAid: 5.2, commonFirstYear: true, uncommitted: 11.3, route: "College of Engineering first-year entry" },
  "UC Berkeley EECS/CS": { ce: 6.0, inState: 7.5, outState: 4.7, intl: 3.1, intlAid: 1.5, intlNoAid: 3.3, commonFirstYear: false, uncommitted: 8.5, route: "Engineering undeclared option" },
  "UIUC Grainger CS": { ce: 23.3, inState: 23.3, outState: 23.3, intl: 23.3, intlAid: 23.3, intlNoAid: 23.3, commonFirstYear: false, route: "Grainger College engineering entry", basis: "Official 2026 Grainger College of Engineering first-choice-major admit rate" },
  "Georgia Tech CS": { ce: 13.1, inState: 13.1, outState: 13.1, intl: 13.1, intlAid: 13.1, intlNoAid: 13.1, commonFirstYear: true, uncommitted: 13.1, route: "College of Engineering first-year entry", basis: "Official Fall 2024 Georgia Tech College of Engineering admit rate" },
  "Washington CS": { ce: 10.0, inState: 35.0, outState: 7.0, intl: 4.8, intlAid: 2.2, intlNoAid: 5.2, commonFirstYear: true, uncommitted: 20.0, route: "Engineering undeclared / placement route" },
  "Cornell CS": { ce: 9.0, intl: 5.2, intlAid: 3.1, intlNoAid: 6.0, commonFirstYear: true, uncommitted: 9.0, route: "College of Engineering common first year" },
  "Princeton CS": { ce: 4.6, intl: 2.6, intlAid: 2.6, intlNoAid: 2.6, commonFirstYear: true, uncommitted: 4.6, route: "BSE exploration before concentration" },
  "Caltech CS": { ce: 3.1, intl: 1.8, intlAid: 1.2, intlNoAid: 2.2, commonFirstYear: true, uncommitted: 3.1, route: "Common core before option selection" },
  "UT Austin CS": { ce: 9.0, inState: 14.0, outState: 4.8, intl: 3.5, intlAid: 1.6, intlNoAid: 3.8, commonFirstYear: false, route: "Direct Cockrell program application" },
  "Michigan CS": { ce: 12.0, inState: 20.0, outState: 9.5, intl: 6.5, intlAid: 3.1, intlNoAid: 7.0, commonFirstYear: true, uncommitted: 18.0, route: "Engineering undeclared option" },
  "UCLA CS": { ce: 6.0, inState: 7.0, outState: 5.1, intl: 3.5, intlAid: 1.6, intlNoAid: 3.8, commonFirstYear: false, route: "Direct HSSEAS program application" },
  "UC San Diego CS": { ce: 10.5, inState: 12.0, outState: 9.0, intl: 6.0, intlAid: 2.8, intlNoAid: 6.5, commonFirstYear: false, route: "Direct Jacobs program application" },
  "Columbia CS": { ce: 5.5, intl: 3.2, intlAid: 2.0, intlNoAid: 3.8, commonFirstYear: true, uncommitted: 5.5, route: "Fu Foundation first-year entry" },
  "Harvard CS": { ce: 3.7, intl: 2.1, intlAid: 2.1, intlNoAid: 2.1, commonFirstYear: true, uncommitted: 3.7, route: "Declare engineering after enrollment" },
  "Purdue CS": { ce: 34.0, inState: 34.0, outState: 34.0, intl: 34.0, intlAid: 34.0, intlNoAid: 34.0, commonFirstYear: true, uncommitted: 34.0, route: "First-Year Engineering", basis: "Official Fall 2025 Purdue Engineering first-year admit rate" },
  "Maryland CS": { ce: 40.0, inState: 40.0, outState: 40.0, intl: 40.0, intlAid: 40.0, intlNoAid: 40.0, commonFirstYear: false, route: "Clark School engineering entry", basis: "Official Maryland Clark School engineering applicant admit rate" },
  "Wisconsin CS": { ce: 16.0, inState: 25.0, outState: 13.0, intl: 8.5, intlAid: 4.0, intlNoAid: 9.2, commonFirstYear: true, uncommitted: 23.0, route: "Engineering common first year" },
  "Yale CS": { ce: 3.9, intl: 2.2, intlAid: 2.2, intlNoAid: 2.2, commonFirstYear: true, uncommitted: 3.9, route: "Declare engineering after enrollment" },
};

schools.forEach((school) => {
  school.engineering = engineeringRoutes[school.name];
  school.engineering.basis ??= "Modeled CE/ECE planning estimate; the school does not publish a separate current CE/ECE admit rate.";
});

const annualCosts = {
  "MIT": { domestic: 92760, inState: 92760, outState: 92760, international: 92760 },
  "Stanford": { domestic: 95800, inState: 95800, outState: 95800, international: 95800 },
  "Carnegie Mellon SCS": { domestic: 90300, inState: 90300, outState: 90300, international: 90300 },
  "UC Berkeley EECS/CS": { domestic: 49200, inState: 49200, outState: 84600, international: 84600 },
  "UIUC Grainger CS": { domestic: 53200, inState: 41500, outState: 65000, international: 65000 },
  "Georgia Tech CS": { domestic: 46500, inState: 33500, outState: 59000, international: 59000 },
  "Washington CS": { domestic: 52000, inState: 36000, outState: 68000, international: 68000 },
  "Cornell CS": { domestic: 93400, inState: 93400, outState: 93400, international: 93400 },
  "Princeton CS": { domestic: 91600, inState: 91600, outState: 91600, international: 91600 },
  "Caltech CS": { domestic: 94900, inState: 94900, outState: 94900, international: 94900 },
  "UT Austin CS": { domestic: 49500, inState: 33000, outState: 66000, international: 66000 },
  "Michigan CS": { domestic: 63500, inState: 41000, outState: 86000, international: 86000 },
  "UCLA CS": { domestic: 62000, inState: 43000, outState: 81000, international: 81000 },
  "UC San Diego CS": { domestic: 62000, inState: 43000, outState: 81000, international: 81000 },
  "Columbia CS": { domestic: 96000, inState: 96000, outState: 96000, international: 96000 },
  "Harvard CS": { domestic: 97600, inState: 97600, outState: 97600, international: 97600 },
  "Purdue CS": { domestic: 46000, inState: 35000, outState: 57000, international: 57000 },
  "Maryland CS": { domestic: 49000, inState: 34000, outState: 64000, international: 64000 },
  "Wisconsin CS": { domestic: 47500, inState: 33000, outState: 62000, international: 62000 },
  "Yale CS": { domestic: 93000, inState: 93000, outState: 93000, international: 93000 },
};
schools.forEach((school) => { school.annualCost = annualCosts[school.name]; });
function annualCostFor(school, applicantType) {
  if (applicantType === "inStateCs") return school.annualCost.inState;
  if (applicantType === "outStateCs") return school.annualCost.outState;
  if (applicantType.includes("international")) return school.annualCost.international;
  return school.annualCost.domestic;
}
function formatCost(cost) { return `$${Math.round(cost / 1000)}K`; }

const scopeModal = document.querySelector("#scope-modal");
const scopeChoiceButtons = document.querySelectorAll("[data-scope-choice]");
const scopeSelect = document.querySelector("#admission-scope");
const applicantSelect = document.querySelector("#applicant-type");
const roundSelect = document.querySelector("#round-type");
const chart = document.querySelector("#bar-chart");
const grid = document.querySelector("#school-grid");

const scopeLabels = { cs: "CS major / direct admit", ce: "Computer Engineering / ECE path", uncommitted: "uncommitted engineering", overall: "overall school admissions" };
const sectionTitles = { cs: "CS / Direct-Admission Rates", ce: "CE / ECE Admission-Path Rates", uncommitted: "Uncommitted Engineering Entry Rates", overall: "Overall School Admission Rates" };
const schoolDisplayNames = {
  "MIT": { cs: "MIT EECS / CS", ce: "MIT Electrical Engineering & CS", uncommitted: "MIT Engineering", overall: "MIT" },
  "Stanford": { cs: "Stanford CS", ce: "Stanford Electrical Engineering", uncommitted: "Stanford Engineering", overall: "Stanford" },
  "Carnegie Mellon SCS": { cs: "Carnegie Mellon SCS", ce: "Carnegie Mellon ECE", uncommitted: "Carnegie Mellon Engineering", overall: "Carnegie Mellon" },
  "UC Berkeley EECS/CS": { cs: "UC Berkeley EECS / CS", ce: "UC Berkeley EECS", uncommitted: "UC Berkeley Engineering", overall: "UC Berkeley" },
  "UIUC Grainger CS": { cs: "UIUC Grainger CS", ce: "UIUC Grainger ECE", uncommitted: "UIUC", overall: "UIUC" },
  "Georgia Tech CS": { cs: "Georgia Tech CS", ce: "Georgia Tech ECE", uncommitted: "Georgia Tech Engineering", overall: "Georgia Tech" },
  "Washington CS": { cs: "University of Washington CS", ce: "University of Washington CE", uncommitted: "University of Washington Engineering", overall: "University of Washington" },
  "Cornell CS": { cs: "Cornell CS", ce: "Cornell ECE", uncommitted: "Cornell Engineering", overall: "Cornell" },
  "Princeton CS": { cs: "Princeton CS", ce: "Princeton ECE", uncommitted: "Princeton Engineering", overall: "Princeton" },
  "Caltech CS": { cs: "Caltech CS", ce: "Caltech Electrical Engineering", uncommitted: "Caltech Engineering", overall: "Caltech" },
  "UT Austin CS": { cs: "UT Austin CS", ce: "UT Austin ECE", uncommitted: "UT Austin", overall: "UT Austin" },
  "Michigan CS": { cs: "Michigan CS", ce: "Michigan Computer Engineering", uncommitted: "Michigan Engineering", overall: "Michigan" },
  "UCLA CS": { cs: "UCLA CS", ce: "UCLA Computer Engineering", uncommitted: "UCLA", overall: "UCLA" },
  "UC San Diego CS": { cs: "UC San Diego CS", ce: "UC San Diego ECE", uncommitted: "UC San Diego", overall: "UC San Diego" },
  "Columbia CS": { cs: "Columbia CS", ce: "Columbia Electrical Engineering", uncommitted: "Columbia Engineering", overall: "Columbia" },
  "Harvard CS": { cs: "Harvard CS", ce: "Harvard Electrical Engineering", uncommitted: "Harvard Engineering", overall: "Harvard" },
  "Purdue CS": { cs: "Purdue CS", ce: "Purdue ECE", uncommitted: "Purdue First-Year Engineering", overall: "Purdue" },
  "Maryland CS": { cs: "Maryland CS", ce: "Maryland ECE", uncommitted: "Maryland Engineering", overall: "Maryland" },
  "Wisconsin CS": { cs: "Wisconsin CS", ce: "Wisconsin Computer Engineering", uncommitted: "Wisconsin Engineering", overall: "Wisconsin" },
  "Yale CS": { cs: "Yale CS", ce: "Yale Electrical Engineering", uncommitted: "Yale Engineering", overall: "Yale" },
};
function displayName(school, scope) { return schoolDisplayNames[school.name]?.[scope] ?? school.name; }

function formatRate(rate) { return `${rate.toFixed(rate < 10 ? 1 : 0)}%`; }
function applicantLabel(value, scope = scopeSelect.value) {
  const mode = scope === "cs" ? "CS" : scope === "ce" ? "CE/ECE" : scope === "uncommitted" ? "uncommitted engineering" : "overall";
  return { domesticCs: `Domestic ${mode}`, inStateCs: `In-state ${mode}`, outStateCs: `Out-of-state ${mode}`, internationalCs: `International ${mode}`, internationalCsAid: `International ${mode} + aid`, internationalCsNoAid: `International ${mode}, no aid` }[value];
}
function rateKey(applicantType, scope) {
  if (scope === "cs") return applicantType;
  if (scope === "overall") return { inStateCs: "inStateOverall", outStateCs: "outStateOverall", internationalCs: "internationalOverall", internationalCsAid: "internationalOverallAid", internationalCsNoAid: "internationalOverallNoAid" }[applicantType];
  return { inStateCs: "inState", outStateCs: "outState", internationalCs: "intl", internationalCsAid: "intlAid", internationalCsNoAid: "intlNoAid" }[applicantType];
}
function generalEstimate(school, applicantType, roundType, scope) {
  const baseField = scope === "cs" ? "cs" : "overall";
  const earlyField = scope === "cs" ? "early" : "overallEarly";
  let estimate = school[baseField];
  let note = scope === "cs" ? "CS-major/direct-admit planning estimate." : "Overall school-level planning estimate.";
  if (school.type === "Public") {
    if (applicantType !== "domesticCs") { estimate = school.residency[rateKey(applicantType, scope)]; note = `${applicantLabel(applicantType, scope)} public-school planning estimate.`; }
  } else if (scope === "cs") {
    if (applicantType === "internationalCs") { estimate = school.intl; note = "International CS planning estimate."; }
    if (applicantType === "internationalCsAid") { estimate = school.intlAid; note = school.intlAid === school.intlNoAid ? "International CS with aid; modeled as need-blind." : "International CS with aid planning estimate."; }
    if (applicantType === "internationalCsNoAid") { estimate = school.intlNoAid; note = school.intlAid === school.intlNoAid ? "International CS without aid; modeled as need-blind." : "International CS without aid planning estimate."; }
  } else if (applicantType === "internationalCs") { estimate = school.overallIntl; note = "International overall planning estimate."; }
  else if (applicantType === "internationalCsAid") { estimate = school.overallIntlAid; note = school.overallIntlAid === school.overallIntlNoAid ? "International overall with aid; modeled as need-blind." : "International overall with aid planning estimate."; }
  else if (applicantType === "internationalCsNoAid") { estimate = school.overallIntlNoAid; note = school.overallIntlAid === school.overallIntlNoAid ? "International overall without aid; modeled as need-blind." : "International overall without aid planning estimate."; }
  if (roundType === "early" && school.earlyRoute !== "None") { estimate = school[earlyField] ?? estimate * 1.12; note = `${note} Early route: ${school.earlyRoute}.`; }
  if (roundType === "early" && school.earlyRoute === "None") note = `${note} No separate early route.`;
  return { estimate, note };
}
function engineeringEstimate(school, applicantType, roundType, scope) {
  const route = school.engineering;
  let estimate = scope === "uncommitted" ? route.uncommitted : route.ce;
  let note = `${route.route}.`;
  if (applicantType !== "domesticCs") {
    estimate = route[rateKey(applicantType, scope)] ?? (scope === "uncommitted" ? route.uncommitted * (applicantType.includes("international") ? 0.55 : 0.78) : route.ce);
    note = `${route.route} ${applicantLabel(applicantType, scope)} planning estimate.`;
  }
  if (roundType === "early" && school.earlyRoute !== "None") { estimate = Math.min(estimate * 1.12, 65); note = `${note} Early route: ${school.earlyRoute}.`; }
  if (roundType === "early" && school.earlyRoute === "None") note = `${note} No separate early route.`;
  return { estimate, note };
}
function estimateFor(school, applicantType, roundType, scope) {
  const result = scope === "ce" || scope === "uncommitted" ? engineeringEstimate(school, applicantType, roundType, scope) : generalEstimate(school, applicantType, roundType, scope);
  return { estimate: Math.max(0.4, Math.min(result.estimate, 65)), note: result.note };
}
function baseFor(school, scope) {
  if (scope === "cs") return school.cs;
  if (scope === "overall") return school.overall;
  return scope === "uncommitted" ? school.engineering.uncommitted : school.engineering.ce;
}
function render() {
  const scope = scopeSelect.value;
  const applicantType = applicantSelect.value;
  const roundType = roundSelect.value;
  const visibleSchools = scope === "uncommitted" ? schools.filter((school) => school.engineering?.uncommitted) : schools;
  const enriched = visibleSchools.map((school) => ({ ...school, ...estimateFor(school, applicantType, roundType, scope) })).sort((a, b) => a.estimate - b.estimate);
  const median = [...enriched].sort((a, b) => a.estimate - b.estimate)[Math.floor(enriched.length / 2)].estimate;
  const medianCost = [...visibleSchools].map((school) => annualCostFor(school, applicantType)).sort((a, b) => a - b)[Math.floor(visibleSchools.length / 2)];
  const scopeLabel = scopeLabels[scope];
  document.querySelector("#public-count").textContent = visibleSchools.filter((school) => school.type === "Public").length;
  document.querySelector("#public-count-icon").textContent = visibleSchools.filter((school) => school.type === "Public").length;
  document.querySelector("#median-rate").textContent = formatRate(median);
  document.querySelector("#median-context").textContent = `${applicantLabel(applicantType, scope)} selection`;
  document.querySelector("#most-selective").textContent = displayName(enriched[0], scope);
  document.querySelector("#most-selective-rate").textContent = `${formatRate(enriched[0].estimate)} estimate`;
  document.querySelector("#median-cost").textContent = formatCost(medianCost);
  document.querySelector("#cost-context").textContent = `${applicantLabel(applicantType, scope)} · before aid`;
  document.querySelector("#ranking-heading").textContent = `${sectionTitles[scope]} Ranking`;
  document.querySelector("#chart-title").textContent = `${applicantLabel(applicantType, scope)} · ${roundType === "early" ? "early deadline" : "overall / regular"} view`;
  document.querySelector("#selection-note").textContent = `${scopeLabel} is selected. ${applicantLabel(applicantType, scope)} estimates are shown.${scope === "uncommitted" ? ` ${visibleSchools.length} schools offer this route in the tracker.` : ""}`;
  document.querySelector(".schools-section .section-title").textContent = sectionTitles[scope];
  chart.innerHTML = enriched.map((school) => `<div class="bar-row"><span class="rank">${school.rank}</span><div class="school-name">${displayName(school, scope)}</div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="--rate: ${school.estimate};"></div></div><div class="rate-value">${formatRate(school.estimate)}</div></div>`).join("");
  grid.innerHTML = enriched.map((school) => {
    const route = school.engineering;
    const entry = scope === "ce" ? (route.commonFirstYear ? "Common first year" : "Direct program") : scope === "uncommitted" ? "Uncommitted entry" : "Planning estimate";
    return `<article class="school-card" data-rank="${school.rank}"><div class="card-top"><div><h3>${displayName(school, scope)}</h3><span class="type-badge">${school.type}</span></div><span class="rank">${school.rank}</span></div><span class="estimate">${formatRate(school.estimate)}</span><div class="cost-line"><span>Est. annual cost</span><strong>${formatCost(annualCostFor(school, applicantType))}</strong><em>before aid</em></div><div class="meta"><div><span class="meta-label">${scope === "cs" ? "CS baseline" : scope === "overall" ? "Overall base" : scope === "uncommitted" ? "Uncommitted entry rate" : "CE/ECE entry rate"}</span><strong>${formatRate(baseFor(school, scope))}</strong></div><div><span class="meta-label">${scope === "cs" || scope === "overall" ? "Aid policy" : "Engineering entry"}</span><strong>${scope === "cs" || scope === "overall" ? (school.aidPolicy.includes("Need-blind") ? "Need-blind" : "Aid-sensitive") : entry}</strong></div></div><p class="note">${school.location}. ${scope === "cs" || scope === "overall" ? school.aidPolicy : `${route.basis}. ${route.route}`}.</p></article>`;
  }).join("");
}
scopeChoiceButtons.forEach((button) => button.addEventListener("click", () => { scopeSelect.value = button.dataset.scopeChoice; scopeModal.classList.add("hidden"); render(); }));
scopeSelect.addEventListener("change", render);
applicantSelect.addEventListener("change", render);
roundSelect.addEventListener("change", render);
render();
