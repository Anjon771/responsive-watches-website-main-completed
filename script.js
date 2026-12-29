{
  const t = document.getElementById("tnow"), now = () => (t.textContent = new Date().toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" }));
  now(); setInterval(now, 5000);
}
