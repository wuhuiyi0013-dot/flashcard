let cardsData = [];
let currentCardIndex = 0;
let userAnswers = {};

// Load cards from JSON file
function loadCards() {
    fetch('flashcard_data.json')
        .then(response => response.json())
        .then(data => {
            cardsData = data.cards;
            document.getElementById('totalNum').textContent = cardsData.length;
            renderCard();
        })
        .catch(() => {
            // Fallback to default data if JSON cannot be loaded
            loadDefaultData();
        });
}

// Load default data if JSON file is not available
function loadDefaultData() {
    cardsData = [
        {
            id: 1,
            sentence: "Als sich die Bankräuber nach sechs Tagen der Polizei ergeben...",
            context: "斯德哥爾摩銀行搶劫案",
            explanation: {
                grammar: "虛擬結構 + 現在時敘述。虛擬式創造戲劇性效果。",
                keyWords: {
                    "ergeben": {
                        meaning: "投降、屈服",
                        usage: "被動、無奈、經過抵抗後",
                        synonym: {
                            "aufgeben": "主動放棄（理性決定）"
                        }
                    }
                }
            },
            exampleUserSentences: []
        }
    ];
    document.getElementById('totalNum').textContent = cardsData.length;
    renderCard();
}

// Render the current card
function renderCard() {
    if (!cardsData.length) return;
    
    const card = cardsData[currentCardIndex];
    const container = document.getElementById('cardsContainer');
    const currentNum = document.getElementById('currentNum');
    
    currentNum.textContent = currentCardIndex + 1;
    
    let html = `
        <div class="section">
            <div class="sentence-card">
                <div class="sentence-text">"${card.sentence}"</div>
                <div class="sentence-context">📍 ${card.context}</div>
            </div>
            
            <div class="section-label">語法解釋</div>
            <div class="grammar-box">${card.explanation.grammar}</div>
            
            <div class="section-label">關鍵詞彙 & 同義詞</div>
            <div class="keywords-container">
    `;
    
    for (const [keyword, details] of Object.entries(card.explanation.keyWords)) {
        html += `
            <div class="keyword-card" onclick="toggleKeyword(this)">
                <div class="keyword-title">🔹 ${keyword}</div>
                <div class="keyword-content">
                    <div class="keyword-section">
                        <label>含義</label>
                        <p>${details.meaning}</p>
                    </div>
                    <div class="keyword-section">
                        <label>用法</label>
                        <p>${details.usage}</p>
                    </div>
        `;
        
        if (details.synonym) {
            html += `<div class="keyword-section">
                <label>同義詞對比</label>`;
            for (const [synWord, synExplain] of Object.entries(details.synonym)) {
                html += `
                    <div class="synonym-box">
                        <strong>${synWord}</strong>
                        <p>${synExplain}</p>
                    </div>
                `;
            }
            html += `</div>`;
        }
        
        html += `</div></div>`;
    }
    
    html += `</div>`;
    
    // Add practice section
    html += `
        <div class="input-section">
            <div class="input-label">✍️ 用這句話的語法造句練習</div>
            <textarea id="userInput" placeholder="請用本卡片中的語法點造一個句子..."></textarea>
            <div class="stats-bar">
                <div class="stat">
                    <div class="stat-value" id="cardStatus">-</div>
                    <div class="stat-label">掌握狀態</div>
                </div>
                <div class="stat">
                    <div class="stat-value" id="accuracy">-</div>
                    <div class="stat-label">句子質量</div>
                </div>
            </div>
        </div>
    `;
    
    // Add example sentences if available
    if (card.exampleUserSentences && card.exampleUserSentences.length > 0) {
        html += `
            <div class="example-section">
                <div class="example-title">📚 參考例句</div>
        `;
        card.exampleUserSentences.forEach(example => {
            html += `
                <div class="example-item">
                    <div class="example-sentence">${example.sentence}</div>
                    <div class="example-translation">${example.translation}</div>
                    <div class="example-note">💡 ${example.explanation}</div>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    html += `</div>`;
    
    container.innerHTML = html;
    
    // Restore previous user input
    if (userAnswers[card.id]) {
        document.getElementById('userInput').value = userAnswers[card.id];
        updateCardStatus();
    }
}

// Toggle keyword card expansion
function toggleKeyword(element) {
    element.classList.toggle('expanded');
}

// Update card status based on input
function updateCardStatus() {
    const textarea = document.getElementById('userInput');
    const text = textarea.value.trim();
    const statusEl = document.getElementById('cardStatus');
    
    if (!text) {
        statusEl.textContent = '未填';
        statusEl.style.color = '#999';
    } else if (text.length < 10) {
        statusEl.textContent = '太短';
        statusEl.style.color = '#f59e0b';
    } else {
        statusEl.textContent = '已填';
        statusEl.style.color = '#10b981';
    }
    
    updateSuccessRate();
}

// Update overall success/completion rate
function updateSuccessRate() {
    let filled = 0;
    for (const key in userAnswers) {
        if (userAnswers[key].trim().length > 10) filled++;
    }
    const rate = Math.round((filled / cardsData.length) * 100);
    document.getElementById('successRate').textContent = rate + '%';
}

// Save current input to userAnswers
function saveInput() {
    const card = cardsData[currentCardIndex];
    const input = document.getElementById('userInput');
    userAnswers[card.id] = input.value;
    updateCardStatus();
}

// Navigate to next card
function nextCard() {
    if (currentCardIndex < cardsData.length - 1) {
        saveInput();
        currentCardIndex++;
        renderCard();
        document.querySelector('.main-content').scrollTop = 0;
    }
}

// Navigate to previous card
function previousCard() {
    if (currentCardIndex > 0) {
        saveInput();
        currentCardIndex--;
        renderCard();
        document.querySelector('.main-content').scrollTop = 0;
    }
}

// Listen for input changes
document.addEventListener('input', (e) => {
    if (e.target.id === 'userInput') {
        saveInput();
    }
});

// Initialize app
loadCards();
