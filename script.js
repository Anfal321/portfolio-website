// script.js
document.addEventListener('DOMContentLoaded', () => {
    // fill years on footers
    const year = new Date().getFullYear();
    ['year','year2','year3','year4'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = year;
    });
  
    // contact form validation 
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        const msgBox = document.getElementById('formMessage');
        msgBox.textContent = '';
  
        // simple checks
        if (!name.value || name.value.length < 2) { msgBox.textContent = 'Please enter your name (at least 2 characters).'; name.focus(); return; }
        if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) { msgBox.textContent = 'Please enter a valid email address.'; email.focus(); return; }
        if (!subject.value) { msgBox.textContent = 'Please add a subject.'; subject.focus(); return; }
        if (!message.value || message.value.length < 10) { msgBox.textContent = 'Message must be at least 10 characters.'; message.focus(); return; }
  
        // Since there's no server, we'll just show a success message.
        msgBox.textContent = 'Thank you for your message! we will reach you as soon as possible.';
        form.reset();
      });
    }
  });
  