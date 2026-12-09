const FALLBACK_PROJECTS = [
  {
    name: "VendoraShop",
    desc: "Multi-merchant virtual shophouse marketplace featuring Escrow payments, Leaflet courier route tracking, real-time Chat & Forum, plus Seller & Admin consoles.",
    image: "vendorashop.png",
    category: "fullstack",
    tech: ["HTML5", "CSS3", "Vanilla JS", "Go Fiber", "MongoDB"],
    links: { view: "https://www.vendorashop.my.id", vercel: "https://vendora-frontend-nu.vercel.app", code: "https://github.com/nab1elss/VendoraShop" }
  },
  {
    name: "EyewearShop (Berkah Lens)",
    desc: "Modern eyewear e-commerce web app with React + Vite + Tailwind CSS storefront, persistent cart, JWT accounts, and a Node.js + Express REST API admin panel.",
    image: "eyewearshop.png",
    category: "fullstack",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
    links: { view: "https://eyewear-shop-puce.vercel.app", code: "https://github.com/nab1elss/EyewearShop" }
  },
  {
    name: "MeowPlace",
    desc: "Pet supplies e-commerce storefront for cats, dogs, birds, and fish built with TypeScript OOP architecture (Factory, Observer, Repository patterns) and custom scroll animations.",
    image: "meowplace.png",
    category: "frontend",
    tech: ["TypeScript", "OOP", "HTML5", "CSS3", "esbuild"],
    links: { view: "https://meowplace.vercel.app", code: "https://github.com/nab1elss/MeowPlace" }
  },
  {
    name: "SetegukRasa",
    desc: "Coffee, tea, and matcha taste discovery web app featuring an interactive 28-profile taste matcher, origin explorer, and step-by-step home brewing guides.",
    image: "setegukrasa.png",
    category: "frontend",
    tech: ["HTML5", "CSS3", "JavaScript", "UI Design"],
    links: { view: "https://seteguk-rasa.vercel.app", code: "https://github.com/nab1elss/SetegukRasa" }
  },
  {
    name: "KickCulture",
    desc: "Responsive sneaker e-commerce storefront built in pure HTML5, CSS3 & Vanilla ES6+ with dynamic colorway hero slider, bento categories, persistent cart & flash sale timer.",
    image: "kickculture.png",
    category: "frontend",
    tech: ["HTML5", "CSS3", "Vanilla JS", "LocalStorage"],
    links: { view: "https://kickculture-sigma.vercel.app", code: "https://github.com/nab1elss/KickCulture" }
  },
  {
    name: "InaGo",
    desc: "Central Java tourism & culinary information portal covering Banyumas, Cilacap, Kebumen, and Purbalingga, built with Spring Boot 3.2.5, Thymeleaf & H2 Database.",
    image: "inago.png",
    category: "fullstack",
    tech: ["Java 17", "Spring Boot", "Thymeleaf", "H2 DB", "JS"],
    links: { view: "https://inago.vercel.app", code: "https://github.com/nab1elss/InaGo" }
  },
  {
    name: "FoodCount",
    desc: "MSME breakfast operational management platform featuring a fast POS cashier UI, real-time daily stock allocation, and profit analytics with Chart.js & Golang.",
    image: "foodcount.svg",
    category: "fullstack",
    tech: ["Tailwind CSS", "Chart.js", "Croot.js", "Golang", "MongoDB"],
    links: { view: "", code: "https://github.com/nab1elss/FoodCountWeb-" }
  }
];

let projectsCache = [];
const srtop = typeof ScrollReveal !== "undefined"
  ? ScrollReveal({
      origin: "top",
      distance: "60px",
      duration: 900,
      reset: true,
      mobile: true
    })
  : null;

$(document).ready(function () {
  $("#menu").click(function () {
    $(this).toggleClass("fa-times");
    $(".navbar").toggleClass("nav-toggle");
  });

  $(window).on("scroll load", function () {
    $("#menu").removeClass("fa-times");
    $(".navbar").removeClass("nav-toggle");

    if (window.scrollY > 60) {
      document.querySelector("#scroll-top").classList.add("active");
    } else {
      document.querySelector("#scroll-top").classList.remove("active");
    }
  });
});

async function getProjects() {
  try {
    const res = await fetch("./projects.json");
    if (!res.ok) throw new Error("Fetch failed");
    return await res.json();
  } catch (_) {
    return FALLBACK_PROJECTS;
  }
}

function renderProjects(projects, filter = "all") {
  const grid = document.getElementById("allProjectsGrid");
  const list = filter === "all" ? projects : projects.filter(p => p.category === filter);

  grid.innerHTML = list
    .map(project => {
      const hasLive = project.links.view && project.links.view.trim() !== "";
      const tagsHTML = (project.tech || []).map(t => `<span>${t}</span>`).join("");

      return `
      <div class="box">
        <div class="box-thumb">
          <img draggable="false" src="../assets/images/projects/${project.image}" alt="${project.name}" loading="lazy" />
          <span class="box-badge">${project.category}</span>
        </div>
        <div class="content">
          <h3>${project.name}</h3>
          <p>${project.desc}</p>
          <div class="tech-tags">${tagsHTML}</div>
          <div class="btns">
            ${
              hasLive
                ? `<a href="${project.links.view}" class="btn btn-live" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Live Demo</a>`
                : ""
            }
            <a href="${project.links.code}" class="btn btn-code" target="_blank" rel="noopener"><i class="fab fa-github"></i> Source Code</a>
          </div>
        </div>
      </div>`;
    })
    .join("");

  if (srtop) {
    srtop.reveal(".work .box", { interval: 140 });
  }
}

document.getElementById("filters").addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  this.querySelectorAll("button").forEach(b => b.classList.remove("is-checked"));
  btn.classList.add("is-checked");
  renderProjects(projectsCache, btn.getAttribute("data-filter"));
});

getProjects().then(data => {
  projectsCache = data;
  renderProjects(projectsCache);
});
