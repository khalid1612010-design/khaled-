/**
 * animations.js — Scroll reveal + subtle card tilt.
 * Respects prefers-reduced-motion.
 */
export function initReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = ".project-card,.service-card,.why-card,.testi-card,.ach-card,.exp-item";
  const els = [...document.querySelectorAll(`.reveal,${cards}`)].filter((el) => !el.classList.contains("is-visible"));
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  els.forEach((el) => {
    if (el.matches(cards)) {
      el.classList.add("reveal-item");
      const siblings = [...el.parentElement.children].filter((item) => item.matches(cards));
      el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 3) * 55}ms`);
    }
    io.observe(el);
  });
}

/** Subtle 3D tilt on project cards (pointer devices only). */
export function initTilt(scope = document) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
  scope.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}
