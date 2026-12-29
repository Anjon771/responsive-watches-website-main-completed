// All the movement on the page. Everything still works with animations turned off.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pins = [...document.querySelectorAll("[data-pin]")], onPin = {};
{
  const rise = "main h2, .item, .two > *, #board li, tbody tr";
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll(rise).forEach((el) => {
    if (el.closest("[data-pin]") || (el.matches("h2") && el.closest(".two"))) return;
    el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 4);
    el.classList.add("rise"); seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  // Each [data-pin] section gets --p, from 0 to 1 as you scroll through it
  const scrolled = () => pins.forEach((el) => {
    const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    el.style.setProperty("--p", p.toFixed(4)); onPin[el.id]?.(p);
  });
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); addEventListener("load", scrolled);

  const hero = document.querySelector(".hero");
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // Items fly to the basket
  document.addEventListener("added", ({ detail: img }) => {
    const open = document.getElementById("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
{
  const $ = (id) => document.getElementById(id);
  const day = [[6, "Up before the alarm", "#f2b48a", "#33101a"], [8, "Coffee, then the train", "#ffd9a8", "#33101a"], [10.5, "The meeting that could have been an email", "#cfe6f5", "#33101a"], [13, "Lunch, a little too long", "#a9d8f2", "#33101a"], [16, "The slowest hour of the day", "#f6d9a0", "#33101a"], [18.5, "Out the door", "#e27d55", "#33101a"], [21, "Dinner with friends", "#5b1426", "#ffffff"], [23, "One more, then home", "#1e0a24", "#ffffff"]];
  let was = -1;
  onPin.day = (v) => {
    const h = still ? 10.15 : 6 + v * 17.99, m = Math.floor((h % 1) * 60), H = Math.floor(h);
    $("hr").textContent = `${H}:${String(m).padStart(2, "0")}`;
    $("hh").style.transform = `rotate(${h * 30}deg)`; $("mh").style.transform = `rotate(${h * 360}deg)`; $("sh").style.transform = `rotate(${(h * 2160) % 360}deg)`;
    const n = day.filter((d) => h >= d[0]).length - 1; if (n === was) return; was = n;
    $("what").textContent = day[n][1]; $("day").style.setProperty("--s", day[n][2]); $("day").style.setProperty("--t", day[n][3]);
    if (!still) $("what").animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], 350);
  };
}
