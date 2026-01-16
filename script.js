// Greet button
document.getElementById("greetBtn").addEventListener("click", () => {
    alert("Hello! Thanks for visiting my website!");
});

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("formResponse").textContent = `Thank you, ${name}! Your message has been received.`;
    e.target.reset();
});

// Dark Mode Toggle
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});
backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// Scroll animations
const animateElements = document.querySelectorAll('.animate');

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    animateElements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // reveal on load

// Greeting button
document.getElementById('greetBtn').addEventListener('click', () => {
    alert("Hello! Welcome to my website!");
});

// Carousel for testimonials
const items = document.querySelectorAll('.carousel-item');
let currentIndex = 0;
function showCarousel(index) {
    items.forEach(item => item.classList.remove('active'));
    items[index].classList.add('active');
}
document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % items.length;
    showCarousel(currentIndex);
});
document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    showCarousel(currentIndex);
});
showCarousel(currentIndex);

// Animated counters
const counters = [
    { id: 'projects', target: 120 },
    { id: 'clients', target: 75 },
    { id: 'awards', target: 15 }
];

function animateCounters() {
    counters.forEach(counter => {
        const el = document.getElementById(counter.id);
        let count = 0;
        const interval = setInterval(() => {
            if (count < counter.target) {
                count++;
                el.textContent = count;
            } else {
                clearInterval(interval);
            }
        }, 20);
    });
}

// Animate counters when visible
const countersSection = document.getElementById('counters');
let countersAnimated = false;
window.addEventListener('scroll', () => {
    const sectionTop = countersSection.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
    }
});

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Lightbox for gallery
const galleryImages = document.querySelectorAll('.gallery-grid img');
const lightboxOverlay = document.createElement('div');
lightboxOverlay.classList.add('lightbox-overlay');
document.body.appendChild(lightboxOverlay);

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxOverlay.innerHTML = '';
        lightboxOverlay.appendChild(lightboxImg);
        lightboxOverlay.classList.add('active');
    });
});

lightboxOverlay.addEventListener('click', () => {
    lightboxOverlay.classList.remove('active');
});