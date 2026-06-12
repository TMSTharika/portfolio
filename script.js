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