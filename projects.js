const projectSlugs = [
  "noma", "forma", "sreda", "luno", "kanso", "pollen", "northstar", "auro", "kontur", "moya",
  "takt", "terra", "aster", "smena", "vetra", "oko", "brisa", "punkt", "runa", "vdokh",
];

const projectCovers = {
  noma: "noma", forma: "forma", sreda: "sreda", luno: "luno", kanso: "kanso",
  pollen: "pollen", northstar: "northstar", auro: "auro", kontur: "kontur", moya: "moya",
  takt: "park-detail", terra: "terra", aster: "aster", smena: "smena", vetra: "vetra",
  oko: "oko", brisa: "brisa", punkt: "punkt", runa: "runa", vdokh: "vdokh",
};
const featuredProjects = new Set(["aster", "auro", "takt", "kanso", "pollen", "vetra", "northstar", "smena"]);

document.querySelectorAll(".portfolio-card").forEach((card, index) => {
  const title = card.querySelector("h2").textContent;
  card.dataset.projectSlug = projectSlugs[index];
  if (featuredProjects.has(projectSlugs[index])) {
    const badge = document.createElement("span");
    badge.className = "portfolio-featured-badge";
    badge.textContent = "Флагманский сайт";
    card.querySelector(".portfolio-visual").append(badge);
  }
  const visual = card.querySelector(".portfolio-visual");
  const cover = document.createElement("img");
  cover.className = "portfolio-photo";
  cover.src = `assets/${projectCovers[projectSlugs[index]]}.jpg`;
  cover.alt = "";
  cover.loading = "lazy";
  visual.prepend(cover);

  const link = document.createElement("a");
  link.className = "portfolio-card-link";
  link.href = `project.html?site=${projectSlugs[index]}`;
  link.setAttribute("aria-label", `Открыть сайт проекта «${title}»`);
  card.prepend(link);
});
