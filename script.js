let cardsData = [];
let currentIndex = 0;
let stats = {
    correct: 0,
    incorrect: 0
};

// Load data from JSON file
function loadCards() {
    fetch('flashcard_data.json')
        .then(response => response.json())
        .then(data => {
            cardsData = data;
            if (cardsData.length === 0) {
                console.error('No cards found in data file');
                return;
            }
            displayCard();
            updateStats();
        })
        .catch(error => console.error('Error loading cards:', error));
}

// Display current card
function displayCard() {
    if (cardsData.length === 0) return;

    const card = cardsData[currentIndex];
    const cardElement = document.getElementById('card');
    
    // Reset flip state
    cardElement.classList.remove('flipped');
    
    // Update content
    document.getElementById('question').textContent = card.question || 'German Grammar';
    document.getElementById('german').textContent = card.german;
    document.getElementById('english').textContent = card.english;
    
    // Update counter
    document.getElementById('currentCard').textContent = currentIndex + 1;
    document.getElementById('totalCards').textContent = cardsData.length;
}

// Flip card on click
document.addEventListener('DOMContentLoaded', function() {
    const card = document.getElementById('card');
    if (card) {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    }
    loadCards();
});

// Mark as correct
function markCorrect() {
    stats.correct++;
    nextCard();
    updateStats();
}

// Mark as incorrect
function markIncorrect() {
    stats.incorrect++;
    nextCard();
    updateStats();
}

// Next card
function nextCard() {
    if (cardsData.length === 0) return;
    currentIndex = (currentIndex + 1) % cardsData.length;
    displayCard();
}

// Previous card
function previousCard() {
    if (cardsData.length === 0) return;
    currentIndex = (currentIndex - 1 + cardsData.length) % cardsData.length;
    displayCard();
}

// Update stats display
function updateStats() {
    document.getElementById('correctCount').textContent = stats.correct;
    document.getElementById('incorrectCount').textContent = stats.incorrect;
    
    const total = stats.correct + stats.incorrect;
    const percentage = total === 0 ? 0 : Math.round((stats.correct / total) * 100);
    document.getElementById('progressPercentage').textContent = percentage + '%';
}

// Reset progress
function resetProgress() {
    if (confirm('Are you sure you want to reset your progress?')) {
        stats = { correct: 0, incorrect: 0 };
        currentIndex = 0;
        displayCard();
        updateStats();
    }
}