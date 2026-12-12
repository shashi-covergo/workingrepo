// data.js — SAMPLE data only (fictional). No real client or ticket data here.
//
// Each incident is a JavaScript object: { key: value, ... }
// "daysOpen" says how many days ago it was opened, so the dashboard
// always looks "current" whenever you open it.

const incidents = [
  { id: "INC-101", title: "Login page times out",            severity: "Critical", owner: "Team Alpha", daysOpen: 2 },
  { id: "INC-102", title: "Report export shows wrong totals", severity: "High",     owner: "Team Beta",  daysOpen: 5 },
  { id: "INC-103", title: "Email notification not sent",      severity: "Medium",   owner: "Team Alpha", daysOpen: 12 },
  { id: "INC-104", title: "Typo on confirmation screen",      severity: "Low",      owner: "Team Gamma", daysOpen: 40 },
  { id: "INC-105", title: "Payment status stuck on pending",  severity: "Critical", owner: "Team Beta",  daysOpen: 9 },
  { id: "INC-106", title: "Search returns duplicate rows",    severity: "High",     owner: "Team Gamma", daysOpen: 33 },
  { id: "INC-107", title: "Date shown in wrong time zone",    severity: "Medium",   owner: "Team Alpha", daysOpen: 75 },
  { id: "INC-108", title: "Slow loading of member list",      severity: "High",     owner: "Team Beta",  daysOpen: 18 },
  { id: "INC-109", title: "Logo blurry on mobile",            severity: "Low",      owner: "Team Gamma", daysOpen: 3 },
  { id: "INC-110", title: "Document upload fails over 5 MB",  severity: "Medium",   owner: "Team Alpha", daysOpen: 61 },
  { id: "INC-111", title: "Your incident title here", severity: "High", owner: "Team Beta", daysOpen: 20 },
  { id: "INC-112", title: "Incident Test 112", severity: "High", owner: "Team Beta", daysOpen: 20 },
];
