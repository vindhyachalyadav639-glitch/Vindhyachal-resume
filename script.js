const $ = (id) => document.getElementById(id);
const fields = ["name","jobTitle","email","phone","location","website","summary","experience","education","skills","extras"];
let photoData = "";
let selectedTemplate = 1;

const templates = [
  ["01","Aurora","classic"],["02","Monarch","executive"],["03","Sleek","modern"],["04","Corporate","executive"],["05","Violet","creative"],
  ["06","Heritage","classic"],["07","Nordic","minimal"],["08","Blush","creative"],["09","Evergreen","classic"],["10","Prestige","executive"],
  ["11","Terracotta","modern"],["12","Ocean","modern"],["13","Slate","minimal"],["14","Cedar","classic"],["15","Atlas","minimal"],
  ["16","Amethyst","creative"],["17","Olive","classic"],["18","Ruby","creative"],["19","Blueprint","modern"],["20","Graphite","executive"],
  ["21","Mint","minimal"],["22","Copper","classic"],["23","Indigo","executive"],["24","Rosewood","creative"],["25","Forest","classic"],
  ["26","Metro","modern"],["27","Saffron","creative"],["28","Glacier","minimal"],["29","Orchid","creative"],["30","Deep Teal","executive"]
];

function renderTemplates() {
  const query = $("templateSearch").value.toLowerCase();
  const category = $("categoryFilter").value;
  const grid = $("templateGrid");
  grid.innerHTML = "";
  templates.filter(t => (category === "all" || t[2] === category) && (`${t[0]} ${t[1]}`.toLowerCase().includes(query)))
    .forEach(t => {
      const n = Number(t[0]);
      const card = document.createElement("button");
      card.className = `template-card ${selectedTemplate === n ? "active" : ""}`;
      card.type = "button";
      card.innerHTML = `<div class="mini-paper" style="--mini:${getComputedStyle(document.documentElement).getPropertyValue("--accent") || "#7893e8"}"><div class="mini-side"></div><div class="mini-main"><i></i><i></i><i></i><i></i></div></div><span>${t[0]} · ${t[1]}</span>`;
      card.addEventListener("click", () => selectTemplate(n));
      grid.appendChild(card);
    });
}
function selectTemplate(n) {
  selectedTemplate = n;
  $("resumePreview").className = `resume theme-${n}`;
  $("selectionNote").textContent = `Template ${String(n).padStart(2,"0")} — ${templates[n-1][1]} selected`;
  renderTemplates();
}
function updatePreview() {
  const value = id => $(id).value.trim();
  $("pName").textContent = value("name") || "Your Name";
  $("pTitle").textContent = value("jobTitle") || "Your Professional Title";
  const contact = [value("email"),value("phone"),value("location")].filter(Boolean);
  $("pContact").textContent = contact.join("  ·  ") || "Email  ·  Phone  ·  Location";
  $("pWebsite").textContent = value("website");
  $("pSummary").textContent = value("summary") || "Your professional summary will appear here. Add a short introduction that highlights your strengths and career goals.";
  $("pExperience").textContent = value("experience") || "Your work experience will appear here.";
  $("pEducation").textContent = value("education") || "Your education will appear here.";
  $("pExtras").textContent = value("extras") || "Add languages and certifications here.";
  const skills = value("skills").split(",").map(s=>s.trim()).filter(Boolean);
  $("pSkills").innerHTML = "";
  (skills.length ? skills : ["Your skills"]).forEach(skill => {
    const span = document.createElement("span"); span.textContent = skill; $("pSkills").appendChild(span);
  });
}
fields.forEach(id => $(id).addEventListener("input", updatePreview));
$("photoInput").addEventListener("change", e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { alert("Please choose an image file."); return; }
  const reader = new FileReader();
  reader.onload = () => {
    photoData = reader.result;
    $("photoPreview").innerHTML = `<img src="${photoData}" alt="Selected profile photo">`;
    $("pPhoto").src = photoData;
    $("pPhoto").hidden = false;
  };
  reader.readAsDataURL(file);
});
$("templateSearch").addEventListener("input", renderTemplates);
$("categoryFilter").addEventListener("change", renderTemplates);
function downloadPDF() { window.print(); }
$("downloadBtn").addEventListener("click", downloadPDF);
$("downloadTop").addEventListener("click", () => { $("preview").scrollIntoView({behavior:"smooth"}); setTimeout(downloadPDF,450); });
$("mobileToggle").addEventListener("click", () => $("topNav").classList.toggle("open"));
$("topNav").querySelectorAll("a").forEach(a => a.addEventListener("click", () => $("topNav").classList.remove("open")));
renderTemplates();
updatePreview();
