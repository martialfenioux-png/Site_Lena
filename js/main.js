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

/* Formulaire de contact : envoi via Formspree (sans exposer d'adresse e-mail) */
const form = document.querySelector("form.contact");
if (form) {
  const status = document.getElementById("form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.action.includes("VOTRE_ID_FORMSPREE")) {
      status.textContent =
        "Le formulaire n'est pas encore activé. Contactez-moi via mes réseaux professionnels.";
      return;
    }
    const bouton = form.querySelector("button[type=submit]");
    bouton.disabled = true;
    status.textContent = "Envoi en cours…";
    try {
      const rep = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (rep.ok) {
        status.textContent = "Message envoyé, merci ! Je vous répondrai rapidement.";
        form.reset();
      } else {
        status.textContent = "Une erreur est survenue, merci de réessayer.";
      }
    } catch {
      status.textContent = "Une erreur est survenue, merci de réessayer.";
    } finally {
      bouton.disabled = false;
    }
  });
}
