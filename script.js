/**
 * Eslim Cleaning Services - Interactive JavaScript
 * Handles mobile navigation, smooth scroll, and contact form
 */

// ===== Mobile Navigation Toggle =====
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu bars
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            }
        });
    });
});

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Contact Form =====
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // Basic validation
        if (!formData.name || !formData.phone || !formData.service) {
            alert('Please complete all required fields (*)');
            return;
        }
        
        // You can add logic here to send the form
        // For example, using fetch to send to a backend or email service
        
        // Simulate successful submission
        console.log('Form submitted:', formData);
        
        // Confirmation message
        alert('Thank you for your request! We will contact you soon to provide you with a personalized quote.');
        
        // Reset form
        quoteForm.reset();
        
        // Note: In production, replace this with:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     alert('Thank you! We will contact you soon.');
        //     quoteForm.reset();
        // })
        // .catch(error => {
        //     alert('Error sending. Please try calling us directly.');
        // });
    });
}

// ===== Scroll to Top Button (Optional) =====
// Create floating button to go back to top
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Back to top');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Smooth scroll on click
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = 'var(--secondary-color)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = 'var(--primary-color)';
    });
}

// Initialize scroll button
createScrollToTopButton();

// ===== Scroll Animations (Intersection Observer) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .faq-item, .service-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===== Image Gallery / Carousel =====
function initImageGallery() {
    const images = document.querySelectorAll('.cleaner-image');
    const indicators = document.querySelectorAll('.indicator');
    let currentImage = 0;
    
    if (images.length === 0) return;
    
    // Auto-rotate images every 4 seconds
    function rotateImages() {
        images[currentImage].classList.remove('active');
        indicators[currentImage].classList.remove('active');
        
        currentImage = (currentImage + 1) % images.length;
        
        images[currentImage].classList.add('active');
        indicators[currentImage].classList.add('active');
    }
    
    // Set up auto-rotation
    let rotationInterval = setInterval(rotateImages, 4000);
    
    // Pause rotation on hover
    const gallery = document.querySelector('.image-gallery');
    if (gallery) {
        gallery.addEventListener('mouseenter', () => {
            clearInterval(rotationInterval);
        });
        
        gallery.addEventListener('mouseleave', () => {
            rotationInterval = setInterval(rotateImages, 4000);
        });
    }
    
    // Manual indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            clearInterval(rotationInterval);
            
            images[currentImage].classList.remove('active');
            indicators[currentImage].classList.remove('active');
            
            currentImage = index;
            
            images[currentImage].classList.add('active');
            indicators[currentImage].classList.add('active');
            
            // Resume auto-rotation
            rotationInterval = setInterval(rotateImages, 4000);
        });
    });
}

// Initialize gallery when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initImageGallery();
});

// ===== Real-time Form Validation =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        // Allow only numbers, spaces, hyphens, and parentheses
        this.value = this.value.replace(/[^\d\s\-\(\)\+]/g, '');
    });
}

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function(e) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailPattern.test(this.value)) {
            this.style.borderColor = '#dc3545';
            alert('Please enter a valid email address');
        } else {
            this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        }
    });
}

