const LOCATIONS = {
  bucees: {
    number: "Location #1",
    title: "Original Buc-ee's",
    region: "Clute, Texas",
    description:
      "The original Buc-ee's travel center in Clute, Texas, famous for road-trip snacks, beaver mascot branding, and oversized convenience stops."
  },
  "olive-garden": {
    number: "Location #2",
    title: "Olive Garden",
    region: "Las Vegas, Nevada",
    description:
      "Featured destination in Las Vegas, Nevada, starred on the map alongside the other selected landmarks."
  },
  "lazy-5": {
    number: "Location #3",
    title: "Lazy 5 Ranch",
    region: "North Carolina",
    description:
      "A well-known drive-through animal park in North Carolina where visitors can see exotic and domestic wildlife up close."
  },
  strollos: {
    number: "Location #4",
    title: "Strollo's Lighthouse",
    region: "Long Branch, New Jersey",
    description:
      "Located in Long Branch, New Jersey, starred on the map as one of the coastal stops."
  },
  "rhode-island": {
    number: "Location #5",
    title: "Rhode Island",
    region: "Entire State",
    description:
      "The entire state of Rhode Island—known as the Ocean State despite being the smallest U.S. state by area."
  },
  "bass-pro": {
    number: "Location #6",
    title: "Bass Pro Pyramid",
    region: "Memphis, Tennessee",
    description:
      "The towering steel pyramid in Memphis, Tennessee, housing an outdoor retail mega-store, hotel, and observation deck."
  },
  pirates: {
    number: "Location #7",
    title: "Pirates of the Caribbean",
    region: "Disneyland, California",
    description:
      "The classic dark boat ride in New Orleans Square at Disneyland in Anaheim, California."
  },
  rushmore: {
    number: "Location #8",
    title: "Mount Rushmore",
    region: "South Dakota",
    description:
      "Carved into the granite face of the Black Hills in South Dakota—hovering over its spot on the homescreen map reveals a star."
  }
};

const homeBtn = document.getElementById("homeBtn");
const backToHomeBtn = document.getElementById("backToHomeBtn");
const homeView = document.getElementById("homeView");
const detailView = document.getElementById("detailView");
const locButtons = document.querySelectorAll(".loc-btn");

const detailBadge = document.getElementById("detailBadge");
const detailTitle = document.getElementById("detailTitle");
const detailRegion = document.getElementById("detailRegion");
const detailDescription = document.getElementById("detailDescription");

const rushmoreHotspot = document.getElementById("rushmoreHotspot");

const mapModal = document.getElementById("mapModal");
const openMapModalBtn = document.getElementById("openMapModalBtn");
const detailMapBtn = document.getElementById("detailMapBtn");
const closeMapModalBtn = document.getElementById("closeMapModalBtn");
const mapModalBackdrop = document.getElementById("mapModalBackdrop");

function showHomescreen() {
  homeBtn.classList.add("is-active");
  locButtons.forEach((btn) => btn.classList.remove("is-active"));
  homeView.classList.add("is-visible");
  detailView.classList.remove("is-visible");
}

function showLocation(key) {
  const data = LOCATIONS[key];
  if (!data) return;

  homeBtn.classList.remove("is-active");
  locButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.location === key);
  });

  detailBadge.textContent = data.number;
  detailTitle.textContent = data.title;
  detailRegion.textContent = data.region;
  detailDescription.textContent = data.description;

  homeView.classList.remove("is-visible");
  detailView.classList.add("is-visible");
}

function openMapModal() {
  mapModal.hidden = false;
  closeMapModalBtn.focus();
}

function closeMapModal() {
  mapModal.hidden = true;
  openMapModalBtn.focus();
}

homeBtn.addEventListener("click", showHomescreen);
backToHomeBtn.addEventListener("click", showHomescreen);

locButtons.forEach((btn) => {
  btn.addEventListener("click", () => showLocation(btn.dataset.location));
});

// Mount Rushmore hover and focus interaction
if (rushmoreHotspot) {
  const showRushmoreStar = () => rushmoreHotspot.classList.add("is-hovered");
  const hideRushmoreStar = () => rushmoreHotspot.classList.remove("is-hovered");

  rushmoreHotspot.addEventListener("pointerenter", showRushmoreStar);
  rushmoreHotspot.addEventListener("pointerleave", hideRushmoreStar);
  rushmoreHotspot.addEventListener("focusin", showRushmoreStar);
  rushmoreHotspot.addEventListener("focusout", hideRushmoreStar);
  rushmoreHotspot.addEventListener("click", () => {
    rushmoreHotspot.classList.toggle("is-hovered");
  });
}

// Enlarge map modal controls
openMapModalBtn.addEventListener("click", openMapModal);
detailMapBtn.addEventListener("click", openMapModal);
closeMapModalBtn.addEventListener("click", closeMapModal);
mapModalBackdrop.addEventListener("click", closeMapModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mapModal.hidden) {
    closeMapModal();
  }
});