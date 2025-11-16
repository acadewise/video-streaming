document.querySelector('.cta-btn').addEventListener('click', function() {
    this.textContent = 'Loading...';
    this.style.opacity = '0.7';
    
    setTimeout(() => {
        this.textContent = 'Success!';
        this.style.background = 'linear-gradient(135deg, #00d4aa, #00ff88)';
        this.style.color = 'white';
        
        setTimeout(() => {
            this.textContent = 'Get Started';
            this.style.opacity = '1';
            this.style.background = 'white';
            this.style.color = '#667eea';
        }, 1500);
    }, 1000);
});

// Add particles effect
for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '5px';
    particle.style.height = '5px';
    particle.style.background = 'white';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.opacity = '0.3';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`;
    document.body.appendChild(particle);
}

const style = document.createElement('style');
style.textContent = `
@keyframes twinkle {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.5); }
}
`;
document.head.appendChild(style);
