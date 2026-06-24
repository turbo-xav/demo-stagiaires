document.addEventListener('DOMContentLoaded', () => {
    const interactionBtn = document.getElementById('interaction-btn');
    const messageDisplay = document.getElementById('interaction-message');

    if (interactionBtn) {
        interactionBtn.addEventListener('click', () => {
            const messages = [
                "Bonjour ! Ravi de vous voir ici.",
                "Clic reçu ! Le JavaScript fonctionne bien.",
                "C'est magique, non ?",
                "Une interaction ultra simple !"
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            if (messageDisplay) {
                messageDisplay.textContent = randomMessage;
                messageDisplay.style.color = '#3498db';
                messageDisplay.style.fontWeight = 'bold';
            } else {
                alert(randomMessage);
            }
        });
    }
});
