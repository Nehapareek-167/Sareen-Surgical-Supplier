// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Lead Form Submission
const leadForm = document.getElementById('leadForm');
if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            concern: document.getElementById('concern').value
        };

        // Here you would typically send this to a server
        // For now, we'll show a success message and optionally open WhatsApp
        const whatsappMessage = `Hello, I'm ${formData.name}. My phone number is ${formData.phone}. I'm interested in: ${formData.concern}`;
        const whatsappUrl = `https://wa.me/919829083888?text=${encodeURIComponent(whatsappMessage)}`;
        
        alert('Thank you for your inquiry! We will contact you soon. Opening WhatsApp...');
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        leadForm.reset();
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Show sticky buttons only on mobile
function checkScreenSize() {
    const stickyButtons = document.querySelector('.sticky-buttons');
    if (window.innerWidth <= 768) {
        if (stickyButtons) stickyButtons.style.display = 'flex';
    } else {
        if (stickyButtons) stickyButtons.style.display = 'none';
    }
}

window.addEventListener('resize', checkScreenSize);
checkScreenSize();

// Add scroll animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Phone number click tracking (optional analytics)
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        // Track phone call clicks if you have analytics
        console.log('Phone number clicked');
    });
});

// WhatsApp link tracking
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        // Track WhatsApp clicks if you have analytics
        console.log('WhatsApp link clicked');
    });
});

