const menuData = [
  {
    section: "TOASTS & SANDWICHES",
    tag: "For slow afternoons",
    items: [
      { name: "Cheese Tosti", price: "€7.00" },
      { name: "Ham & Cheese Tosti", price: "€8.00" },
      { name: "Avocado & Cheese Tosti", price: "€8.50" }
    ]
  },
  {
    section: "SALADS",
    tag: "Fresh and light",
    items: [
      { name: "Tulum Cheese & Avocado Salad", price: "€13.50" },
      { name: "Chicken Salad", price: "€14.50" }
    ]
  },
  {
    section: "BAR SNACKS",
    tag: "Perfect with drinks",
    items: [
      { name: "Bitterballen", note: "served with mustard (8 pcs)", price: "€9.00" },
      { name: "Cheese Rolls", note: "with sweet chili (6 pcs)", price: "€7.50" },
      { name: "Crispy Chicken", note: "with sweet chili (6 pcs)", price: "€9.00" },
      { name: "Mini Meatball", note: "with spicy dip (8 pcs)", price: "€13.50" },
      { name: "Combo Mix", note: "with mustard and sweet chili (12 pcs)", price: "€15.50" },
      { name: "Fries", note: "served with mayo", price: "€5.50" },
      { name: "Truffle Parmesan Fries", price: "€7.50" },
      { name: "Mix nuts", price: "€4.50" },
      { name: "Cheese Plate", price: "€15.50" }
    ]
  },
  {
    section: "ANATOLIAN BITES",
    tag: "Bold, warm, handmade",
    items: [
      { name: "İçli Köfte (Anatolian Croquettes)", note: "Crispy bulgur shell with spiced minced meat filling (2 pcs)", price: "€10.00" },
      { name: "Mini Lahmacun", note: "Mini flatbreads with seasoned minced meat (3 pcs)", price: "€11.50" },
      { name: "Stuffed Onions (V)", note: "Slow-cooked onions filled with herbed rice (4 pcs)", price: "€11.00" },
      { name: "Meze Mix", note: "Variety of 3 authentic flavors", price: "€16.50" }
    ]
  },
  {
    section: "ANATOLIAN TABLE",
    tag: "Curated favourites",
    items: [
      { name: "1 İçli Köfte, 1 lahmacun & 2 stuffed onions", note: "Extra sauce +€0.75 | Extra bread +€1.50", price: "€14.50" }
    ]
  },
  {
    section: "SWEET",
    tag: "Finish softly",
    items: [
      { name: "Cheese Cake", price: "€7.50" },
      { name: "Apple Pie", price: "€7.50" }
    ]
  },
  {
    section: "COFFEE & TEA",
    tag: "Hot and iced",
    items: [
      { name: "Tea", price: "€3.00" },
      { name: "Turkish Coffee", price: "€3.50" },
      { name: "Espresso", price: "€3.00" },
      { name: "Americano (Hot / Iced)", price: "€3.50" },
      { name: "Cappuccino / Latte / Flat White (Hot / Iced)", price: "€4.50" },
      { name: "Chai Latte (Hot / Iced)", price: "€5.25" },
      { name: "Fresh Mint / Ginger Tea", price: "€4.00" },
      { name: "Irish / French Coffee", price: "€7.50" },
      { name: "Hot Chocolate", price: "€4.50" },
      { name: "Extra syrup", note: "+€0.75", price: "+€0.75" }
    ]
  },
  {
    section: "BEERS",
    tag: "Draft and bottle",
    items: [
      { name: "Hertog Jan", price: "€3.80 / €4.20" },
      { name: "Leffe Blond", price: "€4.80 / €9.20" },
      { name: "Hoegaarden White", price: "€4.20 / €8.00" },
      { name: "Tripel Karmeliet", price: "€5.20 / €9.50" },
      { name: "IJ IPA", price: "€5.00 / €9.30" },
      { name: "Corona", price: "€5.50" },
      { name: "Hertog Jan 0.0", price: "€4.20" }
    ]
  },
  {
    section: "COCKTAILS",
    tag: "House favourites",
    items: [
      { name: "Aperol / Limoncello Spritz", star: true, price: "€10.50" },
      { name: "Espresso Martini", star: true, price: "€11.50" },
      { name: "Classic Mojito", price: "€11.50" },
      { name: "Amaretto Sour / Whiskey Sour", price: "€11.00" },
      { name: "Moscow Mule", price: "€10.50" },
      { name: "The Tunnel Sour", star: true, price: "€12.50" }
    ]
  },
  {
    section: "MOCKTAILS",
    tag: "Zero proof",
    items: [
      { name: "Classic Mojito", price: "€8.50" },
      { name: "Virgin Espresso Martini", price: "€8.50" }
    ]
  },
  {
    section: "SOFT DRINKS",
    tag: "Soft and sparkling",
    items: [
      { name: "Coca-Cola / Coca-Cola Zero", price: "€3.50" },
      { name: "Sprite", price: "€3.50" },
      { name: "Fanta", price: "€3.50" },
      { name: "Iced Tea / Green", price: "€3.50" },
      { name: "Ginger Beer", price: "€4.00" },
      { name: "Orange / Apple Juice", price: "€4.20" },
      { name: "Tonic", price: "€4.00" },
      { name: "Still / Sparkling Water", price: "€3.50 - €7.00" }
    ]
  },
  {
    section: "SPIRITS",
    tag: "Whisky, rum, vodka, gin",
    items: [
      { name: "Johnnie Walker Black Label", category: "Whisky", price: "€6.50" },
      { name: "Jack Daniel's", category: "Whisky", price: "€6.00" },
      { name: "Jameson", category: "Whisky", price: "€6.00" },
      { name: "Talisker", category: "Whisky", price: "€8.50" },
      { name: "Bacardi Carta Blanca", category: "Rum", price: "€6.50" },
      { name: "Bacardi Lemon", category: "Rum", price: "€6.50" },
      { name: "Kraken Black Spiced", category: "Rum", price: "€7.50" },
      { name: "Absolut", category: "Vodka", price: "€6.00" },
      { name: "Grey Goose", category: "Vodka", price: "€8.00" },
      { name: "Smirnoff", category: "Vodka", price: "€5.00" },
      { name: "Amaretto Disaronno", category: "Liqueur", price: "€5.50" },
      { name: "Baileys", category: "Liqueur", price: "€6.50" },
      { name: "Cointreau", category: "Liqueur", price: "€6.50" },
      { name: "Tia Maria", category: "Liqueur", price: "€5.50" },
      { name: "Sambuca", category: "Liqueur", price: "€4.50" },
      { name: "Licor 43", category: "Liqueur", price: "€5.50" },
      { name: "Limoncello", category: "Liqueur", price: "€4.50" },
      { name: "Magloire V.S.O.P", category: "Cognac", price: "€6.50" },
      { name: "Remy Martin V.S.O.P", category: "Cognac", price: "€7.50" },
      { name: "Hendrick's", category: "Gin", price: "€8.00" },
      { name: "Bombay Sapphire", category: "Gin", price: "€6.00" },
      { name: "Gordon's Pink", category: "Gin", price: "€7.00" },
      { name: "Jonge Jenever", category: "Other Drinks", price: "€5.50" },
      { name: "Oude Jenever", category: "Other Drinks", price: "€5.50" },
      { name: "Campari", category: "Other Drinks", price: "€5.50" },
      { name: "Jägermeister", category: "Other Drinks", price: "€4.50" },
      { name: "Salmari", category: "Other Drinks", price: "€4.50" }
    ]
  }
];

const openingHours = {
  0: { open: 12, close: 25 },
  1: { open: 12, close: 25 },
  2: { open: 12, close: 25 },
  3: { open: 12, close: 25 },
  4: { open: 12, close: 25 },
  5: { open: 12, close: 27 },
  6: { open: 12, close: 27 }
};

const reservationStorageKey = "tunnel-co-reservations";
const slotInterval = 30;
const slotCapacity = 22;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toLocalDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(date);
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes) {
  const displayMinutes = totalMinutes >= 24 * 60 ? totalMinutes - 24 * 60 : totalMinutes;
  const hours = Math.floor(displayMinutes / 60);
  const minutes = displayMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function normalizeSlotMinutes(time, hours) {
  let minutes = timeToMinutes(time);
  if (hours.close > 24 && minutes < hours.open * 60) {
    minutes += 24 * 60;
  }
  return minutes;
}

function getOpeningWindow(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return openingHours[date.getDay()];
}

function getReservations() {
  try {
    return JSON.parse(localStorage.getItem(reservationStorageKey)) || [];
  } catch {
    return [];
  }
}

function saveReservations(reservations) {
  localStorage.setItem(reservationStorageKey, JSON.stringify(reservations));
}

function buildSlots(dateString) {
  const hours = getOpeningWindow(dateString);
  if (!hours) {
    return [];
  }

  const slots = [];
  for (let minutes = hours.open * 60; minutes < hours.close * 60; minutes += slotInterval) {
    slots.push(minutesToTime(minutes));
  }
  return slots;
}

function reservationLoadFor(dateString, time) {
  return getReservations()
    .filter((reservation) => reservation.date === dateString && reservation.time === time)
    .reduce((sum, reservation) => sum + Number(reservation.guests), 0);
}

function generateReservationCode() {
  return `TC-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`;
}

function renderMenu() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) {
    return;
  }

  menuGrid.innerHTML = menuData
    .map((group) => `
      <article class="menu-card">
        <header>
          <p class="menu-tag">${escapeHtml(group.tag)}</p>
          <h3>${escapeHtml(group.section)}</h3>
        </header>
        ${group.items
          .map((item) => `
            <div class="menu-item">
              <div>
                <h4>${escapeHtml(item.name)}${item.star ? ' <span aria-label="house favourite">*</span>' : ""}</h4>
                ${item.note ? `<p>${escapeHtml(item.note)}</p>` : item.category ? `<p>${escapeHtml(item.category)}</p>` : ""}
              </div>
              <div class="price">${escapeHtml(item.price)}</div>
            </div>
          `)
          .join("")}
      </article>
    `)
    .join("");
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function initReservations() {
  const reservationForm = document.getElementById("reservationForm");
  if (!reservationForm) {
    return;
  }

  const dateInput = document.getElementById("date");
  const timeSelect = document.getElementById("time");
  const availabilityCopy = document.getElementById("availabilityCopy");
  const availabilityChips = document.getElementById("availabilityChips");
  const reservationList = document.getElementById("reservationList");
  const confirmation = document.getElementById("confirmation");
  const replyTo = document.getElementById("replyTo");
  const codeField = document.getElementById("reservationCodeField");
  const summaryField = document.getElementById("reservationSummaryField");
  const submitButton = reservationForm.querySelector("button[type='submit']");

  const today = new Date();
  const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const maxDate = new Date(minDate);
  maxDate.setDate(maxDate.getDate() + 60);

  dateInput.min = toLocalDateValue(minDate);
  dateInput.max = toLocalDateValue(maxDate);
  dateInput.value = toLocalDateValue(minDate);

  function setMessage(message, type = "") {
    confirmation.textContent = message;
    confirmation.className = `form-message ${type}`.trim();
  }

  function updateTimeOptions() {
    const dateString = dateInput.value;
    const hours = getOpeningWindow(dateString);
    const slots = buildSlots(dateString);

    timeSelect.innerHTML = "";

    if (!hours) {
      timeSelect.disabled = true;
      timeSelect.innerHTML = '<option value="">Closed</option>';
      availabilityCopy.textContent = `${formatDate(dateString)} is closed.`;
      availabilityChips.innerHTML = '<span class="chip">Closed</span>';
      return;
    }

    timeSelect.disabled = false;
    slots.forEach((slot) => {
      const used = reservationLoadFor(dateString, slot);
      const remaining = slotCapacity - used;
      const option = document.createElement("option");
      option.value = slot;
      option.textContent = `${slot} (${remaining} seats left)`;
      option.disabled = remaining <= 0;
      timeSelect.appendChild(option);
    });

    const firstAvailable = Array.from(timeSelect.options).find((option) => !option.disabled);
    if (firstAvailable) {
      timeSelect.value = firstAvailable.value;
    }

    const closeText = minutesToTime(hours.close * 60);
    availabilityCopy.textContent = `${formatDate(dateString)} · Open ${String(hours.open).padStart(2, "0")}:00 - ${closeText}`;
    availabilityChips.innerHTML = ["Dinner", "Drinks", "Walk-ins when available"].map((label) => `<span class="chip">${label}</span>`).join("");
  }

  function renderReservations() {
    const reservations = getReservations().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    if (reservations.length === 0) {
      reservationList.innerHTML = '<p class="availability-copy">No requests saved on this device yet.</p>';
      return;
    }

    reservationList.innerHTML = `
      <div class="reservation-list">
        ${reservations
          .slice(0, 6)
          .map((reservation) => `
            <div class="reservation-item">
              <div>
                <strong>${escapeHtml(reservation.name)}</strong>
                <p>${formatDate(reservation.date)} · ${escapeHtml(reservation.time)} · ${escapeHtml(reservation.guests)} guests</p>
                <p>${escapeHtml(reservation.occasion)} · ${escapeHtml(reservation.code)}</p>
              </div>
              <button class="mini-button" type="button" data-id="${escapeHtml(reservation.id)}">Remove</button>
            </div>
          `)
          .join("")}
      </div>
    `;

    reservationList.querySelectorAll("button[data-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-id");
        const nextReservations = getReservations().filter((reservation) => reservation.id !== id);
        saveReservations(nextReservations);
        updateTimeOptions();
        renderReservations();
      });
    });
  }

  function setSubmitState(isSending) {
    submitButton.disabled = isSending;
    submitButton.textContent = isSending ? "Sending request..." : submitButton.dataset.submitLabel;
  }

  async function sendReservation(formData) {
    const endpoint = reservationForm.dataset.ajaxAction;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });

    if (!response.ok) {
      let detail = "The email endpoint did not accept the reservation.";
      try {
        const data = await response.json();
        detail = data.message || detail;
      } catch {
        // Keep the simple fallback message.
      }
      throw new Error(detail);
    }
  }

  function prepareReservationPayload(reservation) {
    const summary = `${reservation.name} · ${reservation.guests} guests · ${formatDate(reservation.date)} at ${reservation.time} · ${reservation.occasion} · ${reservation.seating}`;
    replyTo.value = reservation.email;
    codeField.value = reservation.code;
    summaryField.value = summary;
    reservationForm.querySelector("[name='_subject']").value = `New reservation: ${reservation.name} for ${reservation.guests} on ${reservation.date} at ${reservation.time}`;
    return new FormData(reservationForm);
  }

  reservationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    if (String(formData.get("_honey") || "").trim()) {
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const guests = Number(formData.get("guests") || 2);
    const date = String(formData.get("date") || "");
    const time = String(formData.get("time") || "");
    const occasion = String(formData.get("occasion") || "Dinner");
    const seating = String(formData.get("seating") || "Dining room");
    const notes = String(formData.get("notes") || "").trim();

    if (!name || !email || !phone || !date || !time) {
      setMessage("Please fill in your contact details, date, and time.", "error");
      return;
    }

    const hours = getOpeningWindow(date);
    if (!hours) {
      setMessage("That date is closed.", "error");
      return;
    }

    const selectedMinutes = normalizeSlotMinutes(time, hours);
    const openMinutes = hours.open * 60;
    const closeMinutes = hours.close * 60;

    if (selectedMinutes < openMinutes || selectedMinutes >= closeMinutes) {
      setMessage("That time is outside service hours.", "error");
      return;
    }

    const currentLoad = reservationLoadFor(date, time);
    if (currentLoad + guests > slotCapacity) {
      setMessage("That slot is full for the selected party size.", "error");
      updateTimeOptions();
      return;
    }

    const reservation = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      code: generateReservationCode(),
      name,
      email,
      phone,
      guests,
      date,
      time,
      occasion,
      seating,
      notes,
      createdAt: new Date().toISOString()
    };

    const outgoingData = prepareReservationPayload(reservation);
    setSubmitState(true);
    setMessage("Sending your reservation request...", "");

    try {
      await sendReservation(outgoingData);
      const reservations = getReservations();
      reservations.push(reservation);
      saveReservations(reservations);
      reservationForm.reset();
      dateInput.value = date;
      updateTimeOptions();
      renderReservations();
      setMessage(`Request sent. Reference ${reservation.code}.`, "success");
    } catch (error) {
      setMessage("The email request could not be sent in the background. Opening the secure fallback page now.", "error");
      window.setTimeout(() => reservationForm.submit(), 900);
    } finally {
      setSubmitState(false);
    }
  });

  dateInput.addEventListener("change", updateTimeOptions);
  updateTimeOptions();
  renderReservations();
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  renderMenu();
  initReservations();
});
