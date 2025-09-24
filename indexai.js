// Function to create floating particles
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    const duration = Math.random() * 10 + 5;
    particle.style.animation = `particleFloat ${duration}s linear infinite`;
    document.body.appendChild(particle);

    // Remove particle after animation ends
    setTimeout(() => {
        particle.remove();
    }, duration * 1000); // match duration
}

// Create particles periodically
setInterval(createParticle, 2000);

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // Mouse move subtle hero effect
    const heroContainer = document.querySelector('.hero-container');
    document.addEventListener('mousemove', (e) => {
        const rect = heroContainer.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        heroContainer.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    });

    // Button ripple effect
    const button = document.querySelector('.cta-button');
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });

    // Ripple keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    

});
