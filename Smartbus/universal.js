// universal-pass.js - Works for dailypass.html, monthlypass.html, dailyticket.html
// Include this in ALL your pass pages!

class PMPMLPassManager {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.checkLogin();
            this.bindForms();
        });
    }

    // Check if user is logged in
    checkLogin() {
        const userId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
        if (!userId) {
            alert('⚠️ Please login first to book passes!');
            window.location.href = 'login.php';
            return null;
        }
        console.log('✅ Logged in as user_id:', userId);
        return parseInt(userId);
    }

    // Bind all forms automatically
    bindForms() {
        // Daily Pass Form
        const dailyForm = document.getElementById('dailyPassForm');
        if (dailyForm) this.initDailyPassForm(dailyForm);

        // Monthly Pass Form  
        const monthlyForm = document.getElementById('monthlyPassForm');
        if (monthlyForm) this.initMonthlyPassForm(monthlyForm);

        // Daily Ticket Form
        const ticketForm = document.getElementById('dailyTicketForm');
        if (ticketForm) this.initDailyTicketForm(ticketForm);

        // Generic pass forms (fallback)
        const allForms = document.querySelectorAll('form[id$="Form"]');
        allForms.forEach(form => {
            if (!form.id.includes('Login') && !form.id.includes('Register')) {
                form.addEventListener('submit', this.handleGenericForm.bind(this));
            }
        });
    }

    // DAILY PASS FORM HANDLER
    initDailyPassForm(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const passData = this.getDailyPassData();
            await this.saveAndShowPass('daily_pass', passData);
        });
    }

    getDailyPassData() {
        const passType = document.getElementById('passType')?.value || 'pune';
        return {
            pass_subtype: passType,
            bus_number: document.getElementById('busNumber')?.value || '',
            source_stop: document.getElementById('sourceStop')?.value || '',
            dest_stop: document.getElementById('destStop')?.value || '',
            gender: document.getElementById('gender')?.value || '',
            gov_id_type: document.getElementById('govIdType')?.value || '',
            gov_id_last4: document.getElementById('govIdLast4')?.value || '',
            price: parseInt(document.getElementById('finalPassPrice')?.textContent || '50'),
            route_info: this.getRouteInfo(),
            region_name: passType === 'pune' ? 'Pune Region' : 'Full Network'
        };
    }

    // MONTHLY PASS FORM HANDLER
    initMonthlyPassForm(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const passData = {
                pass_subtype: 'full',
                price: parseInt(document.getElementById('monthlyPrice')?.textContent || '1500'),
                route_info: 'Full Network - Unlimited Travel',
                region_name: 'Pune + PCMC + Hinjewadi'
            };
            await this.saveAndShowPass('monthly_pass', passData);
        });
    }

    // DAILY TICKET FORM HANDLER
    initDailyTicketForm(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const passData = {
                pass_subtype: 'single',
                source_stop: document.getElementById('fromStop')?.value || '',
                dest_stop: document.getElementById('toStop')?.value || '',
                price: parseInt(document.getElementById('ticketPrice')?.textContent || '25'),
                route_info: `${document.getElementById('fromStop')?.value || ''} → ${document.getElementById('toStop')?.value || ''}`,
                region_name: 'Single Journey'
            };
            await this.saveAndShowPass('daily_ticket', passData);
        });
    }

    // GENERIC FORM HANDLER (Fallback)
    async handleGenericForm(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const passData = Object.fromEntries(formData);
        passData.pass_type = passData.pass_type || 'daily_pass';
        await this.saveAndShowPass(passData.pass_type, passData);
    }

    // MAIN SAVE + DISPLAY FUNCTION
    async saveAndShowPass(passType, extraData = {}) {
        const userId = this.checkLogin();
        if (!userId) return;

        const passData = {
            user_id: userId,
            pass_type: passType,
            pass_id: `${passType.toUpperCase().slice(0,2)}${Date.now().toString().slice(-6)}`,
            ...extraData
        };

        console.log('📱 Saving pass:', passData);

        // Save to database
        const saved = await this.saveToDatabase(passData);
        
        // Always show ticket (even if save fails)
        this.showCompactTicket(passData);
        
        if (saved) {
            alert(`✅ ${passType.replace('_', ' ').toUpperCase()} saved!\nPass ID: ${passData.pass_id}`);
        } else {
            console.warn('⚠️ Saved offline');
        }
    }

    // Save to YOUR database
    async saveToDatabase(passData) {
        try {
            const response = await fetch('save_pass.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(passData)
            });
            const result = await response.json();
            return result.success;
        } catch (error) {
            console.error('Network error:', error);
            return false;
        }
    }

    // Your compact ticket display (CUSTOMIZE THIS)
    showCompactTicket(passData) {
        // Hide form, show ticket
        const form = document.querySelector('form');
        if (form) form.style.display = 'none';
        
        const ticketContainer = document.getElementById('passGenerated') || 
                               document.getElementById('ticketGenerated') ||
                               document.querySelector('.ticket-container');
        
        if (ticketContainer) {
            ticketContainer.style.display = 'block';
            ticketContainer.innerHTML = this.generateCompactTicketHTML(passData);
        }
        
        window.scrollTo({top: 0, behavior: 'smooth'});
    }

    generateCompactTicketHTML(data) {
        const type = data.pass_type.replace('_', ' ').toUpperCase();
        return `
            <div style="max-width: 350px; margin: 2rem auto; padding: 1rem; background: linear-gradient(135deg, #ffffff, #f8f9fa); border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); border: 3px solid #28a745;">
                <div style="text-align: center; background: linear-gradient(135deg, #ff6b35, #f7931e); color: white; padding: 0.8rem; border-radius: 10px; margin-bottom: 1rem;">
                    <i class="fas fa-bus" style="font-size: 1.8rem;"></i>
                    <h3 style="margin: 0; font-size: 1rem;">PMPML ${type}</h3>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.2rem; font-weight: 700; color: #28a745; margin-bottom: 0.5rem;">
                        ID: <span style="letter-spacing: 2px;">${data.pass_id}</span>
                    </div>
                    <div style="font-size: 1.5rem; color: #dc3545; font-weight: 800;">₹${data.price}</div>
                    <div style="margin: 0.5rem 0; font-size: 0.9rem;">
                        <strong>${data.route_info || data.region_name}</strong>
                    </div>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                    <button onclick="printPass()" style="flex: 1; padding: 0.5rem; background: #6c757d; color: white; border: none; border-radius: 6px;">
                        <i class="fas fa-print"></i>
                    </button>
                    <button onclick="window.location.reload()" style="flex: 1; padding: 0.5rem; background: #28a745; color: white; border: none; border-radius: 6px;">
                        <i class="fas fa-plus"></i> New
                    </button>
                </div>
            </div>
        `;
    }

    getRouteInfo() {
        const busNo = document.getElementById('busNumber')?.value;
        const source = document.getElementById('sourceStop')?.value;
        const dest = document.getElementById('destStop')?.value;
        
        if (busNo) return `Bus ${busNo}`;
        if (source && dest) return `${source} → ${dest}`;
        return 'Unlimited Travel';
    }
}

// Initialize globally
const pmpmlPass = new PMPMLPassManager();

// Global print function
function printPass() {
    window.print();
}