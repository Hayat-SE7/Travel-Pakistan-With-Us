/* === main.js === */
/* --- 1. THEME MANAGER (MUST BE AT THE TOP) --- */
(function() {
    const themeBtn = document.getElementById('theme-toggle');
    const themeList = ['original', 'dark', 'light'];
    const iconList = ['✨', '🌑', '☀️'];

    function apply(index) {
        const activeTheme = themeList[index];
        const themeIcon = document.querySelector('.theme-icon');

        document.documentElement.setAttribute('data-theme', activeTheme);
        document.body.setAttribute('data-theme', activeTheme);

        if (activeTheme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }

        if (themeIcon) themeIcon.textContent = iconList[index];
        localStorage.setItem('glowThemeIndex', index);
    }

    // Initialize state
    let saved = localStorage.getItem('glowThemeIndex') || 0;
    apply(parseInt(saved));

    // Listen for click
    if (themeBtn) {
        themeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            let current = parseInt(localStorage.getItem('glowThemeIndex') || 0);
            let next = (current + 1) % themeList.length;
            apply(next);
        });
    }
})();

/* --- 2. REST OF YOUR CODE (Swiper, Reveals, etc.) --- */
// ... (The rest of your main.js code goes here)
// 1. Scroll-Based Animations (Fade-in & Reveals)
const faders = document.querySelectorAll(".fade-in, .reveal");
const appearOptions = { 
    threshold: 0.05, // Lowered from 0.15: triggers as soon as 5% of the card is visible
    rootMargin: "0px 0px -10px 0px" // Triggers almost exactly when it enters the screen
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        
        // Triggers both potential animation classes used in your CSS
        entry.target.classList.add("appear");
        entry.target.classList.add("active");
        
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// 2. Interactive Panel Logic (For Booking/About pages)
const panels = document.querySelectorAll(".panel"); 
if (panels.length > 0) {
    panels.forEach(panel => {
        panel.addEventListener("click", (e) => {
            // Closes panel only if clicking the background/overlay
            if (e.target === panel) {
                panel.classList.remove("active");
            }
        });
    });
}

// 3. Scroll Progress Bar (Top of page)
window.addEventListener('scroll', () => {
    const progressBar = document.getElementById("scroll-progress");
    if (progressBar) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    }
});
// Add this to the very end of main.js
function checkInitialReveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add("active");
        }
    });
}

// Run it immediately when page loads
window.addEventListener('load', checkInitialReveal);
// Add this to the very bottom of main.js
window.addEventListener('load', () => {
    setTimeout(() => {
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add("active");
            }
        });
    }, 100); // 100ms pause ensures the browser is ready
});
window.addEventListener('load', () => {
    // Double requestAnimationFrame ensures the browser is completely 
    // finished with layout before starting the transition.
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            const reveals = document.querySelectorAll(".reveal");
            reveals.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.classList.add("active");
                }
            });
        });
    });
});/* --- Mobile Menu Toggle --- */
const menuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        // Toggle the navigation menu
        navLinks.classList.toggle('nav-active');
        // Toggle the "X" animation for the button
        menuBtn.classList.toggle('open');
    });
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        menuBtn.classList.remove('open');
    });
});
/* === UPDATED MODAL LOGIC === */
function openPkg(type) {
    const modal = document.getElementById('pkgModal');
    const body = document.getElementById('modalBody');
    
    // 1. Grab content from the hidden HTML template
    const template = document.getElementById(`data-${type}`);
    
    // 2. Grab the title directly from the card h3
    // This assumes your button is inside the card
    const cardTitle = event.currentTarget.closest('.package-card').querySelector('h3').innerText;

    if (!template) return console.error("Template not found for type:", type);

    body.innerHTML = `
        <h2 style="color:#C9A24D; margin-bottom:20px; text-transform:uppercase;">
            ${cardTitle}
        </h2>
        <div class="custom-scroll" style="max-height: 60vh; overflow-y: auto; padding-right: 15px;">
            <div class="modal-info"> 
                ${template.innerHTML} 
            </div>
        </div>
        <button onclick="window.location.href='booking.html'" class="book-btn-main" style="width:100%; margin-top:20px;">
            BOOK THIS JOURNEY
        </button>
    `;
    
    modal.style.display = 'flex';
}

function closePkg() {
    document.getElementById('pkgModal').style.display = 'none';
}

// Close on outside click
window.onclick = function(event) {
    const modal = document.getElementById('pkgModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
var swiper = new Swiper(".mySwiper", {
    // This is what stops the "one card" stretching
    slidesPerView: 3, 
    spaceBetween: 30,
    loop: true,
    
    // Arrows
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    
    // Pagination dots
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    // Responsive: 1 card on phone, 3 on desktop
    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30
        }
    }
});
