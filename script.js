/* -----------------------------------
   GLOBAL BACKEND URL (Add this FIRST)
------------------------------------ */
const BACKEND_URL = "https://YOUR-RENDER-BACKEND.onrender.com";

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA (Simulated JSON for dynamic content) ---
    const portfolioData = [
        { id: 1, title: 'Luxury Watch Campaign', category: 'Product Retouching', image: 'assets/portfolio-1.jpg', description: 'Photorealistic compositing and high-end digital retouching for a global watch brand' },
        { id: 2, title: 'Corporate Rebrand', category: 'Brand Identity', image: 'assets/portfolio-2.jpg', description: 'Complete visual identity overhaul including logo, typeface, and style guide for a tech firm.' },
        { id: 3, title: 'Architecture Magazine Ad', category: 'CGI & Print Layout', image: 'assets/portfolio-3.jpg', description: '3D rendering of an unbuilt skyscraper integrated into a flawless magazine spread.' },
        { id: 4, title: 'Bespoke Packaging', category: 'Packaging Design', image: 'assets/portfolio-4.jpg', description: 'Luxury chocolate packaging design focusing on foil stamping and UV spot varnish.' },
        { id: 5, title: 'Event Banner Series', category: 'Large Format Print', image: 'assets/portfolio-5.jpg', description: 'Designing massive, high-resolution banners and stage backdrops for a financial conference.' },
        { id: 6, title: 'E-commerce UI/UX', category: 'Web Design', image: 'assets/portfolio-6.jpg', description: 'Designing a high-conversion, responsive e-commerce platform interface.' }
    ];

    const reviewData = [
        { id: 1, text: 'D\'wyngs delivered flawless retouching under an impossible deadline. Their work is truly premium and professional. We secured the front cover thanks to their technical skill.', client: 'Sarah M.', position: 'Art Director, Vogue Asia' },
        { id: 2, text: 'The Brand Identity project was handled with deep thought and strategic precision. The resulting guidelines are clear, beautiful, and highly actionable across all our platforms.', client: 'David L.', position: 'CEO, LuxTech Solutions' },
        { id: 3, text: 'Our custom packaging required complex die-cut and embossing knowledge. D\'wyngs managed the entire process, ensuring perfect print quality in the final run.', client: 'Ethan H.', position: 'Product Lead, Gourmet Foods' },
        { id: 4, text: 'We needed a highly optimized UI. The team provided designs that improved our conversion rate by 30% in the first month. Exceptional blend of design and performance.', client: 'Emily T.', position: 'CTO, Digital Agency' }
    ];
    
    // NEW: Detailed service data for the popup modal
    const serviceDetails = [
        { name: 'Brand Identity', icon: 'fas fa-palette', description: 'A comprehensive visual system including logo design, color palette definition, typography selection, and creation of detailed style guides to ensure consistent brand presence across all media.', deliverables: ['Primary Logo & Variants', 'Color Palettes (CMYK/RGB/HEX)', 'Typography Hierarchy', 'Brand Usage Guidelines'] },
        { name: 'Digital Retouching', icon: 'fas fa-photo-video', description: 'High-end photographic manipulation, compositing, color grading, and defect removal for advertising, fashion, and product photography, ensuring magazine-quality output.', deliverables: ['RAW to Final JPEG conversion', 'Complex Compositing', 'Color Matching & Correction', 'High-Frequency Separation'] },
        { name: 'Web & UI/UX Design', icon: 'fas fa-desktop', description: 'Creating intuitive, visually appealing, and high-converting user interfaces (UI) and exceptional user experiences (UX) for responsive websites and mobile applications.', deliverables: ['Wireframes & User Flows', 'High-Fidelity Mockups', 'Interactive Prototypes', 'Design System Library'] },
        { name: 'Packaging Design', icon: 'fas fa-box', description: 'Conceptualizing and finalizing creative and technical artwork for product packaging, ensuring print-readiness for various substrates and incorporating structural design considerations.', deliverables: ['3D Mockups', 'Print-Ready Die-Lines', 'Label and Box Artwork', 'Material Recommendations'] },
        { name: 'Brochures & Catalogs', icon: 'fas fa-book-open', description: 'Expert layout design, image preparation, and color separation for multi-page print documents, focusing on clarity, hierarchy, and professional press standards.', deliverables: ['Print-Ready PDF/X files', 'Custom Grid System', 'Image Optimization', 'Layout Proofs'] },
        { name: 'Large Format & POS', icon: 'fas fa-tv', description: 'Design and scaling of visuals for billboards, exhibition booths, event signage, and point-of-sale displays, guaranteeing high-resolution output for large-scale viewing.', deliverables: ['Vector Graphics for Scale', 'Billboards & Banners', 'Retail Graphics', 'Installation Guide'] }
    ];


    // --- 2. DOM Elements & Navigation ---
    const portfolioSlider = document.getElementById('portfolio-slider');
    const reviewsSlider = document.getElementById('reviews-slider');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    // Toggle Mobile Navigation Menu
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Close Mobile Menu on Link Click
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // --- 3. Dynamic Content Injection ---

    // Inject Portfolio Items
    if (portfolioSlider) {
        portfolioData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'portfolio-item';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='https://via.placeholder.com/400x300/020b23/d4af37?text=Image+Missing'">
                <div class="portfolio-overlay">
                    <h4>${item.title}</h4>
                    <p class="gold-text">${item.category}</p>
                    <button class="gold-btn view-project-btn" data-id="${item.id}">View More</button>
                </div>
            `;
            portfolioSlider.appendChild(card);
        });
    }

    // Inject Review Items
    if (reviewsSlider) {
        reviewData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'review-card';
            // Truncate text for the card view
            const shortText = item.text.length > 100 ? item.text.substring(0, 100) + '...' : item.text;
            
            card.innerHTML = `
                <i class="fas fa-quote-left quote-icon"></i>
                <p class="review-text">${shortText}</p>
                ${item.text.length > 100 ? `<span class="read-more" data-id="${item.id}">Read Full Review</span>` : ''}
                <div class="client-info">
                    <h4>${item.client}</h4>
                    <p class="gold-text">${item.position}</p>
                </div>
            `;
            reviewsSlider.appendChild(card);
        });
    }

    // --- 4. Slider Functionality (Auto-slide + Arrows) ---
    const sliderContainers = document.querySelectorAll('.slider-container');
    const slideDuration = 5000; // 5 seconds

    sliderContainers.forEach(container => {
        const id = container.id;
        const prevButton = document.getElementById(`prev-${id}`);
        const nextButton = document.getElementById(`next-${id}`);
        
        let slideInterval;
        const itemsInView = id === 'portfolio-slider' ? 3 : 2; 
        const scrollAmount = container.clientWidth / itemsInView;

        const autoSlide = () => {
            const isAtEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 1;
            if (isAtEnd) {
                container.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        };

        const startSlider = () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(autoSlide, slideDuration);
        };

        if (prevButton && nextButton) {
            prevButton.addEventListener('click', () => {
                clearInterval(slideInterval);
                container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                startSlider();
            });

            nextButton.addEventListener('click', () => {
                clearInterval(slideInterval);
                container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                startSlider();
            });
        }
        
        startSlider();
    });

    // --- 5. Modal Functionality ---

    const loginModal = document.getElementById('login-modal');
    const projectModal = document.getElementById('project-modal');
    const reviewModal = document.getElementById('review-modal');
    const serviceDetailModal = document.getElementById('service-detail-modal'); // NEW Modal
    const loginModalBtn = document.getElementById('login-modal-btn');

    // Open Login Modal
    if (loginModalBtn) {
        loginModalBtn.addEventListener('click', () => {
            loginModal.style.display = 'block';
        });
    }

    // Universal Close Modal function
    document.querySelectorAll('.modal .close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === projectModal) projectModal.style.display = 'none';
        if (e.target === reviewModal) reviewModal.style.display = 'none';
        if (e.target === serviceDetailModal) serviceDetailModal.style.display = 'none'; // NEW
    });
    
    // Open Project Modal (For Portfolio "View More")
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-project-btn')) {
            const projectId = parseInt(e.target.getAttribute('data-id'));
            const project = portfolioData.find(p => p.id === projectId);
            
            if (project) {
                document.getElementById('modal-heading').textContent = project.title;
                document.getElementById('modal-image').src = project.image;
                document.getElementById('modal-category').textContent = project.category;
                document.getElementById('modal-description').textContent = project.description;
                projectModal.style.display = 'block';
            }
        }
    });

    // Open Service Detail Modal (For Services "View Service")
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-service-btn')) {
            const serviceName = e.target.closest('.service-card, .step-card').getAttribute('data-service-name');
            const service = serviceDetails.find(s => s.name === serviceName);
            
            if (service) {
                document.getElementById('service-modal-heading').textContent = service.name;
                document.getElementById('service-modal-description').textContent = service.description;
                
                const deliverablesList = document.getElementById('service-modal-deliverables');
                deliverablesList.innerHTML = ''; // Clear previous
                
                service.deliverables.forEach(d => {
                    const li = document.createElement('li');
                    li.innerHTML = `<i class="fas fa-check-circle"></i> ${d}`;
                    deliverablesList.appendChild(li);
                });

                serviceDetailModal.style.display = 'block';
            }
        }
    });

    // Open Review Modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('read-more')) {
            const reviewId = parseInt(e.target.getAttribute('data-id'));
            const review = reviewData.find(r => r.id === reviewId);
            
            if (review) {
                document.getElementById('full-review-text').textContent = review.text;
                document.getElementById('review-client').textContent = review.client;
                document.getElementById('review-position').textContent = review.position;
                reviewModal.style.display = 'block';
            }
        }
    });

    // --- 6. Form Handlers & API Endpoints (LIVE BACKEND CONNECTED) ---

const contactForm = document.getElementById('contact-form');
const projectForm = document.getElementById('project-form');
const loginForm = document.getElementById('login-form');
const trackOrderBtn = document.getElementById('track-order-btn');

const statusMessage = (elementId, message, isSuccess = false) => {
    const element = document.getElementById(elementId);
    element.style.color = isSuccess ? '#38e359' : '#d4af37';
    element.textContent = message;
};

// --------------------
// 🔐 LOGIN API
// --------------------
const handleUserLogin = async (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    statusMessage('login-status', 'Logging in...');

    try {
        const res = await fetch(`${BACKEND_URL}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.ok) {
            statusMessage('login-status', 'Login successful! Redirecting...', true);
            window.location.href = 'dashboard.html';
        } else {
            statusMessage('login-status', data.message || 'Invalid login.');
        }

    } catch (err) {
        statusMessage('login-status', 'Server error. Try again.');
    }
};
if (loginForm) loginForm.addEventListener('submit', handleUserLogin);


// -----------------------------
// ✉️ CONTACT FORM API
// -----------------------------
const handleContactFormSubmit = async (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    statusMessage('contact-status', 'Sending...');

    try {
        const res = await fetch(`${BACKEND_URL}/api/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message })
        });

        const data = await res.json();
        if (data.ok) {
            statusMessage('contact-status', 'Message sent successfully!', true);
            contactForm.reset();
        } else {
            statusMessage('contact-status', data.message || 'Failed.');
        }

    } catch (err) {
        statusMessage('contact-status', 'Server error.');
    }
};
if (contactForm) contactForm.addEventListener('submit', handleContactFormSubmit);


// -----------------------------
// 📝 ORDER FORM API
// -----------------------------
const handleOrderFormSubmit = async (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('order-name').value,
        email: document.getElementById('order-email').value,
        phone: document.getElementById('order-phone').value,
        service: document.getElementById('order-service-type').value,
        details: document.getElementById('order-details').value
    };

    statusMessage('order-status', 'Placing order...');

    try {
        const res = await fetch(`${BACKEND_URL}/api/order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        const data = await res.json();
        if (data.ok) {
            statusMessage('order-status', `Order placed! ID: ${data.orderId}`, true);
            projectForm.reset();
        } else {
            statusMessage('order-status', data.message || 'Failed.');
        }

    } catch (err) {
        statusMessage('order-status', 'Server error.');
    }
};
if (projectForm) projectForm.addEventListener('submit', handleOrderFormSubmit);


// -----------------------------
// 🔍 ORDER TRACKING API
// -----------------------------
const handleOrderTracking = async () => {
    const orderId = document.getElementById('order-id').value.trim();
    if (!orderId) {
        statusMessage('tracking-status', 'Enter a valid Order ID.');
        return;
    }

    statusMessage('tracking-status', 'Checking order...');

    try {
        const res = await fetch(`${BACKEND_URL}/api/track?orderId=${orderId}`);
        const data = await res.json();

        if (data.ok) {
            statusMessage('tracking-status', `Status: ${data.status}`, true);
        } else {
            statusMessage('tracking-status', 'Order not found.');
        }

    } catch (err) {
        statusMessage('tracking-status', 'Server error.');
    }
};
if (trackOrderBtn) trackOrderBtn.addEventListener('click', handleOrderTracking);

    // --- 7. Animations (Counter & Fade-in) ---

    // Fade-in Logic
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(section => {
        observer.observe(section);
    });

    // Counter Animation Logic
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.counter').forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    let current = 0;
                    const increment = target / 100;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    updateCounter();
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 }); 

    const statsSection = document.querySelector('.stats-section');
    if(statsSection) {
        counterObserver.observe(statsSection);
    }
});