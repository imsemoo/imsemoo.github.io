// The crowd follows the story: the step nearest the middle of the screen wakes up the customers it is about.
(() => {
  const crowd = document.querySelector(".crowd"), steps = [...document.querySelectorAll(".steps li")], narrow = matchMedia("(max-width: 800px)");
  let queued = false;
  function read() {
    queued = false;
    const line = innerHeight * (narrow.matches ? .72 : .55);
    crowd.dataset.step = steps.filter((step) => step.getBoundingClientRect().top < line).length;
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); read();
})();
