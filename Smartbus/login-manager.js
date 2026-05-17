// 🔥 UNIVERSAL LOGIN FOR ALL PAGES 🔥
(function() {
    // Get user
    window.currentUser = JSON.parse(localStorage.getItem('pmpmlUser') || 'null');
    
    // Update navbar everywhere
    function updateNavbar() {
        const authNav = document.getElementById('authNav');
        if (!authNav) return;
        
        if (window.currentUser) {
            authNav.innerHTML = `
                <span style="color: #28a745; display: flex; align-items: center; gap: 8px; font-weight: 500;">
                    <i class="fas fa-user-circle" style="font-size: 1.2em;"></i>
                    ${window.currentUser.name}
                    <a href="#" onclick="logoutGlobal()" style="color: #ff4444; text-decoration: none; margin-left: 10px;">
                        <i class="fas fa-sign-out-alt"></i>
                    </a>
                </span>
            `;
        } else {
            authNav.innerHTML = `
                <a href="#" onclick="loginGlobal()" style="color: #28a745;">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
            `;
        }
    }
    
    // Global login
    window.loginGlobal = function() {
        const name = prompt('Enter Name:');
        const phone = prompt('Phone (10 digits):');
        if (name && phone && phone.replace(/\D/g, '').length === 10) {
            window.currentUser = { name, phone: phone.replace(/\D/g, '') };
            localStorage.setItem('pmpmlUser', JSON.stringify(window.currentUser));
            updateNavbar();
            alert(`✅ Welcome ${name}! Login synced everywhere.`);
        }
    };
    
    // Global logout
    window.logoutGlobal = function() {
        if (confirm('Logout from all pages?')) {
            localStorage.removeItem('pmpmlUser');
            window.currentUser = null;
            updateNavbar();
        }
    };
    
    // Update when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateNavbar);
    } else {
        updateNavbar();
    }
})();