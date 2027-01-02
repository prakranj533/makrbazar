// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = mobileToggle.querySelectorAll('span');
        if (mobileToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 6px -1px rgba(15, 23, 42, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// File Upload Preview
const fileUpload = document.getElementById('fileUpload');
const fileLabel = document.querySelector('.file-label');

if (fileUpload && fileLabel) {
    fileUpload.addEventListener('change', (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            const fileNames = Array.from(files).map(f => f.name).join(', ');
            fileLabel.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="#22C55E" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span style="color: #22C55E; font-weight: 500;">${files.length} file(s) selected: ${fileNames.substring(0, 40)}${fileNames.length > 40 ? '...' : ''}</span>
            `;
            fileLabel.style.borderColor = '#22C55E';
            fileLabel.style.background = '#F0FDF4';
        }
    });
    
    // Drag and drop
    fileLabel.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileLabel.style.borderColor = '#2563EB';
        fileLabel.style.background = '#EFF6FF';
    });
    
    fileLabel.addEventListener('dragleave', () => {
        fileLabel.style.borderColor = '';
        fileLabel.style.background = '';
    });
    
    fileLabel.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        fileUpload.files = files;
        
        const fileNames = Array.from(files).map(f => f.name).join(', ');
        fileLabel.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17L4 12" stroke="#22C55E" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span style="color: #22C55E; font-weight: 500;">${files.length} file(s) selected: ${fileNames.substring(0, 40)}${fileNames.length > 40 ? '...' : ''}</span>
        `;
        fileLabel.style.borderColor = '#22C55E';
        fileLabel.style.background = '#F0FDF4';
    });
}

// Form Submission
const rfqForm = document.querySelector('.rfq-form');

if (rfqForm) {
    rfqForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = rfqForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-dasharray="60" stroke-dashoffset="20"/>
            </svg>
            Sending...
        `;
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Quote Request Sent!
            `;
            submitBtn.style.background = '#22C55E';
            
            // Reset after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                rfqForm.reset();
                
                // Reset file label
                if (fileLabel) {
                    fileLabel.innerHTML = `
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" stroke-width="2"/>
                            <path d="M17 8L12 3L7 8" stroke="currentColor" stroke-width="2"/>
                            <path d="M12 3V15" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>Drag & drop or click to upload</span>
                    `;
                    fileLabel.style.borderColor = '';
                    fileLabel.style.background = '';
                }
            }, 3000);
        }, 2000);
    });
}

// Add spin animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.getElementById(href.slice(1));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.solution-card, .step, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// Add animation class styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animationStyles);

// Map point interactions
const mapPoints = document.querySelectorAll('.map-point');

mapPoints.forEach(point => {
    point.addEventListener('click', () => {
        // Remove active from all points
        mapPoints.forEach(p => p.classList.remove('active'));
        // Add active to clicked point
        point.classList.add('active');
        
        // Show tooltip temporarily
        const tooltip = point.querySelector('.point-tooltip');
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
        
        setTimeout(() => {
            tooltip.style.opacity = '';
            tooltip.style.visibility = '';
        }, 3000);
    });
});

// Stats counter animation
function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 30);
}

// Observe stats for animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statValue = entry.target.querySelector('.stat-value, .supplier-value');
            if (statValue) {
                const text = statValue.textContent;
                const num = parseFloat(text.replace(/[^0-9.]/g, ''));
                const suffix = text.replace(/[0-9.]/g, '');
                statValue.textContent = '0';
                setTimeout(() => animateCounter(statValue, num, suffix), 100);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-item, .supplier-stat').forEach(el => {
    statsObserver.observe(el);
});

// Nav dropdown keyboard accessibility
document.querySelectorAll('.nav-item.has-dropdown').forEach(item => {
    const button = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown');
    
    button.addEventListener('keydown', (e) => {
        if (e.key === ' ' || (e.key === 'Enter' && button.tagName !== 'A')) {
            e.preventDefault();
            const expanded = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', !expanded);
        }
        
        if (e.key === 'Escape') {
            button.setAttribute('aria-expanded', 'false');
            button.focus();
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!item.contains(e.target)) {
            button.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Toggle on click
    button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', !expanded);
    });
});

// Mobile menu styles (injected for responsiveness)
const mobileStyles = document.createElement('style');
mobileStyles.textContent = `
    @media (max-width: 768px) {
        .header {
            max-height: 100vh;
            overflow-y: auto;
        }

        .header .nav {
            flex-wrap: wrap;
            height: auto;
            min-height: 72px;
            padding: 12px 0;
        }

        .header .logo {
            order: 1;
        }

        .header .mobile-toggle {
            order: 2;
        }

        .nav-menu.active {
            display: flex;
            flex-direction: column;
            order: 3;
            width: 100%;
            position: static;
            background: white;
            padding: 16px 0 8px;
            margin-top: 12px;
            border-top: 1px solid #E2E8F0;
            gap: 8px;
        }
        
        .nav-menu.active .nav-item {
            width: 100%;
        }
        
        .nav-menu.active .nav-link {
            width: 100%;
            justify-content: space-between;
        }
        
        .nav-menu.active .dropdown {
            position: static;
            opacity: 1;
            visibility: visible;
            transform: none;
            box-shadow: none;
            padding: 8px 0;
            display: none;
        }
        
        .nav-item:hover .dropdown,
        .nav-item:focus-within .dropdown {
            display: block;
        }
        
        .nav-actions {
            display: none;
        }
        
        .nav-menu.active + .nav-actions,
        .nav-menu.active ~ .nav-actions {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            order: 4;
            width: 100%;
            position: static;
            background: white;
            padding: 12px 0 4px;
            border-top: 1px solid #E2E8F0;
            gap: 8px;
        }
    }
`;
document.head.appendChild(mobileStyles);

console.log('Makrbazar B2B Marketplace initialized');
