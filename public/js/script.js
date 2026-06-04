document.addEventListener('DOMContentLoaded', () => {
    // Ensure the date picker doesn't allow past dates
    const dateInput = document.getElementById('visitDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Client-side validation logic
    const form = document.getElementById('registrationForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            // Let HTML5 required attributes do their job
            if(!form.checkValidity()) {
                e.preventDefault(); // Stop submission if invalid
                
                // Trigger browser validation UI
                form.reportValidity();
            } else {
                // Show loading state if valid
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite; margin-right: 0.5rem; vertical-align: middle;"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg> Processing...';
                    submitBtn.style.opacity = '0.8';
                    submitBtn.style.pointerEvents = 'none';
                }
            }
        });
        
        // Add valid class to inputs for styling
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });
            // trigger once on load for pre-filled data
            if (input.value.trim() !== '') {
                input.classList.add('has-value');
            }
        });
    }
});
