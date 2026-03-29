function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Typing effect
const text = "Sara Arshad";
let i = 0;
function typingEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 100);
    }
}
typingEffect();

// Scroll animation
const cards = document.querySelectorAll('.card');
window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            card.classList.add('show');
        }
    });
});

// Form submit
function submitForm(e) {
    e.preventDefault();
    alert("Message Sent Successfully!");
}

// Dark/light toggle
function toggleTheme() {
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
        document.body.style.background = '#f1f5f9';
        document.body.style.color = '#000';
    } else {
        document.body.style.background = '#0f172a';
        document.body.style.color = '#fff';
    }
}