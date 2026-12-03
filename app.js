"use strict";

const icons = {
    compass:
        '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    bookmark: '<path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z"/>',
    "check-square":
        '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 2.5 2.5L16 9"/>',
    "check-circle":
        '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    "life-buoy":
        '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 4 4m4.8 4.8 4 4m0-12.8-4 4m-4.8 4.8-4 4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    flask: '<path d="M9 3h6m-5 0v7l-5 7a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-7V3M7.5 14h9"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    calendar:
        '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
    basket: '<path d="m3 10 2.5 9h13l2.5-9H3Zm4 0 3-6m7 6-3-6m-4 9v3m4-3v3"/>',
    wallet: '<path d="M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14v9H6a3 3 0 0 1-3-3V7m17 6h-4a1.5 1.5 0 0 0 0 3h4"/>',
    bus: '<rect x="5" y="3" width="14" height="16" rx="3"/><path d="M5 11h14M8 19v2m8-2v2m-8-6h.01m8 0h.01M9 6h6"/>',
    laptop: '<rect x="5" y="4" width="14" height="12" rx="1.5"/><path d="M5 16l-2 4h18l-2-4"/>',
    heart: '<path d="M20.5 9a4.5 4.5 0 0 0-8.5-2 4.5 4.5 0 0 0-8.5 2C3.5 13 12 19.5 12 19.5S20.5 13 20.5 9Z"/>',
    access: '<circle cx="12" cy="5" r="2"/><path d="m4 9 8 2 8-2m-8 2v4m0-1-4 7m4-7 4 7"/>',
    briefcase:
        '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12a22 22 0 0 0 18 0m-9 0v3"/>',
    pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    edit: '<path d="m4 16-1 5 5-1L20 8l-4-4L4 16Zm10-10 4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
};

function icon(name) {
    return `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
});

const get = (id) => document.getElementById(id);
const resourceById = new Map(
    resources.map((resource) => [resource.id, resource]),
);
const bookmarkKey = "tigerpath.bookmarks.v1";
const taskKey = "tigerpath.tasks.v1";
const search = get("search");
const category = get("category");
const availability = get("availability");
const sort = get("sort");
const taskDialog = get("task-dialog");
const resourceDialog = get("resource-dialog");
const deleteDialog = get("delete-dialog");
const taskForm = get("task-form");
const taskTitle = get("task-title");
const taskDate = get("task-date");
const taskResource = get("task-resource");
const dateDisplay = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
});
const availabilityLabels = {
    campus: "On campus",
    online: "Online",
    both: "Campus + online",
};
const views = ["directory", "saved", "tasks"];
let activeView = "";
let feedbackTimer;
let editingTaskId = null;
let deletingTaskId = null;

// Storage can be blocked in some browsers. Keep the session usable and explain
// when a change will only last until the page closes.
function readArray(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let bookmarks = [
    ...new Set(readArray(bookmarkKey).filter((id) => resourceById.has(id))),
];
let tasks = readArray(taskKey).filter(
    (task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        typeof task.complete === "boolean" &&
        (task.date === "" || isValidDate(task.date)),
);

function saveArray(key, data, message) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        announce(message);
    } catch {
        announce(
            message +
                " Browser storage is unavailable. This change lasts until you refresh or close this page.",
        );
    }
}

function announce(message) {
    const feedback = get("feedback");
    window.clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedback.classList.add("is-visible");
    feedbackTimer = window.setTimeout(() => {
        feedback.classList.remove("is-visible");
    }, 4800);
}

function option(text, value) {
    const element = document.createElement("option");
    element.textContent = text;
    element.value = value;
    return element;
}

Object.entries(categories).forEach(([id, data]) =>
    category.append(option(data.name, id)),
);
[...resources]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((resource) => {
        taskResource.append(option(resource.name, resource.id));
    });

function resultLabel(count, label) {
    return `${count} ${label}${count === 1 ? "" : "s"}`;
}

function updateNavCount(id, value) {
    const count = get(id);
    count.hidden = value === 0;
    count.textContent = value;
}

function emptyState(heading, message, iconName, action = "") {
    return `<div class="empty-state">${icon(iconName)}<h3>${heading}</h3><p>${message}</p>${action}</div>`;
}

function bookmarkButton(resource) {
    return `<button type="button" class="icon-button" data-action="bookmark" data-id="${resource.id}"
    aria-label="Bookmark ${resource.name}" aria-pressed="${bookmarks.includes(resource.id)}">${icon("bookmark")}</button>`;
}

function resourceCard(resource) {
    const group = categories[resource.category];
    // This markup uses only the curated records. Task titles are set with textContent below.
    return `<article class="resource-card" data-category="${resource.category}">
    <div class="card-top">
      <span class="category-label"><span class="category-icon">${icon(group.icon)}</span>${group.name}</span>
      ${bookmarkButton(resource)}
    </div>
    <h3>${resource.name}</h3>
    <p class="card-description">${resource.description}</p>
    <div class="card-bottom">
      <span class="remote-badge">${icon(resource.mode === "campus" ? "pin" : "globe")}${availabilityLabels[resource.mode]}</span>
      <button class="text-button" type="button" data-action="details" data-id="${resource.id}" aria-label="View details for ${resource.name}">View details</button>
    </div>
  </article>`;
}

function renderDirectory() {
    const words = search.value
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
    const selectedCategory = category.value;
    const selectedMode = availability.value;
    const results = resources.filter((resource) => {
        const searchable =
            `${resource.name} ${resource.description}`.toLowerCase();
        const matchesSearch = words.every((word) => searchable.includes(word));
        const matchesCategory =
            !selectedCategory || selectedCategory === resource.category;
        // A hybrid resource also matches a student looking for either one of its formats.
        const matchesMode =
            !selectedMode ||
            selectedMode === resource.mode ||
            resource.mode === "both";
        return matchesSearch && matchesCategory && matchesMode;
    });

    if (sort.value === "name") {
        results.sort((a, b) => a.name.localeCompare(b.name));
    }

    get("result-count").textContent = resultLabel(results.length, "resource");
    get("clear-filters").hidden =
        !words.length &&
        !selectedCategory &&
        !selectedMode &&
        sort.value === "featured";
    get("resource-grid").innerHTML = results.length
        ? results.map(resourceCard).join("")
        : emptyState(
              "No resources found",
              "Try a shorter search or clear the filters to see all campus resources.",
              "search",
              '<button class="ui-button secondary-button" type="button" data-action="clear">Clear filters</button>',
          );
}

function renderSaved() {
    const saved = bookmarks.map((id) => resourceById.get(id));
    get("saved-results").textContent = resultLabel(
        saved.length,
        "saved resource",
    );
    get("saved-grid").innerHTML = saved.length
        ? saved.map(resourceCard).join("")
        : emptyState(
              "No saved resources yet",
              "Use the bookmark button on any resource to save it here.",
              "bookmark",
              '<a class="ui-button secondary-button" href="#directory">Explore resources</a>',
          );
}

function showView(moveFocus = false) {
    const hash = location.hash.slice(1);
    const nextView = views.includes(hash) ? hash : "directory";
    if (nextView === activeView) return;
    activeView = nextView;
    views.forEach((id) => {
        get(`${id}-view`).hidden = id !== activeView;
    });
    document.querySelectorAll("[data-view]").forEach((link) => {
        if (link.dataset.view === activeView)
            link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
    if (moveFocus) {
        get(`${activeView}-title`).focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }
}

function openResource(resource) {
    get("resource-detail").innerHTML = `<div class="resource-detail">
    <h2 id="resource-dialog-title">${resource.name}</h2>
    <p>${resource.description}</p>
    <dl><dt>Who it’s for</dt><dd>${resource.audience}</dd>
      <dt>Where to find it</dt><dd>${resource.location}</dd>
      <dt>A good next step</dt><dd>${resource.next}</dd></dl>
    <p class="resource-note">Confirm current hours and requirements with the office.</p>
    <div class="dialog-actions">
      <a class="ui-button primary-button" href="${resource.url}" target="_blank" rel="noopener">Official FHSU page<span class="visually-hidden"> (opens in a new tab)</span></a>
      <button class="ui-button secondary-button" type="button" data-action="add-task" data-id="${resource.id}">${icon("plus")}Add a task</button>
    </div>
  </div>`;
    resourceDialog.showModal();
}

function toggleBookmark(button) {
    const id = button.dataset.id;
    const index = bookmarks.indexOf(id);
    if (index === -1) bookmarks.push(id);
    else bookmarks.splice(index, 1);
    const isSaved = index === -1;
    saveArray(
        bookmarkKey,
        bookmarks,
        `${resourceById.get(id).name} ${isSaved ? "saved" : "removed from saved resources"}.`,
    );
    updateNavCount("saved-count", bookmarks.length);
    if (activeView === "saved") {
        renderSaved();
        const buttons = get("saved-grid").querySelectorAll(
            '[data-action="bookmark"]',
        );
        (
            buttons[Math.min(index, buttons.length - 1)] || get("saved-title")
        ).focus();
        renderDirectory();
    } else {
        button.setAttribute("aria-pressed", String(isSaved));
        renderSaved();
    }
}

function isValidDate(value) {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        value < "1900-01-01"
    )
        return false;
    const date = new Date(value + "T12:00:00Z");
    return (
        Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
    );
}

// A date input yields YYYY-MM-DD. Compare that string directly to sort and
// format from local noon so a date stays the same regardless of time zone.
function sortTasks(a, b) {
    return (a.date || "9999-99-99").localeCompare(b.date || "9999-99-99");
}

function taskItem(task) {
    const item = document.createElement("li");
    const resource = resourceById.get(task.resourceId);
    const taskToggleIcon = task.complete ? "check" : "circle";
    item.className = "task-item";
    item.dataset.complete = task.complete;
    item.innerHTML = `<button type="button" class="icon-button" data-action="toggle-task" aria-pressed="${task.complete}">${icon(taskToggleIcon)}</button>
    <div class="task-copy"><h3></h3><div class="task-meta"></div></div>
    <div class="task-tools">
      <button class="icon-button" type="button" data-action="edit-task">${icon("edit")}</button>
      <button class="icon-button" type="button" data-action="delete-task">${icon("trash")}</button>
    </div>`;
    item.querySelector("h3").textContent = task.title;
    const meta = item.querySelector(".task-meta");
    if (task.date) {
        const time = document.createElement("time");
        time.dateTime = task.date;
        time.textContent =
            "Due " + dateDisplay.format(new Date(task.date + "T12:00:00"));
        meta.append(time);
    } else {
        meta.textContent = "No due date";
    }
    if (resource) {
        const link = document.createElement("button");
        link.type = "button";
        link.className = "text-button";
        link.dataset.action = "details";
        link.dataset.id = resource.id;
        link.textContent = resource.name;
        meta.append(link);
    }
    const labels = {
        "toggle-task": "Completed",
        "edit-task": "Edit",
        "delete-task": "Delete",
    };
    item.querySelectorAll(".icon-button").forEach((button) => {
        button.dataset.id = task.id;
        button.title =
            button.dataset.action === "toggle-task"
                ? task.complete
                    ? "Move to upcoming"
                    : "Mark complete"
                : labels[button.dataset.action];
        button.setAttribute(
            "aria-label",
            `${labels[button.dataset.action]}: ${task.title}`,
        );
    });
    return item;
}

function renderTaskGroup(group, items, title, message, iconName) {
    get(`${group}-count`).textContent = items.length;
    const container = get(`${group}-list`);
    if (items.length === 0) {
        container.innerHTML = emptyState(title, message, iconName);
        return;
    }
    const list = document.createElement("ul");
    list.className = "task-list";
    items.forEach((task) => list.append(taskItem(task)));
    container.replaceChildren(list);
}

function renderTasks() {
    const upcoming = tasks.filter((task) => !task.complete).sort(sortTasks);
    const completed = tasks.filter((task) => task.complete).sort(sortTasks);
    renderTaskGroup(
        "upcoming",
        upcoming,
        "No upcoming tasks",
        "Add one small step you can take next.",
        "calendar",
    );
    renderTaskGroup(
        "completed",
        completed,
        "No completed tasks",
        "Tasks you finish will show up here.",
        "check-circle",
    );
    updateNavCount("task-count", upcoming.length);
}

function fieldError(field, message = "") {
    const error = get(`${field.id}-error`);
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
}

function openTask(task = null, resourceId = "") {
    editingTaskId = task?.id || null;
    get("task-dialog-title").textContent = task ? "Edit task" : "Add a task";
    taskForm.reset();
    taskTitle.value = task?.title || "";
    taskDate.value = task?.date || "";
    taskResource.value = task?.resourceId || resourceId;
    if (taskResource.selectedIndex < 0) taskResource.value = "";
    fieldError(taskTitle);
    fieldError(taskDate);
    if (resourceDialog.open) resourceDialog.close();
    taskDialog.showModal();
}

function findTaskControl(action, id) {
    return [
        ...get("tasks-view").querySelectorAll(`[data-action="${action}"]`),
    ].find((button) => button.dataset.id === id);
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskTitle.value.trim();
    const date = taskDate.value;
    const missingTitle = !title;
    const invalidDate =
        !taskDate.validity.valid || (date && !isValidDate(date));
    fieldError(
        taskTitle,
        missingTitle
            ? "Enter a short task, such as “Check the tutoring schedule.”"
            : "",
    );
    fieldError(
        taskDate,
        invalidDate
            ? "Enter a valid date between 1900 and 9999, or leave the field blank."
            : "",
    );

    if (missingTitle || invalidDate) {
        (missingTitle ? taskTitle : taskDate).focus();
        return;
    }

    const editing = tasks.find((task) => task.id === editingTaskId);
    const data = { title, date, resourceId: taskResource.value };
    if (editing) Object.assign(editing, data);
    else
        tasks.push({
            ...data,
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            complete: false,
        });
    taskDialog.close();
    renderTasks();
    if (editing) findTaskControl("edit-task", editing.id)?.focus();
    saveArray(taskKey, tasks, editing ? "Task updated." : "Task saved.");
});

taskTitle.addEventListener("input", () => {
    if (taskTitle.value.trim()) fieldError(taskTitle);
});
taskDate.addEventListener("input", () => {
    if (taskDate.validity.valid) fieldError(taskDate);
});

get("resource-filters").addEventListener("submit", (event) =>
    event.preventDefault(),
);
search.addEventListener("input", renderDirectory);
[category, availability, sort].forEach((control) =>
    control.addEventListener("change", renderDirectory),
);
window.addEventListener("hashchange", () => showView(true));
document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    get("main").focus();
});

// A single listener also handles the buttons that get rendered after filtering.
document.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const { action, id } = button.dataset;
    const task = tasks.find((item) => item.id === id);
    switch (action) {
        case "clear":
            get("resource-filters").reset();
            sort.value = "featured";
            renderDirectory();
            search.focus();
            break;
        case "details":
            openResource(resourceById.get(id));
            break;
        case "bookmark":
            toggleBookmark(button);
            break;
        case "add-task":
            openTask(null, id);
            break;
        case "edit-task":
            if (task) openTask(task);
            break;
        case "toggle-task":
            if (!task) break;
            task.complete = !task.complete;
            renderTasks();
            findTaskControl("toggle-task", id)?.focus();
            saveArray(
                taskKey,
                tasks,
                task.complete
                    ? "Task marked complete."
                    : "Task moved to upcoming.",
            );
            break;
        case "delete-task":
            if (!task) break;
            deletingTaskId = task.id;
            get("delete-description").textContent =
                `“${task.title}” will be removed from your next steps.`;
            deleteDialog.showModal();
            break;
        case "confirm-delete": {
            const removed = tasks.find((item) => item.id === deletingTaskId);
            if (!removed) break;
            tasks = tasks.filter((item) => item.id !== deletingTaskId);
            deleteDialog.close();
            renderTasks();
            get(
                removed.complete ? "completed-title" : "upcoming-title",
            ).focus();
            saveArray(taskKey, tasks, "Task removed.");
            break;
        }
        case "close-dialog":
            button.closest("dialog").close();
            break;
        case "about":
            get("about-dialog").showModal();
            break;
    }
});

renderDirectory();
renderSaved();
renderTasks();
updateNavCount("saved-count", bookmarks.length);
showView();
