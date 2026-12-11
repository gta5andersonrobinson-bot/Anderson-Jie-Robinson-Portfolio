const music = document.getElementById("bg-music");

// Keep volume gentle (20%) since there is no on-page mute button
music.volume = 0.2;

function startMusic() {
  music.play().then(() => {
    // Clean up listeners once playback starts
    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchend", startMusic);
    document.removeEventListener("keydown", startMusic);
  }).catch(() => {
    // Wait for a valid click or tap gesture
  });
}

// Try playing immediately, or start on the visitor's first click, tap, or keypress
startMusic();
document.addEventListener("click", startMusic);
document.addEventListener("touchend", startMusic);
document.addEventListener("keydown", startMusic);