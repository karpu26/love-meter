function checkLove() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    
    if (!name1 || !name2) {
        alert('Please enter both names!');
        return;
    }
    
    const lovePercentage = calculateLove(name1, name2);
    displayResult(name1, name2, lovePercentage);
    createFloatingHearts();
}

function calculateLove(name1, name2) {
    const combined = (name1 + name2).toLowerCase();
    let sum = 0;
    
    for (let char of combined) {
        sum += char.charCodeAt(0);
    }
    
    return sum % 101;
}

function displayResult(name1, name2, percentage) {
    const resultDiv = document.getElementById('result');
    document.getElementById('resultName1').textContent = name1;
    document.getElementById('resultName2').textContent = name2;
    document.getElementById('percentage').textContent = percentage;
    document.getElementById('progressFill').style.width = percentage + '%';
    
    const message = getMessageForPercentage(percentage);
    document.getElementById('message').textContent = message;
    
    resultDiv.classList.remove('hidden');
}

function getMessageForPercentage(percentage) {
    if (percentage >= 90) {
        return '🔥 MATCH MADE IN HEAVEN! This is the real deal!';
    } else if (percentage >= 75) {
        return '💕 Amazing connection! Strong vibes here!';
    } else if (percentage >= 60) {
        return '💖 Good vibes! There\'s definite potential!';
    } else if (percentage >= 45) {
        return '💗 Could work! It\'s not impossible!';
    } else if (percentage >= 30) {
        return '😊 Maybe friends? Keep the friendship strong!';
    } else if (percentage >= 15) {
        return '🤔 Stars aren\'t aligned... better luck next time!';
    } else {
        return '😅 Better as friends! And that\'s okay!';
    }
}

function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💖', '💗', '💓', '💞'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            
            container.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.input-field');
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkLove();
            }
        });
    });
});