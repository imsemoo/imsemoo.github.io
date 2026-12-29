// The big eyes watch the pointer. On a touch screen they look down at the text.
(() => {
  const gaze = document.querySelector(".gaze"), section = gaze.closest("section"), eyes = new Eyes(gaze);
  const rest = () => eyes.lookAtBox(section.querySelector(".ways"), .2);
  let seen = false;
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) rest(); }, { threshold: .3 }).observe(gaze);
  if (Eyes.calm) return;
  section.addEventListener("pointermove", (event) => { if (event.pointerType === "mouse") eyes.lookAt(event.clientX, event.clientY); }, { passive: true });
  section.addEventListener("pointerleave", rest);
  setInterval(() => { if (seen && !document.hidden) eyes.blink(); }, 4300);
})();
