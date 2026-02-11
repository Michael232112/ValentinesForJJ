const shouldEnableHearts = document.body.classList.contains('hearts-enabled');

if (shouldEnableHearts) {
    const layer = document.createElement('div');
    layer.className = 'hearts-layer';
    document.body.appendChild(layer);

    const colors = ['#ff3b6f', '#ff7f9b', '#ffb3c7', '#c81b4f'];

    const spawnHeart = () => {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = '❤';

        const size = Math.random() * 14 + 12;
        const left = Math.random() * 100;
        const duration = Math.random() * 6 + 6;
        const drift = (Math.random() * 2 - 1) * 120;
        const color = colors[Math.floor(Math.random() * colors.length)];

        heart.style.left = `${left}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.setProperty('--drift', `${drift}px`);
        heart.style.color = color;

        layer.appendChild(heart);

        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    };

    setInterval(spawnHeart, 500);
    for (let i = 0; i < 6; i += 1) {
        setTimeout(spawnHeart, i * 250);
    }
}
