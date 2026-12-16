// ============ DATA (placeholder — replace with real salon data) ============
const WHATSAPP_NUMBER = "919876543210"; // placeholder number

const SERVICE_CATEGORIES = [
  { id: "cuts", label: "Haircuts & Fades", items: [
    { name: "Classic Haircut", duration: "30 min", price: 249 },
    { name: "Skin Fade", duration: "40 min", price: 399 },
    { name: "Buzz Cut", duration: "15 min", price: 149 },
    { name: "Kids Cut (under 12)", duration: "25 min", price: 199 },
  ]},
  { id: "beard", label: "Beard & Shave", items: [
    { name: "Beard Trim & Shape", duration: "20 min", price: 199 },
    { name: "Hot Towel Shave", duration: "35 min", price: 349 },
    { name: "Beard Color", duration: "30 min", price: 449 },
    { name: "Line-Up / Edge-Up", duration: "10 min", price: 99 },
  ]},
  { id: "color", label: "Hair Color & Grey Blend", items: [
    { name: "Grey Blending", duration: "45 min", price: 599 },
    { name: "Full Hair Color", duration: "75 min", price: 999 },
    { name: "Highlights", duration: "90 min", price: 1299 },
  ]},
  { id: "spa", label: "Spa & Grooming", items: [
    { name: "Scalp Massage", duration: "20 min", price: 299 },
    { name: "Classic Facial", duration: "40 min", price: 699 },
    { name: "Hair Spa", duration: "45 min", price: 799 },
    { name: "Mani-Pedi for Men", duration: "50 min", price: 899 },
  ]},
];

const SIGNATURE_PACKAGES = [
  {
    name: "The Executive",
    img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=500&q=70",
    includes: ["Skin Fade", "Line-Up / Edge-Up", "Hot Towel Shave"],
    price: "₹799",
    note: "30 min · built for 'straight from the shop to the meeting'",
  },
  {
    name: "The Groom",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=500&q=70",
    includes: ["Classic Haircut", "Beard Trim & Shape", "Classic Facial", "Scalp Massage"],
    price: "₹1,299",
    note: "90 min · pre-wedding / big-event package, complimentary trial on request",
  },
  {
    name: "The Regular",
    img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=500&q=70",
    includes: ["Classic Haircut", "Beard Trim & Shape", "Hot Towel Finish"],
    price: "₹549",
    note: "45 min · the everyday combo, our most-booked package",
  },
];

const MEMBERSHIP_PLANS = [
  { name: "Essential", price: "₹999/mo", desc: "2 haircuts + 2 beard trims every month, locked-in pricing" },
  { name: "Signature", price: "₹1,799/mo", desc: "Unlimited haircuts, priority booking, 1 hot towel shave monthly" },
  { name: "All-Access", price: "₹2,999/mo", desc: "Unlimited cuts & beard care, quarterly color touch-up, guest passes" },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1587909209111-5097ee578ec3?auto=format&fit=crop&w=500&q=70",
];

const REVIEWS = [
  { initials: "R.K.", location: "Jubilee Hills", text: "First shop that got my fade right on the first try — didn't have to explain it twice." },
  { initials: "S.M.", location: "Banjara Hills", text: "The membership pays for itself after two visits. Booking on WhatsApp takes ten seconds." },
  { initials: "A.V.", location: "Gachibowli", text: "Hot towel shave before a big meeting and I walked in feeling like a different person." },
];

const TIME_SLOTS = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:30 PM"];

// ============ NAV ============
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ============ REVEAL ON SCROLL ============
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ============ SERVICES SECTION ============
const serviceTabsEl = document.getElementById("serviceTabs");
const serviceGridEl = document.getElementById("serviceGrid");
let activeCategory = SERVICE_CATEGORIES[0].id;

function renderServiceTabs() {
  serviceTabsEl.innerHTML = SERVICE_CATEGORIES.map(cat =>
    `<button class="tab-btn ${cat.id === activeCategory ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>`
  ).join("");
  serviceTabsEl.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderServiceTabs();
      renderServiceGrid();
    });
  });
}

function renderServiceGrid() {
  const cat = SERVICE_CATEGORIES.find(c => c.id === activeCategory);
  serviceGridEl.innerHTML = cat.items.map(item => `
    <div class="service-card">
      <h4>${item.name}</h4>
      <p>${cat.label}</p>
      <div class="service-meta"><span>${item.duration}</span><span>₹${item.price}+</span></div>
    </div>
  `).join("");
}

renderServiceTabs();
renderServiceGrid();

// ============ SIGNATURE PACKAGES ============
document.getElementById("packagesGrid").innerHTML = SIGNATURE_PACKAGES.map(pkg => `
  <div class="package-card">
    <div class="package-img"><img src="${pkg.img}" alt="${pkg.name} package at menSALON" loading="lazy"></div>
    <div class="package-body">
      <div class="package-name">${pkg.name}</div>
      <ul class="package-includes">${pkg.includes.map(i => `<li>${i}</li>`).join("")}</ul>
      <p style="font-size:.78rem;color:var(--gray);margin:0;">${pkg.note}</p>
      <div class="package-footer">
        <span class="package-price">${pkg.price}</span>
        <a class="package-book" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi menSALON! I'd like to book "${pkg.name}" package.`)}" target="_blank" rel="noopener">Book This →</a>
      </div>
    </div>
  </div>
`).join("");

// ============ MEMBERSHIP SECTION ============
document.getElementById("membershipGrid").innerHTML = MEMBERSHIP_PLANS.map(plan => `
  <div class="bridal-card">
    <b>${plan.name}</b>
    <span class="price">${plan.price}</span>
    <span class="desc">${plan.desc}</span>
  </div>
`).join("");

// ============ GALLERY ============
document.getElementById("galleryGrid").innerHTML = GALLERY_IMAGES.map((src, i) => `
  <img src="${src}" alt="menSALON work sample ${i + 1}" loading="lazy">
`).join("");

// ============ REVIEWS ============
document.getElementById("reviewsGrid").innerHTML = REVIEWS.map(r => `
  <div class="review-card">
    <div class="review-stars">★★★★★</div>
    <p>"${r.text}"</p>
    <div class="review-author">
      <div class="avatar">${r.initials.split(".")[0]}</div>
      <div><b>${r.initials}</b><span>${r.location}</span></div>
    </div>
    <span class="review-tag">Placeholder testimonial — replace with a real review before sending to a client</span>
  </div>
`).join("");

// ============ QUICK SERVICE DROPDOWN ============
const qServiceSelect = document.getElementById("qService");
SERVICE_CATEGORIES.forEach(cat => {
  const group = document.createElement("optgroup");
  group.label = cat.label;
  cat.items.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.name;
    opt.textContent = item.name;
    group.appendChild(opt);
  });
  qServiceSelect.appendChild(group);
});

// ============ BOOKING MODE TOGGLE ============
const bookingToggle = document.getElementById("bookingToggle");
const quickPanel = document.getElementById("quickPanel");
const fullPanel = document.getElementById("fullPanel");
bookingToggle.querySelectorAll(".toggle-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    bookingToggle.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const mode = btn.dataset.mode;
    quickPanel.hidden = mode !== "quick";
    fullPanel.hidden = mode !== "full";
  });
});

// ============ QUICK / NORMAL BOOKING FORM ============
const quickForm = document.getElementById("quickForm");
quickForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("qName").value.trim();
  const phone = document.getElementById("qPhone").value.trim();
  const service = document.getElementById("qService").value || "Not specified";
  const date = document.getElementById("qDate").value || "Flexible";
  const message = document.getElementById("qMessage").value.trim();

  if (!name || !phone) return;

  const text =
    `Hi menSALON! I'd like to request an appointment.%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Preferred Service:* ${encodeURIComponent(service)}%0A` +
    `*Preferred Date:* ${encodeURIComponent(date)}` +
    (message ? `%0A*Notes:* ${encodeURIComponent(message)}` : "");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  document.getElementById("quickSuccess").classList.add("show");
  quickForm.reset();
});

// ============ FULL STEP-BY-STEP BOOKING ============
let currentStep = 1;
let bookingState = { category: SERVICE_CATEGORIES[0].id, service: null, date: "", time: "", name: "", phone: "", barber: "Any available barber", notes: "" };

const bookCategoryTabs = document.getElementById("bookCategoryTabs");
const bookServiceList = document.getElementById("bookServiceList");
const bookTimeGrid = document.getElementById("bookTimeGrid");
const bookDateInput = document.getElementById("bookDate");
const stepsIndicator = document.getElementById("stepsIndicator");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const confirmBtn = document.getElementById("confirmBtn");
const fullSuccess = document.getElementById("fullSuccess");

function renderBookCategoryTabs() {
  bookCategoryTabs.innerHTML = SERVICE_CATEGORIES.map(cat =>
    `<button type="button" class="tab-btn ${cat.id === bookingState.category ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>`
  ).join("");
  bookCategoryTabs.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bookingState.category = btn.dataset.cat;
      bookingState.service = null;
      renderBookCategoryTabs();
      renderBookServiceList();
    });
  });
}

function renderBookServiceList() {
  const cat = SERVICE_CATEGORIES.find(c => c.id === bookingState.category);
  bookServiceList.innerHTML = cat.items.map(item => `
    <div class="booking-service-item ${bookingState.service && bookingState.service.name === item.name ? "selected" : ""}" data-name="${item.name}">
      <div><b>${item.name}</b><div class="meta">${item.duration}</div></div>
      <div class="price">₹${item.price}+</div>
    </div>
  `).join("");
  bookServiceList.querySelectorAll(".booking-service-item").forEach(el => {
    el.addEventListener("click", () => {
      const item = cat.items.find(i => i.name === el.dataset.name);
      bookingState.service = { ...item, category: cat.label };
      renderBookServiceList();
    });
  });
}

function renderTimeGrid() {
  bookTimeGrid.innerHTML = TIME_SLOTS.map(t =>
    `<div class="time-slot ${bookingState.time === t ? "selected" : ""}" data-time="${t}">${t}</div>`
  ).join("");
  bookTimeGrid.querySelectorAll(".time-slot").forEach(el => {
    el.addEventListener("click", () => {
      bookingState.time = el.dataset.time;
      renderTimeGrid();
    });
  });
}

bookDateInput.addEventListener("change", () => { bookingState.date = bookDateInput.value; });

function goToStep(step) {
  currentStep = step;
  document.querySelectorAll(".step-pane").forEach(p => p.classList.toggle("active", Number(p.dataset.pane) === step));
  document.querySelectorAll(".step-dot").forEach(d => {
    const n = Number(d.dataset.step);
    d.classList.toggle("active", n === step);
    d.classList.toggle("done", n < step);
  });
  backBtn.hidden = step === 1;
  nextBtn.hidden = step === 4;
  confirmBtn.hidden = step !== 4;
  if (step === 4) renderSummary();
}

function renderSummary() {
  const s = bookingState;
  document.getElementById("summaryCard").innerHTML = `
    <div><span>Service</span><span>${s.service ? s.service.name + " (" + s.service.category + ")" : "—"}</span></div>
    <div><span>Duration / Price</span><span>${s.service ? s.service.duration + " · ₹" + s.service.price + "+" : "—"}</span></div>
    <div><span>Date</span><span>${s.date || "—"}</span></div>
    <div><span>Time</span><span>${s.time || "—"}</span></div>
    <div><span>Barber</span><span>${s.barber}</span></div>
    <div><span>Name</span><span>${s.name || "—"}</span></div>
    <div><span>Phone</span><span>${s.phone || "—"}</span></div>
    ${s.notes ? `<div><span>Notes</span><span>${s.notes}</span></div>` : ""}
  `;
}

nextBtn.addEventListener("click", () => {
  if (currentStep === 1 && !bookingState.service) { alert("Please choose a service to continue."); return; }
  if (currentStep === 2 && (!bookingState.date || !bookingState.time)) { alert("Please pick a date and a time slot."); return; }
  if (currentStep === 3) {
    const name = document.getElementById("bName").value.trim();
    const phone = document.getElementById("bPhone").value.trim();
    if (!name || !phone) { alert("Please enter your name and phone number."); return; }
    bookingState.name = name;
    bookingState.phone = phone;
    bookingState.barber = document.getElementById("bBarber").value;
    bookingState.notes = document.getElementById("bNotes").value.trim();
  }
  goToStep(Math.min(currentStep + 1, 4));
});

backBtn.addEventListener("click", () => goToStep(Math.max(currentStep - 1, 1)));

confirmBtn.addEventListener("click", () => {
  const s = bookingState;
  const ref = "MS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  const text =
    `Hi menSALON! I'd like to confirm an appointment.%0A%0A` +
    `*Reference:* ${ref}%0A` +
    `*Service:* ${encodeURIComponent(s.service.name)} (${encodeURIComponent(s.service.category)})%0A` +
    `*Date:* ${encodeURIComponent(s.date)}%0A` +
    `*Time:* ${encodeURIComponent(s.time)}%0A` +
    `*Barber:* ${encodeURIComponent(s.barber)}%0A` +
    `*Name:* ${encodeURIComponent(s.name)}%0A` +
    `*Phone:* ${encodeURIComponent(s.phone)}` +
    (s.notes ? `%0A*Notes:* ${encodeURIComponent(s.notes)}` : "");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  document.getElementById("refCode").textContent = ref;
  fullSuccess.classList.add("show");
});

renderBookCategoryTabs();
renderBookServiceList();
renderTimeGrid();
goToStep(1);

// set min date = today for both date inputs
const today = new Date().toISOString().split("T")[0];
document.getElementById("qDate").min = today;
bookDateInput.min = today;
