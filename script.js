
/* ==================================
   MY IDEAS - PROJECT DATABASE
================================== */

const projects = [

    {
        name: "Alihan Portfolio",
        category: "Web",
        description: "Kişisel bilgilerimi, yazılım çalışmalarımı ve projelerimi tanıttığım kişisel web sitem.",
        icon: "💻",
        color: "purple",
        url: "https://alihan1mudayetoglu-web.github.io/alihan.com/",
        status: "Yayında"
    },

    {
        name: "YazıHız",
        category: "Araçlar",
        description: "Klavye hızını ölçebileceğin, WPM rekorlarını takip edebileceğin ve mini oyunlar oynayabileceğin platform.",
        icon: "⌨️",
        color: "green",
        url: "",
        status: "Bağlantı bekleniyor"
    },

    {
        name: "SiberAjan",
        category: "Araçlar",
        description: "Siber güvenlik ve teknoloji üzerine geliştirdiğim dijital projem.",
        icon: "🛡️",
        color: "blue",
        url: "",
        status: "Bağlantı bekleniyor"
    },

    {
        name: "GameHub",
        category: "Oyun",
        description: "Farklı tarayıcı oyunlarını bir araya getiren oyun platformum.",
        icon: "🎮",
        color: "orange",
        url: "",
        status: "Yakında"
    }

];


/* ELEMENTS */

const grid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const projectCount = document.getElementById("projectCount");

let selectedCategory = "Tümü";


/* PROJECT DISPLAY */

function renderProjects() {

    const search = searchInput.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const filteredProjects = projects.filter(project => {

        const text = (
            project.name + " " +
            project.description + " " +
            project.category
        ).toLocaleLowerCase("tr-TR");

        const matchesSearch = text.includes(search);

        const matchesCategory =
            selectedCategory === "Tümü" ||
            project.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    grid.innerHTML = "";

    projectCount.textContent =
        String(filteredProjects.length).padStart(2, "0") +
        " PROJECTS";

    emptyMessage.style.display =
        filteredProjects.length === 0 ? "block" : "none";


    filteredProjects.forEach((project, index) => {

        const card = document.createElement("article");

        card.className = "project-card";
        card.style.animationDelay = `${index * 0.08}s`;

        const gradients = {
            purple: "linear-gradient(135deg,#30204d,#17152b)",
            blue: "linear-gradient(135deg,#153a55,#121b31)",
            green: "linear-gradient(135deg,#12443d,#152a2b)",
            orange: "linear-gradient(135deg,#50331d,#302020)"
        };

        const background =
            gradients[project.color] || gradients.purple;

        const action = project.url
            ? `<a class="project-link" href="${escapeHTML(project.url)}">Siteyi İncele ↗</a>`
            : `<span class="project-status">Bağlantı bekleniyor</span>`;

        card.innerHTML = `

            <div class="project-image" style="background:${background}">
                <span class="placeholder-icon">
                    ${escapeHTML(project.icon)}
                </span>
            </div>

            <div class="project-info">

                <span class="project-category">
                    ${escapeHTML(project.category)}
                </span>

                <h3>${escapeHTML(project.name)}</h3>

                <p>${escapeHTML(project.description)}</p>

                <div class="project-bottom">

                    <span class="project-status">
                        ● ${escapeHTML(project.status)}
                    </span>

                    ${action}

                </div>

            </div>

        `;

        grid.appendChild(card);

    });

}


/* HTML SECURITY */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}


/* SEARCH */

searchInput.addEventListener("input", renderProjects);


/* CATEGORY FILTER */

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        renderProjects();

    });

});


/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* START */

renderProjects();
