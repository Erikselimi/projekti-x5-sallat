const STORAGE_KEY = "school-room-reservations";

const defaultReservations = [
    { id: 1, room: "Laboratori i TIK-ut", date: "2027-01-12", start: "09:00", end: "10:30", person: "Mësimdhënësi 1", status: "Miratuar" },
    { id: 2, room: "Salla e Muzikës", date: "2027-01-13", start: "11:00", end: "12:00", person: "Mësimdhënësi 2", status: "Në pritje" },
    { id: 3, room: "Salla e Konferencave", date: "2027-01-14", start: "13:00", end: "14:30", person: "Kryetari i klubit", status: "Miratuar" },
    { id: 4, room: "Salla e Sportit", date: "2027-01-15", start: "10:00", end: "11:00", person: "Mësuesi i sportit", status: "Anuluar" },
    { id: 5, room: "Salla e aktiviteteve", date: "2027-01-16", start: "12:00", end: "13:00", person: "Koordinatori i aktiviteteve", status: "Miratuar" }
];

let reservations = loadReservations();
let editingId = null;

const elements = {
    body: document.querySelector("#reservations-body"),
    recentBody: document.querySelector("#recent-reservations-body"),
    recentEmpty: document.querySelector("#recent-empty-message"),
    search: document.querySelector("#search-input"),
    statusFilter: document.querySelector("#status-filter"),
    formWrap: document.querySelector("#form-wrap"),
    form: document.querySelector("#reservation-form"),
    formTitle: document.querySelector("#form-title"),
    formMessage: document.querySelector("#form-message"),
    room: document.querySelector("#room-input"),
    date: document.querySelector("#date-input"),
    start: document.querySelector("#start-input"),
    end: document.querySelector("#end-input"),
    person: document.querySelector("#person-input"),
    statusHelp: document.querySelector("#status-help"),
    empty: document.querySelector("#empty-message"),
    total: document.querySelector("#total-stat"),
    approved: document.querySelector("#approved-stat"),
    pending: document.querySelector("#pending-stat")
};

function loadReservations() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [...defaultReservations];
    } catch (error) {
        console.error("Nuk u ngarkuan rezervimet nga localStorage:", error);
        return [...defaultReservations];
    }
}

function saveReservations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

function formatDate(date) {
    const parts = date.split("-");
    return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0]}` : date;
}

function getLocalDateValue() {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return localDate.toISOString().slice(0, 10);
}

function escapeStatusClass(status) {
    if (status === "Miratuar") return "status-miratuar";
    if (status === "Anuluar") return "status-anuluar";
    return "status-ne-pritje";
}

function renderReservations() {
    const searchText = elements.search.value.trim().toLowerCase();
    const statusText = elements.statusFilter.value;
    const filtered = reservations.filter((item) => {
        const matchesSearch = item.room.toLowerCase().includes(searchText) ||
            item.person.toLowerCase().includes(searchText);
        const matchesStatus = statusText === "all" || item.status === statusText;
        return matchesSearch && matchesStatus;
    });

    elements.body.replaceChildren();
    for (const item of filtered) {
        const row = document.createElement("tr");

        const roomCell = document.createElement("td");
        roomCell.textContent = item.room;
        const dateCell = document.createElement("td");
        dateCell.textContent = formatDate(item.date);
        const timeCell = document.createElement("td");
        timeCell.textContent = `${item.start}–${item.end}`;
        const personCell = document.createElement("td");
        personCell.textContent = item.person;
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");
        statusBadge.className = `status ${escapeStatusClass(item.status)}`;
        statusBadge.textContent = item.status;
        statusCell.append(statusBadge);
        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "action-button";
        editButton.textContent = "Ndrysho";
        editButton.dataset.action = "edit";
        editButton.dataset.id = String(item.id);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "action-button delete";
        deleteButton.textContent = "Fshi";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = String(item.id);

        actionsCell.append(editButton);
        if (item.status !== "Anuluar") {
            const cancelBookingButton = document.createElement("button");
            cancelBookingButton.type = "button";
            cancelBookingButton.className = "action-button cancel";
            cancelBookingButton.textContent = "Anulo";
            cancelBookingButton.dataset.action = "cancel";
            cancelBookingButton.dataset.id = String(item.id);
            actionsCell.append(cancelBookingButton);
        }
        actionsCell.append(deleteButton);
        row.append(roomCell, dateCell, timeCell, personCell, statusCell, actionsCell);
        elements.body.append(row);
    }

    elements.empty.hidden = filtered.length !== 0;
    elements.total.textContent = String(reservations.length);
    elements.approved.textContent = String(reservations.filter((item) => item.status === "Miratuar").length);
    elements.pending.textContent = String(reservations.filter((item) => item.status === "Në pritje").length);

    const recent = [...reservations].sort((a, b) =>
        `${b.date}T${b.start}`.localeCompare(`${a.date}T${a.start}`)
    ).slice(0, 5);
    elements.recentBody.replaceChildren();
    for (const item of recent) {
        const row = document.createElement("tr");
        const values = [item.room, formatDate(item.date), `${item.start}–${item.end}`, item.person];
        for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        }
        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = `status ${escapeStatusClass(item.status)}`;
        badge.textContent = item.status;
        statusCell.append(badge);
        row.append(statusCell);
        elements.recentBody.append(row);
    }
    elements.recentEmpty.hidden = recent.length !== 0;
}

function openForm(item = null) {
    editingId = item ? item.id : null;
    elements.formTitle.textContent = item ? "Ndrysho rezervimin" : "Shto rezervim";
    elements.formMessage.textContent = "";
    elements.room.value = item ? item.room : "";
    elements.date.value = item ? item.date : "";
    elements.date.min = item && item.date < getLocalDateValue() ? item.date : getLocalDateValue();
    elements.start.value = item ? item.start : "";
    elements.end.value = item ? item.end : "";
    elements.person.value = item ? item.person : "";
    elements.statusHelp.textContent = item
        ? "Statusin mund ta ndryshosh me veprimin Anulo në listën e rezervimeve."
        : "Rezervimi i ri nis si Në pritje. Nëse nuk duhet më, anuloje nga lista.";
    elements.formWrap.hidden = false;
    elements.room.focus();
}

function closeForm() {
    editingId = null;
    elements.form.reset();
    elements.formMessage.textContent = "";
    elements.formWrap.hidden = true;
}

function validateReservation() {
    if (!elements.room.value || !elements.date.value || !elements.start.value ||
        !elements.end.value || !elements.person.value.trim()) {
        return "Plotëso të gjitha fushat.";
    }
    if (!editingId && elements.date.value < getLocalDateValue()) {
        return "Data e rezervimit nuk mund të jetë në të kaluarën.";
    }
    if (elements.person.value.trim().length < 3) {
        return "Emri i rezervuesit duhet të ketë të paktën 3 shkronja.";
    }
    if (elements.end.value <= elements.start.value) {
        return "Ora e mbarimit duhet të jetë pas orës së fillimit.";
    }

    const overlap = reservations.some((item) =>
        item.id !== editingId &&
        item.room === elements.room.value &&
        item.date === elements.date.value &&
        item.status !== "Anuluar" &&
        elements.start.value < item.end &&
        elements.end.value > item.start
    );
    if (overlap) {
        return "Kjo sallë është rezervuar tashmë në intervalin e zgjedhur.";
    }
    return "";
}

elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = validateReservation();
    if (error) {
        elements.formMessage.textContent = error;
        return;
    }

    const reservation = {
        id: editingId || Date.now(),
        room: elements.room.value,
        date: elements.date.value,
        start: elements.start.value,
        end: elements.end.value,
        person: elements.person.value.trim(),
        status: editingId
            ? reservations.find((item) => item.id === editingId)?.status || "Në pritje"
            : "Në pritje"
    };

    if (editingId) {
        reservations = reservations.map((item) => item.id === editingId ? reservation : item);
    } else {
        reservations.push(reservation);
    }

    saveReservations();
    closeForm();
    renderReservations();
});

elements.body.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
        const reservation = reservations.find((item) => item.id === id);
        if (reservation) openForm(reservation);
    }

    if (button.dataset.action === "delete") {
        const reservation = reservations.find((item) => item.id === id);
        if (reservation && window.confirm(`Fshi rezervimin për “${reservation.room}”?`)) {
            reservations = reservations.filter((item) => item.id !== id);
            saveReservations();
            renderReservations();
        }
    }

    if (button.dataset.action === "cancel") {
        const reservation = reservations.find((item) => item.id === id);
        if (reservation && reservation.status !== "Anuluar" &&
            window.confirm(`Anulo rezervimin për “${reservation.room}”? Ai nuk do të llogaritet më si rezervim aktiv.`)) {
            reservation.status = "Anuluar";
            saveReservations();
            renderReservations();
        }
    }
});

elements.search.addEventListener("input", renderReservations);
elements.statusFilter.addEventListener("change", renderReservations);
function showView(viewName) {
    const isReservations = viewName === "reservations";
    document.querySelector("#dashboard-view").hidden = isReservations;
    document.querySelector("#reservations-view").hidden = !isReservations;
    document.querySelector("#page-title").textContent = isReservations ? "Rezervimet" : "Paneli kryesor";
    document.querySelectorAll(".nav-button").forEach((item) => {
        const isActive = item.dataset.view === viewName;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-current", isActive ? "page" : "false");
    });
}

document.querySelector("#new-reservation-button").addEventListener("click", () => {
    showView("reservations");
    openForm();
});
document.querySelector("#cancel-button").addEventListener("click", closeForm);

document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => {
        showView(button.dataset.view);
    });
});

showView("dashboard");
renderReservations();
