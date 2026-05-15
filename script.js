const cards = document.querySelectorAll('.card');

cards.forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(
            circle at ${x}px ${y}px,
            rgba(0,255,255,0.18),
            rgba(255,255,255,0.05)
        )
        `;
    });

    card.addEventListener('mouseleave', () => {

        card.style.background = 'rgba(255,255,255,0.05)';

    });

});


/* Floating Background Particles */

const particleContainer = document.createElement('div');

particleContainer.classList.add('particles');

document.body.appendChild(particleContainer);

for(let i = 0; i < 40; i++){

    const particle = document.createElement('span');

    particle.classList.add('particle');

    particle.style.left = Math.random() * 100 + 'vw';

    particle.style.animationDuration =
    (Math.random() * 10 + 5) + 's';

    particle.style.animationDelay =
    Math.random() * 5 + 's';

    particleContainer.appendChild(particle);

}