const audio = document.querySelector('.bg-music');

if (audio) {
    const storageKey = 'valentine-music-time';
    const storedTime = Number(sessionStorage.getItem(storageKey) || 0);

    const persistTime = () => {
        if (!Number.isNaN(audio.currentTime)) {
            sessionStorage.setItem(storageKey, String(audio.currentTime));
        }
    };

    audio.addEventListener('timeupdate', persistTime);
    window.addEventListener('pagehide', persistTime);

    const tryPlay = () => {
        audio.play().catch(() => {
            // Autoplay may be blocked until user interaction.
        });
    };

    if (!Number.isNaN(storedTime) && storedTime > 0) {
        audio.addEventListener('loadedmetadata', () => {
            audio.currentTime = storedTime;
            tryPlay();
        }, { once: true });
    } else {
        tryPlay();
    }
    window.addEventListener('click', tryPlay, { once: true });
}
