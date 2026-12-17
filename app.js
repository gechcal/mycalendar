const DEVELOPER_PROFILE = {
  name: "Goytom Werkey",
  id: "00662/17",
  department: "3rd Year Information System",
  section: "Section 2"
};

const ETH_MONTHS_AMH = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

const ETH_MONTHS_ENG = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit",
  "Megabit", "Miazia", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"
];

const GREG_MONTHS_ENG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const GREG_MONTHS_AMH = [
  "ጃንዋሪ", "ፌብሩወሪ", "ማርች", "ኤፕሪል", "ሜይ", "ጁን",
  "ጁላይ", "ኦገስት", "ሴፕቴምበር", "ኦክቶበር", "ኖቬምበር", "ዲሴምበር"
];

const WEEKDAYS = [
  { amh: "እሑድ", eng: "SUN", sun: true },
  { amh: "ሰኞ", eng: "MON", sun: false },
  { amh: "ማክሰኞ", eng: "TUE", sun: false },
  { amh: "ረቡዕ", eng: "WED", sun: false },
  { amh: "ሐሙስ", eng: "THU", sun: false },
  { amh: "ዓርብ", eng: "FRI", sun: false },
  { amh: "ቅዳሜ", eng: "SAT", sun: false }
];

const VIEW_TITLES = {
  "view-calendar": { bilingual: "Calendar (የቀን መቁጠሪያ)", am: "የቀን መቁጠሪያ", en: "Calendar" },
  "view-calculator": { bilingual: "Calculator & Age (ማስያ እና ዕድሜ)", am: "ማስያ እና የዕድሜ ማስያ", en: "Calculator & Age" },
  "view-year13": { bilingual: "13-Month Year View", am: "የ13 ወራት ዓመት እይታ", en: "13-Month Year View" },
  "view-time": { bilingual: "Time (Digital & Analog)", am: "ሰዓት (ዲጂታል እና አናሎግ)", en: "Time (Digital & Analog)" },
  "view-jump": { bilingual: "Day / Month / Year Jump", am: "ቀን / ወር / ዓመት መዝለያ", en: "Day / Month / Year Jump" },
  "view-holidays": { bilingual: "Holidays & Feasts (በዓላት)", am: "በዓላት እና አጽዋማት", en: "Holidays & Feasts" },
  "view-notes": { bilingual: "Notes & Alarms (ማስታወሻ)", am: "ማስታወሻ እና ማንቂያ", en: "Notes & Alarms" },
  "view-settings": { bilingual: "Settings & Clocks (ቅንብሮች)", am: "ቅንብሮች እና ሰዓት", en: "Settings & Clocks" }
};

function toGeez(num) {
  if (num < 1 || num > 30) return String(num);
  const units = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
  const tens = ["", "፲", "፳", "፴"];
  return `${tens[Math.floor(num / 10)]}${units[num % 10]}`;
}

function gregorianToJdn(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const y1 = y + 4800 - a;
  const m1 = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * m1 + 2) / 5) +
    365 * y1 +
    Math.floor(y1 / 4) -
    Math.floor(y1 / 100) +
    Math.floor(y1 / 400) -
    32045
  );
}

function jdnToGregorian(jdn) {
  let f = jdn + 1401 + Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38;
  let e = 4 * f + 3;
  let g = Math.floor((e % 1461) / 4);
  let h = 5 * g + 2;
  const day = Math.floor((h % 153) / 5) + 1;
  const month = ((Math.floor(h / 153) + 2) % 12) + 1;
  const year = Math.floor(e / 1461) - 4716 + Math.floor((14 - month) / 12);
  return { year, month, day };
}

function isEthLeapYear(ethYear) {
  return (ethYear + 1) % 4 === 0;
}

function ethiopianToJdn(ethYear, ethMonth, ethDay) {
  const ETHIOPIAN_EPOCH = 1724221;
  return (
    ETHIOPIAN_EPOCH +
    365 * (ethYear - 1) +
    Math.floor(ethYear / 4) +
    30 * (ethMonth - 1) +
    (ethDay - 1)
  );
}

function jdnToEthiopian(jdn) {
  const ETHIOPIAN_EPOCH = 1724221;
  const r = (jdn - ETHIOPIAN_EPOCH) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year =
    4 * Math.floor((jdn - ETHIOPIAN_EPOCH) / 1461) +
    Math.floor(r / 365) -
    Math.floor(r / 1460) +
    1;
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  return { year, month, day };
}

function computeBahreHasab(ethYear) {
  const ameteAlem = 5500 + ethYear;
  const meteneRabi = Math.floor(ameteAlem / 4);
  const tinteQemer = (ameteAlem + meteneRabi) % 7;
  const abekte = (11 * (ameteAlem % 19)) % 30;
  const metqi = abekte > 14 ? (abekte - 14) % 30 : (abekte + 16) % 30;
  const metqiMonth = metqi > 14 ? 1 : 2;
  const metqiJdn = ethiopianToJdn(ethYear, metqiMonth, metqi);
  const metqiDow = (metqiJdn + 1) % 7;
  const mubajaHamerOffset = metqiDow === 0 ? 7 : metqiDow;
  const mubajaHamerJdn = metqiJdn + mubajaHamerOffset;
  const easterJdn = mubajaHamerJdn + 92;

  return {
    ameteAlem,
    tinteQemer,
    abekte,
    metqi,
    metqiMonth,
    mubajaHamer: jdnToEthiopian(mubajaHamerJdn),
    nineveh: jdnToEthiopian(easterJdn - 69),
    abiyTsom: jdnToEthiopian(easterJdn - 55),
    easter: jdnToEthiopian(easterJdn),
    ascension: jdnToEthiopian(easterJdn + 39),
    pentecost: jdnToEthiopian(easterJdn + 49)
  };
}

const FIXED_HOLIDAYS = [
  { month: 1, day: 1, category: "newyear", name: "Enkutatash / Ethiopian New Year (እንቁጣጣሽ / አዲስ ዓመት)" },
  { month: 1, day: 17, category: "christian", name: "Meskel / Finding of the True Cross (መስቀል)" },
  { month: 4, day: 29, category: "christian", name: "Genna / Ethiopian Christmas (ገና / ልደት)" },
  { month: 5, day: 11, category: "christian", name: "Timkat / Epiphany (ጥምቀት)" },
  { month: 6, day: 23, category: "national", name: "Adwa Victory Day (የአድዋ ድል በዓል)" },
  { month: 8, day: 23, category: "national", name: "International Labour Day (የሰራተኞች ቀን)" },
  { month: 8, day: 27, category: "national", name: "Patriots' Victory Day (የአርበኞች ቀን)" },
  { month: 9, day: 20, category: "national", name: "Downfall of Derg (ግንቦት 20)" }
];

const MUSLIM_FEAST_REFERENCES = [
  { name: "Ramadan Starts (የረመዳን ጾም መጀመሪያ)", refGreg: { year: 2026, month: 2, day: 18 } },
  { name: "Eid al-Fitr (ዒድ አል-ፈጥር)", refGreg: { year: 2026, month: 3, day: 20 } },
  { name: "Eid al-Adha / Arafa (ዒድ አል-አድሃ / አረፋ)", refGreg: { year: 2026, month: 5, day: 27 } },
  { name: "Islamic New Year / Muharram (የሂጅራ አዲስ ዓመት)", refGreg: { year: 2026, month: 6, day: 16 } },
  { name: "Ashura (አሹራ)", refGreg: { year: 2026, month: 6, day: 25 } },
  { name: "Mawlid al-Nabi (መውሊድ)", refGreg: { year: 2026, month: 8, day: 26 } }
];

function getMovableChristianMapForEthYear(ethYear) {
  const gregYear = ethYear + 7;
  const a = gregYear % 19;
  const b = Math.floor(gregYear / 100);
  const c = gregYear % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  const easterJdn = gregorianToJdn(gregYear, month, day);
  const map = {};
  const add = (jdn, name) => {
    if (!map[jdn]) map[jdn] = [];
    map[jdn].push({ name, category: "christian" });
  };

  add(easterJdn - 69, "Nineveh Fast (ጾመ ነነዌ)");
  add(easterJdn - 55, "Abiy Tsom Starts / Hudad (ዓቢይ ጾም መጀመሪያ)");
  add(easterJdn - 14, "Hosanna / Palm Sunday (ሆሳዕና)");
  add(easterJdn - 2, "Siklet / Good Friday (ስቅለት)");
  add(easterJdn, "Fasika / Easter (ትንሣኤ / ፋሲካ)");
  add(easterJdn + 24, "Rikbe Kahinat (ርክበ ካህናት)");
  add(easterJdn + 39, "Ascension / Erget (ዕርገት)");
  add(easterJdn + 49, "Pentecost / Be'ale Hamsa (በዓለ ሃምሳ)");
  add(easterJdn + 50, "Fast of Apostles Starts (ጾመ ሐዋርያት)");
  add(easterJdn + 51, "Fast of Salvation (ጾመ ድኅነት)");
  return map;
}

function getMuslimFeastMapForEthYear(ethYear) {
  const map = {};
  const add = (jdn, name) => {
    if (!map[jdn]) map[jdn] = [];
    map[jdn].push({ name, category: "muslim" });
  };

  const startJdn = ethiopianToJdn(ethYear, 1, 1);
  const endJdn = ethiopianToJdn(ethYear, 13, isEthLeapYear(ethYear) ? 6 : 5);
  const LUNAR_YEAR_DAYS = 354.367;

  MUSLIM_FEAST_REFERENCES.forEach((item) => {
    const refJdn = gregorianToJdn(item.refGreg.year, item.refGreg.month, item.refGreg.day);
    const approx = Math.round((startJdn - refJdn) / LUNAR_YEAR_DAYS);
    for (let k = approx - 2; k <= approx + 2; k++) {
      const cand = Math.round(refJdn + k * LUNAR_YEAR_DAYS);
      if (cand >= startJdn && cand <= endJdn) {
        add(cand, item.name);
      }
    }
  });

  return map;
}

const movableCache = {};
const muslimCache = {};

function getHolidaysForJdn(jdn) {
  const eth = jdnToEthiopian(jdn);
  const items = [];

  for (const fh of FIXED_HOLIDAYS) {
    if (fh.month === eth.month && fh.day === eth.day) {
      items.push({ name: fh.name, category: fh.category });
    }
  }

  for (const y of [eth.year - 1, eth.year]) {
    if (!movableCache[y]) movableCache[y] = getMovableChristianMapForEthYear(y);
    if (movableCache[y][jdn]) items.push(...movableCache[y][jdn]);
  }

  if (!muslimCache[eth.year]) muslimCache[eth.year] = getMuslimFeastMapForEthYear(eth.year);
  if (muslimCache[eth.year][jdn]) items.push(...muslimCache[eth.year][jdn]);

  return items;
}

function getYearHolidays(ethYear) {
  const list = [];
  const startJdn = ethiopianToJdn(ethYear, 1, 1);
  const totalDays = isEthLeapYear(ethYear) ? 366 : 365;
  for (let i = 0; i < totalDays; i++) {
    const jdn = startJdn + i;
    const eth = jdnToEthiopian(jdn);
    const greg = jdnToGregorian(jdn);
    getHolidaysForJdn(jdn).forEach((it) => {
      list.push({ jdn, eth, greg, name: it.name, category: it.category });
    });
  }
  return list;
}

const SETTINGS_KEY = "eth_greg_pro_settings_00662_17";
const NOTES_KEY = "eth_greg_pro_notes_00662_17";

const DEFAULT_SETTINGS = {
  language: "bilingual",
  theme: "dark",
  primaryEth: true,
  numeralMode: "both",
  hour24: false,
  autoAlert: true,
  soundAlert: true
};

function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

let settings = loadSettings();

function persistSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

let notesStore = {};
try {
  notesStore = JSON.parse(localStorage.getItem(NOTES_KEY)) || {};
} catch {
  notesStore = {};
}

function saveNotes() {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notesStore));
}

const now = new Date();
const todayJdn = gregorianToJdn(now.getFullYear(), now.getMonth() + 1, now.getDate());
const todayEth = jdnToEthiopian(todayJdn);

let currentViewId = "view-calendar";
let viewEth = { year: todayEth.year, month: todayEth.month };
let y13Year = todayEth.year;
let holYear = todayEth.year;
let holFilter = "all";
let selectedJdn = todayJdn;
let noteSearchQuery = "";

function getEthMonthName(idx0) {
  if (settings.language === "am") return ETH_MONTHS_AMH[idx0];
  if (settings.language === "en") return ETH_MONTHS_ENG[idx0];
  return `${ETH_MONTHS_AMH[idx0]} (${ETH_MONTHS_ENG[idx0]})`;
}

function getGregMonthName(idx0) {
  if (settings.language === "am") return GREG_MONTHS_AMH[idx0];
  if (settings.language === "en") return GREG_MONTHS_ENG[idx0];
  return `${GREG_MONTHS_ENG[idx0]} (${GREG_MONTHS_AMH[idx0]})`;
}

function applyTheme() {
  const isLight = settings.theme === "light";
  document.body.classList.toggle("light-theme", isLight);
  document.getElementById("top-theme-label").textContent = isLight ? "Dark" : "Light";
  document.getElementById("top-theme-btn").firstChild.textContent = isLight ? "🌙 " : "☀️ ";
}

function applyLanguageUI() {
  const lang = settings.language;
  document.getElementById("top-lang-label").textContent =
    lang === "am" ? "አማርኛ" : lang === "en" ? "English" : "አማ / EN";
  document.getElementById("drawer-title").textContent =
    lang === "am" ? "ዝርዝር" : lang === "en" ? "Menu" : "Menu (ዝርዝር)";
  document.getElementById("topbar-view-title").textContent =
    VIEW_TITLES[currentViewId]?.[lang] || VIEW_TITLES[currentViewId]?.bilingual || "";

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langChoice === lang);
  });

  renderAll();
}

const splashScreen = document.getElementById("splash-screen");
const mainApp = document.getElementById("main-app");
const leftDrawer = document.getElementById("left-drawer");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");

document.getElementById("enter-app-btn").addEventListener("click", () => {
  splashScreen.classList.add("hidden");
  mainApp.classList.remove("hidden");
  renderAll();
});

document.getElementById("splash-theme-btn").addEventListener("click", () => {
  settings.theme = settings.theme === "dark" ? "light" : "dark";
  persistSettings();
  applyTheme();
});

function openDrawer() {
  leftDrawer.classList.remove("closed");
  sidebarBackdrop.classList.remove("hidden");
}

function closeDrawer() {
  leftDrawer.classList.add("closed");
  sidebarBackdrop.classList.add("hidden");
}

document.getElementById("open-drawer-btn").addEventListener("click", openDrawer);
document.getElementById("close-drawer-btn").addEventListener("click", closeDrawer);
sidebarBackdrop.addEventListener("click", closeDrawer);

function switchView(viewId) {
  currentViewId = viewId;
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === viewId);
  });
  document.querySelectorAll(".drawer-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewId);
  });
  document.getElementById("topbar-view-title").textContent =
    VIEW_TITLES[viewId]?.[settings.language] || VIEW_TITLES[viewId]?.bilingual || "";
  closeDrawer();
  renderAll();
}

document.querySelectorAll(".drawer-item").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function renderWeekdays() {
  document.getElementById("weekdays-header").innerHTML = WEEKDAYS.map((w) => {
    let text = `${w.amh}<br/>${w.eng}`;
    if (settings.language === "am") text = w.amh;
    if (settings.language === "en") text = w.eng;
    return `<div class="weekday-cell ${w.sun ? "sun" : ""}">${text}</div>`;
  }).join("");
}

function formatGeezCell(ethDay, gregDay) {
  if (settings.numeralMode === "arabic") return "";
  return settings.primaryEth ? toGeez(ethDay) : `${toGeez(ethDay)} / ${gregDay}`;
}

function formatMainCellNumber(ethDay, gregDay) {
  const num = settings.primaryEth ? ethDay : gregDay;
  if (settings.numeralMode === "geez") {
    return settings.primaryEth ? toGeez(ethDay) : String(gregDay);
  }
  return String(num);
}

function renderCalendar() {
  renderWeekdays();
  const grid = document.getElementById("calendar-days-grid");
  grid.innerHTML = "";

  const daysInMonth = viewEth.month === 13 ? (isEthLeapYear(viewEth.year) ? 6 : 5) : 30;
  const firstJdn = ethiopianToJdn(viewEth.year, viewEth.month, 1);
  const lastJdn = ethiopianToJdn(viewEth.year, viewEth.month, daysInMonth);
  const firstGreg = jdnToGregorian(firstJdn);
  const lastGreg = jdnToGregorian(lastJdn);

  document.getElementById("month-eth-title").textContent =
    `${getEthMonthName(viewEth.month - 1)} ${viewEth.year} ዓ.ም.`;
  document.getElementById("month-greg-sub").textContent =
    `${getGregMonthName(firstGreg.month - 1)} ${firstGreg.day}, ${firstGreg.year} – ${getGregMonthName(lastGreg.month - 1)} ${lastGreg.day}, ${lastGreg.year}`;

  document.getElementById("btn-primary-cal").textContent =
    settings.primaryEth ? "Primary: Ethiopian" : "Primary: Gregorian";
  document.getElementById("btn-numeral-mode").textContent =
    settings.numeralMode === "both"
      ? "Numerals: Ge'ez + 123"
      : settings.numeralMode === "geez"
      ? "Numerals: Ge'ez"
      : "Numerals: 123";

  const startDow = (firstJdn + 1) % 7;
  for (let i = 0; i < startDow; i++) {
    const blank = document.createElement("div");
    blank.className = "day-tile blank";
    grid.appendChild(blank);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const jdn = ethiopianToJdn(viewEth.year, viewEth.month, d);
    const dow = (jdn + 1) % 7;
    const greg = jdnToGregorian(jdn);
    const hols = getHolidaysForJdn(jdn);
    const hasNewYear = hols.some((h) => h.category === "newyear");
    const hasMuslim = hols.some((h) => h.category === "muslim");
    const hasHoliday = hols.length > 0;
    const dayNotes = notesStore[jdn] || [];

    const tile = document.createElement("div");
    tile.className = "day-tile";
    if (dow === 0) tile.classList.add("sunday-col");
    if (hasNewYear) tile.classList.add("newyear-day");
    else if (hasMuslim) tile.classList.add("muslim-day");
    else if (hasHoliday) tile.classList.add("holiday-day");
    if (jdn === todayJdn) tile.classList.add("today");
    if (jdn === selectedJdn) tile.classList.add("selected");

    let dots = "";
    if (dayNotes.length > 0) dots += `<span class="dot note"></span>`;
    if (hasNewYear) dots += `<span class="dot newyear"></span>`;
    if (hasMuslim) dots += `<span class="dot muslim"></span>`;
    else if (hasHoliday) dots += `<span class="dot holiday"></span>`;

    tile.innerHTML = `
      <div class="tile-geez">${formatGeezCell(d, greg.day)}</div>
      <div class="tile-bottom">
        <div class="tile-dots">${dots}</div>
        <div class="tile-num">${formatMainCellNumber(d, greg.day)}</div>
      </div>
    `;

    tile.addEventListener("click", () => {
      selectedJdn = jdn;
      renderAll();
    });

    grid.appendChild(tile);
  }

  renderSelectedDayBar();
}

function renderSelectedDayBar() {
  const eth = jdnToEthiopian(selectedJdn);
  const greg = jdnToGregorian(selectedJdn);
  const hols = getHolidaysForJdn(selectedJdn);
  const notes = notesStore[selectedJdn] || [];

  const holText = hols.length ? hols.map((h) => h.name).join(" • ") : "No holiday";
  const noteText = notes.length ? notes.map((n) => `${n.time ? `[${n.time}] ` : ""}${n.text}`).join(" | ") : "No notes";

  document.getElementById("selected-day-bar").innerHTML = `
    <div><strong>Selected:</strong> ${getEthMonthName(eth.month - 1)} ${eth.day} (${toGeez(eth.day)}), ${eth.year} ዓ.ም. • ${getGregMonthName(greg.month - 1)} ${greg.day}, ${greg.year}</div>
    <div><strong>Feasts / Holidays:</strong> ${holText} • <strong>Notes:</strong> ${noteText}</div>
  `;
}

function initCalculatorForms() {
  const ethOptions = ETH_MONTHS_AMH.map(
    (m, idx) => `<option value="${idx + 1}">${idx + 1}. ${m} (${ETH_MONTHS_ENG[idx]})</option>`
  ).join("");

  ["age-b-month", "age-a-month", "e2g-month", "add-b-month", "diff-s-month", "diff-e-month", "jump-month"].forEach((id) => {
    document.getElementById(id).innerHTML = ethOptions;
  });

  document.getElementById("g2e-month").innerHTML = GREG_MONTHS_ENG.map(
    (m, idx) => `<option value="${idx + 1}">${idx + 1}. ${m} (${GREG_MONTHS_AMH[idx]})</option>`
  ).join("");

  document.getElementById("age-b-day").value = 1;
  document.getElementById("age-b-month").value = 1;
  document.getElementById("age-b-year").value = todayEth.year - 21;

  document.getElementById("age-a-day").value = todayEth.day;
  document.getElementById("age-a-month").value = todayEth.month;
  document.getElementById("age-a-year").value = todayEth.year;

  const todayGreg = jdnToGregorian(todayJdn);
  document.getElementById("e2g-day").value = todayEth.day;
  document.getElementById("e2g-month").value = todayEth.month;
  document.getElementById("e2g-year").value = todayEth.year;

  document.getElementById("g2e-day").value = todayGreg.day;
  document.getElementById("g2e-month").value = todayGreg.month;
  document.getElementById("g2e-year").value = todayGreg.year;

  document.getElementById("add-b-day").value = todayEth.day;
  document.getElementById("add-b-month").value = todayEth.month;
  document.getElementById("add-b-year").value = todayEth.year;

  document.getElementById("diff-s-day").value = todayEth.day;
  document.getElementById("diff-s-month").value = todayEth.month;
  document.getElementById("diff-s-year").value = todayEth.year;

  document.getElementById("diff-e-day").value = todayEth.day;
  document.getElementById("diff-e-month").value = todayEth.month;
  document.getElementById("diff-e-year").value = todayEth.year + 1;

  document.getElementById("bahre-year-input").value = todayEth.year;

  document.getElementById("jump-day").value = todayEth.day;
  document.getElementById("jump-month").value = todayEth.month;
  document.getElementById("jump-year").value = todayEth.year;
}

document.querySelectorAll("[data-calc-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.calcTab;
    document.querySelectorAll("[data-calc-tab]").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".calc-tab-panel").forEach((p) => p.classList.toggle("active", p.id === target));
  });
});

document.getElementById("age-use-today-btn").addEventListener("click", () => {
  document.getElementById("age-a-day").value = todayEth.day;
  document.getElementById("age-a-month").value = todayEth.month;
  document.getElementById("age-a-year").value = todayEth.year;
});

document.getElementById("calc-age-btn").addEventListener("click", () => {
  const bDay = Math.min(30, Math.max(1, Number(document.getElementById("age-b-day").value) || 1));
  const bMonth = Math.min(13, Math.max(1, Number(document.getElementById("age-b-month").value) || 1));
  const bYear = Number(document.getElementById("age-b-year").value) || todayEth.year - 20;

  const aDay = Math.min(30, Math.max(1, Number(document.getElementById("age-a-day").value) || 1));
  const aMonth = Math.min(13, Math.max(1, Number(document.getElementById("age-a-month").value) || 1));
  const aYear = Number(document.getElementById("age-a-year").value) || todayEth.year;

  const birthJdn = ethiopianToJdn(bYear, bMonth, bDay);
  const asOfJdn = ethiopianToJdn(aYear, aMonth, aDay);

  if (asOfJdn < birthJdn) {
    const box = document.getElementById("age-result-box");
    box.classList.remove("hidden");
    box.innerHTML = `<strong>Notice:</strong> "As Of" date is earlier than the birth date.`;
    return;
  }

  let years = aYear - bYear;
  let months = aMonth - bMonth;
  let days = aDay - bDay;

  if (days < 0) {
    days += 30;
    months -= 1;
  }
  if (months < 0) {
    months += 13;
    years -= 1;
  }

  const totalDays = asOfJdn - birthJdn;
  const totalWeeks = Math.floor(totalDays / 7);

  let nextBdayYear = aYear;
  let nextBdayJdn = ethiopianToJdn(nextBdayYear, bMonth, bDay);
  if (nextBdayJdn < asOfJdn) {
    nextBdayYear += 1;
    nextBdayJdn = ethiopianToJdn(nextBdayYear, bMonth, bDay);
  }
  const daysToNextBday = nextBdayJdn - asOfJdn;
  const nextBdayGreg = jdnToGregorian(nextBdayJdn);

  const box = document.getElementById("age-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `
    <div><strong>Exact Ethiopian Age:</strong> ${years} Years, ${months} Months, ${days} Days</div>
    <div class="age-grid">
      <div class="age-box"><small>Total Days Lived</small><strong>${totalDays.toLocaleString()} days</strong></div>
      <div class="age-box"><small>Total Weeks</small><strong>${totalWeeks.toLocaleString()} weeks</strong></div>
      <div class="age-box"><small>Next Birthday In</small><strong>${daysToNextBday} day(s)</strong></div>
      <div class="age-box"><small>Next Birthday (Greg.)</small><strong>${GREG_MONTHS_ENG[nextBdayGreg.month - 1]} ${nextBdayGreg.day}, ${nextBdayGreg.year}</strong></div>
    </div>
  `;
});

document.getElementById("e2g-convert-btn").addEventListener("click", () => {
  const d = Number(document.getElementById("e2g-day").value) || 1;
  const m = Number(document.getElementById("e2g-month").value) || 1;
  const y = Number(document.getElementById("e2g-year").value) || todayEth.year;
  const g = jdnToGregorian(ethiopianToJdn(y, m, d));
  const box = document.getElementById("e2g-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `<strong>Gregorian Date:</strong> ${getGregMonthName(g.month - 1)} ${g.day}, ${g.year}`;
});

document.getElementById("g2e-convert-btn").addEventListener("click", () => {
  const d = Number(document.getElementById("g2e-day").value) || 1;
  const m = Number(document.getElementById("g2e-month").value) || 1;
  const y = Number(document.getElementById("g2e-year").value) || new Date().getFullYear();
  const e = jdnToEthiopian(gregorianToJdn(y, m, d));
  const box = document.getElementById("g2e-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `<strong>Ethiopian Date:</strong> ${getEthMonthName(e.month - 1)} ${e.day} (${toGeez(e.day)}), ${e.year} ዓ.ም.`;
});

document.getElementById("calc-addsub-btn").addEventListener("click", () => {
  const d = Number(document.getElementById("add-b-day").value) || 1;
  const m = Number(document.getElementById("add-b-month").value) || 1;
  const y = Number(document.getElementById("add-b-year").value) || todayEth.year;
  const op = document.getElementById("add-op").value;
  const count = Math.abs(Number(document.getElementById("add-count").value) || 0);
  const delta = op === "sub" ? -count : count;

  const targetJdn = ethiopianToJdn(y, m, d) + delta;
  const e = jdnToEthiopian(targetJdn);
  const g = jdnToGregorian(targetJdn);
  const box = document.getElementById("addsub-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `
    <strong>Ethiopian:</strong> ${getEthMonthName(e.month - 1)} ${e.day} (${toGeez(e.day)}), ${e.year} ዓ.ም.<br/>
    <strong>Gregorian:</strong> ${getGregMonthName(g.month - 1)} ${g.day}, ${g.year}
  `;
});

document.getElementById("calc-diff-btn").addEventListener("click", () => {
  const sJdn = ethiopianToJdn(
    Number(document.getElementById("diff-s-year").value) || todayEth.year,
    Number(document.getElementById("diff-s-month").value) || 1,
    Number(document.getElementById("diff-s-day").value) || 1
  );
  const eJdn = ethiopianToJdn(
    Number(document.getElementById("diff-e-year").value) || todayEth.year,
    Number(document.getElementById("diff-e-month").value) || 1,
    Number(document.getElementById("diff-e-day").value) || 1
  );
  const minJdn = Math.min(sJdn, eJdn);
  const maxJdn = Math.max(sJdn, eJdn);
  const diffDays = maxJdn - minJdn;

  let workingDays = 0;
  for (let j = minJdn; j < maxJdn; j++) {
    const dow = (j + 1) % 7;
    if (dow !== 0 && dow !== 6) workingDays++;
  }

  const box = document.getElementById("diff-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `
    <strong>Total Difference:</strong> ${diffDays.toLocaleString()} day(s) (${(diffDays / 7).toFixed(1)} week(s))<br/>
    <strong>Working Days (Mon–Fri):</strong> ${workingDays.toLocaleString()} day(s)
  `;
});

document.getElementById("calc-bahre-btn").addEventListener("click", () => {
  const y = Number(document.getElementById("bahre-year-input").value) || todayEth.year;
  const b = computeBahreHasab(y);
  const box = document.getElementById("bahre-result-box");
  box.classList.remove("hidden");
  box.innerHTML = `
    <div><strong>ዓመተ ዓለም:</strong> ${b.ameteAlem} • <strong>አበቅቴ:</strong> ${b.abekte} • <strong>መጥቅዕ:</strong> ${b.metqi} (${ETH_MONTHS_AMH[b.metqiMonth - 1]})</div>
    <div class="age-grid">
      <div class="age-box"><small>መባጃ ሐመር</small><strong>${ETH_MONTHS_AMH[b.mubajaHamer.month - 1]} ${b.mubajaHamer.day}</strong></div>
      <div class="age-box"><small>ጾመ ነነዌ</small><strong>${ETH_MONTHS_AMH[b.nineveh.month - 1]} ${b.nineveh.day}</strong></div>
      <div class="age-box"><small>ዓቢይ ጾም (ሁዳድ)</small><strong>${ETH_MONTHS_AMH[b.abiyTsom.month - 1]} ${b.abiyTsom.day}</strong></div>
      <div class="age-box"><small>ፋሲካ / ትንሣኤ</small><strong>${ETH_MONTHS_AMH[b.easter.month - 1]} ${b.easter.day}</strong></div>
      <div class="age-box"><small>ዕርገት</small><strong>${ETH_MONTHS_AMH[b.ascension.month - 1]} ${b.ascension.day}</strong></div>
      <div class="age-box"><small>በዓለ ሃምሳ</small><strong>${ETH_MONTHS_AMH[b.pentecost.month - 1]} ${b.pentecost.day}</strong></div>
    </div>
  `;
});

function renderYear13() {
  document.getElementById("y13-year-title").textContent = `${y13Year} ዓ.ም.`;
  const grid = document.getElementById("y13-grid");
  grid.innerHTML = "";

  for (let m = 1; m <= 13; m++) {
    const daysCount = m === 13 ? (isEthLeapYear(y13Year) ? 6 : 5) : 30;
    const firstJdn = ethiopianToJdn(y13Year, m, 1);
    const startDow = (firstJdn + 1) % 7;

    const card = document.createElement("div");
    card.className = "mini-month";

    let cells = "";
    for (let i = 0; i < startDow; i++) cells += `<div></div>`;
    for (let d = 1; d <= daysCount; d++) {
      const jdn = ethiopianToJdn(y13Year, m, d);
      const hols = getHolidaysForJdn(jdn);
      const isNewYear = hols.some((h) => h.category === "newyear");
      const isMuslim = hols.some((h) => h.category === "muslim");
      const isHol = hols.length > 0;
      let cls = "mini-day";
      if (jdn === todayJdn) cls += " today";
      else if (isNewYear) cls += " newyear";
      else if (isMuslim) cls += " muslim";
      else if (isHol) cls += " holiday";
      cells += `<div class="${cls}">${d}</div>`;
    }

    card.innerHTML = `
      <div class="mini-month-title">${m}. ${getEthMonthName(m - 1)}</div>
      <div class="mini-days">${cells}</div>
    `;

    card.addEventListener("click", () => {
      viewEth = { year: y13Year, month: m };
      switchView("view-calendar");
    });

    grid.appendChild(card);
  }
}

function renderHolidays() {
  document.getElementById("hol-year-input").value = holYear;
  const all = getYearHolidays(holYear);
  const filtered = holFilter === "all" ? all : all.filter((item) => item.category === holFilter);
  const box = document.getElementById("holidays-list-box");

  if (!filtered.length) {
    box.innerHTML = `<div class="result-panel">No holidays found for this filter in ${holYear} ዓ.ም.</div>`;
    return;
  }

  box.innerHTML = filtered
    .map((item) => {
      const rowCls =
        item.category === "muslim"
          ? "muslim-row"
          : item.category === "newyear"
          ? "newyear-row"
          : "";
      return `
        <div class="holiday-card-row ${rowCls}" data-jdn="${item.jdn}">
          <div>
            <div class="hol-name">${item.name}</div>
            <div class="hol-meta">${item.category.toUpperCase()}</div>
          </div>
          <div class="hol-meta">
            ${getEthMonthName(item.eth.month - 1)} ${item.eth.day}, ${item.eth.year} ዓ.ም. • ${getGregMonthName(item.greg.month - 1)} ${item.greg.day}, ${item.greg.year}
          </div>
        </div>
      `;
    })
    .join("");

  box.querySelectorAll(".holiday-card-row").forEach((row) => {
    row.addEventListener("click", () => {
      const target = Number(row.dataset.jdn);
      const eth = jdnToEthiopian(target);
      selectedJdn = target;
      viewEth = { year: eth.year, month: eth.month };
      switchView("view-calendar");
    });
  });
}

function renderNotes() {
  const eth = jdnToEthiopian(selectedJdn);
  document.getElementById("notes-active-day").textContent =
    `Selected Date: ${getEthMonthName(eth.month - 1)} ${eth.day}, ${eth.year} ዓ.ም.`;

  const list = document.getElementById("notes-list");
  const q = noteSearchQuery.trim().toLowerCase();

  if (q) {
    const matches = [];
    Object.keys(notesStore).forEach((jdnKey) => {
      const jdnNum = Number(jdnKey);
      (notesStore[jdnKey] || []).forEach((n, idx) => {
        if (n.text.toLowerCase().includes(q) || (n.time && n.time.toLowerCase().includes(q))) {
          matches.push({ jdn: jdnNum, idx, note: n });
        }
      });
    });

    if (!matches.length) {
      list.innerHTML = `<li class="note-item">No matching notes found for "${noteSearchQuery}".</li>`;
      return;
    }

    list.innerHTML = matches
      .map((m) => {
        const mEth = jdnToEthiopian(m.jdn);
        return `
          <li class="note-item">
            <span><strong>[${ETH_MONTHS_AMH[mEth.month - 1]} ${mEth.day}, ${mEth.year}]</strong> ${m.note.time ? `<strong>[${m.note.time}]</strong> ` : ""}${m.note.text}</span>
            <button class="btn-secondary" data-jump-jdn="${m.jdn}">Go</button>
          </li>
        `;
      })
      .join("");

    list.querySelectorAll("[data-jump-jdn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.jumpJdn);
        const tEth = jdnToEthiopian(target);
        selectedJdn = target;
        viewEth = { year: tEth.year, month: tEth.month };
        switchView("view-calendar");
      });
    });
    return;
  }

  const items = notesStore[selectedJdn] || [];
  if (!items.length) {
    list.innerHTML = `<li class="note-item">No notes for this day yet.</li>`;
    return;
  }

  list.innerHTML = items
    .map(
      (n, idx) => `
      <li class="note-item">
        <span>${n.time ? `<strong>[${n.time}]</strong> ` : ""}${n.text}</span>
        <button class="btn-danger" data-del-idx="${idx}">Delete</button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll("[data-del-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.delIdx);
      (notesStore[selectedJdn] || []).splice(idx, 1);
      if (!(notesStore[selectedJdn] || []).length) delete notesStore[selectedJdn];
      saveNotes();
      renderAll();
    });
  });
}

document.getElementById("note-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const txtEl = document.getElementById("note-text");
  const tmEl = document.getElementById("note-time");
  const text = txtEl.value.trim();
  if (!text) return;
  if (!notesStore[selectedJdn]) notesStore[selectedJdn] = [];
  notesStore[selectedJdn].push({ text, time: tmEl.value || "" });
  saveNotes();
  txtEl.value = "";
  tmEl.value = "";
  renderAll();
});

document.getElementById("note-search-input").addEventListener("input", (e) => {
  noteSearchQuery = e.target.value;
  renderNotes();
});

document.getElementById("notes-export-btn").addEventListener("click", () => {
  const payload = JSON.stringify({ notes: notesStore, settings }, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ethio_greg_backup_${todayEth.year}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("notes-import-input").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      if (parsed.notes && typeof parsed.notes === "object") {
        notesStore = { ...notesStore, ...parsed.notes };
        saveNotes();
      }
      if (parsed.settings && typeof parsed.settings === "object") {
        settings = { ...settings, ...parsed.settings };
        persistSettings();
        applyTheme();
        applyLanguageUI();
      } else {
        renderAll();
      }
      alert("Backup imported successfully!");
    } catch {
      alert("Invalid backup JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

function drawAnalogOnCanvas(canvasId, ethHour12, mins, secs) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = Math.min(cx, cy) - 10;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#0f172a";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#38bdf8";
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let h = 1; h <= 12; h++) {
    const ang = ((h * 30) - 90) * (Math.PI / 180);
    ctx.fillText(String(h), cx + Math.cos(ang) * (r - 20), cy + Math.sin(ang) * (r - 20));
  }

  const drawHand = (deg, len, width, color) => {
    const rad = (deg - 90) * (Math.PI / 180);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(rad) * len, cy + Math.sin(rad) * len);
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.strokeStyle = color;
    ctx.stroke();
  };

  drawHand(((ethHour12 % 12) * 30) + (mins * 0.5), r * 0.45, 5, "#f8fafc");
  drawHand((mins * 6) + (secs * 0.1), r * 0.68, 3.5, "#38bdf8");
  drawHand(secs * 6, r * 0.78, 2, "#ef4444");

  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ef4444";
  ctx.fill();
}

let swRunning = false;
let swElapsedMs = 0;
let swLastTick = 0;
let swLaps = [];

function formatStopwatch(ms) {
  const tenths = Math.floor((ms % 1000) / 100);
  const totalSec = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
}

document.getElementById("sw-start-btn").addEventListener("click", () => {
  if (!swRunning) {
    swRunning = true;
    swLastTick = performance.now();
  } else {
    swRunning = false;
  }
});

document.getElementById("sw-lap-btn").addEventListener("click", () => {
  if (swElapsedMs <= 0) return;
  swLaps.unshift(formatStopwatch(swElapsedMs));
  document.getElementById("sw-laps-list").innerHTML = swLaps
    .map((l, i) => `<li class="note-item"><span>Lap #${swLaps.length - i}</span><strong>${l}</strong></li>`)
    .join("");
});

document.getElementById("sw-reset-btn").addEventListener("click", () => {
  swRunning = false;
  swElapsedMs = 0;
  swLaps = [];
  document.getElementById("stopwatch-readout").textContent = "00:00:00.0";
  document.getElementById("sw-laps-list").innerHTML = "";
});

let tmRunning = false;
let tmRemainingSec = 300;
let tmLastSecTick = 0;

function updateTimerReadout() {
  const m = Math.floor(Math.max(0, tmRemainingSec) / 60);
  const s = Math.max(0, tmRemainingSec) % 60;
  document.getElementById("timer-readout").textContent =
    `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

document.getElementById("tm-start-btn").addEventListener("click", () => {
  if (!tmRunning) {
    if (tmRemainingSec <= 0) {
      const m = Math.max(0, Number(document.getElementById("tm-min").value) || 0);
      const s = Math.max(0, Number(document.getElementById("tm-sec").value) || 0);
      tmRemainingSec = m * 60 + s;
    }
    if (tmRemainingSec > 0) {
      tmRunning = true;
      tmLastSecTick = performance.now();
    }
  } else {
    tmRunning = false;
  }
});

document.getElementById("tm-reset-btn").addEventListener("click", () => {
  tmRunning = false;
  const m = Math.max(0, Number(document.getElementById("tm-min").value) || 0);
  const s = Math.max(0, Number(document.getElementById("tm-sec").value) || 0);
  tmRemainingSec = m * 60 + s;
  updateTimerReadout();
});

const firedAlarmKeys = new Set();

function checkScheduledNoteAlarms(d) {
  if (!settings.autoAlert) return;
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const currentHm = `${hh}:${mm}`;
  const todayNotes = notesStore[todayJdn] || [];
  todayNotes.forEach((n, idx) => {
    const alarmKey = `${todayJdn}-${n.time}-${idx}`;
    if (n.time === currentHm && !firedAlarmKeys.has(alarmKey)) {
      firedAlarmKeys.add(alarmKey);
      triggerAlertBeep();
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Reminder / ማስታወሻ", { body: n.text });
      }
    }
  });
}

function tickClocks() {
  const d = new Date();
  const h24 = d.getHours();
  const m = d.getMinutes();
  const s = d.getSeconds();
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");

  const ethH12 = ((h24 + 6) % 12) || 12;
  let period = "ከቀኑ";
  if (h24 >= 0 && h24 < 6) period = "ከሌሊቱ";
  else if (h24 >= 18) period = "ከምሽቱ";

  const stdStr = settings.hour24
    ? `${String(h24).padStart(2, "0")}:${mm}:${ss}`
    : d.toLocaleTimeString([], { hour12: true });
  const ethStr = `${period} ${ethH12}:${mm}:${ss}`;
  const dateStr = `${getEthMonthName(todayEth.month - 1)} ${todayEth.day}, ${todayEth.year} ዓ.ም.`;

  ["view-std-clock", "settings-std-clock"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = stdStr;
  });

  ["view-eth-clock", "settings-eth-clock"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = ethStr;
  });

  ["view-clock-date", "settings-clock-date"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = dateStr;
  });

  drawAnalogOnCanvas("view-analog-canvas", ethH12, m, s);
  drawAnalogOnCanvas("settings-analog-canvas", ethH12, m, s);

  const perfNow = performance.now();
  if (swRunning) {
    swElapsedMs += perfNow - swLastTick;
    swLastTick = perfNow;
    const swEl = document.getElementById("stopwatch-readout");
    if (swEl) swEl.textContent = formatStopwatch(swElapsedMs);
  }

  if (tmRunning) {
    if (perfNow - tmLastSecTick >= 1000) {
      tmLastSecTick = perfNow;
      tmRemainingSec -= 1;
      updateTimerReadout();
      if (tmRemainingSec <= 0) {
        tmRunning = false;
        tmRemainingSec = 0;
        updateTimerReadout();
        triggerAlertBeep();
        alert("Timer finished! (ሰዓት ቆጣሪው አልቋል)");
      }
    }
  }

  checkScheduledNoteAlarms(d);
}

setInterval(tickClocks, 100);
tickClocks();

document.getElementById("prev-month-btn").addEventListener("click", () => {
  viewEth.month -= 1;
  if (viewEth.month < 1) { viewEth.month = 13; viewEth.year -= 1; }
  renderCalendar();
});
document.getElementById("next-month-btn").addEventListener("click", () => {
  viewEth.month += 1;
  if (viewEth.month > 13) { viewEth.month = 1; viewEth.year += 1; }
  renderCalendar();
});
document.getElementById("prev-year-btn").addEventListener("click", () => {
  viewEth.year -= 1;
  renderCalendar();
});
document.getElementById("next-year-btn").addEventListener("click", () => {
  viewEth.year += 1;
  renderCalendar();
});

document.getElementById("btn-today-jump").addEventListener("click", () => {
  selectedJdn = todayJdn;
  viewEth = { year: todayEth.year, month: todayEth.month };
  renderAll();
});

document.getElementById("btn-primary-cal").addEventListener("click", () => {
  settings.primaryEth = !settings.primaryEth;
  persistSettings();
  renderCalendar();
});

document.getElementById("btn-numeral-mode").addEventListener("click", () => {
  if (settings.numeralMode === "both") settings.numeralMode = "geez";
  else if (settings.numeralMode === "geez") settings.numeralMode = "arabic";
  else settings.numeralMode = "both";
  persistSettings();
  renderCalendar();
});

document.getElementById("btn-christian-quick").addEventListener("click", () => {
  holFilter = "christian";
  holYear = viewEth.year;
  document.querySelectorAll("[data-hol-filter]").forEach((b) => {
    b.classList.toggle("active", b.dataset.holFilter === "christian");
  });
  switchView("view-holidays");
});

document.getElementById("btn-muslim-quick").addEventListener("click", () => {
  holFilter = "muslim";
  holYear = viewEth.year;
  document.querySelectorAll("[data-hol-filter]").forEach((b) => {
    b.classList.toggle("active", b.dataset.holFilter === "muslim");
  });
  switchView("view-holidays");
});

document.getElementById("btn-print-cal").addEventListener("click", () => {
  window.print();
});

document.getElementById("jump-go-btn").addEventListener("click", () => {
  const d = Number(document.getElementById("jump-day").value) || 1;
  const m = Number(document.getElementById("jump-month").value) || 1;
  const y = Number(document.getElementById("jump-year").value) || todayEth.year;
  const maxD = m === 13 ? (isEthLeapYear(y) ? 6 : 5) : 30;
  selectedJdn = ethiopianToJdn(y, m, Math.min(Math.max(1, d), maxD));
  viewEth = { year: y, month: m };
  switchView("view-calendar");
});

document.getElementById("y13-prev-btn").addEventListener("click", () => {
  y13Year -= 1;
  renderYear13();
});
document.getElementById("y13-next-btn").addEventListener("click", () => {
  y13Year += 1;
  renderYear13();
});

document.getElementById("hol-load-btn").addEventListener("click", () => {
  const y = Number(document.getElementById("hol-year-input").value);
  if (y) {
    holYear = y;
    renderHolidays();
  }
});

document.querySelectorAll("[data-hol-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    holFilter = btn.dataset.holFilter;
    document.querySelectorAll("[data-hol-filter]").forEach((b) => b.classList.toggle("active", b === btn));
    renderHolidays();
  });
});

document.getElementById("top-theme-btn").addEventListener("click", () => {
  settings.theme = settings.theme === "dark" ? "light" : "dark";
  persistSettings();
  applyTheme();
});

document.getElementById("set-theme-dark").addEventListener("click", () => {
  settings.theme = "dark";
  persistSettings();
  applyTheme();
});

document.getElementById("set-theme-light").addEventListener("click", () => {
  settings.theme = "light";
  persistSettings();
  applyTheme();
});

document.getElementById("top-lang-btn").addEventListener("click", () => {
  if (settings.language === "bilingual") settings.language = "am";
  else if (settings.language === "am") settings.language = "en";
  else settings.language = "bilingual";
  persistSettings();
  applyLanguageUI();
});

document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    settings.language = btn.dataset.langChoice;
    persistSettings();
    applyLanguageUI();
  });
});

document.getElementById("set-cal-eth").addEventListener("click", () => {
  settings.primaryEth = true;
  persistSettings();
  renderCalendar();
});

document.getElementById("set-cal-greg").addEventListener("click", () => {
  settings.primaryEth = false;
  persistSettings();
  renderCalendar();
});

document.getElementById("set-num-both").addEventListener("click", () => {
  settings.numeralMode = "both";
  persistSettings();
  renderCalendar();
});

document.getElementById("set-num-geez").addEventListener("click", () => {
  settings.numeralMode = "geez";
  persistSettings();
  renderCalendar();
});

document.getElementById("set-num-arabic").addEventListener("click", () => {
  settings.numeralMode = "arabic";
  persistSettings();
  renderCalendar();
});

document.getElementById("set-hour-12").addEventListener("click", () => {
  settings.hour24 = false;
  persistSettings();
  tickClocks();
});

document.getElementById("set-hour-24").addEventListener("click", () => {
  settings.hour24 = true;
  persistSettings();
  tickClocks();
});

document.getElementById("set-auto-alert").addEventListener("change", (e) => {
  settings.autoAlert = e.target.checked;
  persistSettings();
});

document.getElementById("set-sound-alert").addEventListener("change", (e) => {
  settings.soundAlert = e.target.checked;
  persistSettings();
});

function triggerAlertBeep() {
  if (!settings.soundAlert) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {
    // Ignore audio context restriction errors
  }
}

document.getElementById("top-notify-btn").addEventListener("click", async () => {
  if ("Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  triggerAlertBeep();
  alert("Notifications enabled for Pro Ethio-Greg Calendar & Calculator.");
});

document.getElementById("set-test-alert-btn").addEventListener("click", () => {
  triggerAlertBeep();
  alert("Test alert triggered! (የማንቂያ ሙከራ ተሳክቷል)");
});

document.getElementById("set-reset-all-btn").addEventListener("click", () => {
  if (!confirm("Reset all settings and notes?")) return;
  localStorage.removeItem(SETTINGS_KEY);
  localStorage.removeItem(NOTES_KEY);
  settings = { ...DEFAULT_SETTINGS };
  notesStore = {};
  applyTheme();
  applyLanguageUI();
});

document.addEventListener("keydown", (e) => {
  if (mainApp.classList.contains("hidden")) return;
  if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.key === "Escape") closeDrawer();
  if (e.key.toLowerCase() === "t") {
    selectedJdn = todayJdn;
    viewEth = { year: todayEth.year, month: todayEth.month };
    renderAll();
  }
  if (e.key === "ArrowLeft") document.getElementById("prev-month-btn").click();
  if (e.key === "ArrowRight") document.getElementById("next-month-btn").click();
});

function renderAll() {
  renderCalendar();
  renderYear13();
  renderHolidays();
  renderNotes();
}

applyTheme();
initCalculatorForms();
updateTimerReadout();
applyLanguageUI();
