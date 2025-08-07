// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 800,
  once: false,
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkModeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "🌞"
    : "🌓";
});

// Download Resume Button
document.getElementById("downloadResume").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Resume download would start here!");
  // In a real scenario, you would link to your PDF:
  // window.open('path/to/your-resume.pdf', '_blank');
});
