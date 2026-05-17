// ===== GLOBAL VARIABLES =====
let heroMiniMap;
let currentUser = null;
const USERS = JSON.parse(localStorage.getItem('pmpmlUsers')) || [];

// ===== YOUR ORIGINAL UTILITY FUNCTIONS (KEEP ALL) =====
function quickRoute(source, destination) {
    const sourceInput = document.getElementById('source');
    const destInput = document.getElementById('destination');
    if (sourceInput) sourceInput.value = source;
    if (destInput) destInput.value = destination;
}

function findBuses() {
    const sourceInput = document.getElementById('source');
    const destInput = document.getElementById('destination');
    
    const source = sourceInput ? sourceInput.value.trim() : '';
    const destination = destInput ? destInput.value.trim() : '';
    
    if (!source || !destination) {
        const inputs = document.querySelectorAll('.search-input');
        inputs.forEach(input => {
            input.style.animation = 'shake 0.5s';
            setTimeout(() => input.style.animation = '', 500);
        });
        return alert('Please enter both Source and Destination!');
    }
    
    const btn = event ? event.target : document.querySelector('.search-btn');
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finding...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            alert(`Found buses from "${source}" to "${destination}"!\nBus 15 (45min), Bus 51 (35min)`);
            window.location.href = 'busroutes.html';
        }, 1500);
    }
}

// ===== YOUR HERO MAP (PERFECT - KEEP) =====
function initHeroMap() {
    const mapContainer = document.getElementById('heroMiniMap');
    if (!mapContainer) return;
    
    heroMiniMap = L.map('heroMiniMap', {
        zoomControl: false,
        dragging: true,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        tap: false
    }).setView([18.5204, 73.8567], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: ''
    }).addTo(heroMiniMap);

    const keyStops = [
        { name: 'Swargate', lat: 18.5114, lng: 73.8450 },
        { name: 'Shivajinagar', lat: 18.5315, lng: 73.8523 },
        { name: 'PCMC', lat: 18.6339, lng: 73.7879 },
        { name: 'Hinjewadi', lat: 18.5990, lng: 73.7350 },
        { name: 'Katraj', lat: 18.4667, lng: 73.8667 },
        { name: 'Kothrud', lat: 18.5053, lng: 73.8089 },
        { name: 'Airport', lat: 18.5822, lng: 73.9196 }
    ];

    keyStops.forEach(stop => {
        L.circleMarker([stop.lat, stop.lng], {
            radius: 6,
            fillColor: '#28a745',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(heroMiniMap)
        .bindPopup(stop.name);
    });

    setInterval(() => {
        keyStops.forEach((stop, index) => {
            setTimeout(() => {
                heroMiniMap.eachLayer(layer => {
                    if (layer instanceof L.CircleMarker && 
                        Math.abs(layer._latlng.lat - stop.lat) < 0.001) {
                        layer.setStyle({ radius: 10, fillOpacity: 1 });
                        setTimeout(() => layer.setStyle({ radius: 6, fillOpacity: 0.8 }), 500);
                    }
                });
            }, index * 200);
        });
    }, 5000);
}

// ===== NEW AUTH SYSTEM (Added to Your Code) =====
function handleSignup() {
    const name = document.getElementById('signupName')?.value || 'User';
    const email = document.getElementById('signupEmail')?.value || 'user@example.com';
    
    const newUser = { 
        id: Date.now(), 
        name: name.trim() || 'User', 
        email, 
        photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=128&background=28a745&color=fff&bold=true`,
        joined: new Date().toLocaleDateString()
    };
    
    USERS.push(newUser);
    localStorage.setItem('pmpmlUsers', JSON.stringify(USERS));
    localStorage.setItem('currentUserId', newUser.id);
    
    alert(`🎉 Welcome ${newUser.name}! Dashboard loading...`);
    window.location.href = 'index.html';
}

function handleLogin() {
    const email = document.getElementById('loginEmail')?.value;
    
    const user = USERS.find(u => u.email === email);
    if (user) {
        localStorage.setItem('currentUserId', user.id);
        alert(`✅ Welcome back ${user.name}!`);
        window.location.href = 'index.html';
    } else {
        alert('❌ User not found. Please signup first.');
    }
}
function initDashboard() {
    const userId = localStorage.getItem('currentUserId');
    if (!userId) {
        window.location.href = 'login.html';
        return;
    }
    
    currentUser = USERS.find(u => u.id == userId);
    if (!currentUser) {
        localStorage.removeItem('currentUserId');
        window.location.href = 'login.html';
        return;
    }
    
    updateNavbarProfile();
    updateTimeGreeting();
}

function updateNavbarProfile() {
    const authNav = document.getElementById('authNav');
    if (!authNav || !currentUser) return;
    
    authNav.innerHTML = `
        <div class="user-profile" onclick="toggleProfile()" style="display:flex;align-items:center,gap:0.8rem;cursor:pointer;padding:0.5rem;background:rgba(255,255,255,0.2);border-radius:25px;">
            <img src="${currentUser.photo}" style="width:35px;height:35px;border-radius:50%;border:2px solid white;" alt="Profile">
            <span style="color:white;font-weight:600;font-size:0.9rem;">${currentUser.name.split(' ')[0]}</span>
            <i class="fas fa-chevron-down" style="font-size:0.8rem;"></i>
        </div>
    `;
}

function updateTimeGreeting() {
    const now = new Date().getHours();
    let greeting = now < 12 ? 'Good Morning' : now < 17 ? 'Good Afternoon' : 'Good Evening';
    
    const heroTitle = document.querySelector('h1');
    if (heroTitle && currentUser) {
        heroTitle.innerHTML = `${greeting}, <span style="color:#28a745;">${currentUser.name}</span>!`;
    }
}

function toggleProfile() {
    alert('Profile: My Tickets | Settings | Logout');
}

function logout() {
    localStorage.removeItem('currentUserId');
    alert('Logged out!');
    window.location.href = 'login.html';
}

// ===== YOUR ORIGINAL AUTH FUNCTIONS (KEEP) =====
function showWelcome() {
    document.getElementById('welcomeGate')?.style.setProperty('display', 'flex');
    document.getElementById('loginSection')?.style.setProperty('display', 'none');
    document.getElementById('signupSection')?.style.setProperty('display', 'none');
    document.getElementById('homeSection')?.style.setProperty('display', 'none');
    updateNav('guest');
}

function showLogin() {
    document.getElementById('welcomeGate')?.style.setProperty('display', 'none');
    document.getElementById('loginSection')?.style.setProperty('display', 'flex');
    document.getElementById('signupSection')?.style.setProperty('display', 'none');
    document.getElementById('homeSection')?.style.setProperty('display', 'none');
    updateNav('login');
}

function showSignup() {
    document.getElementById('welcomeGate')?.style.setProperty('display', 'none');
    document.getElementById('loginSection')?.style.setProperty('display', 'none');
    document.getElementById('signupSection')?.style.setProperty('display', 'flex');
    document.getElementById('homeSection')?.style.setProperty('display', 'none');
    updateNav('signup');
}

function showHome() {
    document.getElementById('welcomeGate')?.style.setProperty('display', 'none');
    document.getElementById('loginSection')?.style.setProperty('display', 'none');
    document.getElementById('signupSection')?.style.setProperty('display', 'none');
    document.getElementById('homeSection')?.style.setProperty('display', 'block');
    updateNav('user');
    initDashboard();
}

function updateNav(state) {
    const authNav = document.getElementById('authNav');
    if (!authNav) return;
    
    if (state === 'user' && currentUser) {
        updateNavbarProfile();
    } else {
        authNav.innerHTML = '<a href="#" onclick="showLogin()"><i class="fas fa-sign-in-alt"></i> Login</a>';
    }
}

// ===== YOUR ORIGINAL MAIN DOMCONTENTLOADED (ENHANCED) =====
document.addEventListener('DOMContentLoaded', function() {
    // ===== YOUR ORIGINAL CODE (ALL KEPT) =====
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('active'));
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    const cards = document.querySelectorAll('.route-card, .card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    window.addEventListener('scroll', () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            if (cardTop < window.innerHeight - 150) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });

    // ===== NEW: AUTH FORM HANDLERS =====
    document.getElementById('loginForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });
    
    document.getElementById('signupForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSignup();
    });

    // ===== INIT DASHBOARD IF ON INDEX =====
    if (document.getElementById('heroMiniMap') || window.location.pathname.includes('index')) {
        initDashboard();
    }

    // ===== YOUR MAP INIT (800ms delay) =====
    setTimeout(initHeroMap, 800);
});

// ===== YOUR OTHER FUNCTIONS (KEEP ALL) =====
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Track' || e.target.closest('[data-track]')) {
        window.location.href = 'live-tracking.html';
    }
});

function switchLoginTab(tab) {
    document.querySelectorAll('.tab-btn')?.forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.login-tab')?.forEach(form => form.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(tab === 'phone' ? 'phoneLoginForm' : 'emailLoginForm')?.classList.add('active');
}

function sendOTP() {
    const phone = document.getElementById('phoneNumber')?.value;
    if (phone && phone.length >= 10) {
        alert(`OTP sent to ${phone}! (123456)`);
    } else {
        alert('Enter valid phone number');
    }
}

function loadCaptcha(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `
            <div class="g-recaptcha" data-sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"></div>
            <small style="color: #999;">Prove you're human</small>
        `;
    }
}
function updateNavbarProfile() {
    const authNav = document.getElementById('authNav');
    if (!authNav || !currentUser) return;
    
    // 🔥 CREATE PROFILE - Top Right Corner 🔥
    authNav.innerHTML = `
        <div class="user-profile" onclick="toggleProfile()" style="
            display: flex; 
            align-items: center; 
            gap: 12px; 
            padding: 12px 20px; 
            background: linear-gradient(45deg, rgba(40,167,69,0.2), rgba(40,167,69,0.1)); 
            border-radius: 25px; 
            backdrop-filter: blur(10px); 
            border: 1px solid rgba(255,255,255,0.2);
            cursor: pointer;
            transition: all 0.3s ease;
            margin-right: 1rem;
        " title="Profile">
            <!-- Profile Photo -->
            <img src="${currentUser.photo}" alt="${currentUser.name}" class="profile-photo" style="
                width: 42px; 
                height: 42px; 
                border-radius: 50%; 
                border: 3px solid white; 
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                object-fit: cover;
            ">
            <!-- Greeting + Name -->
            <div style="display: flex; flex-direction: column; align-items: flex-start; line-height: 1.2;">
                <span style="font-size: 0.85rem; color: rgba(255,255,255,0.8); font-weight: 500;">Hi,</span>
                <span style="font-size: 1rem; color: white; font-weight: 700; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${currentUser.name}</span>
            </div>
            <!-- Dropdown Arrow -->
            <i class="fas fa-chevron-down" style="font-size: 0.9rem; color: white; margin-left: auto; transition: transform 0.3s;"></i>
        </div>
    `;
    
    // Hover effect
    const profile = authNav.querySelector('.user-profile');
    profile.addEventListener('mouseenter', () => {
        profile.style.background = 'linear-gradient(45deg, rgba(40,167,69,0.3), rgba(40,167,69,0.2))';
        profile.querySelector('i').style.transform = 'rotate(180deg)';
    });
    profile.addEventListener('mouseleave', () => {
        profile.style.background = 'linear-gradient(45deg, rgba(40,167,69,0.2), rgba(40,167,69,0.1))';
        profile.querySelector('i').style.transform = 'rotate(0deg)';
    });
}