const projectSlugs = [
  "aster", "takt", "kanso", "auro", "pollen", "vetra", "northstar", "smena", "noma", "forma",
  "sreda", "luno", "kontur", "moya", "terra", "oko", "brisa", "punkt", "runa", "vdokh",
];

const projectCovers = {
  noma: "noma", forma: "forma", sreda: "sreda", luno: "luno", kanso: "kanso",
  pollen: "pollen", northstar: "northstar", auro: "auro", kontur: "kontur", moya: "moya",
  takt: "park-detail", terra: "terra", aster: "aster", smena: "smena", vetra: "vetra",
  oko: "oko", brisa: "brisa", punkt: "punkt", runa: "runa", vdokh: "vdokh",
};
const featuredProjects = new Set(["aster", "auro", "takt", "kanso", "pollen", "vetra", "northstar", "smena"]);

const projectCards = [...document.querySelectorAll(".portfolio-card")];
let projectIndex = 0;

projectCards.forEach((card, index) => {
  const title = card.querySelector("h2").textContent;
  const externalUrl = card.dataset.projectUrl;
  const slug = externalUrl ? null : projectSlugs[projectIndex++];
  const tileIndex = card.querySelector(".tile-index");
  if (tileIndex) tileIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${projectCards.length}`;

  if (slug) card.dataset.projectSlug = slug;
  if (externalUrl || featuredProjects.has(slug)) {
    const badge = document.createElement("span");
    badge.className = "portfolio-featured-badge";
    badge.textContent = externalUrl ? "Готовый сайт" : "Флагманский сайт";
    card.querySelector(".portfolio-visual").append(badge);
  }
  const visual = card.querySelector(".portfolio-visual");
  const coverName = card.dataset.projectCover || (slug && projectCovers[slug]);
  if (coverName) {
    const cover = document.createElement("img");
    cover.className = "portfolio-photo";
    cover.src = `assets/${coverName}.jpg`;
    cover.alt = "";
    cover.loading = "lazy";
    visual.prepend(cover);
  }

  const link = document.createElement("a");
  link.className = "portfolio-card-link";
  link.href = externalUrl || `project.html?site=${slug}`;
  link.setAttribute("aria-label", `Открыть сайт проекта «${title}»${externalUrl ? " в новой вкладке" : ""}`);
  if (externalUrl) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  card.prepend(link);
});
