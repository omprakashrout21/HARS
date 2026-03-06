/* ==========================================
   HAR Intelligence - Interactive JavaScript
   Dynamic Animations & Sensor Visualizations
   ========================================== */

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initSensorVisualization();
    initSignalVisualization();
    initContactForm();
    initSmoothScroll();
});

// ==========================================
// Navigation
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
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
}

// ==========================================
// Smooth Scroll
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

// ==========================================
// Scroll Animations (AOS Alternative)
// ==========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// ==========================================
// Sensor Visualization (Phone Canvas)
// ==========================================
function initSensorVisualization() {
    const canvas = document.getElementById('sensorCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Data points for sensor visualization
    const dataPoints = {
        accelerometer: [],
        gyroscope: []
    };

    const maxPoints = 100;
    let time = 0;

    // Generate realistic sensor data
    function generateSensorData() {
        time += 0.05;

        // Accelerometer data (with walking pattern)
        const accValue = Math.sin(time * 2) * 50 + Math.sin(time * 5) * 20 + 
                        Math.random() * 10 - 5;
        
        // Gyroscope data (rotation)
        const gyroValue = Math.cos(time * 1.5) * 30 + Math.sin(time * 3) * 15 + 
                         Math.random() * 8 - 4;

        dataPoints.accelerometer.push({
            value: accValue,
            time: time
        });
        dataPoints.gyroscope.push({
            value: gyroValue,
            time: time
        });

        // Keep only recent points
        if (dataPoints.accelerometer.length > maxPoints) {
            dataPoints.accelerometer.shift();
            dataPoints.gyroscope.shift();
        }
    }

    // Draw sensor data
    function drawSensorData() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerY = canvas.height / 2;
        const pointSpacing = canvas.width / maxPoints;

        // Draw grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = (canvas.height / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Draw center line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(canvas.width, centerY);
        ctx.stroke();

        // Draw Accelerometer line
        if (dataPoints.accelerometer.length > 1) {
            ctx.strokeStyle = '#6366f1';
            ctx.lineWidth = 2;
            ctx.beginPath();
            dataPoints.accelerometer.forEach((point, index) => {
                const x = index * pointSpacing;
                const y = centerY - point.value;
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
        }

        // Draw Gyroscope line
        if (dataPoints.gyroscope.length > 1) {
            ctx.strokeStyle = '#ec4899';
            ctx.lineWidth = 2;
            ctx.beginPath();
            dataPoints.gyroscope.forEach((point, index) => {
                const x = index * pointSpacing;
                const y = centerY - point.value;
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
        }

        // Draw labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText('Real-time Sensor Data', 15, 25);
    }

    // Animation loop
    function animate() {
        generateSensorData();
        drawSensorData();
        requestAnimationFrame(animate);
    }

    animate();
}

// ==========================================
// Signal Visualization (Technology Section)
// ==========================================
function initSignalVisualization() {
    const canvas = document.getElementById('signalCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let time = 0;
    const numWaves = 3;
    
    function drawSignalWaves() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        time += 0.02;
        
        // Draw three different signal waves
        const waves = [
            { color: '#6366f1', amplitude: 40, frequency: 2, phase: 0, offset: 80 },
            { color: '#ec4899', amplitude: 50, frequency: 1.5, phase: Math.PI / 4, offset: 150 },
            { color: '#f59e0b', amplitude: 35, frequency: 3, phase: Math.PI / 2, offset: 220 }
        ];
        
        waves.forEach((wave, waveIndex) => {
            ctx.strokeStyle = wave.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            for (let x = 0; x < canvas.width; x++) {
                // Create complex waveform
                const mainWave = Math.sin((x / 50 + time) * wave.frequency + wave.phase) * wave.amplitude;
                const noise = Math.sin((x / 20 + time * 2)) * 5;
                const y = wave.offset + mainWave + noise;
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.stroke();
            
            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = wave.color;
            ctx.stroke();
            ctx.shadowBlur = 0;
        });
        
        // Draw axis labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('X-axis', 10, 95);
        ctx.fillText('Y-axis', 10, 165);
        ctx.fillText('Z-axis', 10, 235);
        
        requestAnimationFrame(drawSignalWaves);
    }
    
    drawSignalWaves();
}

// ==========================================
// Contact Form
// ==========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value;

        // Validate
        if (!name || !email || !interest || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        form.reset();
    });
}

// ==========================================
// Utility Functions
// ==========================================
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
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
document.head.appendChild(style);

// ==========================================
// Performance Optimization
// ==========================================

// Debounce function for scroll events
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

// Lazy load images (if any added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// Analytics & Tracking (Placeholder)
// ==========================================

// Track section views
function trackSectionView(sectionName) {
    // Implement analytics tracking here
    console.log(`Section viewed: ${sectionName}`);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const buttonText = this.textContent.trim();
        console.log(`Button clicked: ${buttonText}`);
        // Implement analytics tracking here
    });
});

// ==========================================
// Easter Egg: Activity Recognition Demo
// ==========================================

let shakeCount = 0;
let lastShakeTime = 0;

if (window.DeviceMotionEvent) {
    window.addEventListener('devicemotion', function(e) {
        const acceleration = e.accelerationIncludingGravity;
        const currentTime = new Date().getTime();
        
        if ((currentTime - lastShakeTime) > 100) {
            const deltaX = Math.abs(acceleration.x);
            const deltaY = Math.abs(acceleration.y);
            const deltaZ = Math.abs(acceleration.z);
            
            if (deltaX > 15 || deltaY > 15 || deltaZ > 15) {
                shakeCount++;
                lastShakeTime = currentTime;
                
                if (shakeCount >= 3) {
                    showNotification('🎉 Activity Detected: Shaking!', 'success');
                    shakeCount = 0;
                }
            }
        }
    });
}

// ==========================================
// Console Message
// ==========================================
console.log('%c HAR Intelligence ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c Transforming Sensor Data into Intelligent Activity Recognition ', 'color: #6366f1; font-size: 14px; font-weight: 600;');
console.log('%c Built with ❤️ for AI/ML Innovation ', 'color: #a0a0b8; font-size: 12px;');

// ==========================================
// Export for potential module usage
// ==========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initSensorVisualization,
        initSignalVisualization,
        initContactForm
    };
}