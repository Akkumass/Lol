const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  if (glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

const clock = document.getElementById("clock");
const updateClock = () => {
  clock.textContent = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit", minute: "2-digit", hour12: false
  }).format(new Date());
};
updateClock();
setInterval(updateClock, 30000);
document.getElementById("year").textContent = new Date().getFullYear();

const audio = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicText = musicButton.querySelector(".music-text");
musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicButton.classList.add("playing");
      musicButton.setAttribute("aria-label", "Pause music");
      musicText.textContent = "PAUSE MUSIC";
    } catch (error) {
      musicText.textContent = "ADD SONG.MP3";
      window.setTimeout(() => { musicText.textContent = "PLAY MUSIC"; }, 2200);
    }
  } else {
    audio.pause();
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Play music");
    musicText.textContent = "PLAY MUSIC";
  }
});
audio.addEventListener("ended", () => {
  musicButton.classList.remove("playing");
  musicText.textContent = "PLAY MUSIC";
});
