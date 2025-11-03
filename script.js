// ========================
// Smooth scroll
// ========================
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// ========================
// Card flip on click
// ========================
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

// ========================
// Dark mode toggle
// ========================
const darkToggle = document.getElementById('darkModeToggle');
darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    darkToggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// ========================
// Search / Filter cards
// ========================
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('keyup', () => {
    const filter = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        if(title.includes(filter)){
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

// ========================
// Scroll animation (fade-in)
// ========================
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            section.classList.add('fade-in');
        }
    });
});

// Trigger fade-in for sections in viewport on load
window.addEventListener('load', () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            section.classList.add('fade-in');
        }
    });
});
