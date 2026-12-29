(() => {
  const swipe = matchMedia("(max-width: 800px)"), calm = Eyes.calm;
  const hero = document.querySelector(".hero"), shelf = hero.querySelector(".shelf"), works = [...shelf.children];
  const logo = new Eyes(hero.querySelector(".word"));
  let chosen = works[0], touched = false, away = 0;
  const lookAtWork = (work) => logo.lookAtBox(work.querySelector(".shot"), .33);

  // The mobile carousel supports swiping as well as explicit controls.
  const controls = hero.querySelector(".shelf-controls");
  const counter = controls.querySelector("span");
  const number = n => String(n).padStart(2, "0");
  function count() {
    counter.textContent = number(works.indexOf(chosen) + 1) + " / " + number(works.length);
  }
  controls.hidden = false;
  count();
  controls.querySelectorAll("button").forEach((button, i) => {
    button.addEventListener("click", () => {
      const index = (works.indexOf(chosen) + (i ? 1 : -1) + works.length) % works.length;
      const work = works[index];
      const distance = work.getBoundingClientRect().left - shelf.getBoundingClientRect().left;
      shelf.scrollBy({ left: distance, behavior: calm ? "auto" : "smooth" });
    });
  });

  function choose(work, byHand) {
    if (byHand) touched = true;
    if (work !== chosen || (byHand && !work.dataset.worn)) {
      for (const other of works) { other.setAttribute("data-active", String(other === work)); delete other.dataset.worn; }
      if (byHand) { work.dataset.worn = "1"; logo.blink(() => logo.wear(work.dataset.pupil)); ground(work.dataset.tint); }
      chosen = work; count();
    }
    lookAtWork(work); setTimeout(() => lookAtWork(chosen), 520);
  }
  function rest() { delete chosen.dataset.worn; ground(); logo.blink(() => { logo.wear(); lookAtWork(chosen); }); }

  for (const work of works) {
    work.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse" && !swipe.matches) choose(work, true); });
    work.addEventListener("focus", () => { if (work.matches(":focus-visible")) choose(work, true); });
    work.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      touched = true;
      const project = document.getElementById(work.hash.slice(1)).closest("details");
      project.open = true;
    });
  }
  // Leaving the shelf turns the page white and gives the logo its own pupils back.
  shelf.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse" && !swipe.matches) rest(); });
  shelf.addEventListener("focusout", (event) => { if (!shelf.contains(event.relatedTarget) && !shelf.matches(":hover") && chosen.dataset.worn) rest(); });
  let settle;
  shelf.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const box = shelf.getBoundingClientRect();
      const off = work => Math.abs(work.getBoundingClientRect().left + work.offsetWidth / 2 - box.left - box.width / 2);
      choose(works.reduce((a, b) => (off(b) < off(a) ? b : a)), true);
    }, 90);
  }, { passive: true });

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || calm || shelf.contains(event.target)) return;
    logo.lookAt(event.clientX, event.clientY);
    clearTimeout(away); away = setTimeout(() => lookAtWork(chosen), 1600);
  }, { passive: true });
  addEventListener("resize", () => lookAtWork(chosen));

  // Once, on arrival, the eyes run along the shelf.
  lookAtWork(chosen);
  if (!calm && !swipe.matches) [2, 4, 0].forEach((i, n) => setTimeout(() => { if (!touched) choose(works[i], false); }, 1100 + n * 1000));
  if (!calm) setInterval(() => { if (!document.hidden) logo.blink(); }, 5200);
})();
