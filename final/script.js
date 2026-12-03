const hotspot = document.querySelector(".rushmore-hotspot");

hotspot.addEventListener("mouseenter", () => {
  hotspot.classList.add("is-active");
});

hotspot.addEventListener("mouseleave", () => {
  hotspot.classList.remove("is-active");
});

// Optional: toggle on click/tap for touch devices
hotspot.addEventListener("click", () => {
  hotspot.classList.toggle("is-active");
});