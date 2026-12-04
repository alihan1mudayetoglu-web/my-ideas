
// ==========================================
// MY IDEAS - PROJECTS
// ==========================================

const projects = [
    {
        title: "Kişisel Portfolyo",
        category: "Web",
        description: "Kendimi, yazılım çalışmalarımı ve projelerimi tanıttığım kişisel web sitem.",
        icon: "💻",
        color: "purple",
        url: "https://alihan1mudayetoglu-web.github.io/alihan.com/",
        status: "Yayında"
    },
    {
        title: "YazıHız",
        category: "Araçlar",
        description: "Klavye hızını ölçebileceğin, rekorlarını takip edebileceğin ve mini oyunlar oynayabileceğin platform.",
        icon: "⌨️",
        color: "green",
        url: "https://alihan1mudayetoglu-web.github.io/yazihiz/",
        status: "Yayında"
    },
    {
        title: "SiberAjan",
        category: "Diğer",
        description: "Siber güvenlik görevleri, şifre güvenliği ve oltalama farkındalığı üzerine interaktif eğitim.",
        icon: "🛡️",
        color: "blue",
        url: "https://alihan1mudayetoglu-web.github.io/siber-ajan/",
        status: "Yayında"
    }
    {
    title: "PLAYZONE",
    category: "Oyun",
    description: "Birbirinden eğlenceli oyunları tek bir platformda keşfet ve oyna.",
    icon: "🎮",
    color: "purple",
    url: "https://alihan1mudayetoglu-web.github.io/PLAYZONE/",
    status: "Yayında"
    },
];

// ==========================================
// HTML ELEMENTLERİ
// ==========================================

const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const projectCount = document.getElementById("projectCount");

let selectedCategory = "Tümü";

// ==========================================
// HTML GÜVENLİK
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

// ==========================================
// PROJELERİ GÖSTER
// ==========================================

function renderProjects() {
    if (!projectsGrid) return;

    const searchText = searchInput
        ? searchInput.value.toLocaleLowerCase("tr-TR").trim()
        : "";

    const filteredProjects = projects.filter(project => {
        const matchesCategory =
            selectedCategory === "Tümü" ||
            project.category === selectedCategory;

        const searchableText = (
            project.title + " " +
            project.description + " " +
            project.category
        ).toLocaleLowerCase("tr-TR");

        const matchesSearch = searchableText.includes(searchText);

        return matchesCategory && matchesSearch;
    });

    projectsGrid.innerHTML = "";

    filteredProjects.forEach(project => {
        const card = document.createElement("article");

        card.className = "project-card";

        const title = escapeHTML(project.title);
        const category = escapeHTML(project.category);
        const description = escapeHTML(project.description);
        const icon = escapeHTML(project.icon);
        const color = escapeHTML(project.color);
        const status = escapeHTML(project.status);

        const hasLink = Boolean(project.url);

        card.innerHTML = `
            <div class="project-image ${color}">
                <span>${icon}</span>
            </div>

            <div class="project-info">
                <span class="project-category">${category}</span>

                <h3>${title}</h3>

                <p>${description}</p>

                <div class="project-bottom">
                    <span class="project-status">${status}</span>

                    ${
                        hasLink
                            ? `<a href="${escapeHTML(project.url)}"
                                 class="project-link"
                                 target="_blank"
                                 rel="noopener noreferrer">
                                 Siteyi İncele ↗
                               </a>`
                            : `<span class="project-link">Yakında</span>`
                    }
                </div>
            </div>
        `;

        projectsGrid.appendChild(card);
    });

    // Proje sayısını güncelle
    if (projectCount) {
        projectCount.textContent =
            `${String(filteredProjects.length).padStart(2, "0")} PROJECTS`;
    }

    // Sonuç bulunamadığında mesajı göster
    if (emptyMessage) {
        emptyMessage.style.display =
            filteredProjects.length === 0 ? "block" : "none";
    }
}

// ==========================================
// ARAMA
// ==========================================

if (searchInput) {
    searchInput.addEventListener("input", renderProjects);
}

// ==========================================
// KATEGORİ FİLTRELERİ
// ==========================================

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category || "Tümü";

        renderProjects();
    });
});

// ==========================================
// MOBİL MENÜ
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// ==========================================
// SAYFA AÇILDIĞINDA
// ==========================================

renderProjects();
