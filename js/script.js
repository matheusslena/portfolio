const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

// Seções aparecem ao rolar a página
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  reveals.forEach((el) => revealObserver.observe(el));

  // Destaca no menu a seção visível
  const links = document.querySelectorAll(".topbar nav a");
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.hash === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach((s) => navObserver.observe(s));
}

// Efeito de digitação no cargo
if (!reduceMotion) {
  const typed = document.getElementById("typed");
  const phrases = ["Full stack em construção", "Web e mobile", "Node.js, Python e Java"];
  let phrase = 0;
  let length = phrases[0].length;
  let deleting = true;

  const tick = () => {
    length += deleting ? -1 : 1;
    typed.textContent = phrases[phrase].slice(0, length);
    let delay = deleting ? 40 : 80;
    if (!deleting && length === phrases[phrase].length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && length === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 1800);
}
