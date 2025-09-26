

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let currentSectionId = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            currentSectionId = section.id;
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === currentSectionId) {
            link.classList.add('active');
        }
        
    });
    menuIcon.classList.remove('bx-x')
    navbar.classList.remove('active')
});

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active')
}

// scroll reveal 

ScrollReveal({
     reset: true,
     distance: '80px',
     duration: 2000,
     delay: 200
});

    ScrollReveal().reveal('.hero-content, .heading', {origin: 'top'});
    ScrollReveal().reveal('.hero-img, .services-container, .portfolio-box, .contact form', {origin: 'bottom'});
    ScrollReveal().reveal('.hero-content h1, .about-img', {origin: 'left'});
    ScrollReveal().reveal('.hero-content p, .about-content', {origin: 'right'});

    // TYPED JS

    const typed = new Typed('.multiple-text', {
        strings: ['Frontend Developer', 'Cybersecurity Analyst', 'Copywriter'],
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 1000,
        loop: true
    })