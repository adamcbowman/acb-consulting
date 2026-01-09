// Simple form handler (placeholder)
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for contacting ACB Consulting! We will get back to you soon.');
      form.reset();
    });
  }
});
