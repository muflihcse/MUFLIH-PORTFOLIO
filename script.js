// ===== MENU TOGGLE =====
function toggleMenu() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('active');
}

// ===== THEME TOGGLE =====
function toggleTheme() {
  const body = document.body;
  body.classList.toggle('light-theme');
  const icon = document.querySelector('#theme-toggle i');
  icon.classList.toggle('fa-sun');
  icon.classList.toggle('fa-moon');
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
function sendMail() {
  let params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  emailjs.send("service_q257g89", "template_5bpyo71", params)
    .then(function(response) {
      alert("✅ Email sent successfully!");
      console.log("SUCCESS!", response.status, response.text);
    })
    .catch(function(error) {
      alert("❌ Failed to send email. Please try again.");
      console.error("FAILED...", error);
    });
}