// ===== NAVIGATION ET SCROLL =====

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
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

// ===== MODAL FUNCTIONALITY =====

// Modal functions
function openModal() {
    document.getElementById('inscriptionModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('inscriptionModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('inscriptionModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal with escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== FORM SUBMISSION =====

function handleSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const submitBtn = event.target.querySelector('.form-submit');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = '⏳ Traitement en cours...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showNotification('🎉 Inscription réussie ! Nous vous contacterons dans les 24h.', 'success');
        
        // Reset form
        event.target.reset();
        
        // Close modal
        closeModal();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// ===== NOTIFICATION SYSTEM =====

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// ===== MODULE TOGGLE FUNCTIONALITY =====

function toggleModule(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('.module-icon');
    
    // Close all other modules
    document.querySelectorAll('.module-header').forEach(h => {
        if (h !== header) {
            h.classList.remove('active');
            h.nextElementSibling.classList.remove('active');
            h.querySelector('.module-icon').style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current module
    header.classList.toggle('active');
    content.classList.toggle('active');
    
    if (header.classList.contains('active')) {
        icon.style.transform = 'rotate(180deg)';
    } else {
        icon.style.transform = 'rotate(0deg)';
    }
}

// ===== STATS ANIMATION =====

// Intersection Observer for stats animation
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.hero-stat-number');
            statNumbers.forEach(stat => {
                animateNumber(stat);
            });
        }
    });
}, observerOptions);

// Animate number function
function animateNumber(element) {
    const finalValue = element.textContent;
    const numericValue = parseInt(finalValue.replace(/\D/g, ''));
    let currentValue = 0;
    const increment = numericValue / 50;
    
    const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= numericValue) {
            element.textContent = finalValue;
            clearInterval(counter);
        } else {
            const displayValue = Math.floor(currentValue);
            if (finalValue.includes('+')) {
                element.textContent = displayValue + '+';
            } else if (finalValue.includes('%')) {
                element.textContent = displayValue + '%';
            } else if (finalValue.includes('M')) {
                element.textContent = displayValue + 'M+';
            } else {
                element.textContent = displayValue;
            }
        }
    }, 30);
}

// Observe hero stats
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    observer.observe(heroStats);
}

// ===== NETWORK NODE ANIMATIONS =====

// Animate network nodes on scroll
const networkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const nodes = entry.target.querySelectorAll('.network-node');
            nodes.forEach((node, index) => {
                setTimeout(() => {
                    node.classList.add('animate');
                }, index * 200);
            });
        }
    });
}, { threshold: 0.3 });

const networkTree = document.querySelector('.network-tree');
if (networkTree) {
    networkObserver.observe(networkTree);
}

// ===== MOBILE MENU =====

// Mobile menu functionality
const mobileBreakpoint = 768;

function handleResize() {
    const mobileBtn = document.getElementById('mobile-cta');
    const navLinks = document.querySelector('.nav-links');
    
    if (window.innerWidth <= mobileBreakpoint) {
        if (mobileBtn) mobileBtn.style.display = 'block';
        if (navLinks) navLinks.style.display = 'none';
    } else {
        if (mobileBtn) mobileBtn.style.display = 'none';
        if (navLinks) navLinks.style.display = 'flex';
    }
}

// Initialize mobile menu
handleResize();
window.addEventListener('resize', handleResize);

// ===== PROGRESS BAR ANIMATION =====

// Animate progress bar in hero card
function animateProgressBar() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        setTimeout(() => {
            progressFill.style.width = '80%';
        }, 1000);
    }
}

// ===== TESTIMONIALS CAROUSEL =====

// Auto-rotate testimonials
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.style.opacity = i === index ? '1' : '0.5';
        testimonial.style.transform = i === index ? 'scale(1)' : 'scale(0.95)';
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Initialize testimonials
if (testimonials.length > 0) {
    showTestimonial(0);
    setInterval(nextTestimonial, 5000);
}

// ===== SCROLL ANIMATIONS =====

// Animate elements on scroll
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, { threshold: 0.1 });

// Observe all animated elements
document.querySelectorAll('.feature-card, .module-card, .testimonial-card, .earnings-item').forEach(el => {
    scrollObserver.observe(el);
});

// ===== FORM VALIDATION =====

// Real-time form validation
document.querySelectorAll('.form-input, .form-select').forEach(input => {
    input.addEventListener('blur', function() {
        validateField(this);
    });
    
    input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            validateField(this);
        }
    });
});

function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    
    if (isRequired && !value) {
        field.classList.add('error');
        field.classList.remove('valid');
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            field.classList.remove('valid');
        } else {
            field.classList.remove('error');
            field.classList.add('valid');
        }
    } else if (field.type === 'tel' && value) {
        const phoneRegex = /^\+?[0-9\s\-\(\)]{8,}$/;
        if (!phoneRegex.test(value)) {
            field.classList.add('error');
            field.classList.remove('valid');
        } else {
            field.classList.remove('error');
            field.classList.add('valid');
        }
    } else {
        field.classList.remove('error');
        if (value) field.classList.add('valid');
    }
}

// ===== INITIALIZATION =====

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Animate progress bar
    animateProgressBar();
    
    // Add loading animation to hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('loaded');
        }, 500);
    }
    
    // Initialize tooltips for network nodes
    document.querySelectorAll('.network-node').forEach(node => {
        const count = node.getAttribute('data-count');
        if (count) {
            node.title = count;
        }
    });
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations can go here
}, 16)); // 60fps