document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    let isMenuOpen = false;

    mobileMenuToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('active');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            mobileMenu.classList.remove('active');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close mobile menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.remove('active');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // Fade Up Animation on Scroll
    const fadeElements = document.querySelectorAll('.fade-up');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // Email Form Logic
    const subscribeForm = document.getElementById('subscribe-form');
    const emailInput = document.getElementById('email-input');
    const formWrapper = document.getElementById('form-wrapper');
    const submitBtn = document.getElementById('submit-btn');
    const errorMessage = document.getElementById('error-message');

    emailInput.addEventListener('focus', () => formWrapper.classList.add('focused'));
    emailInput.addEventListener('blur', () => formWrapper.classList.remove('focused'));

    subscribeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value;
        errorMessage.style.display = 'none';
        formWrapper.classList.remove('error');

        if (!email) {
            showError('Please enter your email');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('Please enter a valid email address');
            return;
        }

        // Simulate submission
        submitBtn.disabled = true;
        submitBtn.textContent = '...';
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        submitBtn.disabled = false;
        submitBtn.textContent = 'SUBSCRIBE';
        emailInput.value = '';
        alert('Subscribed successfully!');
    });

    function showError(msg) {
        errorMessage.textContent = msg;
        errorMessage.style.display = 'block';
        formWrapper.classList.add('error');
    }

    // Scroll Reveal Text (Mission Section)
    const text1 = "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.";
    const text2 = "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.";
    const highlights = ["curiosity", "meets", "clarity"];

    const p1Container = document.getElementById('reveal-p1');
    const p2Container = document.getElementById('reveal-p2');

    function createWords(text, container) {
        return text.split(' ').map(wordStr => {
            const span = document.createElement('span');
            span.className = 'word';
            const cleanWord = wordStr.toLowerCase().replace(/[—,.]/g, '');
            if (highlights.includes(cleanWord)) {
                span.classList.add('highlight');
            } else {
                span.classList.add('muted');
            }
            span.textContent = wordStr;
            container.appendChild(span);
            container.appendChild(document.createTextNode(' '));
            return span;
        });
    }

    const words1 = createWords(text1, p1Container);
    const words2 = createWords(text2, p2Container);
    const allWords = [...words1, ...words2];

    window.addEventListener('scroll', () => {
        const container = document.getElementById('mission-text-container');
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate progress (0 to 1) based on container position relative to viewport
        // Start when top of container enters from bottom, end when bottom leaves from top
        const start = windowHeight;
        const end = -rect.height;
        let progress = (rect.top - start) / (end - start);
        progress = Math.max(0, Math.min(1, progress));

        allWords.forEach((word, i) => {
            const wordStart = i / allWords.length;
            const wordEnd = (i + 1) / allWords.length;
            
            // Map progress to word opacity (0.15 to 1)
            let opacity = 0.15;
            if (progress >= wordEnd) {
                opacity = 1;
            } else if (progress > wordStart) {
                opacity = 0.15 + (progress - wordStart) / (wordEnd - wordStart) * 0.85;
            }
            word.style.opacity = opacity;
        });
    });

    // HLS Video for CTA Section
    const ctaVideo = document.getElementById('cta-video');
    const hlsUrl = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(hlsUrl);
        hls.attachMedia(ctaVideo);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            ctaVideo.play().catch(e => console.error("Video play failed:", e));
        });
    } else if (ctaVideo.canPlayType('application/vnd.apple.mpegurl')) {
        ctaVideo.src = hlsUrl;
        ctaVideo.addEventListener('loadedmetadata', () => {
            ctaVideo.play().catch(e => console.error("Video play failed:", e));
        });
    }
});
