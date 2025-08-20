document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.container');
    const confettiContainer = document.querySelector('.confetti');
    
    // Webhook URL
    const WEBHOOK_URL = 'https://discord.com/api/webhooks/1407755147781603329/TyN9SvQVU1G6zok-QNMLGN9HKayR8xSU8nE-8Zv5yL5Rch563dlsyGd70crqOR16Pjzl';
    
    // Create success message element
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    document.body.appendChild(successMessage);
    
    // Function to create confetti
    function createConfetti(button) {
        const rect = button.getBoundingClientRect();
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = `${rect.left + rect.width / 2}px`;
            confetti.style.top = `${rect.top + rect.height / 2}px`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 10 + 5}px`;
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 5 + Math.random() * 5;
            const rotation = Math.random() * 360;
            
            confetti.style.transform = `rotate(${rotation}deg)`;
            confettiContainer.appendChild(confetti);
            
            const animation = confetti.animate(
                [
                    { 
                        transform: `translate(0, 0) rotate(${rotation}deg)`,
                        opacity: 1 
                    },
                    { 
                        transform: `translate(${Math.cos(angle) * 200}px, ${Math.sin(angle) * 200}px) rotate(${rotation + 360}deg)`,
                        opacity: 0 
                    }
                ],
                {
                    duration: 1000 + Math.random() * 2000,
                    easing: 'cubic-bezier(0.1, 0.2, 0.3, 1)'
                }
            );
            
            animation.onfinish = () => confetti.remove();
        }
    }
    
    // Function to show success message
    function showSuccessMessage(message) {
        successMessage.textContent = message;
        successMessage.style.opacity = '1';
        
        setTimeout(() => {
            successMessage.style.opacity = '0';
        }, 3000);
    }
    
    // Function to send data to Discord webhook
    async function sendToDiscord(choice) {
        const timestamp = new Date().toISOString();
        const message = {
            username: 'Choice Bot',
            avatar_url: 'https://i.imgur.com/wSTFkRM.png',
            embeds: [{
                title: 'New Choice Made!',
                description: `Someone chose **${choice}**!`,
                color: choice === 'Yes' ? 0x6366F1 : 0xEF4444,
                fields: [
                    {
                        name: 'Choice',
                        value: choice,
                        inline: true
                    },
                    {
                        name: 'Time',
                        value: new Date().toLocaleString(),
                        inline: true
                    }
                ],
                footer: {
                    text: 'Choice Logger',
                    icon_url: 'https://i.imgur.com/wSTFkRM.png'
                },
                timestamp: timestamp
            }]
        };
        
        try {
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(message),
            });
            
            if (!response.ok) {
                throw new Error('Failed to send to Discord');
            }
            
            return true;
        } catch (error) {
            console.error('Error sending to Discord:', error);
            return false;
        }
    }
    
    // Button click handlers
    async function handleButtonClick(choice) {
        // Disable buttons during processing
        yesBtn.disabled = true;
        noBtn.disabled = true;
        
        // Add click effect
        const button = choice === 'Yes' ? yesBtn : noBtn;
        button.style.transform = 'scale(0.95)';
        
        // Create confetti
        createConfetti(button);
        
        // Send to Discord
        const success = await sendToDiscord(choice);
        
        if (success) {
            showSuccessMessage(`You chose ${choice}!`);
        } else {
            showSuccessMessage('Failed to send choice. Please try again.');
        }
        
        // Reset button state after animation
        setTimeout(() => {
            button.style.transform = '';
            yesBtn.disabled = false;
            noBtn.disabled = false;
        }, 300);
    }
    
    // Event listeners
    yesBtn.addEventListener('click', () => handleButtonClick('Yes'));
    noBtn.addEventListener('click', () => handleButtonClick('No'));
    
    // Add hover effect for container
    container.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = container.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        
        container.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    
    container.addEventListener('mouseleave', () => {
        container.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});
