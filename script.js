// Word lists for different difficulty levels
const wordLists = {
    easy: [
        'the', 'cat', 'dog', 'run', 'jump', 'play', 'eat', 'sleep', 'happy', 'sad',
        'good', 'bad', 'big', 'small', 'fast', 'slow', 'hot', 'cold', 'new', 'old',
        'home', 'work', 'day', 'night', 'sun', 'moon', 'star', 'tree', 'flower', 'water'
    ],
    medium: [
        'keyboard', 'monitor', 'computer', 'internet', 'website', 'browser', 'technology', 'program',
        'application', 'software', 'hardware', 'developer', 'engineer', 'project', 'database', 'security',
        'challenge', 'practice', 'improve', 'performance', 'accuracy', 'efficiency', 'productivity',
        'motivation', 'learning', 'achievement', 'experience', 'knowledge', 'creativity', 'innovation'
    ],
    hard: [
        'abstraction', 'algorithm', 'architecture', 'authentication', 'authorization',
        'functionality', 'optimization', 'implementation', 'infrastructure', 'configuration',
        'comprehensive', 'sophisticated', 'extraordinary', 'miscellaneous', 'synchronization',
        'idiosyncratic', 'pseudocode', 'encapsulation', 'polymorphism', 'virtualization',
        'systematically', 'interdisciplinary', 'collaborative', 'revolutionary', 'paradigm'
    ]
};

// Game state
let gameState = {
    isRunning: false,
    timeLeft: 60,
    startTime: null,
    textIndex: 0,
    correctChars: 0,
    totalChars: 0,
    currentText: '',
    difficulty: 'medium'
};

// DOM elements
const textDisplay = document.getElementById('textDisplay');
const inputArea = document.getElementById('inputArea');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const timeDisplay = document.getElementById('time');
const resultDisplay = document.getElementById('result');
const difficultySelect = document.getElementById('difficulty');

// Generate random text
function generateText() {
    const wordList = wordLists[gameState.difficulty];
    const words = [];
    for (let i = 0; i < 50; i++) {
        words.push(wordList[Math.floor(Math.random() * wordList.length)]);
    }
    return words.join(' ');
}

// Display text with character highlighting
function displayText() {
    const input = inputArea.value;
    let html = '';

    for (let i = 0; i < gameState.currentText.length; i++) {
        const char = gameState.currentText[i];
        let charClass = 'char';

        if (i < input.length) {
            if (char === input[i]) {
                charClass += ' correct';
                gameState.correctChars++;
            } else {
                charClass += ' incorrect';
            }
        } else if (i === input.length) {
            charClass += ' current';
        }

        html += `<span class="${charClass}">${char}</span>`;
    }

    textDisplay.innerHTML = html;
    updateStats();
}

// Update WPM and accuracy
function updateStats() {
    const input = inputArea.value;
    const timeElapsed = (Date.now() - gameState.startTime) / 1000;
    const minutes = timeElapsed / 60;
    
    // Calculate WPM (words per minute = characters typed / 5 / minutes)
    const wpm = Math.round((input.length / 5) / minutes) || 0;
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < Math.min(input.length, gameState.currentText.length); i++) {
        if (input[i] === gameState.currentText[i]) {
            correctChars++;
        }
    }
    
    const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 0;

    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy + '%';
}

// Update timer
function updateTimer() {
    if (!gameState.isRunning) return;

    const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const timeLeft = Math.max(0, gameState.timeLeft - elapsed);
    
    timeDisplay.textContent = timeLeft + 's';

    if (timeLeft === 0) {
        endTest();
    }
}

// Start the test
function startTest() {
    gameState.isRunning = true;
    gameState.currentText = generateText();
    gameState.startTime = Date.now();
    gameState.correctChars = 0;
    gameState.totalChars = 0;
    gameState.textIndex = 0;

    textDisplay.classList.add('active');
    textDisplay.textContent = gameState.currentText;
    
    inputArea.disabled = false;
    inputArea.focus();
    inputArea.value = '';
    
    startBtn.disabled = true;
    difficultySelect.disabled = true;
    resultDisplay.classList.remove('show');

    displayText();

    // Update timer every 100ms
    const timerInterval = setInterval(() => {
        updateTimer();
        if (!gameState.isRunning) {
            clearInterval(timerInterval);
        }
    }, 100);
}

// End the test
function endTest() {
    gameState.isRunning = false;
    inputArea.disabled = true;
    startBtn.disabled = false;
    difficultySelect.disabled = false;
    textDisplay.classList.remove('active');

    const input = inputArea.value;
    const timeElapsed = (Date.now() - gameState.startTime) / 1000;
    const minutes = timeElapsed / 60;

    // Calculate final stats
    const wpm = Math.round((input.length / 5) / minutes) || 0;
    
    let correctChars = 0;
    for (let i = 0; i < Math.min(input.length, gameState.currentText.length); i++) {
        if (input[i] === gameState.currentText[i]) {
            correctChars++;
        }
    }
    
    const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 0;

    // Display results
    resultDisplay.innerHTML = `
        <h2>Test Complete! 🎉</h2>
        <p>Final WPM: <strong>${wpm}</strong></p>
        <p>Accuracy: <strong>${accuracy}%</strong></p>
        <p>Characters Typed: <strong>${input.length}</strong></p>
        <p>Time Taken: <strong>${timeElapsed.toFixed(1)}s</strong></p>
    `;
    resultDisplay.classList.add('show');
}

// Reset the test
function resetTest() {
    gameState.isRunning = false;
    gameState.timeLeft = 60;
    gameState.textIndex = 0;
    gameState.correctChars = 0;
    gameState.totalChars = 0;

    textDisplay.classList.remove('active');
    textDisplay.textContent = 'Click below to start the test...';
    
    inputArea.disabled = true;
    inputArea.value = '';
    
    startBtn.disabled = false;
    difficultySelect.disabled = false;
    
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '0%';
    timeDisplay.textContent = '60s';
    
    resultDisplay.classList.remove('show');
}

// Update difficulty level
function updateDifficulty(e) {
    gameState.difficulty = e.target.value;
    if (!gameState.isRunning) {
        resetTest();
    }
}

// Input event listeners
inputArea.addEventListener('input', () => {
    if (gameState.isRunning) {
        displayText();
    }
});

// Button event listeners
startBtn.addEventListener('click', startTest);
resetBtn.addEventListener('click', resetTest);
difficultySelect.addEventListener('change', updateDifficulty);

// Initialize
resetTest();
