
const projects = [
    {
        name: "Kişisel Portfolyo",
        category: "Web",
        description: "Kişisel bilgilerimi ve yazılım çalışmalarımı tanıttığım web sitesi.",
        icon: "💻",
        color: "purple",
        url: "https://alihan1mudayetoglu-web.github.io/alihan.com/",
        status: "Yayında"
    },
    {
        name: "YazıHız",
        category: "Araçlar",
        description: "Klavye hızını ölçebileceğin, rekorlarını takip edebileceğin ve mini oyunlar oynayabileceğin platform.",
        icon: "⌨️",
        color: "green",
        url: "",
        status: "Bağlantı bekleniyor"
    },
    {
        name: "SiberAjan",
        category: "Diğer",
        description: "Siber güvenlik görevleri, şifre güvenliği ve oltalama farkındalığı üzerine interaktif eğitim.",
        icon: "🛡️",
        color: "green",
        url: "",
        status: "Bağlantı bekleniyor"
    }
];

const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const projectCount = document.getElementById("projectCount");

let selectedCategory = "Tümü";

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function renderProjects() {
    const searchText = searchInput.value.toLocaleLowerCase("tr-TR");

    const filteredProjects = projects.filter(project => {
        const matchesCategory =
            selectedCategory === "Tümü" ||
            project.category === selectedCategory;

        const matchesSearch =
            project.name.toLocaleLowerCase("tr-TR").includes(searchText) ||
            project.description.toLocaleLowerCase("tr-TR").includes(searchText);

        return matchesCategory && matchesSearch;
    });

    projectCount.textContent =
        `${filteredProjects.length.toString().padStart(2, "0")} PROJECTS`;

    projectsGrid.innerHTML = filteredProjects.map(project => `
        <article class="project-card">
            <div class="project-image ${escapeHTML(project.color)}">
                <span>${escapeHTML(project.icon)}</span>
            </div>

            <div class="project-info">
                <span class="project-category">
                    ${escapeHTML(project.category)}
                </span>

                <h3>${escapeHTML(project.name)}</h3>

                <p>${escapeHTML(project.description)}</p>

                <div class="project-bottom">
                    <span class="project-status">
                        ${escapeHTML(project.status)}
                    </span>

                    ${
                        project.url
                        ? `<a class="project-link" href="${escapeHTML(project.url)}">
                            Siteyi İncele ↗
                           </a>`
                        : `<span class="project-link disabled">
                            Bağlantı bekleniyor
                           </span>`
                    }
                </div>
            </div>
        </article>
    `).join("");

    emptyMessage.style.display =
        filteredProjects.length === 0 ? "block" : "none";
}

searchInput.addEventListener("input", renderProjects);

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active")?.classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        renderProjects();
    });
});

// Mobil menü
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

renderProjects();
