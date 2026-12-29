// The visitor finishes the sentence. The eyes and the page follow the chosen word.
(() => {
  const section = document.querySelector(".services"), words = [...section.querySelectorAll("[role=tab]")], logo = new Eyes(section.querySelector("h2"));
  const answer = (word) => document.getElementById(word.getAttribute("aria-controls"));

  function choose(word) {
    if (word.getAttribute("aria-selected") === "true") return;
    for (const other of words) {
      const on = other === word;
      other.setAttribute("aria-selected", String(on)); other.tabIndex = on ? 0 : -1; answer(other).hidden = !on;
    }
    section.querySelector("video").pause();
    if (word.id === "need-film" && !Eyes.calm) section.querySelector("video").play().catch(() => {});
    section.dataset.tint = word.dataset.tint; ground(word.dataset.tint);
    logo.blink(() => { logo.wear(word.dataset.pupil); logo.lookAtBox(word); });
  }
  for (const word of words) {
    word.addEventListener("click", () => choose(word));
    word.addEventListener("keydown", (event) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        const next = event.key === "Home" ? words[0] : words.at(-1);
        next.focus(); choose(next);
        return;
      }
      if (!step) return;
      event.preventDefault();
      const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
      const direction = horizontal && document.dir === "rtl" ? -step : step;
      const next = words[(words.indexOf(word) + direction + words.length) % words.length];
      next.focus(); choose(next);
    });
  }
  section.dataset.tint = words[0].dataset.tint;
  logo.wear(words[0].dataset.pupil); logo.open();
  // A service can be linked directly, including from the other language.
  function followService() {
    const word = words.find(tab => "#" + tab.id === location.hash);
    if (!word) return;
    choose(word);
    section.scrollIntoView();
  }
  addEventListener("hashchange", followService);
  followService();
  new IntersectionObserver(([entry]) => { if (entry.isIntersecting) logo.lookAtBox(section.querySelector("[aria-selected=true]")); }, { threshold: .2 }).observe(section);
})();
