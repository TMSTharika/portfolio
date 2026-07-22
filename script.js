// Toggle Navbar Icon for Mobile View
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
});

// Active Link Highlight on Scroll Setup
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

// Form Submission Alert Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for reaching out! Your message simulation was successful.');
        contactForm.reset();
    });
}
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("projects-slider");
    const leftArrow = document.getElementById("slide-left");
    const rightArrow = document.getElementById("slide-right");

    if (slider && leftArrow && rightArrow) {
         
        const scrollAmount = 350; 

        rightArrow.addEventListener("click", () => {
            slider.scrollBy({
                left: scrollAmount,
                behavior: "smooth"
            });
        });

        leftArrow.addEventListener("click", () => {
            slider.scrollBy({
                left: -scrollAmount,
                behavior: "smooth"
            });
        });
    }
});

// Interactive Star/Particle Animation for Portfolio Background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const numberOfParticles = 70; // Particles ගණන (අවශ්‍ය නම් වැඩි/අඩු කළ හැක)

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
setCanvasSize();

window.addEventListener('resize', () => {
    setCanvasSize();
    init();
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5; // Particle ප්‍රමාණය
        this.speedX = (Math.random() - 0.5) * 0.5; // X අක්ෂයේ වේගය
        this.speedY = (Math.random() - 0.5) * 0.5; // Y අක්ෂයේ වේගය
        this.opacity = Math.random() * 0.8 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Screen එකෙන් පිටතට යන විට නැවත අනෙක් පැත්තෙන් පැමිණීමට
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
    }

    draw() {
        ctx.fillStyle = `rgba(0, 237, 246, ${this.opacity})`; // Glowing Cyan Color
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00edf6';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();

 