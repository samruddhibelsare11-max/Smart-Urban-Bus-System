// 🔥 ZERO LOGIN CHECKS - INSTANT TICKETS! 🔥
document.addEventListener('DOMContentLoaded', function() {
    // Bind ALL forms
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            generateTicket(form);
        });
    });
});

function generateTicket(form) {
    // Hide form
    form.style.display = 'none';
    
    // Create ticket
    const ticket = document.createElement('div');
    ticket.innerHTML = `
        <div style="max-width: 400px; margin: 3rem auto; padding: 2rem; background: white; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.15); border: 5px solid #28a745; text-align: center; font-family: Arial;">
            <div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 1.5rem; border-radius: 15px; margin: -1rem -1rem 1.5rem -1rem;">
                <i class="fas fa-bus" style="font-size: 3rem;"></i>
                <h2 style="margin: 0.5rem 0 0 0;">PMPML DAILY PASS</h2>
            </div>
            <div style="font-size: 2.5rem; color: #dc3545; font-weight: bold; margin: 1rem 0;">₹50</div>
            <div style="font-size: 1.5rem; font-weight: bold; color: #333; letter-spacing: 3px; margin: 1rem 0; text-transform: uppercase;">
                PMP${Date.now().toString().slice(-6)}
            </div>
            <div style="color: #666; font-size: 1.1rem; margin: 1rem 0;">
                Unlimited Travel - 24 Hours
            </div>
            <div style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin: 1.5rem 0; font-size: 0.95rem;">
                <strong>Valid:</strong> Today | <strong>User:</strong> ${JSON.parse(localStorage.getItem('pmpmlUser') || '{}').name || 'Guest'}
            </div>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <button onclick="window.print()" style="padding: 1rem 2rem; background: #28a745; color: white; border: none; border-radius: 10px; font-size: 1.1rem; cursor: pointer;">
                    <i class="fas fa-print"></i> Print Ticket
                </button>
                <button onclick="location.reload()" style="padding: 1rem 2rem; background: #6c757d; color: white; border: none; border-radius: 10px; font-size: 1.1rem; cursor: pointer;">
                    <i class="fas fa-plus"></i> New Pass
                </button>
            </div>
        </div>
    `;
    
    // Add to page
    const section = document.querySelector('.section');
    section.appendChild(ticket);
    
    // Scroll to ticket
    ticket.scrollIntoView({behavior: 'smooth'});
    
    console.log('✅ Ticket generated!');
}

console.log('🚀 universal-pass.js loaded - NO LOGIN REQUIRED!');