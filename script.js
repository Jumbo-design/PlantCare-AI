
// PlantCare AI - Navigation System

const pages = [
  { name: "Dashboard", file: "index.html", icon: "▦" },
  { name: "Plant Monitor", file: "plant.html", icon: "🌿" },
  { name: "Live Camera", file: "camera.html", icon: "📷" },
  { name: "AI Analysis", file: "analysis.html", icon: "✦" },
  { name: "Sensor Data", file: "sensors.html", icon: "◉" },
  { name: "History", file: "history.html", icon: "◷" }
];

const currentPage =
  location.pathname.split("/").pop() || "index.html";

// สร้าง Sidebar หากหน้านั้นยังไม่มี
function createSidebar() {
  if (document.querySelector(".sidebar")) return;

  const sidebar = document.createElement("aside");
  sidebar.className = "sidebar";

  sidebar.innerHTML = `
    <div class="brand">
      <span class="logo">🌱</span>
      <div>
        <h2>PlantCare AI</h2>
        <small>SMART PLANT SYSTEM</small>
      </div>
    </div>

    <p class="menu-label">MAIN MENU</p>

    <nav>
      ${pages.map(page => `
        <a href="${page.file}"
           class="${currentPage === page.file ? "active" : ""}">
          ${page.icon} ${page.name}
        </a>
      `).join("")}
    </nav>

    <div class="sidebar-bottom">
      <a href="settings.html">⚙ Settings</a>
      <p>PlantCare AI v1.0</p>
    </div>
  `;

  document.body.prepend(sidebar);
}

// ปรับลิงก์เมนูที่มีอยู่แล้ว
function updateNavigation() {
  const links = document.querySelectorAll(".sidebar nav a");

  links.forEach(link => {
    const page = pages.find(item =>
      link.textContent.includes(item.name)
    );

    if (page) {
      link.href = page.file;
      link.classList.toggle(
        "active",
        currentPage === page.file
      );
    }
  });

  const settings = document.querySelector(
    ".sidebar-bottom a"
  );

  if (settings) settings.href = "settings.html";
}

createSidebar();
updateNavigation();

/* PLANT CARE JOURNAL */

const saveCareBtn = document.getElementById("saveCareBtn");

if (saveCareBtn) {
  const careType = document.getElementById("careType");
  const careNote = document.getElementById("careNote");
  const careRecords = document.getElementById("careRecords");

  saveCareBtn.addEventListener("click", () => {
    const note = careNote.value.trim();

    if (!note) {
      alert("กรุณากรอกรายละเอียดการดูแล");
      return;
    }

    const record = document.createElement("div");
    record.className = "care-record";

    const heading = document.createElement("strong");
    heading.textContent = careType.value;

    const detail = document.createElement("p");
    detail.textContent = note;

    const date = document.createElement("small");
    date.textContent = new Date().toLocaleString("th-TH");

    record.append(heading, detail, date);

    if (careRecords.querySelector("p")) {
      careRecords.innerHTML = "";
    }

    careRecords.prepend(record);
    careNote.value = "";
  });
}

/* MOBILE NAVIGATION */

function setupMobileNavigation() {
  if (document.getElementById("mobileMenuBtn")) return;

  const menuButton = document.createElement("button");
  menuButton.id = "mobileMenuBtn";
  menuButton.innerHTML = "☰";
  menuButton.setAttribute("aria-label", "Open menu");

  const overlay = document.createElement("div");
  overlay.id = "mobileOverlay";

  document.body.append(menuButton, overlay);

  menuButton.addEventListener("click", () => {
    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    sidebar.classList.toggle("mobile-open");
    overlay.classList.toggle("show");

    menuButton.innerHTML =
      sidebar.classList.contains("mobile-open") ? "✕" : "☰";
  });

  overlay.addEventListener("click", closeMobileMenu);

  document.querySelectorAll(".sidebar nav a, .sidebar-bottom a")
    .forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

  function closeMobileMenu() {
    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    sidebar.classList.remove("mobile-open");
    overlay.classList.remove("show");
    menuButton.innerHTML = "☰";
  }
}

setupMobileNavigation();
