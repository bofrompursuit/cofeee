document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // BaristaBot Logic
    const botToggle = document.getElementById('baristabot-toggle');
    const botWindow = document.getElementById('baristabot-window');
    const botClose = document.getElementById('bot-close');
    const botInput = document.getElementById('bot-input');
    const botSend = document.getElementById('bot-send');
    const botMessages = document.getElementById('bot-messages');

    const responses = {
        'inventory': "Based on today's weather (Sunny, 72°F) and community events, I recommend increasing your croissant order by 15% and reducing muffin stock by 5%.",
        'weather': "It's going to be a warm day! Expect a 20% surge in iced latte and cold brew orders between 8 AM and 11 AM.",
        'staffing': "Peak hour alert! I recommend having an extra barista on shift from 9:30 AM to 12:30 PM to keep wait times under 3 minutes.",
        'loyalty': "I've identified 12 'at-risk' regulars. I suggest sending a 'We miss you - 50% off your next brew' notification to their mobile apps.",
        'default': "That's a great question! I can help with inventory planning, staffing recommendations, weather impact, or loyalty campaigns. Try asking about 'inventory' or 'staffing'!"
    };

    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${isUser ? 'user-msg' : 'bot-msg'}`;
        msgDiv.textContent = text;
        botMessages.appendChild(msgDiv);
        botMessages.scrollTop = botMessages.scrollHeight;
    }

    function handleBotResponse(input) {
        const lowerInput = input.toLowerCase();
        let response = responses.default;

        if (lowerInput.includes('inventory')) response = responses.inventory;
        else if (lowerInput.includes('weather')) response = responses.weather;
        else if (lowerInput.includes('staffing')) response = responses.staffing;
        else if (lowerInput.includes('loyalty')) response = responses.loyalty;

        setTimeout(() => {
            addMessage(response);
        }, 600);
    }

    botToggle.addEventListener('click', () => {
        botWindow.style.display = botWindow.style.display === 'none' ? 'flex' : 'none';
        botToggle.style.display = 'none';
    });

    botClose.addEventListener('click', () => {
        botWindow.style.display = 'none';
        botToggle.style.display = 'flex';
    });

    botSend.addEventListener('click', () => {
        const text = botInput.value.trim();
        if (text) {
            addMessage(text, true);
            botInput.value = '';
            handleBotResponse(text);
        }
    });

    botInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') botSend.click();
    });
});
