// Mobile Menu Toggle
let isMobileMenuOpen = false;

function toggleMobileMenu() {
	const mobileMenu = document.getElementById('mobile-menu');
	const menuIcon = document.getElementById('menu-icon');
	
	isMobileMenuOpen = !isMobileMenuOpen;
	
	if (isMobileMenuOpen) {
		mobileMenu.style.display = 'block';
		menuIcon.className = 'fas fa-times';
	} else {
		mobileMenu.style.display = 'none';
		menuIcon.className = 'fas fa-bars';
	}
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
	const element = document.getElementById(sectionId);
	if (element) {
		// Close mobile menu if open
		if (isMobileMenuOpen) {
			toggleMobileMenu();
		}
		
		// Calculate offset for sticky header
		const headerHeight = document.getElementById('header').offsetHeight;
		const elementPosition = element.offsetTop - headerHeight;
		
		window.scrollTo({
			top: elementPosition,
			behavior: 'smooth'
		});
	}
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
	const mobileMenu = document.getElementById('mobile-menu');
	const menuBtn = document.querySelector('.mobile-menu-btn');
	
	if (isMobileMenuOpen && 
		!mobileMenu.contains(event.target) && 
		!menuBtn.contains(event.target)) {
		toggleMobileMenu();
	}
});

// Unified scroll handler: header effect + hero parallax
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(17, 24, 39, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#0b0b0b';
            header.style.backdropFilter = 'none';
        }
    }

    const img = document.querySelector('.hero-img');
    if (img) {
        const scrollY = window.scrollY;
        img.style.transform = `translateY(${scrollY * 0.5}px)`; // parallax factor
    }
});

function initCardInitialStates() {
	const elements = document.querySelectorAll('.benefit-item, .offer-card');
	elements.forEach(element => {
		element.style.opacity = '0';
		element.style.transform = 'translateY(30px)';
		element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
	});
}


function initHeroReveal() {
	const heroContent = document.querySelector('.hero-content');
	if (!heroContent) return;
	heroContent.style.opacity = '0';
	heroContent.style.transform = 'translateY(50px)';
	heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
	setTimeout(() => {
		heroContent.style.opacity = '1';
		heroContent.style.transform = 'translateY(0)';
	}, 500);
}

function initImageLoadingEffect() {
	const images = document.querySelectorAll('img');
	images.forEach(img => {
		img.addEventListener('load', function() {
			this.style.opacity = '1';
		});
		img.style.opacity = '0';
		img.style.transition = 'opacity 0.3s ease';
		if (img.complete) {
			img.style.opacity = '1';
		}
	});
}

function initCookieConsent() {
	const banner = document.getElementById('cookie-banner');
	const acceptBtn = document.getElementById('cookie-accept');
	const declineBtn = document.getElementById('cookie-decline');
	const settingsLink = document.getElementById('cookie-settings-link');

	function loadMapsIfConsented() {
		const consent = localStorage.getItem('cookieConsent');
		const iframe = document.querySelector('.map-container iframe[data-src]');
		if (!iframe) return;
		if (consent === 'granted') {
			if (!iframe.src) {
				iframe.src = iframe.getAttribute('data-src');
			}
		}
	}

	function hideBanner() { if (banner) banner.style.display = 'none'; }
	function showBanner() { if (banner) banner.style.display = 'block'; }

	const existing = localStorage.getItem('cookieConsent');
	if (existing === 'granted') {
		loadMapsIfConsented();
		hideBanner();
	} else if (existing === 'denied') {
		hideBanner();
	} else {
		showBanner();
	}

	if (acceptBtn) acceptBtn.addEventListener('click', () => {
		localStorage.setItem('cookieConsent', 'granted');
		loadMapsIfConsented();
		hideBanner();
	});

	if (declineBtn) declineBtn.addEventListener('click', () => {
		localStorage.setItem('cookieConsent', 'denied');
		hideBanner();
	});

	function openCookieSettings() {
		if (!banner) return;
		banner.style.display = 'block';
	}

	if (settingsLink) {
		settingsLink.addEventListener('click', (e) => {
			e.preventDefault();
			openCookieSettings();
		});
	}

	if (location.hash === '#cookies') {
		openCookieSettings();
	}
}

function initHeroSlider() {
	const heroImg = document.querySelector('.hero-img');
	if (!heroImg) return;
	const imageFiles = [
		'Bilder_Gym/Bild1.jpeg',
		'Bilder_Gym/Bild2.jpeg',
		'Bilder_Gym/Bild3.jpeg',
		'Bilder_Gym/Bild4.jpeg',
		'Bilder_Gym/Bild5.jpeg'
	];
	let currentIndex = Math.max(0, imageFiles.indexOf(heroImg.getAttribute('src')));
	imageFiles.forEach(src => { const img = new Image(); img.src = src; });
	function showNextImage() {
		const nextIndex = (currentIndex + 1) % imageFiles.length;
		heroImg.style.opacity = '0';
		setTimeout(() => {
			heroImg.addEventListener('load', handleLoadedOnce, { once: true });
			heroImg.src = imageFiles[nextIndex];
			currentIndex = nextIndex;
		}, 300);
	}
	function handleLoadedOnce() { requestAnimationFrame(() => { heroImg.style.opacity = '1'; }); }
	setInterval(showNextImage, 8000);
}

    // Scroll effect for hero image Parallax effect
// (Parallax handled in unified scroll handler above)

function initIntersectionObserver() {
	if (!('IntersectionObserver' in window)) return;
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.style.opacity = '1';
				entry.target.style.transform = 'translateY(0)';
			}
		});
	}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
	const animatedElements = document.querySelectorAll('.benefit-item, .offer-card');
	animatedElements.forEach(el => observer.observe(el));
}


function initGsapAnimations() {
	if (!window.gsap) return;
	if (window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); }
	gsap.utils.toArray('.section-header').forEach(header => {
		const title = header.querySelector('h2') || header;
		const intro = header.querySelector('.section-intro');
		gsap.set(title, { opacity: 0, x: -40 });
		if (intro) { gsap.set(intro, { opacity: 0, x: -40 }); }
		gsap.timeline({
			defaults: { duration: 0.8, ease: 'power3.out' },
			scrollTrigger: window.ScrollTrigger ? { trigger: header, start: 'top 80%' } : undefined
		})
		.to(title, { opacity: 1, x: 0 })
		.to(intro, { opacity: 1, x: 0 }, '-=0.4');
	});
}

// Unified DOMContentLoaded initializer
document.addEventListener('DOMContentLoaded', function() {
	initCardInitialStates();
	initHeroReveal();
	initImageLoadingEffect();
	initCookieConsent();
	initHeroSlider();
	initIntersectionObserver();
	initGsapAnimations();
});

