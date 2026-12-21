const PRODUCT_PRICE_LABEL = "À définir"; // Exemple : "29,90 €"

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("displayPrice").textContent = PRODUCT_PRICE_LABEL;
const galleryImage = document.getElementById("galleryImage");
const galleryCaption = document.getElementById("galleryCaption");
const galleryCount = document.getElementById("galleryCount");
const galleryPages = Array.from(document.querySelectorAll(".gallery-page"));
const galleryViews = [
  { name: "Bleu et noir", color: "blue", image: "pince-prehension.png", alt: "Pince de préhension télescopique bleue et noire" },
  { name: "Rouge et noir", color: "red", image: "pince-prehension-rouge.png", alt: "Pince de préhension télescopique rouge et noire" },
  { name: "Vert et noir", color: "green", image: "pince-prehension-vert.png", alt: "Pince de préhension télescopique verte et noire" }
];
let activeGalleryPage = 0;
const showGalleryPage = (index) => {
  activeGalleryPage = (index + galleryViews.length) % galleryViews.length;
  const activeView = galleryViews[activeGalleryPage];
  const image = galleryImage.querySelector("img");
  image.src = activeView.image;
  image.alt = activeView.alt;
  galleryCaption.textContent = activeView.name;
  galleryCount.textContent = `${activeGalleryPage + 1} / ${galleryViews.length} coloris`;
  galleryPages.forEach((page, pageIndex) => {
    const isActive = pageIndex === activeGalleryPage;
    page.classList.toggle("is-active", isActive);
    if (isActive) page.setAttribute("aria-current", "true");
    else page.removeAttribute("aria-current");
  });
};
document.getElementById("galleryPrevious").addEventListener("click", () => showGalleryPage(activeGalleryPage - 1));
document.getElementById("galleryNext").addEventListener("click", () => showGalleryPage(activeGalleryPage + 1));
galleryPages.forEach((page, index) => {
  page.addEventListener("click", () => showGalleryPage(index));
});
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  form.reset();
  window.location.href = "https://pratika-shop.github.io/shop/";
});
const menu = document.querySelector(".hamb");
menu.addEventListener("click", () => {
  const nav = document.querySelector(".header nav");
  const visible = nav.style.display === "flex";
  nav.style.display = visible ? "none" : "flex";
});
