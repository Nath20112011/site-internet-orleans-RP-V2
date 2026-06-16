// Smooth scrolling pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Gestion du formulaire de candidature
const form = document.getElementById('candidatureForm');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Récupérer les données du formulaire
        const formData = {
            username: document.getElementById('username').value,
            age: document.getElementById('age').value,
            discord: document.getElementById('discord').value,
            experience: document.getElementById('experience').value,
            role: document.getElementById('role').value,
            presentation: document.getElementById('presentation').value,
            pourquoi: document.getElementById('pourquoi').value,
            timestamp: new Date().toLocaleString('fr-FR')
        };
        
        // Sauvegarder dans le localStorage (vous pouvez aussi envoyer à un serveur)
        let candidatures = JSON.parse(localStorage.getItem('candidatures') || '[]');
        candidatures.push(formData);
        localStorage.setItem('candidatures', JSON.stringify(candidatures));
        
        // Afficher un message de confirmation
        alert('✅ Votre candidature a été envoyée avec succès !\n\nNous examinerons votre profil et vous contactons sur Discord très bientôt.');
        
        // Réinitialiser le formulaire
        form.reset();
    });
}

// Boutons d'achat (à adapter selon votre système de paiement)
const buyButtons = document.querySelectorAll('.products-grid .btn-secondary');
buyButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        alert('🛒 Redirection vers le système de paiement...\n\nCette fonctionnalité sera activée bientôt.');
    });
});

// Navigation active au scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Animation au chargement
window.addEventListener('load', () => {
    document.querySelectorAll('.card, .rule-item, .product, .community-card').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
    });
});

// Fonction pour afficher les candidatures reçues (pour l'admin)
function afficheCandidatures() {
    const candidatures = JSON.parse(localStorage.getItem('candidatures') || '[]');
    console.log('Candidatures reçues:', candidatures);
    return candidatures;
}

// Message de bienvenue dans la console
console.log('%c🎮 Bienvenue sur Emergency Hamburg!', 'color: #0052CC; font-size: 16px; font-weight: bold;');
console.log('%cSi vous êtes administrateur, utilisez afficheCandidatures() pour voir les candidatures.', 'color: #1976D2; font-size: 12px;');