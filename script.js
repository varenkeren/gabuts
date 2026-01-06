// ============================================
// Navigation & Scroll Effects
// ============================================

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Add scrolled class to navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate icon
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Scroll Animations (AOS-like)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(element => observer.observe(element));
});

// ============================================
// Smooth Scroll to Section
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Interactive Time Cards
// ============================================

const activityCards = document.querySelectorAll('.activity-card');

activityCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateX(10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateX(0)';
    });
});

// ============================================
// Focus Cards Animation
// ============================================

const focusCards = document.querySelectorAll('.focus-card');

focusCards.forEach(card => {
    card.addEventListener('click', () => {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(79, 70, 229, 0.3)';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Theme Cards Hover Effect
// ============================================

const themeCards = document.querySelectorAll('.theme-card');

themeCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.theme-icon');
        icon.style.transform = 'rotate(360deg) scale(1.1)';
        icon.style.transition = 'transform 0.6s ease';
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.theme-icon');
        icon.style.transform = 'rotate(0deg) scale(1)';
    });
});

// ============================================
// Progress Tracker (Optional)
// ============================================

// Calculate and display current time block
function updateCurrentTimeBlock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes;
    
    const timeBlocks = [
        { start: 7 * 60, end: 10 * 60, name: 'Immersion Passive' },
        { start: 10 * 60, end: 10 * 60 + 15, name: 'Pause Flashcards' },
        { start: 10 * 60 + 15, end: 12 * 60, name: 'Lecture Critique' },
        { start: 12 * 60, end: 13 * 60, name: 'Déjeuner & Repos' },
        { start: 13 * 60, end: 15 * 60, name: 'Tri et Organisation' },
        { start: 15 * 60, end: 16 * 60, name: 'Trajet & Détente' },
        { start: 16 * 60, end: 17 * 60, name: 'Récupération Physique' },
        { start: 17 * 60, end: 18 * 60 + 30, name: 'Bloc de Flexibilité' },
        { start: 18 * 60 + 30, end: 19 * 60 + 30, name: 'Dîner & Vie Sociale' },
        { start: 19 * 60 + 30, end: 21 * 60, name: 'Travail Profond' },
        { start: 21 * 60, end: 21 * 60 + 30, name: 'Journal de Bord' }
    ];
    
    // Find current activity
    const currentBlock = timeBlocks.find(block => 
        currentTime >= block.start && currentTime < block.end
    );
    
    if (currentBlock) {
        // Highlight the current activity card
        activityCards.forEach(card => {
            const cardTitle = card.querySelector('h4');
            if (cardTitle && cardTitle.textContent.includes(currentBlock.name)) {
                card.style.border = '2px solid #F97316';
                card.style.boxShadow = '0 0 20px rgba(249, 115, 22, 0.3)';
            }
        });
    }
}

// Update on page load and every minute
updateCurrentTimeBlock();
setInterval(updateCurrentTimeBlock, 60000);

// ============================================
// Keyboard Navigation
// ============================================

document.addEventListener('keydown', (e) => {
    // Press 'H' to go to home
    if (e.key === 'h' || e.key === 'H') {
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'R' to go to routine
    if (e.key === 'r' || e.key === 'R') {
        document.querySelector('#routine').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'F' to go to focus
    if (e.key === 'f' || e.key === 'F') {
        document.querySelector('#focus').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'T' to go to themes
    if (e.key === 't' || e.key === 'T') {
        document.querySelector('#themes').scrollIntoView({ behavior: 'smooth' });
    }
});

// ============================================
// Day of Week Highlighter
// ============================================

function highlightCurrentDay() {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const today = days[new Date().getDay()];
    
    focusCards.forEach(card => {
        const dayElement = card.querySelector('.focus-day');
        if (dayElement && dayElement.textContent === today) {
            card.style.border = '3px solid #F97316';
            card.style.boxShadow = '0 20px 40px rgba(249, 115, 22, 0.3)';
            
            // Add "Aujourd'hui" badge
            const badge = document.createElement('div');
            badge.textContent = "Aujourd'hui";
            badge.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                background: linear-gradient(135deg, #F97316, #FB923C);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 1rem;
                font-size: 0.75rem;
                font-weight: 700;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            `;
            card.style.position = 'relative';
            card.appendChild(badge);
        }
    });
}

// Highlight current day on load
highlightCurrentDay();

// ============================================
// Loading Animation
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Print Functionality
// ============================================

// Add print button functionality if needed
function printSchedule() {
    window.print();
}

// Add keyboard shortcut for printing (Ctrl/Cmd + P)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printSchedule();
    }
});

// ============================================
// Motivational Messages
// ============================================

const motivationalMessages = [
    "Continue comme ça, Vren ! 🚀",
    "Chaque jour te rapproche de ton objectif ! 💪",
    "La régularité est la clé du succès ! ⭐",
    "Tu es sur la bonne voie ! 🎯",
    "Persévère, le DELF B2 est à portée de main ! 🏆"
];

// Show random motivational message
function showMotivation() {
    const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    
    // Create notification
    const notification = document.createElement('div');
    notification.textContent = randomMessage;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #4F46E5, #7C3AED);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 1rem;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Add slide animations
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(animationStyle);

// Show motivation message on page load
setTimeout(showMotivation, 3000);

// ============================================
// Console Welcome Message
// ============================================

console.log('%c🎓 Emploi du Temps DELF B2 - Vren', 'color: #4F46E5; font-size: 20px; font-weight: bold;');
console.log('%cBonne chance dans ton apprentissage du français ! 🇫🇷', 'color: #F97316; font-size: 14px;');
console.log('%cRaccourcis clavier: H=Accueil | R=Routine | F=Focus | T=Thèmes', 'color: #64748B; font-size: 12px;');