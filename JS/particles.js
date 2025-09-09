document.addEventListener('DOMContentLoaded', () => {
    // --- Particle Canvas Background ---
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return; // Exit if canvas not found
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 70;
    const mouse = { x: null, y: null, radius: 150 };
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('mousemove', (event) => { mouse.x = event.x; mouse.y = event.y; });
    window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

    class Particle {
        constructor(x, y) {
            this.x = x; this.y = y; this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25; this.speedY = Math.random() * 0.5 - 0.25;
            this.color = `rgba(57, 255, 20, ${Math.random()})`; this.density = (Math.random() * 30) + 1;
        }
        update() {
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x; let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    let forceDirectionX = dx / distance; let forceDirectionY = dy / distance;
                    let maxDistance = mouse.radius; let force = (maxDistance - distance) / maxDistance;
                    this.x -= forceDirectionX * force * this.density; this.y -= forceDirectionY * force * this.density;
                }
            }
            this.x += this.speedX; this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = this.color; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update(); particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    ctx.beginPath(); ctx.strokeStyle = `rgba(57, 255, 20, ${1 - distance / 150})`;
                    ctx.lineWidth = 0.5; ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); });
    
    initParticles();
    animateParticles();
});