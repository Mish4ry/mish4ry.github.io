const messageBox = document.getElementById("messageBox");
let lastStep = 0;

const hideMessage = () => {
  if (messageBox) messageBox.style.visibility = "hidden";
};

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") hideMessage();
  if (event.code === "KeyT") document.body.classList.toggle("latte-theme");
});

document.addEventListener("touchstart", hideMessage, { passive: true });

setInterval(() => {
  const runner = window.Runner && Runner.instance_;
  if (!runner) return;

  if (!runner.playing) {
    if (runner.crashed) return;
    lastStep = 0;
    document.body.classList.remove("latte-theme");
    return;
  }

  const score = Math.floor(runner.distanceRan * 0.025);
  const step = Math.floor(score / 700);
  if (step !== lastStep) {
    lastStep = step;
    document.body.classList.toggle("latte-theme");
  }
}, 200);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
