export function setupBirdAudio(bird) {
    const audioEl = document.getElementById("bird-song");
    const playButton = document.getElementById("play-song");

    if (!audioEl || !playButton) return;

    if (!bird.audio) {
        playButton.disabled = true; // No audio for this bird
        return;
    }

    audioEl.src = bird.audio;
    playButton.disabled = false;
    playButton.textContent = "Play Bird Song";

    playButton.onclick = () => {
        audioEl.currentTime = 0; // Restart audio if played again
        audioEl.play();
    };
}