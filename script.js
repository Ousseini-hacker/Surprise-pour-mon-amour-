document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password-input');
    const submitButton = document.getElementById('submit-button');
    const passwordPage = document.getElementById('password-page');
    const mainContent = document.getElementById('main-content');
    const errorMessage = document.getElementById('error-message');

    // Le mot de passe attendu
    const correctPassword = '12 juin';

    // Fonction pour vérifier le mot de passe
    const checkPassword = () => {
        // Supprime les espaces au début et à la fin et met tout en minuscules
        const enteredPassword = passwordInput.value.trim().toLowerCase();

        if (enteredPassword === correctPassword) {
            // Affiche le contenu principal et cache la page de mot de passe
            passwordPage.classList.add('hidden');
            mainContent.classList.remove('hidden');
        } else {
            // Affiche le message d'erreur
            errorMessage.classList.remove('hidden');
            passwordInput.value = ''; // Efface le champ pour une nouvelle tentative
        }
    };

    // Écouteur d'événement pour le clic sur le bouton
    submitButton.addEventListener('click', checkPassword);

    // Écouteur d'événement pour la touche "Entrée"
    passwordInput.addEventListener('keypress', (event) => {
        // Vérifie si la touche pressée est "Entrée" (code 13)
        if (event.key === 'Enter') {
            checkPassword();
        }
    });
});
