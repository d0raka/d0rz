export function initHero(): void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mark = document.querySelector<HTMLElement>(".wordmark");
  const eye = mark?.querySelector<HTMLElement>(".zero");
  const kicker = document.querySelector<HTMLElement>("[data-type]");
  const clock = document.getElementById("menu-clock");
  const footerClock = document.getElementById("clock");
  const line = kicker?.textContent ?? "";
  let typing = 0;
  let frame = 0;
  let point: { x: number; y: number } | null = null;

  function tick() {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    for (const node of [clock, footerClock]) {
      if (!(node instanceof HTMLTimeElement)) continue;
      node.dateTime = now.toISOString();
      node.textContent = node === clock ? time.slice(0, 5) : time;
    }
  }

  function gaze() {
    frame = 0;
    if (!mark || !eye) return;
    let x = 0;
    let y = 0;
    if (point && !motion.matches) {
      const box = eye.getBoundingClientRect();
      const dx = point.x - box.left - box.width / 2;
      const dy = point.y - box.top - box.height / 2;
      const radius = Math.max(box.width * 1.5, Math.hypot(dx, dy), 1);
      x = dx / radius;
      y = dy / radius;
    }
    mark.style.setProperty("--lx", x.toFixed(3));
    mark.style.setProperty("--ly", y.toFixed(3));
  }

  function queueGaze() {
    if (!frame) frame = requestAnimationFrame(gaze);
  }
  function rest() {
    point = null;
    queueGaze();
  }
  function follow(event: PointerEvent) {
    if (motion.matches || !event.isPrimary) return;
    point = { x: event.clientX, y: event.clientY };
    queueGaze();
  }
  function applyPreference() {
    document.documentElement.classList.toggle("motion", !motion.matches);
    window.clearInterval(typing);
    if (kicker) kicker.textContent = line;
    rest();
  }
  applyPreference();
  motion.addEventListener("change", applyPreference);
  if (!motion.matches && kicker) {
    let count = 0;
    kicker.textContent = "";
    typing = window.setInterval(() => {
      kicker.textContent = line.slice(0, ++count);
      if (count >= line.length) window.clearInterval(typing);
    }, 30);
  }
  window.addEventListener("pointermove", follow, { passive: true });
  window.addEventListener("pointerdown", follow, { passive: true });
  window.addEventListener("pointerup", event => { if (event.pointerType === "touch") rest(); });
  document.documentElement.addEventListener("pointerleave", rest);
  window.addEventListener("pointercancel", rest);
  window.addEventListener("blur", rest);
  window.addEventListener("resize", rest);
  window.addEventListener("scroll", rest, { passive: true });
  tick();
  window.setInterval(tick, 1000);
}
