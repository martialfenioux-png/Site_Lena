/* Menu mobile */
const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");
if (burger && nav) {
  burger.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("ouvert");
    burger.setAttribute("aria-expanded", ouvert);
  });
}

/* Apparition au défilement */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* Filtres de la page projets */
const filtres = document.querySelectorAll(".filtres button");
if (filtres.length) {
  filtres.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtres.forEach((b) => b.classList.remove("actif"));
      btn.classList.add("actif");
      const cat = btn.dataset.categorie;
      document.querySelectorAll("[data-categorie-carte]").forEach((carte) => {
        carte.style.display =
          cat === "tous" || carte.dataset.categorieCarte === cat ? "" : "none";
      });
    });
  });
}

/* Formulaire de contact : ouvre le client mail pré-rempli */
const form = document.querySelector("form.contact");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = form.querySelector("#nom").value.trim();
    const email = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();
    const corps = encodeURIComponent(`Nom : ${nom}\nE-mail : ${email}\n\n${message}`);
    window.location.href = `mailto:feniouxlena@gmail.com?subject=${encodeURIComponent(
      "Contact via le portfolio — " + nom
    )}&body=${corps}`;
  });
}
