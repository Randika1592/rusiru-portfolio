/**
 * Contact & Toast Notification System - Rusiru Randika
 */

class ToastManager {
  constructor() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  }

  show(message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    if (type === 'success') {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else if (type === 'error') {
      icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    }

    toast.innerHTML = `
      <span>${icon}</span>
      <span>${message}</span>
    `;

    this.container.appendChild(toast);

    if (window.soundFX) {
      window.soundFX.play(type === 'success' ? 'success' : 'beep');
    }

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
}

class ContactController {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.copyButtons = document.querySelectorAll('.copy-btn');
    this.init();
  }

  init() {
    window.toast = new ToastManager();

    // Copy to clipboard actions
    this.copyButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const textToCopy = btn.getAttribute('data-copy-text');
        if (textToCopy) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            window.toast.show(`Copied "${textToCopy}" to clipboard!`, 'success');
          }).catch(() => {
            window.toast.show('Failed to copy to clipboard', 'error');
          });
        }
      });
    });

    // Form submission
    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }
  }

  handleFormSubmit() {
    const name = this.form.querySelector('#contact-name')?.value.trim();
    const email = this.form.querySelector('#contact-email')?.value.trim();
    const subject = this.form.querySelector('#contact-subject')?.value.trim() || 'Inquiry from Portfolio';
    const message = this.form.querySelector('#contact-message')?.value.trim();
    const submitBtn = this.form.querySelector('button[type="submit"]');

    if (!name || !email || !message) {
      window.toast.show('Please fill in all required fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      window.toast.show('Please provide a valid email address.', 'error');
      return;
    }

    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.78" x2="7.76" y2="16.95"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
      <span>Sending Message...</span>
    `;

    setTimeout(() => {
      this.form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      window.toast.show(`Thank you ${name}! Your message has been prepared for Rusiru Randika.`, 'success', 5000);
      
      // Also open mailto as direct bridge
      window.location.href = `mailto:randikarusirun@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)}`;
    }, 1000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ContactController();
});
