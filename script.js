// ================================
// Navigation Scroll Effect
// ================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ================================
// Mobile Menu Toggle
// ================================
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    navMenu.classList.toggle('active');
    navButtons.classList.toggle('active');
    toggle.classList.toggle('active');
}

// ================================
// Statistics Counter Animation
// ================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Intersection Observer for counters
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            animateCounter(entry.target);
            entry.target.classList.add('counted');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// ================================
// Scroll Animation for Elements
// ================================
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.service-card, .why-card, .how-card, .flow-step');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeInObserver.observe(card);
    });
});

// ================================
// Smooth Scroll for Navigation Links
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                const navButtons = document.querySelector('.nav-buttons');
                const toggle = document.querySelector('.mobile-menu-toggle');
                
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navButtons.classList.remove('active');
                    toggle.classList.remove('active');
                }
            }
        });
    });
});

// ================================
// Modal Functionality
// ================================
function openModal(type) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    let content = '';
    
    if (type === 'applicant') {
        content = `
            <div style="padding: 3rem 2.5rem;">
                <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-dark);">Apply for a Position</h2>
                <p style="color: var(--text-gray); margin-bottom: 2rem; line-height: 1.8;">Submit your application and let our system analyze your qualifications against available positions.</p>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Full Name</label>
                    <input type="text" placeholder="Enter your full name" disabled style="width: 100%; padding: 0.9rem 1rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; opacity: 0.6; background: var(--bg-gray);">
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Email Address</label>
                    <input type="email" placeholder="Enter your email" disabled style="width: 100%; padding: 0.9rem 1rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; opacity: 0.6; background: var(--bg-gray);">
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Position of Interest</label>
                    <select disabled style="width: 100%; padding: 0.9rem 1rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; opacity: 0.6; background: var(--bg-gray);">
                        <option>Senior Software Engineer</option>
                        <option>Product Manager</option>
                        <option>Data Scientist</option>
                        <option>UX Designer</option>
                    </select>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Upload Resume</label>
                    <div style="border: 2px dashed var(--border-color); border-radius: 12px; padding: 3rem 2rem; text-align: center; background: var(--bg-gray); opacity: 0.6;">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">📄</div>
                        <p style="color: var(--text-gray); margin-bottom: 0.5rem;"><strong>Upload Disabled (Demo Only)</strong></p>
                        <p style="color: var(--text-light); font-size: 0.9rem;">This is a non-functional prototype. No actual file uploads are processed.</p>
                    </div>
                </div>
                
                <button disabled style="width: 100%; padding: 1rem 2rem; background: var(--border-color); color: var(--text-gray); border: none; border-radius: 12px; font-weight: 600; font-size: 1rem; cursor: not-allowed;">
                    Submit Application (Disabled)
                </button>
                
                <div style="margin-top: 1.5rem; padding: 1rem; background: #FFF3CD; border-radius: 8px; border-left: 4px solid #856404;">
                    <p style="color: #856404; font-size: 0.9rem; margin: 0;"><strong>⚠️ Prototype Notice:</strong> This is a non-functional demonstration. In a production system, applications would be securely processed and stored.</p>
                </div>
            </div>
        `;
    } else if (type === 'hr') {
        content = `
            <div style="padding: 3rem 2.5rem;">
                <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-dark);">HR Dashboard Access</h2>
                <p style="color: var(--text-gray); margin-bottom: 2rem; line-height: 1.8;">Access the centralized platform to review applicants, analyze matching scores, and manage the hiring pipeline.</p>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Organization Email</label>
                    <input type="email" placeholder="hr@company.com" disabled style="width: 100%; padding: 0.9rem 1rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; opacity: 0.6; background: var(--bg-gray);">
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark);">Password</label>
                    <input type="password" placeholder="••••••••" disabled style="width: 100%; padding: 0.9rem 1rem; border: 1px solid var(--border-color); border-radius: 8px; font-size: 1rem; opacity: 0.6; background: var(--bg-gray);">
                </div>
                
                <button disabled style="width: 100%; padding: 1rem 2rem; background: var(--border-color); color: var(--text-gray); border: none; border-radius: 12px; font-weight: 600; font-size: 1rem; cursor: not-allowed; margin-bottom: 1rem;">
                    Sign In (Disabled)
                </button>
                
                <div style="text-align: center; margin-bottom: 2rem;">
                    <a href="#dashboard-preview" onclick="closeModal(); scrollToDashboard();" style="color: var(--primary-green); text-decoration: none; font-weight: 600; font-size: 0.95rem;">View Dashboard Preview Instead →</a>
                </div>
                
                <div style="background: var(--light-green); padding: 1.5rem; border-radius: 12px; border-left: 4px solid var(--primary-green);">
                    <h4 style="color: var(--primary-green); margin-bottom: 0.75rem; font-size: 1.1rem;">Dashboard Features:</h4>
                    <ul style="color: var(--text-dark); line-height: 1.8; margin: 0; padding-left: 1.25rem;">
                        <li>Centralized applicant management</li>
                        <li>Transparent matching score breakdowns</li>
                        <li>Candidate comparison analytics</li>
                        <li>Interview scheduling support</li>
                        <li>Audit trail and compliance tracking</li>
                    </ul>
                </div>
                
                <div style="margin-top: 1.5rem; padding: 1rem; background: #FFF3CD; border-radius: 8px; border-left: 4px solid #856404;">
                    <p style="color: #856404; font-size: 0.9rem; margin: 0;"><strong>⚠️ Prototype Notice:</strong> This is a non-functional demonstration. No authentication system is implemented.</p>
                </div>
            </div>
        `;
    }
    
    modalBody.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function scrollToDashboard() {
    setTimeout(() => {
        const dashboard = document.getElementById('dashboard-preview');
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = dashboard.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// Close modal on outside click
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ================================
// Action Button Click Handlers
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('⚠️ This is a static mockup.\n\nIn a production system, this would open a detailed candidate profile with:\n\n• Complete resume summary\n• Detailed score breakdown\n• Interview history\n• Communication logs\n• Decision workflow');
        });
    });
});

// ================================
// Filter Button Interactions
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show notification
            const buttonText = button.textContent;
            showNotification(`Filter changed to: ${buttonText}`);
        });
    });
});

// ================================
// Notification System
// ================================
function showNotification(message) {
    // Remove existing notification if present
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--text-dark);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInUp 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// ================================
// Table Row Hover Effect Enhancement
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const tableRows = document.querySelectorAll('.table-row');
    
    tableRows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', (e) => {
            // Don't trigger if clicking the action button
            if (!e.target.classList.contains('action-btn')) {
                showNotification('⚠️ Static mockup - Click "View Details" button for more info');
            }
        });
    });
});

// ================================
// Console Welcome Message
// ================================
console.log('%c🎯 HireSense Platform', 'color: #00B873; font-size: 24px; font-weight: bold;');
console.log('%cAcademic Research Prototype', 'color: #666; font-size: 14px;');
console.log('%cThis is a non-functional demonstration system.', 'color: #666; font-size: 12px;');
console.log('%c⚠️ No actual data processing or hiring functionality is implemented.', 'color: #856404; font-size: 12px;');

// ================================
// Performance Monitoring
// ================================
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`%c✓ Page loaded in ${loadTime}ms`, 'color: #00B873; font-size: 12px;');
});