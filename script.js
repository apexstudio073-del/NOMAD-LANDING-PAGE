const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const searchForm = document.querySelector("#trip-search");
const destinationInput = document.querySelector("#destination-query");
const categoryInput = document.querySelector("#category-query");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const searchFeedback = document.querySelector("#search-feedback");
const emptyState = document.querySelector("#empty-state");

function filterDestinations() {
  const query = destinationInput.value.trim().toLocaleLowerCase();
  const category = categoryInput.value;
  let visible = 0;

  destinationCards.forEach((card) => {
    const matchesPlace = !query || card.dataset.name.toLocaleLowerCase().includes(query);
    const matchesCategory = !category || card.dataset.category.split(" ").includes(category);
    const show = matchesPlace && matchesCategory;
    card.hidden = !show;
    if (show) visible += 1;
  });

  emptyState.hidden = visible !== 0;
  return visible;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const visible = filterDestinations();
  const place = destinationInput.value.trim();
  const categoryLabel = categoryInput.selectedOptions[0].textContent;
  const criteria = [place, categoryInput.value ? categoryLabel : ""].filter(Boolean).join(" · ");

  searchFeedback.textContent = visible
    ? `${visible} ${visible === 1 ? "destination" : "destinations"} to explore${criteria ? ` for ${criteria}` : ""}.`
    : "No destinations match those filters. Try another search.";
  document.querySelector("#destinations").scrollIntoView({ behavior: "smooth", block: "start" });
});

destinationInput.addEventListener("input", () => {
  filterDestinations();
  searchFeedback.textContent = "";
});
categoryInput.addEventListener("change", () => {
  filterDestinations();
  searchFeedback.textContent = "";
});

document.querySelectorAll("[data-category-select]").forEach((link) => {
  link.addEventListener("click", () => {
    categoryInput.value = link.dataset.categorySelect;
    filterDestinations();
    searchFeedback.textContent = `Showing destinations for ${categoryInput.selectedOptions[0].textContent.toLocaleLowerCase()}.`;
  });
});

document.querySelectorAll("[data-place]").forEach((link) => {
  link.addEventListener("click", () => {
    const place = link.dataset.place;
    document.querySelector("#journey-title").innerHTML = `${place} could stay<br>with you <em>forever.</em>`;
  });
});

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("image-unavailable");
    image.alt = `${image.alt} (image unavailable)`;
  }, { once: true });
});

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterFeedback = document.querySelector("#newsletter-feedback");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = newsletterEmail.value.trim();
  if (!newsletterEmail.validity.valid || !email) {
    newsletterFeedback.textContent = "Please enter a valid email address.";
    newsletterFeedback.classList.add("error");
    newsletterEmail.setAttribute("aria-invalid", "true");
    newsletterEmail.focus();
    return;
  }

  newsletterFeedback.textContent = "You’re on the list. Keep an eye on your inbox.";
  newsletterFeedback.classList.remove("error");
  newsletterEmail.removeAttribute("aria-invalid");
  newsletterForm.reset();
});

newsletterEmail.addEventListener("input", () => {
  newsletterFeedback.textContent = "";
  newsletterFeedback.classList.remove("error");
  newsletterEmail.removeAttribute("aria-invalid");
});
