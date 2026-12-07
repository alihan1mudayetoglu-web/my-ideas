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
        description: "Siber güvenlik görevleri, şifre güvenliği ve oltalama farkındalığı üzerine interaktif eğitim platformu.",
        icon: "🛡️",
        color: "blue",
        url: "https://alihan1mudayetoglu-web.github.io/siber-ajan/",
        status: "Yayında"
    },
    {
        title: "PLAYZONE",
        category: "Oyun",
        description: "Birbirinden eğlenceli oyunları tek bir platformda keşfet ve oyna.",
        icon: "🎮",
        color: "purple",
        url: "https://alihan1mudayetoglu-web.github.io/PLAYZONE/",
        status: "Yayında"
    },
    {
        title: "Futbol Oyunu",
        category: "Oyun",
        description: "Kendi geliştirdiğim detaylı bir futbol oyunu.",
        icon: "⚽",
        color: "blue",
        url: "https://alihan1mudayetoglu-web.github.io/futbol/",
        status: "Yayında"
    },
    {
        title: "Vice City",
        category: "Oyun",
        description: "GTA tarzından ilham alarak geliştirdiğim açık dünya oyunu.",
        icon: "🕹️",
        color: "green",
        url: "https://alihan1mudayetoglu-web.github.io/vice-city/",
        status: "Yayında"
    },
    {
        title: "Rage Arena",
        category: "Oyun",
        description: "Mortal Kombat ve Tekken tarzından ilham alan, kendi geliştirdiğim dövüş oyunu.",
        icon: "👊",
        color: "blue",
        url: "https://alihan1mudayetoglu-web.github.io/rage-arena/",
        status: "Yayında"
    },
    const projects = [
    {
        title: "Kızıl Gölge",
        category: "Oyun",
        description: "Kendi yaptığım küçük bir dövüş oyununun 2. versiyonu.",
        description: "Yakında Düzeltilecek",
        icon: "🥷",
        color: "purple",
        url: "https://alihan1mudayetoglu-web.github.io/kizil-golge/",
        status: "Yayında"
    }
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
    })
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
                <span class="placeholder-icon">${icon}</span>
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

    // PROJE SAYISI

    if (projectCount) {
        projectCount.textContent =
            `${String(filteredProjects.length).padStart(2, "0")} PROJECTS`;
    }

    // SONUÇ BULUNAMADI MESAJI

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

        // CSS ile aynı sınıf: open
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menüyü kapat" : "Menüyü aç"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Menü bağlantısına tıklanınca menüyü kapat

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Menüyü aç");

            menuToggle.textContent = "☰";

        });

    });

}

// ==========================================
// SAYFA AÇILDIĞINDA
// ==========================================

renderProjects();

console.log("MY IDEAS başarıyla yüklendi!");
console.log("Toplam proje:", projects.length);
