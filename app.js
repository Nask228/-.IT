const practiceModules = [
  {
    id: 1,
    category: "security",
    categoryLabel: "Безопасность",
    title: "Техника безопасности и научная организация труда",
    goal: "Понять правила безопасной работы, режим труда и ответственность на предприятии.",
    deliverable: "Инструктаж, чек-лист рабочего места",
    tools: ["Инструктаж", "Чек-лист"]
  },
  {
    id: 2,
    category: "frontend",
    categoryLabel: "CSS3",
    title: "Применение стилей CSS3",
    goal: "Оформить внешний вид веб-страницы: сетка, цвета, адаптивность и состояния элементов.",
    deliverable: "Адаптивный интерфейс",
    tools: ["CSS variables", "Grid", "Media queries"]
  },
  {
    id: 3,
    category: "frontend",
    categoryLabel: "Фреймворки",
    title: "Интеграция React, Vue и Bootstrap",
    goal: "Понять, как фреймворки и UI-компоненты расширяют функциональность проекта.",
    deliverable: "Компонентная структура",
    tools: ["React", "Vue", "Bootstrap"]
  },
  {
    id: 4,
    category: "backend",
    categoryLabel: "API",
    title: "Связь front-end и back-end частей",
    goal: "Использовать fetch и JSON для обмена данными между интерфейсом и сервером.",
    deliverable: "Демо API-запроса",
    tools: ["fetch", "JSON", "REST"]
  },
  {
    id: 5,
    category: "backend",
    categoryLabel: "Сервер",
    title: "Настройка среды back-end-разработки и локального сервера",
    goal: "Настроить локальный сервер, endpoint и проверку маршрутов.",
    deliverable: "План запуска localhost",
    tools: ["Java", "Spring Boot", "localhost"]
  },
  {
    id: 6,
    category: "database",
    categoryLabel: "SQL",
    title: "Составление и выполнение SQL-запросов",
    goal: "Составлять SELECT, INSERT и UPDATE для данных внутри web-приложения.",
    deliverable: "SQL-консоль",
    tools: ["SQL", "Таблицы", "Запросы"]
  },
  {
    id: 7,
    category: "backend",
    categoryLabel: "Серверная часть",
    title: "Разработка, тестирование и внедрение серверной части",
    goal: "Подготовить server-side, проверить API и описать ввод в эксплуатацию.",
    deliverable: "Чек-лист тестирования",
    tools: ["Тестирование", "Логи", "Релиз"]
  },
  {
    id: 8,
    category: "frontend",
    categoryLabel: "Web",
    title: "Создание сайта с использованием web-технологий",
    goal: "Собрать полноценный сайт из HTML, CSS, JavaScript и интерактивных блоков.",
    deliverable: "Готовая страница",
    tools: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: 9,
    category: "backend",
    categoryLabel: "Автоматизация",
    title: "Автоматизированный сбор и обработка данных",
    goal: "Собрать данные прогресса и сформировать отчет для практики.",
    deliverable: "JSON-отчет",
    tools: ["Blob", "Download", "Report"]
  },
  {
    id: 10,
    category: "security",
    categoryLabel: "Инфобез",
    title: "Основы информационной безопасности веб-ресурсов",
    goal: "Разобрать базовые угрозы: доступы, формы, cookie, SQL injection и журналы.",
    deliverable: "Чек-лист безопасности",
    tools: ["HTTPS", "Валидация", "Аудит"]
  },
  {
    id: 11,
    category: "security",
    categoryLabel: "Плагины",
    title: "Установка и использование плагинов безопасности",
    goal: "Планировать установку, обновление и проверку security modules.",
    deliverable: "Политика плагинов",
    tools: ["WAF", "Backup", "Scanner"]
  },
  {
    id: 12,
    category: "cms",
    categoryLabel: "CMS",
    title: "Политика безопасности и управление доступом в CMS",
    goal: "Организовать роли, права пользователей и правила публикации.",
    deliverable: "Матрица доступа",
    tools: ["Роли", "Права", "CMS"]
  }
];

const storageKey = "webPracticeCompleted";
const filters = document.querySelectorAll("[data-filter]");
const moduleGrid = document.querySelector("#moduleGrid");
const moduleSearch = document.querySelector("#moduleSearch");
const loadApiButton = document.querySelector("#loadApi");
const apiStatus = document.querySelector("#apiStatus");
const apiResult = document.querySelector("#apiResult");
const sqlSelect = document.querySelector("#sqlSelect");
const sqlCode = document.querySelector("#sqlCode");
const sqlResult = document.querySelector("#sqlResult");
const securityInputs = document.querySelectorAll("[data-risk]");
const securityScore = document.querySelector("#securityScore");
const securityBar = document.querySelector("#securityBar");
const reportPreview = document.querySelector("#reportPreview");
const downloadReport = document.querySelector("#downloadReport");

let activeFilter = "all";
let searchValue = "";

const completed = new Set(readCompleted());

function readCompleted() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch (error) {
    return [];
  }
}

function saveCompleted() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch (error) {
    // Local storage can be unavailable in restricted browser modes.
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getVisibleModules() {
  const query = searchValue.trim().toLowerCase();
  return practiceModules.filter((module) => {
    const matchesFilter = activeFilter === "all" || module.category === activeFilter;
    const searchable = `${module.title} ${module.goal} ${module.deliverable} ${module.tools.join(" ")}`.toLowerCase();
    const matchesSearch = !query || searchable.includes(query);
    return matchesFilter && matchesSearch;
  });
}

function renderModules() {
  const visibleModules = getVisibleModules();

  if (!visibleModules.length) {
    moduleGrid.innerHTML = '<div class="empty-state">По этому фильтру пока ничего не найдено.</div>';
    return;
  }

  moduleGrid.innerHTML = visibleModules.map((module) => {
    const isDone = completed.has(module.id);
    const tools = module.tools.map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`).join("");

    return `
      <article class="module-card ${isDone ? "is-done" : ""}">
        <div class="module-top">
          <span class="module-number">${String(module.id).padStart(2, "0")}</span>
          <span class="tag ${module.category}">${escapeHtml(module.categoryLabel)}</span>
        </div>
        <h3>${escapeHtml(module.title)}</h3>
        <p>${escapeHtml(module.goal)}</p>
        <dl class="module-meta">
          <div>
            <dt>Результат</dt>
            <dd>${escapeHtml(module.deliverable)}</dd>
          </div>
          <div>
            <dt>Инструменты</dt>
            <dd class="tag-row">${tools}</dd>
          </div>
        </dl>
        <button class="check-action" type="button" data-complete="${module.id}" aria-pressed="${isDone}">
          ${isDone ? "Готово" : "Отметить"}
        </button>
      </article>
    `;
  }).join("");
}

function updateStats() {
  const progress = Math.round((completed.size / practiceModules.length) * 100);
  document.querySelector('[data-stat="total"]').textContent = practiceModules.length;
  document.querySelector('[data-stat="progress"]').textContent = `${progress}%`;
  renderReportPreview();
}

function attachModuleEvents() {
  moduleGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-complete]");
    if (!button) return;

    const id = Number(button.dataset.complete);
    if (completed.has(id)) {
      completed.delete(id);
    } else {
      completed.add(id);
    }

    saveCompleted();
    renderModules();
    updateStats();
  });
}

function renderApiTable(data) {
  apiResult.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Модуль</th>
          <th>Категория</th>
          <th>Результат</th>
        </tr>
      </thead>
      <tbody>
        ${data.items.map((item) => `
          <tr>
            <td>${item.id}</td>
            <td>${escapeHtml(item.title)}</td>
            <td>${escapeHtml(item.category)}</td>
            <td>${escapeHtml(item.deliverable)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

async function loadApiData() {
  const payload = {
    endpoint: "/api/practice/modules",
    method: "GET",
    generatedAt: new Date().toISOString(),
    items: practiceModules.slice(0, 6).map((module) => ({
      id: module.id,
      title: module.title,
      category: module.categoryLabel,
      deliverable: module.deliverable
    }))
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  loadApiButton.disabled = true;
  apiStatus.textContent = "Загрузка: fetch('/api/practice/modules')";

  try {
    const response = await fetch(url);
    const data = await response.json();
    apiStatus.textContent = `Успешно: получено ${data.items.length} записей JSON, ${new Date(data.generatedAt).toLocaleString("ru-RU")}`;
    renderApiTable(data);
  } catch (error) {
    apiStatus.textContent = "Ошибка: JSON не загрузился";
  } finally {
    loadApiButton.disabled = false;
    URL.revokeObjectURL(url);
  }
}

const sqlQueries = {
  select: {
    code: `SELECT id, title, category, deliverable
FROM practice_modules
WHERE category IN ('frontend', 'backend')
ORDER BY id ASC;`,
    rows: practiceModules
      .filter((module) => module.category === "frontend" || module.category === "backend")
      .slice(0, 6)
  },
  insert: {
    code: `INSERT INTO practice_modules (title, category, deliverable)
VALUES ('Аудит доступа CMS', 'cms', 'Матрица доступа');`,
    rows: [
      { id: 13, title: "Аудит доступа CMS", categoryLabel: "CMS", deliverable: "Матрица доступа" }
    ]
  },
  update: {
    code: `UPDATE practice_modules
SET status = 'completed'
WHERE id = 4;`,
    rows: [
      { id: 4, title: "Связь front-end и back-end частей", categoryLabel: "API", deliverable: "Статус: выполнено" }
    ]
  }
};

function renderSql() {
  const query = sqlQueries[sqlSelect.value];
  sqlCode.textContent = query.code;
  sqlResult.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Название</th>
          <th>Категория</th>
          <th>Результат</th>
        </tr>
      </thead>
      <tbody>
        ${query.rows.map((row) => `
          <tr>
            <td>${row.id}</td>
            <td>${escapeHtml(row.title)}</td>
            <td>${escapeHtml(row.categoryLabel)}</td>
            <td>${escapeHtml(row.deliverable)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function updateSecurityScore() {
  const checked = [...securityInputs].filter((input) => input.checked).length;
  const score = Math.round((checked / securityInputs.length) * 100);
  securityScore.textContent = `${score}%`;
  securityBar.style.width = `${score}%`;
  securityBar.style.background = score >= 80 ? "var(--success)" : score >= 50 ? "var(--amber)" : "var(--coral)";
  document.querySelector('[data-stat="security"]').textContent = `${score}%`;
  renderReportPreview();
}

function buildReport() {
  const completedModules = practiceModules
    .filter((module) => completed.has(module.id))
    .map((module) => ({
      id: module.id,
      title: module.title,
      category: module.categoryLabel
    }));

  return {
    project: "Сайт по плану учебной практики",
    generatedAt: new Date().toISOString(),
    totalModules: practiceModules.length,
    completedModules,
    securityScore: securityScore.textContent,
    enabledSecurityMeasures: [...securityInputs]
      .filter((input) => input.checked)
      .map((input) => input.dataset.risk)
  };
}

function renderReportPreview() {
  if (!reportPreview) return;

  const report = buildReport();
  reportPreview.textContent = JSON.stringify({
    "всегоТем": report.totalModules,
    "выполнено": report.completedModules.length,
    "оценкаБезопасности": report.securityScore,
    "мерыЗащиты": report.enabledSecurityMeasures.length
  }, null, 2);
}

function downloadJsonReport() {
  const report = buildReport();
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "practice-report.json";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function init() {
  renderModules();
  renderSql();
  updateSecurityScore();
  updateStats();
  attachModuleEvents();

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filters.forEach((item) => item.classList.toggle("is-active", item === button));
      renderModules();
    });
  });

  moduleSearch.addEventListener("input", (event) => {
    searchValue = event.target.value;
    renderModules();
  });

  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  loadApiButton.addEventListener("click", loadApiData);
  sqlSelect.addEventListener("change", renderSql);
  securityInputs.forEach((input) => input.addEventListener("change", updateSecurityScore));
  downloadReport.addEventListener("click", downloadJsonReport);
}

init();
