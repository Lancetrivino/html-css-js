// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();


const titles = document.querySelectorAll('.project-title');
const portfolioSection = document.querySelector('.portfolio-section');
const colors = [
'rgba(29, 78, 216, 0.9)',   // deep royal blue
'rgba(16, 185, 129, 0.9)',  // emerald green
'rgba(245, 158, 11, 0.9)',  // warm amber
'rgba(220, 38, 38, 0.9)',   // vivid red
'rgba(139, 92, 246, 0.9)'   // vibrant purple

];


let colorIndex = 0;
titles.forEach(title => {
  title.addEventListener('click', (e) => {
    e.preventDefault();
    portfolioSection.style.backgroundColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
  });
});

// Contact form submission with alert and simple validation
const form = document.getElementById('contactForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  alert(`Thank you, ${name}! Your message has been received.\n\nSummary:\nEmail: ${email}\nMessage: ${message}`);
  form.reset();
  form.classList.remove('was-validated');
});