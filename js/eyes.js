// The logo's eyes: they look at a point on the screen, blink, and can wear other pupils.
class Eyes {
  static calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  constructor(logo) {
    this.eyes = [...logo.querySelectorAll(".eye")].map((el) => ({ el, pupil: el.querySelector(".pupil"), lid: el.querySelector(".lid"), x: 20, y: 8 }));
    this.worn = false; this.frame = 0;
  }
  // Move a little further each frame until the pupils reach what they look at.
  step = () => {
    // Both pupils share one sightline, even when the pointer is between the eyes.
    const left = this.eyes[0].el.getBoundingClientRect();
    const right = this.eyes[1].el.getBoundingClientRect();
    const dx = this.point.x - (left.left + right.right) / 2;
    const dy = this.point.y - (left.top + right.bottom) / 2;
    const scale = (this.worn ? 14 : 27) / Math.max(1, left.width, Math.hypot(dx, dy));
    const x = dx * scale, y = Math.max(-6, dy * scale) + (this.worn ? 4 : 0);
    const speed = Eyes.calm ? 1 : .2;
    let moving = false;
    for (const eye of this.eyes) {
      eye.x += (x - eye.x) * speed; eye.y += (y - eye.y) * speed;
      if (Math.abs(x - eye.x) + Math.abs(y - eye.y) > .1) moving = true;
      eye.pupil.setAttribute("transform", `translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`);
    }
    this.frame = moving ? requestAnimationFrame(this.step) : 0;
  };
  lookAt(x, y) { this.point = { x, y }; if (!this.frame) this.frame = requestAnimationFrame(this.step); }
  lookAtBox(el, down = .5) { const box = el.getBoundingClientRect(); this.lookAt(box.left + box.width / 2, box.top + box.height * down); }
  setLids(state) { for (const eye of this.eyes) eye.lid.setAttribute("d", eye.lid.dataset[state]); }
  open() { this.setLids(this.worn ? "icon" : "open"); }
  // A blink hides the change of pupils.
  blink(change) {
    if (Eyes.calm) { change?.(); return this.open(); }
    this.setLids("shut");
    setTimeout(() => { change?.(); this.open(); }, 110);
  }
  wear(name) {
    this.worn = Boolean(name);
    this.eyes.forEach((eye, i) => eye.pupil.firstElementChild.setAttribute("href", `#p-${name || ["round", "square"][i]}`));
  }
}
// SEMOO is black and white. The ground takes the color of the work on show.
const ground = (color) => { if (color) document.documentElement.style.setProperty("--client", color); else document.documentElement.style.removeProperty("--client"); };
