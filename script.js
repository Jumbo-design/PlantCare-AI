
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

/* PAGE TRANSITION LOADING */
const pageOverlay = document.createElement("div");

pageOverlay.className = "page-loading-overlay";
pageOverlay.innerHTML = `
    <div class="loading-spinner"></div>
    <p>กำลังเปิดหน้า PlantCare AI...</p>
`;

document.body.appendChild(pageOverlay);

document.querySelectorAll(".sidebar nav a").forEach(link => {
    link.addEventListener("click", event => {
        const target = link.href;

        if (!target || target === window.location.href) return;

        event.preventDefault();

        pageOverlay.classList.add("show");

        setTimeout(() => {
            window.location.href = target;
        }, 350);
    });
});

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



/* PLANTCARE AI - SENSOR HISTORY SYSTEM */

const HISTORY_KEY = "plantcare_sensor_history_v1";

// อ่านประวัติที่บันทึกไว้
function getSensorHistory() {
  try {
    return JSON.parse(
      localStorage.getItem(HISTORY_KEY) || "[]"
    );
  } catch (error) {
    console.error("Cannot read sensor history:", error);
    return [];
  }
}

// บันทึกข้อมูลเซนเซอร์
// เรียกใช้เมื่อได้รับค่าจากเซนเซอร์จริง
window.saveSensorHistory = function(data) {
  const soil = Number(data.soilMoisture);
  const temp = Number(data.temperature);
  const humidity = Number(data.airHumidity);

  const hasValidData =
    (data.soilMoisture !== null &&
     data.soilMoisture !== undefined &&
     data.soilMoisture !== "" &&
     Number.isFinite(soil)) ||
    (data.temperature !== null &&
     data.temperature !== undefined &&
     data.temperature !== "" &&
     Number.isFinite(temp)) ||
    (data.airHumidity !== null &&
     data.airHumidity !== undefined &&
     data.airHumidity !== "" &&
     Number.isFinite(humidity));

  if (!hasValidData) {
    console.warn("No valid sensor data to save.");
    return;
  }

  const records = getSensorHistory();

  records.unshift({
    id: Date.now(),
    date: new Date().toISOString(),
    soilMoisture:
      data.soilMoisture ?? null,
    temperature:
      data.temperature ?? null,
    airHumidity:
      data.airHumidity ?? null
  });

  // เก็บข้อมูลล่าสุดไม่เกิน 500 รายการ
  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(records.slice(0, 500))
    );
  } catch (error) {
    console.error("Cannot save sensor history:", error);
    alert("ไม่สามารถบันทึกประวัติได้");
    return;
  }

  renderSensorHistory();
};

// แสดงประวัติในหน้า History
function renderSensorHistory() {
  const table = document.getElementById("historyTable");

  if (!table) return;

  const records = getSensorHistory();

  table.innerHTML = "";

  if (records.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 5;
    cell.textContent = "No data recorded yet";

    row.appendChild(cell);
    table.appendChild(row);
    return;
  }

  records.forEach(record => {
    const row = document.createElement("tr");

    const date = new Date(record.date);
    const dateText = Number.isNaN(date.getTime())
      ? "-"
      : date.toLocaleString("th-TH");

    const values = [
      dateText,
      record.soilMoisture ?? "--",
      record.temperature ?? "--",
      record.airHumidity ?? "--",
      "Recorded"
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    table.appendChild(row);
  });
}

// โหลดประวัติเมื่อเปิดหน้าเว็บ
renderSensorHistory();

/* ===== PLANTCARE AI LANGUAGE SYSTEM ===== */

const LANGUAGE_KEY = "plantcare_language";

function applySettingsLanguage(language) {
  const isEnglish = language === "en";

  document.documentElement.lang = language;

  const title = document.querySelector(".page-header h1");
  const subtitle = document.querySelector(".page-header p");
  const sections = document.querySelectorAll("main.main > section.card");

  if (!title || !subtitle || sections.length < 4) return;

  title.textContent = isEnglish ? "Settings" : "Settings";
  subtitle.textContent = isEnglish
    ? "Configure and manage PlantCare AI"
    : "ตั้งค่าและจัดการระบบ PlantCare AI";

  const translations = isEnglish ? [
    {
      heading: "🌐 Language",
      description: "Choose your preferred language",
      label: "Display Language",
      button: "Save Language"
    },
    {
      heading: "🎨 Appearance",
      description: "Customize display settings",
      left: "Theme",
      right: "Light theme (Default)"
    },
    {
      heading: "🌱 Plant Profile",
      description: "Information about the monitored plant",
      left: "System",
      right: "PlantCare AI v1.0"
    },
    {
      heading: "💾 Data Management",
      description: "Manage system data",
      left: "Sensor History",
      right: "Stored in this browser"
    }
  ] : [
    {
      heading: "🌐 ภาษา",
      description: "เลือกภาษาที่ต้องการใช้งาน",
      label: "ภาษาที่แสดง",
      button: "บันทึกภาษา"
    },
    {
      heading: "🎨 รูปแบบการแสดงผล",
      description: "ตั้งค่ารูปแบบการแสดงผล",
      left: "ธีม",
      right: "ธีมสว่าง (ค่าเริ่มต้น)"
    },
    {
      heading: "🌱 ข้อมูลต้นไม้",
      description: "ข้อมูลต้นไม้ที่กำลังติดตาม",
      left: "ระบบ",
      right: "PlantCare AI v1.0"
    },
    {
      heading: "💾 การจัดการข้อมูล",
      description: "จัดการข้อมูลของระบบ",
      left: "ประวัติเซนเซอร์",
      right: "จัดเก็บในเบราว์เซอร์นี้"
    }
  ];

  sections.forEach((section, index) => {
    const item = translations[index];
    if (!item) return;

    section.querySelector("h2").textContent = item.heading;
    section.querySelector("p").textContent = item.description;

    if (index === 0) {
      section.querySelector("label").textContent = item.label;
      section.querySelector("button").textContent = item.button;
    } else {
      const spans = section.querySelectorAll(".setting-row span");
      if (spans[0]) spans[0].textContent = item.left;
      if (spans[1]) spans[1].textContent = item.right;
    }
  });
}

const languageSelect = document.getElementById("languageSelect");
const saveLanguageBtn = document.getElementById("saveLanguageBtn");
const languageMessage = document.getElementById("languageMessage");

if (languageSelect && saveLanguageBtn) {
  const savedLanguage =
    localStorage.getItem(LANGUAGE_KEY) || "th";

  languageSelect.value = savedLanguage;
  applySettingsLanguage(savedLanguage);

  saveLanguageBtn.addEventListener("click", () => {
    const language = languageSelect.value;

    localStorage.setItem(LANGUAGE_KEY, language);
    applySettingsLanguage(language);

    if (languageMessage) {
      languageMessage.textContent =
        language === "en"
          ? "Language saved successfully!"
          : "บันทึกภาษาเรียบร้อยแล้ว!";
    }
  });
}

/* ===== PLANTCARE AI THEME SYSTEM ===== */

const THEME_KEY = "plantcare_theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

const themeSelect = document.getElementById("themeSelect");
const saveThemeBtn = document.getElementById("saveThemeBtn");
const themeMessage = document.getElementById("themeMessage");

const savedTheme = localStorage.getItem(THEME_KEY) || "light";

applyTheme(savedTheme);

if (themeSelect && saveThemeBtn) {
  themeSelect.value = savedTheme;

  saveThemeBtn.addEventListener("click", () => {
    const selectedTheme = themeSelect.value;

    localStorage.setItem(THEME_KEY, selectedTheme);
    applyTheme(selectedTheme);

    if (themeMessage) {
      themeMessage.textContent =
        selectedTheme === "dark"
          ? "Dark Mode saved successfully!"
          : "Light Mode saved successfully!";
    }
  });
}

/* PLANT IMAGE UPLOAD & DRAG DROP */
(() => {
    const uploadInput = document.getElementById("plantImage");
    const previewBox = document.getElementById("imagePreview");

    if (!uploadInput || !previewBox) return;

    let currentImageURL = null;

    function showPlantImage(file) {
        if (!file || !file.type.startsWith("image/")) {
            alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น");
            return;
        }

        if (currentImageURL) {
            URL.revokeObjectURL(currentImageURL);
        }

        currentImageURL = URL.createObjectURL(file);

        previewBox.innerHTML = `
            <img src="${currentImageURL}" alt="Plant Preview">
            <p>🌱 ${file.name}</p>
            <small>เลือกรูปภาพเรียบร้อยแล้ว</small>
        `;
        window.showPlantToast("เลือกรูปต้นไม้เรียบร้อยแล้ว 🌱");
    }

    uploadInput.addEventListener("change", () => {
        showPlantImage(uploadInput.files[0]);
    });

    ["dragenter", "dragover"].forEach(eventName => {
        previewBox.addEventListener(eventName, event => {
            event.preventDefault();
            previewBox.classList.add("drag-over");
        });
    });

    ["dragleave", "drop"].forEach(eventName => {
        previewBox.addEventListener(eventName, event => {
            event.preventDefault();
            previewBox.classList.remove("drag-over");
        });
    });

    previewBox.addEventListener("drop", event => {
        const file = event.dataTransfer.files[0];

        if (!file) return;

        showPlantImage(file);

        const transfer = new DataTransfer();
        transfer.items.add(file);
        uploadInput.files = transfer.files;
    });
})();

/* PLANTCARE TOAST NOTIFICATION */
(() => {
    const toast = document.createElement("div");
    toast.className = "plant-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    document.body.appendChild(toast);

    window.showPlantToast = function(message, type = "success") {
        toast.className = `plant-toast ${type} show`;
        toast.textContent = message;

        clearTimeout(window.plantToastTimer);

        window.plantToastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    };
})();
