const cakes = [
    `   ,,,,,   
   |||||   
  =======  
  |     |  
  '-----'`,
    `   🎂🎂🎂   
   🎂🎂🎂   
   🎂🎂🎂   `,
    `   🍰🍰🍰   
   🍰🍰🍰   
   🍰🍰🍰   `
];

let intervalId = null;
let isRunning = false;
let audioContext = null;
let songIntervalId = null;
let dodgeCount = 0;
const maxDodges = 7;
let inputClearInterval = null;
let colorFlashInterval = null;
let shakeInterval = null;

const songContainer = document.getElementById('song-container');
const cakeDisplay = document.getElementById('cake-display');
const secretWordInput = document.getElementById('secret-word');
const submitBtn = document.getElementById('submit-btn');
const messageEl = document.getElementById('message');
const successMessage = document.getElementById('success-message');

const happyBirthdayMelody = [
    { note: 'C4', duration: 0.5 },
    { note: 'C4', duration: 0.5 },
    { note: 'D4', duration: 1 },
    { note: 'C4', duration: 1 },
    { note: 'F4', duration: 1 },
    { note: 'E4', duration: 2 },
    
    { note: 'C4', duration: 0.5 },
    { note: 'C4', duration: 0.5 },
    { note: 'D4', duration: 1 },
    { note: 'C4', duration: 1 },
    { note: 'G4', duration: 1 },
    { note: 'F4', duration: 2 },
    
    { note: 'C4', duration: 0.5 },
    { note: 'C4', duration: 0.5 },
    { note: 'C5', duration: 1 },
    { note: 'A4', duration: 1 },
    { note: 'F4', duration: 1 },
    { note: 'E4', duration: 1 },
    { note: 'D4', duration: 2 },
    
    { note: 'Bb4', duration: 0.5 },
    { note: 'Bb4', duration: 0.5 },
    { note: 'A4', duration: 1 },
    { note: 'F4', duration: 1 },
    { note: 'G4', duration: 1 },
    { note: 'F4', duration: 2 }
];

const noteFrequencies = {
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
    'G4': 392.00, 'A4': 440.00, 'Bb4': 466.16, 'C5': 523.25
};

function playNote(frequency, duration) {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(1.0, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playSong() {
    let noteIndex = 0;
    
    function playNextNote() {
        if (noteIndex < happyBirthdayMelody.length && isRunning) {
            const { note, duration } = happyBirthdayMelody[noteIndex];
            playNote(noteFrequencies[note], duration * 0.4);
            noteIndex++;
            
            setTimeout(playNextNote, duration * 400);
        } else if (isRunning) {
            noteIndex = 0;
            setTimeout(playNextNote, 500);
        }
    }
    
    playNextNote();
}

function getRandomCake() {
    return cakes[Math.floor(Math.random() * cakes.length)];
}

function displayRandomCake() {
    cakeDisplay.textContent = getRandomCake();
}

function startAnnoyingSong() {
    isRunning = true;
    
    displayRandomCake();
    
    intervalId = setInterval(() => {
        displayRandomCake();
    }, 2000);
    
    playSong();
    
    inputClearInterval = setInterval(() => {
        if (Math.random() > 0.7 && secretWordInput.value.length > 0) {
            secretWordInput.value = secretWordInput.value.slice(0, -1);
            playBeep(800);
        }
    }, 1500);
    
    secretWordInput.focus();
}

function playBeep(frequency) {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.frequency.value = frequency;
    osc.type = 'square';
    gain.gain.setValueAtTime(0.5, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.1);
}

function stopSong() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    if (songIntervalId) {
        clearInterval(songIntervalId);
        songIntervalId = null;
    }
    if (inputClearInterval) {
        clearInterval(inputClearInterval);
        inputClearInterval = null;
    }
    if (colorFlashInterval) {
        clearInterval(colorFlashInterval);
        colorFlashInterval = null;
    }
    if (shakeInterval) {
        clearInterval(shakeInterval);
        shakeInterval = null;
    }
    isRunning = false;
    
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
}

function checkSecretWord() {
    const answer = secretWordInput.value.trim().toLowerCase();
    
    if (answer === 'cake') {
        stopSong();
        songContainer.classList.add('hidden');
        successMessage.classList.remove('hidden');
        messageEl.textContent = '';
    } else {
        messageEl.textContent = '😈 Wrong word! Try again! 😈';
        messageEl.className = 'message wrong';
        secretWordInput.value = '';
        secretWordInput.focus();
        
        // Clear message after animation
        setTimeout(() => {
            messageEl.className = 'message';
            messageEl.textContent = '';
        }, 2000);
    }
}

window.addEventListener('load', () => {
    setTimeout(startAnnoyingSong, 500);
});

function dodgeButton() {
    if (dodgeCount < maxDodges) {
        const container = document.querySelector('.container');
        const containerRect = container.getBoundingClientRect();
        const buttonRect = submitBtn.getBoundingClientRect();
        
        const maxX = containerRect.width - buttonRect.width - 100;
        const maxY = containerRect.height - buttonRect.height - 100;
        
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;
        
        submitBtn.style.position = 'absolute';
        submitBtn.style.left = randomX + 'px';
        submitBtn.style.top = randomY + 'px';
        submitBtn.style.transition = 'all 0.2s ease';
        
        dodgeCount++;
        
        playBeep(1200);
        
        secretWordInput.style.position = 'absolute';
        secretWordInput.style.left = (Math.random() * 200) + 'px';
        secretWordInput.style.transition = 'all 0.3s ease';
        
        if (dodgeCount >= maxDodges) {
            submitBtn.textContent = 'Submit (Finally!)';
            submitBtn.style.backgroundColor = '#28a745';
            secretWordInput.style.position = 'static';
        } else {
            submitBtn.textContent = `Submit (${maxDodges - dodgeCount} dodges left!)`;
        }
    }
}

submitBtn.addEventListener('mouseenter', dodgeButton);
submitBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodgeButton();
});

submitBtn.addEventListener('click', (e) => {
    if (dodgeCount >= maxDodges) {
        checkSecretWord();
    } else {
        e.preventDefault();
    }
});

secretWordInput.addEventListener('keydown', (e) => {
    if (Math.random() > 0.8) {
        playBeep(600);
    }
    
    if (e.key === 'Enter') {
        if (dodgeCount >= maxDodges) {
            checkSecretWord();
        } else {
            messageEl.textContent = `😈 Catch the button ${maxDodges - dodgeCount} more times! 😈`;
            messageEl.className = 'message wrong';
            playBeep(400);
            setTimeout(() => {
                messageEl.className = 'message';
                messageEl.textContent = '';
            }, 2000);
        }
    }
});

secretWordInput.addEventListener('paste', (e) => {
    e.preventDefault();
    messageEl.textContent = '😈 No cheating! Type it yourself! 😈';
    messageEl.className = 'message wrong';
    playBeep(300);
    setTimeout(() => {
        messageEl.className = 'message';
        messageEl.textContent = '';
    }, 2000);
});
