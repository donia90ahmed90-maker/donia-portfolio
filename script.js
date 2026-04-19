const currentLang = document.documentElement.lang || 'ar';

// =============================================================
// LOGIC — الموقع الآن يدار بالكامل من ملف الـ HTML
// =============================================================

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();



    // --- Navbar & Mobile Menu ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const header = document.getElementById('header');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }));

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        updateScrollProgress();
    });

    function updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const progressBar = document.getElementById('scroll-progress');
        if (progressBar) progressBar.style.width = scrolled + "%";
    }

    // --- Courses Modal Removed ---

    // --- Search Filter Logic Removed ---

    // --- Portfolio Filter & Lightbox ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightboxBtn = document.getElementById('close-lightbox');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let currentLightboxImages = [];
    let currentLightboxIndex = 0;

    function updateLightbox() {
        if (!currentLightboxImages || currentLightboxImages.length === 0) return;
        lightboxImg.src = currentLightboxImages[currentLightboxIndex];
        if (lightboxPrev && lightboxNext) {
            const hasMultiple = currentLightboxImages.length > 1;
            lightboxPrev.style.display = hasMultiple ? 'flex' : 'none';
            lightboxNext.style.display = hasMultiple ? 'flex' : 'none';

            lightboxPrev.style.opacity = currentLightboxIndex === 0 ? '0.3' : '1';
            lightboxNext.style.opacity = currentLightboxIndex === currentLightboxImages.length - 1 ? '0.3' : '1';
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            const mainImg = item.querySelector('img').src;
            const title = item.querySelector('.portfolio-title').textContent;
            const extraImgsAttr = item.getAttribute('data-images');

            try {
                const extraImgs = extraImgsAttr ? JSON.parse(extraImgsAttr) : [];
                // الحصول على المسار النسبي فقط للصورة الأساسية (لتجنب التكرار إذا كان مكتوباً في المصفوفة)
                const mainImgSrc = item.querySelector('img').getAttribute('src');

                if (extraImgs.length > 0) {
                    // إذا كانت الصورة الأساسية غير موجودة في القائمة، أضفها في البداية
                    if (!extraImgs.includes(mainImgSrc)) {
                        currentLightboxImages = [mainImgSrc, ...extraImgs];
                    } else {
                        currentLightboxImages = extraImgs;
                    }
                } else {
                    currentLightboxImages = [mainImgSrc];
                }
            } catch (e) {
                currentLightboxImages = [item.querySelector('img').src];
            }

            currentLightboxIndex = 0;
            updateLightbox();
            lightboxCaption.textContent = title;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentLightboxIndex > 0) { currentLightboxIndex--; updateLightbox(); }
        });
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentLightboxIndex < currentLightboxImages.length - 1) { currentLightboxIndex++; updateLightbox(); }
        });
    }

    closeLightboxBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });


    // --- WhatsApp Contact Form ---
    const consultingForm = document.getElementById('consulting-form');
    if (consultingForm) {
        consultingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect Form Data
            const name = document.getElementById('c-name').value;
            const phone = document.getElementById('c-phone').value;
            const type = document.getElementById('c-type').value;
            const msg = document.getElementById('c-msg').value;

            // My WhatsApp Number
            const whatsappNumber = "9647715390598";

            // Format WhatsApp Message
            let message = "";
            if (currentLang === 'ar') {
                message = `مرحبا دنيا، لدي طلب جديد من الموقع:\n\n` +
                    `👤 الاسم: ${name}\n` +
                    `📞 الهاتف: ${phone}\n` +
                    `🛠 الخدمة: ${type}\n` +
                    `💬 الرسالة: ${msg}`;
            } else {
                message = `Hello Donia, I have a new request from your website:\n\n` +
                    `👤 Name: ${name}\n` +
                    `📞 Phone: ${phone}\n` +
                    `🛠 Service: ${type}\n` +
                    `💬 Message: ${msg}`;
            }

            // Encode for URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Provide UI Feedback
            const submitBtn = consultingForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = currentLang === 'ar' ? 'جاري فتح واتساب...' : 'Opening WhatsApp...';

            // Open WhatsApp and Reset Form after a short delay
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                showToast(currentLang === 'ar' ? 'تم تحويلك للواتساب!' : 'Redirected to WhatsApp!');
                consultingForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }, 800);
        });
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        if (toast && toastMsg) {
            toastMsg.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }
    }

    // --- Typewriter Effect ---
    const typewriterEl = document.querySelector('.typewriter');
    if (typewriterEl) {
        const text = typewriterEl.getAttribute('data-text');
        let index = 0;
        function type() {
            if (index < text.length) {
                typewriterEl.textContent += text.charAt(index);
                index++;
                setTimeout(type, 60);
            }
        }
        typewriterEl.textContent = '';
        setTimeout(type, 1000);
    }

    // --- Reveal on Scroll ---
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Optional: stop observing once revealed
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // --- Custom Cursor & Interactivity ---
    // Make sure we only add this on non-touch devices
    if (!('ontouchstart' in window) || navigator.maxTouchPoints === 0 || window.matchMedia("(pointer: fine)").matches) {

        // Create cursor elements dynamically
        const cursor = document.createElement('div');
        cursor.classList.add('custom-cursor');
        const cursorDot = document.createElement('div');
        cursorDot.classList.add('custom-cursor-dot');

        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        // Move cursor elements
        document.addEventListener('mousemove', (e) => {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            // Ensure visible when moving
            cursor.style.opacity = '0.5';
            cursorDot.style.opacity = '1';
        });

        // Hide when mouse enters/leaves window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorDot.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '0.5';
            cursorDot.style.opacity = '1';
        });

        // Add hover effect for interactive elements
        const interactives = document.querySelectorAll('a, button, input, select, textarea, .filter-btn, .portfolio-item, .service-card, .course-card, .pf-card, .social-modal-close, .swiper-button-next, .swiper-button-prev, .back-home');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'));
        });

        // Add spotlight tracking to all cards
        const cards = document.querySelectorAll('.service-card, .portfolio-item, .course-card, .feature-card, .testimonial-card');
        cards.forEach(card => {
            card.classList.add('card-spotlight'); // Inject class

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--x', `${x}px`);
                card.style.setProperty('--y', `${y}px`);
            });

            // Revert hover size on cards
            card.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'));
            card.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'));
        });
    }

});

// --- Dynamic Starry Background Effect ---
function createStars() {
    // Create container
    const starsContainer = document.createElement('div');
    starsContainer.id = 'stars-container';
    document.body.prepend(starsContainer); // Add to back of body

    const numStars = 60; // Number of magical particles

    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        // Randomize properties
        const size = Math.random() * 3 + 1; // 1px to 4px
        const posX = Math.random() * 100; // 0vw to 100vw
        const posY = Math.random() * 100; // 0vh to 100vh
        const duration = Math.random() * 5 + 3; // 3s to 8s
        const delay = Math.random() * 5;

        // Apply styles
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = posX + 'vw';
        star.style.top = posY + 'vh';
        star.style.animationDuration = duration + 's';
        star.style.animationDelay = delay + 's';

        // Randomly tint some stars purple for theme fit
        const randColor = Math.random();
        if (randColor > 0.6) {
            star.style.backgroundColor = 'var(--secondary)'; // Purple
        }

        starsContainer.appendChild(star);
    }
}

// Initialize Stars
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createStars);
} else {
    createStars();
}
