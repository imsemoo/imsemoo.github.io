// The visitor fills in a letter. It opens in their own email or WhatsApp; the page sends and stores nothing.
(() => {
  const section = document.querySelector(".contact"), form = section.querySelector("form"), field = form.elements, status = form.querySelector("[role=status]");
  const mail = form.querySelector(".mail"), whatsapp = form.querySelector(".whatsapp"), tabs = [...document.querySelectorAll(".needs [role=tab]")];
  const logo = new Eyes(document.querySelector(".peek"));
  const said = (name) => field[name].value.replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "");

  const arabic = document.documentElement.lang === "ar";
  const say = arabic ? { subject: "محتاج", copied: "اتنسخت الرسالة", blocked: "النسخ مقفول هنا ابعت على" } : { subject: "I need a", copied: "Message copied.", blocked: "Copying is blocked here. Write to" };

  function letter() {
    const name = said("name"), business = said("business"), problem = said("problem");
    if (arabic) return [`أهلا سيمو${name && ` أنا ${name}`}`, `محتاج ${field.need.value}${business && ` عشان ${business}`}`, problem && `هدفي ${problem}`, `وحابب أبدأ ${field.when.value}`].filter(Boolean).join("\n");
    return [`Hi SEMOO,${name ? ` I’m ${name}.` : ""}`, `I need a ${field.need.value}${business ? ` for ${business}` : ""}.`, problem && `My goal is to ${problem}.`, `I’d like to start ${field.when.value}.`].filter(Boolean).join("\n");
  }
  function update() {
    const text = encodeURIComponent(letter());
    mail.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(`${say.subject} ${field.need.value}`)}&body=${text}`;
    if (form.dataset.whatsapp) { whatsapp.hidden = false; whatsapp.href = `https://wa.me/${form.dataset.whatsapp}?text=${text}`; }
    status.textContent = "";
  }
  // The page takes the color of the example that belongs to the chosen need.
  function choose(need) {
    field.need.value = need;
    section.dataset.tint = tabs.find(tab => tab.id === "need-" + field.need.selectedOptions[0].dataset.idea).dataset.tint;
    update();
  }
  field.need.addEventListener("change", () => { choose(field.need.value); ground(section.dataset.tint); logo.blink(); });
  for (const link of document.querySelectorAll("[data-need]")) link.addEventListener("click", () => choose(link.dataset.need));

  form.addEventListener("input", update);
  form.addEventListener("focusin", (event) => logo.lookAtBox(event.target));
  form.addEventListener("submit", (event) => { event.preventDefault(); mail.click(); });
  form.querySelector(".copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(letter()); status.textContent = say.copied; }
    catch { status.textContent = `${say.blocked} ${form.dataset.email}`; }
    logo.blink();
  });

  const rest = () => logo.lookAtBox(form.contains(document.activeElement) ? document.activeElement : form, .5);
  new IntersectionObserver(([entry]) => { if (entry.isIntersecting) rest(); }, { threshold: .2 }).observe(document.querySelector(".peek"));
  if (!Eyes.calm) {
    addEventListener("pointermove", (event) => { if (event.pointerType === "mouse" && section.getBoundingClientRect().top < innerHeight * .6) logo.lookAt(event.clientX, event.clientY); }, { passive: true });
    setInterval(() => { if (!document.hidden && section.getBoundingClientRect().bottom < innerHeight * 1.5) logo.blink(); }, 4700);
  }
  choose(field.need.value);
})();
