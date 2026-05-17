// 🔥 UNIVERSAL PROFILE - WORKS ON EVERY HTML PAGE
(function() {
    'use strict';
    
    let dropdownTimeout;
    
    // Check login status
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const userEmail = localStorage.getItem('userEmail');
        
        if (isLoggedIn && userEmail) {
            showProfile(userEmail);
            return;
        }
        
        // Check PHP session
        fetch('check_session.php', {credentials: 'same-origin'})
            .then(response => response.ok ? response.json() : Promise.reject())
            .then(data => {
                if (data.logged_in) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', data.user_email);
                    showProfile(data.user_email);
                }
            })
            .catch(() => {
                // No session, hide profile
            });
    }
    
    function showProfile(email) {
        const username = email.split('@')[0] || 'User';
        const profileContainer = document.getElementById('universalProfile');
        
        if (!profileContainer) return;
        
        profileContainer.innerHTML = `
            <div class="profile-dropdown">
                <button class="profile-btn" onclick="toggleProfileDropdown()" id="profileBtn">
                    <div class="profile-avatar">${username.charAt(0).toUpperCase()}</div>
                    <span>${username}</span>
                    <i class="fas fa-chevron-down" style="font-size: 0.75rem;"></i>
                </button>
                <div class="dropdown-menu" id="profileDropdown">
                    <a href="profile.html" class="dropdown-item">
                        <i class="fas fa-user"></i> My Profile
                    </a>
                    <a href="bookings.html" class="dropdown-item">
                        <i class="fas fa-ticket-alt"></i> My Bookings
                    </a>
                    <a href="trips.html" class="dropdown-item">
                        <i class="fas fa-route"></i> Trip History
                    </a>
                    <hr style="margin: 0; border: none; height: 1px; background: rgba(0,0,0,0.1);">
                    <a href="logout.php" class="dropdown-item" onclick="handleLogout(event)">
                        <i class="fas fa-sign-out-alt"></i> Sign Out
                    </a>
                </div>
            </div>
        `;
        
        profileContainer.style.display = 'block';
        attachProfileListeners();
    }
    
    window.toggleProfileDropdown = function() {
        const dropdown = document.getElementById('profileDropdown');
        const btn = document.getElementById('profileBtn');
        dropdown.classList.toggle('active');
        clearTimeout(dropdownTimeout);
        dropdownTimeout = setTimeout(() => {
            dropdown.classList.remove('active');
        }, 2500);
    };
    
    window.handleLogout = function(event) {
        event.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            document.getElementById('universalProfile').style.display = 'none';
            location.reload();
        }
    };
    
    function attachProfileListeners() {
        document.addEventListener('click', function(event) {
            const profileDropdown = document.getElementById('profileDropdown');
            const profileBtn = document.getElementById('profileBtn');
            if (profileBtn && !profileBtn.contains(event.target) && 
                profileDropdown && !profileDropdown.contains(event.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }
    
    // Initialize on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkLoginStatus);
    } else {
        checkLoginStatus();
    }
})();