const offBtn = document.getElementById("offBtn");
const onBtn = document.getElementById("onBtn");
const bulb = document.getElementById("bulb");

onBtn.addEventListener("click", () => {
  onBtn.classList.add("active");
  offBtn.classList.remove("active");

  bulb.classList.remove("animate-off");
  bulb.classList.remove("on");

  void bulb.offsetWidth;

  bulb.classList.add("on");
  bulb.classList.add("animate-on");
});

offBtn.addEventListener("click", () => {
  offBtn.classList.add("active");
  onBtn.classList.remove("active");

  bulb.classList.remove("animate-on");
  bulb.classList.remove("on");

  void bulb.offsetWidth;

  bulb.classList.add("animate-off");
});