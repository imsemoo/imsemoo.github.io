// The eyes stay shut while clients talk, and open for the quote under the pointer.
(() => {
  const section = document.querySelector(".reviews"), logo = new Eyes(section.querySelector("h2"));
  const lids = [...section.querySelectorAll("h2 .lid")];
  const set = (state) => lids.forEach((lid) => lid.setAttribute("d", lid.dataset[state]));
  set("shut");
  for (const quote of section.querySelectorAll("blockquote")) quote.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    set("open"); logo.lookAtBox(quote);
  });
  section.addEventListener("pointerleave", () => set("shut"));
})();
