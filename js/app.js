let reservations = [];
let editingId = null;
let liveChannel = null;
const clientConfig = window.SUPABASE_CONFIG;
const supabaseClient = clientConfig?.url && clientConfig?.publishableKey
    ? window.supabase.createClient(clientConfig.url, clientConfig.publishableKey)
    : null;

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

async function loadReservations() {
    const { data, error } = await supabaseClient
        .from("reservations")
        .select("id, room, booking_date, start_time, end_time, person, status")
        .order("booking_date", { ascending: true })
        .order("start_time", { ascending: true });
    if (error) throw error;
    reservations = data.map((row) => ({
        id: row.id,
        room: row.room,
        date: row.booking_date,
        start: row.start_time.slice(0, 5),
        end: row.end_time.slice(0, 5),
        person: row.person,
        status: row.status
    }));
    renderReservations();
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

        if (!isGuest) {
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "action-button";
            editButton.textContent = "Ndrysho";
            editButton.dataset.action = "edit";
            editButton.dataset.id = String(item.id);
            actionsCell.append(editButton);
        }
        if (!isGuest && item.status !== "Anuluar") {
            const cancelBookingButton = document.createElement("button");
            cancelBookingButton.type = "button";
            cancelBookingButton.className = "action-button cancel";
            cancelBookingButton.textContent = "Anulo";
            cancelBookingButton.dataset.action = "cancel";
            cancelBookingButton.dataset.id = String(item.id);
            actionsCell.append(cancelBookingButton);
        }
        row.append(roomCell, dateCell, timeCell, personCell, statusCell);
        if (!isGuest) row.append(actionsCell);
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

elements.form.addEventListener("submit", async (event) => {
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

    const row = {
        room: reservation.room,
        booking_date: reservation.date,
        start_time: `${reservation.start}:00`,
        end_time: `${reservation.end}:00`,
        person: reservation.person,
        status: reservation.status
    };
    const request = editingId
        ? supabaseClient.from("reservations").update(row).eq("id", editingId)
        : supabaseClient.from("reservations").insert(row);
    const { error: saveError } = await request;
    if (saveError) {
        elements.formMessage.textContent = saveError.code === "23P01"
            ? "Kjo sallë sapo u rezervua në atë orar. Rifresko listën dhe zgjidh një kohë tjetër."
            : "Nuk u ruajt rezervimi. Kontrollo lidhjen ose provo të identifikohesh përsëri.";
        return;
    }
    closeForm();
    await loadReservations();
});

elements.body.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
        const reservation = reservations.find((item) => item.id === id);
        if (reservation) openForm(reservation);
    }

    if (button.dataset.action === "cancel") {
        const reservation = reservations.find((item) => item.id === id);
        if (reservation && reservation.status !== "Anuluar" &&
            window.confirm(`Anulo rezervimin për “${reservation.room}”? Ai nuk do të llogaritet më si rezervim aktiv.`)) {
            const { error } = await supabaseClient.from("reservations")
                .update({ status: "Anuluar" }).eq("id", id);
            if (error) {
                window.alert("Nuk u anulua rezervimi. Kontrollo lidhjen ose provo të identifikohesh përsëri.");
                return;
            }
            await loadReservations();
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

const authElements = {
    gate: document.querySelector("#auth-gate"),
    app: document.querySelector(".app-shell"),
    form: document.querySelector("#login-form"),
    loginPassword: document.querySelector("#login-password"),
    magicLink: document.querySelector("#magic-link-button"),
    guest: document.querySelector("#guest-button"),
    email: document.querySelector("#login-email"),
    description: document.querySelector("#auth-description"),
    message: document.querySelector("#login-message"),
    logout: document.querySelector("#logout-button")
};
const dataError = document.querySelector("#data-error");
const passwordPanel = document.querySelector("#password-panel");
const passwordForm = document.querySelector("#password-form");
const passwordMessage = document.querySelector("#password-message");

async function enterApp(session, guestMode = false) {
    isGuest = guestMode;
    const canView = Boolean(session) || guestMode;
    authElements.gate.hidden = canView;
    authElements.app.hidden = !canView;
    document.querySelector("#new-reservation-button").hidden = guestMode;
    document.querySelector("#actions-header").hidden = guestMode;
    passwordPanel.hidden = !session;
    authElements.logout.textContent = guestMode ? "Kthehu te hyrja" : "Dil";
    elements.formWrap.hidden = true;
    if (!canView) {
        if (liveChannel) await supabaseClient.removeChannel(liveChannel);
        liveChannel = null;
        reservations = [];
        renderReservations();
        return;
    }
    try {
        await loadReservations();
        dataError.hidden = true;
        if (!liveChannel) {
            liveChannel = supabaseClient.channel("reservations-live")
                .on("postgres_changes", { event: "*", schema: "public", table: "reservations" }, loadReservations)
                .subscribe();
        }
    } catch (error) {
        console.error(error);
        dataError.hidden = false;
        dataError.textContent = "Rezervimet nuk u ngarkuan. Ekzekuto versionin e fundit të supabase/schema.sql në SQL Editor dhe kontrollo lidhjen.";
    }
}

if (!supabaseClient) {
    authElements.form.hidden = true;
    authElements.magicLink.hidden = true;
    authElements.guest.hidden = true;
    authElements.description.textContent = "Lidhja me databazën nuk është konfiguruar ende.";
    authElements.message.textContent = "Krijo js/supabase-config.js sipas skedarit shembull në repository, pastaj rifresko faqen.";
} else {
    authElements.form.addEventListener("submit", async (event) => {
        event.preventDefault();
        authElements.message.textContent = "Po verifikohet hyrja…";
        const { error } = await supabaseClient.auth.signInWithPassword({
            email: authElements.email.value.trim(),
            password: authElements.loginPassword.value
        });
        authElements.message.textContent = error
            ? "Email-i ose fjalëkalimi nuk përputhet. Nëse kjo llogari është krijuar me lidhje email-i, përdor hyrjen e parë për të vendosur fjalëkalim."
            : "Hyrja u krye.";
    });
    authElements.magicLink.addEventListener("click", async () => {
        const email = authElements.email.value.trim();
        if (!email) {
            authElements.message.textContent = "Shkruaj email-in e llogarisë më parë.";
            authElements.email.focus();
            return;
        }
        authElements.message.textContent = "Po dërgohet lidhja e parë e identifikimit…";
        const { error } = await supabaseClient.auth.signInWithOtp({
            email,
            options: { shouldCreateUser: false, emailRedirectTo: window.location.href }
        });
        if (!error) {
            authElements.message.textContent = "Hape lidhjen në email dhe pastaj vendos një fjalëkalim te paneli.";
        } else if (error.status === 429 || error.code === "over_email_send_rate_limit" ||
            error.message?.toLowerCase().includes("rate limit")) {
            authElements.message.textContent = "Supabase kufizoi email-et. Prit derisa kufiri të rivendoset, ose hyr si mysafir.";
        } else if (error.code === "email_address_not_authorized") {
            authElements.message.textContent = "Ky email nuk lejohet nga dërguesi provues i Supabase. Kërko konfigurimin e SMTP-së.";
        } else {
            authElements.message.textContent = "Nuk u dërgua lidhja. Kontrollo që llogaria ekziston te Authentication → Users.";
        }
    });
    authElements.guest.addEventListener("click", () => enterApp(null, true));
    authElements.logout.addEventListener("click", () => {
        if (isGuest) enterApp(null, false);
        else supabaseClient.auth.signOut();
    });
    passwordForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const password = document.querySelector("#new-password").value;
        passwordMessage.textContent = "Po ruhet…";
        const { error } = await supabaseClient.auth.updateUser({ password });
        passwordMessage.textContent = error
            ? "Nuk u ruajt fjalëkalimi. Provo një tjetër që nuk e ke përdorur më parë."
            : "Fjalëkalimi u ruajt. Përdore bashkë me email-in herën tjetër.";
        if (!error) passwordForm.reset();
    });
    supabaseClient.auth.onAuthStateChange((_event, session) => {
        window.setTimeout(() => enterApp(session), 0);
    });
    supabaseClient.auth.getSession().then(({ data }) => enterApp(data.session));
}

showView("dashboard");
