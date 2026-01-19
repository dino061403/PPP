const music = document.getElementById("music");
const toggle = document.getElementById("toggleMusic");
const cakePlate = document.getElementById("cakePlate");
const toast = document.getElementById("toast");
const flame = document.getElementById("flame");

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function updateButton(isPlaying) {
  toggle.textContent = isPlaying ? "Jeda Lagu" : "Putar Lagu";
}

toggle.addEventListener("click", () => {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});

music.addEventListener("play", () => {
  updateButton(true);
});

music.addEventListener("pause", () => {
  updateButton(false);
});

music.addEventListener("ended", () => {
  updateButton(false);
});

updateButton(false);

function blowCandle() {
  if (flame) {
    flame.classList.add("blown");
    setTimeout(() => flame.classList.remove("blown"), 2200);
  }

  showToast("Selamat ulang tahun Asti Rahayu — ini dari Dino Anriko :)");
}

if (cakePlate) {
  cakePlate.addEventListener("click", blowCandle);
  cakePlate.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      blowCandle();
    }
  });
}
