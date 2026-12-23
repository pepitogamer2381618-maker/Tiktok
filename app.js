const form = document.querySelector("#video-form");
const input = document.querySelector("#video-url");
const statusText = document.querySelector("#status");
const playerWrap = document.querySelector("#player-wrap");
const player = document.querySelector("#tiktok-player");
const placeholder = document.querySelector("#player-placeholder");

function getTikTokVideoId(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl.trim());
  } catch {
    throw new Error("Pega un enlace válido de TikTok.");
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const allowedHosts = ["tiktok.com", "m.tiktok.com", "vm.tiktok.com", "vt.tiktok.com"];
  if (!allowedHosts.includes(host) && !host.endsWith(".tiktok.com")) {
    throw new Error("El enlace debe pertenecer a TikTok.");
  }

  const match = url.pathname.match(/\/video\/(\d+)/);
  if (!match) {
    throw new Error("No encontré el ID del video. Usa el enlace completo del video, no el enlace corto.");
  }
  return match[1];
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusText.classList.remove("error");

  try {
    const videoId = getTikTokVideoId(input.value);
    player.src = `https://www.tiktok.com/player/v1/${videoId}?controls=1&description=1&music_info=1`;
    placeholder.hidden = true;
    playerWrap.hidden = false;
    statusText.textContent = "Video cargado. La reproducción depende de la disponibilidad del contenido en TikTok.";
  } catch (error) {
    player.removeAttribute("src");
    playerWrap.hidden = true;
    placeholder.hidden = false;
    statusText.textContent = error.message;
    statusText.classList.add("error");
  }
});

window.addEventListener("message", (event) => {
  if (event.origin !== "https://www.tiktok.com" || !event.data?.["x-tiktok-player"]) return;
  // Los mensajes del reproductor se reciben solo desde el dominio oficial de TikTok.
});
