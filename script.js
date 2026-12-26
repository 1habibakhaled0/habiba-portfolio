const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const cats = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Message ready! Connect this form to Formspree or your backend to receive emails.";
  contactForm.reset();
});


const certModal = document.getElementById("certModal");
const certModalImg = document.getElementById("certModalImg");
const certModalTitle = document.getElementById("certModalTitle");
const certModalClose = document.getElementById("certModalClose");
const certModalBackdrop = document.getElementById("certModalBackdrop");

document.querySelectorAll(".cert-visual-card, .cert-thumb-card, .cert-view-btn").forEach((card) => {
  card.addEventListener("click", () => {
    certModalImg.src = card.dataset.img;
    certModalTitle.textContent = card.dataset.title || "Certificate Preview";
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  });
});

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
  certModalImg.src = "";
}

if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
if (certModalBackdrop) certModalBackdrop.addEventListener("click", closeCertModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCertModal();
});
