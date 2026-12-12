// app.js — the "brain" of the dashboard.
// It reads the `incidents` list from data.js and fills in the page.

// 1) Aging buckets: which age range does an incident fall into?
const BUCKETS = [
  { label: "0–7 days",   min: 0,  max: 7 },
  { label: "8–30 days",  min: 8,  max: 30 },
  { label: "31–60 days", min: 31, max: 60 },
  { label: "60+ days",   min: 61, max: Infinity },
];

const SEVERITIES = ["Critical", "High", "Medium", "Low"];

function bucketFor(days) {
  // .find() returns the first bucket whose range contains `days`
  return BUCKETS.find(b => days >= b.min && days <= b.max).label;
}

// 2) Summary tiles: total + one tile per severity
function renderTiles() {
  const tiles = document.getElementById("tiles");
  const counts = [["Total open", incidents.length]];
  for (const sev of SEVERITIES) {
    // .filter() keeps only the items that match, .length counts them
    counts.push([sev, incidents.filter(i => i.severity === sev).length]);
  }
  tiles.innerHTML = counts
    .map(([label, n]) => `<div class="tile ${label.toLowerCase()}"><span>${label}</span><strong>${n}</strong></div>`)
    .join("");
}

// 3) Aging table: rows = buckets, columns = severities
function renderAging() {
  const table = document.getElementById("aging");
  let html = "<tr><th>Age</th>" + SEVERITIES.map(s => `<th>${s}</th>`).join("") + "<th>Total</th></tr>";
  for (const b of BUCKETS) {
    const inBucket = incidents.filter(i => bucketFor(i.daysOpen) === b.label);
    html += `<tr><td>${b.label}</td>`;
    for (const sev of SEVERITIES) {
      html += `<td>${inBucket.filter(i => i.severity === sev).length}</td>`;
    }
    html += `<td><strong>${inBucket.length}</strong></td></tr>`;
  }
  table.innerHTML = html;
}

// 4) Incident list, with a severity filter dropdown
function renderList() {
  const choice = document.getElementById("filter").value;
  const rows = incidents
    .filter(i => choice === "All" || i.severity === choice)
    .sort((a, b) => b.daysOpen - a.daysOpen); // oldest first
  document.getElementById("list").innerHTML =
    "<tr><th>ID</th><th>Title</th><th>Severity</th><th>Owner</th><th>Days open</th></tr>" +
    rows.map(i => `<tr>
        <td>${i.id}</td><td>${i.title}</td>
        <td><span class="badge ${i.severity.toLowerCase()}">${i.severity}</span></td>
        <td>${i.owner}</td><td>${i.daysOpen}</td>
      </tr>`).join("");
}

// 5) Start everything once the page has loaded
document.getElementById("filter").addEventListener("change", renderList);
renderTiles();
renderAging();
renderList();
