(() => {
  const top = document.querySelector(".top"), hero = document.querySelector(".hero"), logo = new Eyes(top.querySelector(".mark"));
  const cases = [...document.querySelectorAll(".case, .services, .contact")], rows = [...document.querySelectorAll(".more [data-tint]")], preview = document.querySelector(".preview img");
  const story = document.querySelector(".story"), crowd = story.querySelector(".crowd");
  let current = null, queued = false;

  // The case under the middle of the screen colors the page, and the logo in the header looks at its picture.
  function read() {
    queued = false;
    const middle = innerHeight * .55, past = hero.getBoundingClientRect().bottom < 90;
    top.toggleAttribute("data-past", past);
    const tale = story.getBoundingClientRect(), dark = tale.top < 36 && tale.bottom > 36;
    top.classList.toggle("on-black", dark);
    const now = cases.find((el) => { const box = el.getBoundingClientRect(); return box.top <= middle && box.bottom > middle; }) || null;
    if (now !== current) { current = now; if (!rows.some((row) => row.matches(":hover"))) ground(now?.dataset.tint); if (past) logo.blink(); }
    if (past) if (now) logo.lookAtBox(now.querySelector(".case .work-view:not([hidden]) img, [role=tabpanel]:not([hidden]) :is(img, video), form")); else if (dark) logo.lookAtBox(crowd); else logo.lookAt(innerWidth / 2, innerHeight);
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); read();

  // A direct link should reveal the project even when its disclosure was closed.
  function showProject() {
    const article = document.getElementById(location.hash.slice(1));
    const project = article?.closest(".project");
    if (!project) return;
    const archive = project.closest(".archive");
    if (archive) archive.open = true;
    project.open = true;
    project.querySelector("summary").focus({ preventScroll: true });
    project.scrollIntoView();
  }
  addEventListener("hashchange", showProject);
  showProject();
  document.querySelectorAll("details").forEach(details => details.addEventListener("toggle", queue));

  // Keep the section and the selected service across languages, never the message.
  const language = top.querySelector(".lang");
  const sections = [...document.querySelectorAll("main > section")];
  function matchSection() {
    const line = innerHeight * .42;
    const section = sections.findLast(item => item.getBoundingClientRect().top <= line);
    const project = cases.find(item => {
      if (!item.classList.contains("case")) return false;
      const box = item.getBoundingClientRect();
      return box.top <= line && box.bottom > line;
    });
    if (section?.id === "services") language.hash = section.querySelector("[aria-selected=true]").id;
    else if (section?.id === "work" && project && !["case-mo3ta", "case-yedibasak"].includes(project.id)) language.hash = project.id;
    else language.hash = section?.id || "";
  }
  language.addEventListener("focus", matchSection);
  language.addEventListener("pointerdown", matchSection);
  language.addEventListener("click", matchSection);

  // The rest of the work: a row under the pointer or in focus shows its picture and color.
  function show(row) {
    if (preview.getAttribute("src") !== row.dataset.picture) preview.src = row.dataset.picture;
    for (const other of rows) other.toggleAttribute("data-on", other === row);
    ground(row.dataset.tint); logo.lookAtBox(preview.offsetWidth ? preview : row.querySelector(".row-shot"));
  }
  for (const row of rows) {
    row.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") show(row); });
    row.addEventListener("focusin", () => show(row));
  }
  document.querySelector(".more ul").addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") ground(current?.dataset.tint); });
})();

// Switch screens in place. Without JavaScript both originals are still linked.
(() => {
  for (const screens of document.querySelectorAll(".screen-pair")) {
    const choices = screens.querySelectorAll("button");
    const views = screens.querySelectorAll(".work-view");
    function select(current) {
      choices.forEach((button, index) => {
        const selected = current === button;
        button.setAttribute("aria-pressed", String(selected));
        views[index].hidden = !selected;
      });
    }
    choices.forEach(button => button.addEventListener("click", () => select(button)));
    select(choices[0]);
    screens.querySelector("figcaption").hidden = false;
  }

  const detail = document.querySelector(".work-detail");
  if (!detail.showModal) return;
  const stage = detail.querySelector(".detail-image");
  const scale = detail.querySelector(".detail-scale");
  const title = detail.querySelector("b");
  function resize(zoomed) {
    stage.classList.toggle("at-size", zoomed);
    scale.textContent = zoomed ? scale.dataset.fit : scale.dataset.zoom;
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }
  scale.addEventListener("click", () => resize(!stage.classList.contains("at-size")));
  document.querySelectorAll(".case .work-view, .answer .work-view").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      title.textContent = link.dataset.project || link.closest(".case").querySelector(".who b").textContent;
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      stage.style.setProperty("--ratio", image.width / image.height);
      stage.replaceChildren(image);
      detail.showModal();
      resize(false);
    });
  });
  detail.addEventListener("close", () => stage.replaceChildren());
})();
