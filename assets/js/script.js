const FALLBACK_SKILLS = [
  { name: "HTML5", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "ReactJS", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind CSS", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Vite", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
  { name: "Sass / SCSS", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
  { name: "Node.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "Java", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Spring Boot", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  { name: "Golang", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
  { name: "PHP", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Python", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "MongoDB", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MySQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Git", category: "Tools", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", category: "Tools", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Vercel", category: "Tools", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" }
];

const FALLBACK_PROJECTS = [
  {
    name: "VendoraShop",
    desc: "Multi-merchant virtual shophouse marketplace featuring Escrow payments, Leaflet courier route tracking, real-time Chat & Forum, plus Seller & Admin consoles.",
    image: "vendorashop.png",
    gallery: ["vendorashop.png", "vendorashop-2.png"],
    category: "fullstack",
    tech: ["HTML5", "CSS3", "Vanilla JS", "Go Fiber", "MongoDB"],
    links: { view: "https://www.vendorashop.my.id", vercel: "https://vendora-frontend-nu.vercel.app", code: "https://github.com/nab1elss/VendoraShop" }
  },
  {
    name: "EyewearShop (Berkah Lens)",
    desc: "Modern eyewear e-commerce web app with React + Vite + Tailwind CSS storefront, persistent cart, JWT accounts, and a Node.js + Express REST API admin panel.",
    image: "eyewearshop.png",
    gallery: ["eyewearshop.png", "eyewearshop-2.png"],
    category: "fullstack",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
    links: { view: "https://eyewear-shop-puce.vercel.app", code: "https://github.com/nab1elss/EyewearShop" }
  },
  {
    name: "MeowPlace",
    desc: "Pet supplies e-commerce storefront for cats, dogs, birds, and fish built with TypeScript OOP architecture (Factory, Observer, Repository patterns) and custom scroll animations.",
    image: "meowplace.png",
    gallery: ["meowplace.png", "meowplace-2.png"],
    category: "frontend",
    tech: ["TypeScript", "OOP", "HTML5", "CSS3", "esbuild"],
    links: { view: "https://meowplace.vercel.app", code: "https://github.com/nab1elss/MeowPlace" }
  },
  {
    name: "SetegukRasa",
    desc: "Coffee, tea, and matcha taste discovery web app featuring an interactive 28-profile taste matcher, origin explorer, and step-by-step home brewing guides.",
    image: "setegukrasa.png",
    gallery: ["setegukrasa.png", "setegukrasa-2.png"],
    category: "frontend",
    tech: ["HTML5", "CSS3", "JavaScript", "UI Design"],
    links: { view: "https://seteguk-rasa.vercel.app", code: "https://github.com/nab1elss/SetegukRasa" }
  },
  {
    name: "KickCulture",
    desc: "Responsive sneaker e-commerce storefront built in pure HTML5, CSS3 & Vanilla ES6+ with dynamic colorway hero slider, bento categories, persistent cart & flash sale timer.",
    image: "kickculture.png",
    gallery: ["kickculture.png", "kickculture-2.png"],
    category: "frontend",
    tech: ["HTML5", "CSS3", "Vanilla JS", "LocalStorage"],
    links: { view: "https://kickculture-sigma.vercel.app", code: "https://github.com/nab1elss/KickCulture" }
  },
  {
    name: "InaGo",
    desc: "Central Java tourism & culinary information portal covering Banyumas, Cilacap, Kebumen, and Purbalingga, built with Spring Boot 3.2.5, Thymeleaf & H2 Database.",
    image: "inago.png",
    gallery: ["inago.png", "inago-2.png"],
    category: "fullstack",
    tech: ["Java 17", "Spring Boot", "Thymeleaf", "H2 DB", "JS"],
    links: { view: "https://inago.vercel.app", code: "https://github.com/nab1elss/InaGo" }
  },
  {
    name: "FoodCount",
    desc: "MSME breakfast operational management platform featuring a fast POS cashier UI, real-time daily stock allocation, and profit analytics with Chart.js & Golang.",
    image: "foodcount.svg",
    gallery: ["foodcount.svg"],
    category: "fullstack",
    tech: ["Tailwind CSS", "Chart.js", "Croot.js", "Golang", "MongoDB"],
    links: { view: "", code: "https://github.com/nab1elss/FoodCountWeb-" }
  }
];

let allSkills = [];
let allProjects = [];

// ScrollReveal configuration (same scroll animation on desktop & mobile!)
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

    $("section").each(function () {
      const height = $(this).outerHeight();
      const offset = $(this).offset().top - 180;
      const top = $(window).scrollTop();
      const id = $(this).attr("id");

      if (id && top >= offset && top < offset + height) {
        $(".navbar ul li a").removeClass("active");
        $(".navbar").find(`[href="#${id}"]`).addClass("active");
      }
    });
  });

  // Smooth scrolling for in-page anchors
  $('a[href^="#"]').on("click", function (e) {
    const target = $(this).attr("href");
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $("html, body").animate(
        { scrollTop: $(target).offset().top - 60 },
        500,
        "swing"
      );
    }
  });

  // Contact form interactive feedback
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const name = this.name.value.trim();
    const status = document.getElementById("form-status");
    status.textContent = `Thanks, ${name || "friend"}! Your message has been recorded — feel free to connect via github.com/nab1elss.`;
    this.reset();
  });
});

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    document.title = "Portfolio | Nabil (@nab1elss)";
    $("#favicon").attr("href", "./assets/images/favicon.png");
  } else {
    document.title = "Come Back To Nabil's Portfolio";
    $("#favicon").attr("href", "./assets/images/favhand.png");
  }
});

// Typed.js
if (typeof Typed !== "undefined") {
  new Typed(".typing-text", {
    strings: [
      "frontend interfaces",
      "full-stack web apps",
      "React & TypeScript UIs",
      "Go & Spring Boot APIs",
      "modern e-commerce"
    ],
    loop: true,
    typeSpeed: 55,
    backSpeed: 28,
    backDelay: 900
  });
}

async function fetchData(type = "skills") {
  try {
    const url = type === "skills" ? "./skills.json" : "./projects/projects.json";
    const response = await fetch(url);
    if (!response.ok) throw new Error("Fetch failed");
    return await response.json();
  } catch (_) {
    return type === "skills" ? FALLBACK_SKILLS : FALLBACK_PROJECTS;
  }
}

function showSkills(skills, filter = "all") {
  const skillsContainer = document.getElementById("skillsContainer");
  const filtered = filter === "all" ? skills : skills.filter(s => s.category === filter);

  skillsContainer.innerHTML = filtered
    .map(
      skill => `
      <div class="bar">
        <div class="info">
          <img src="${skill.icon}" alt="${skill.name}" loading="lazy" />
          <span>${skill.name}</span>
          <small>${skill.category || ""}</small>
        </div>
      </div>`
    )
    .join("");

  if (srtop) {
    srtop.reveal(".skills .container .bar", { interval: 70 });
  }
}

function showProjects(projects, filter = "all") {
  const projectsContainer = document.getElementById("projectsContainer");
  const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);

  projectsContainer.innerHTML = filtered
    .map((project, idx) => {
      const hasLive = project.links.view && project.links.view.trim() !== "";
      const tagsHTML = (project.tech || [])
        .map(t => `<span>${t}</span>`)
        .join("");

      return `
      <div class="box" data-category="${project.category}">
        <div class="box-thumb">
          <img draggable="false" src="./assets/images/projects/${project.image}" alt="${project.name} preview" loading="lazy" />
          <span class="box-badge">${project.category}</span>
          <button type="button" class="preview-trigger" data-project-name="${project.name}">
            <i class="fas fa-images"></i> Preview
          </button>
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

function openPreviewModal(projectName) {
  const project = allProjects.find(p => p.name === projectName);
  if (!project) return;

  document.getElementById("previewTitle").textContent = project.name;
  const linksEl = document.getElementById("previewLinks");
  linksEl.innerHTML = `
    ${project.links.view ? `<a href="${project.links.view}" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Live Site</a>` : ""}
    ${project.links.vercel ? `<a href="${project.links.vercel}" target="_blank" rel="noopener"><i class="fas fa-rocket"></i> Vercel</a>` : ""}
    <a href="${project.links.code}" class="code" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>
  `;

  const images = project.gallery && project.gallery.length ? project.gallery : [project.image];
  document.getElementById("previewGallery").innerHTML = images
    .map(img => `<img src="./assets/images/projects/${img}" alt="${project.name} screenshot" />`)
    .join("");

  const modal = document.getElementById("previewModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closePreviewModal() {
  const modal = document.getElementById("previewModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", function (e) {
  const trigger = e.target.closest(".preview-trigger");
  if (trigger) {
    openPreviewModal(trigger.getAttribute("data-project-name"));
  }
});

document.getElementById("previewClose")?.addEventListener("click", closePreviewModal);
document.getElementById("previewBackdrop")?.addEventListener("click", closePreviewModal);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closePreviewModal();
});

// Filter buttons for skills & projects
document.getElementById("skillFilters")?.addEventListener("click", function (e) {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  this.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  showSkills(allSkills, btn.getAttribute("data-skill-filter"));
});

document.getElementById("homeProjectFilters")?.addEventListener("click", function (e) {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  this.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  showProjects(allProjects, btn.getAttribute("data-proj-filter"));
});

fetchData("skills").then(data => {
  allSkills = data;
  showSkills(allSkills);
});

fetchData("projects").then(data => {
  allProjects = data;
  showProjects(allProjects);
});

// Tilt effect on hero & about portraits
if (typeof VanillaTilt !== "undefined") {
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 12,
    speed: 400
  });
}

// ScrollReveal animations (same scroll behavior on desktop and mobile)
if (srtop) {
  srtop.reveal(".home .hero-pill", { delay: 100 });
  srtop.reveal(".home .content h2", { delay: 150 });
  srtop.reveal(".home .content .typing-line", { delay: 200 });
  srtop.reveal(".home .content .hero-sub", { delay: 250 });
  srtop.reveal(".home .hero-actions", { delay: 300 });
  srtop.reveal(".home .hero-metrics", { delay: 350 });
  srtop.reveal(".home .socials", { delay: 400 });
  srtop.reveal(".home .image", { delay: 300 });

  srtop.reveal(".about .image", { delay: 150 });
  srtop.reveal(".about .content h3", { delay: 200 });
  srtop.reveal(".about .content .tag", { delay: 150 });
  srtop.reveal(".about .content p", { delay: 220 });
  srtop.reveal(".about .content .box-container", { delay: 260 });
  srtop.reveal(".about .content .resumebtn", { delay: 300 });

  srtop.reveal(".skills .container", { delay: 200 });
  srtop.reveal(".experience .timeline", { delay: 200 });
  srtop.reveal(".experience .timeline .container", { interval: 220 });
  srtop.reveal(".contact .container", { delay: 200 });
}
