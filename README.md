# flashcard
a small extension for German learning 
<!DOCTYPE html>

<html lang="zh-Hans">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>德文語法卡片 - 播客精讀</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

```
    :root {
        --primary: #8b5cf6;
        --secondary: #ec4899;
        --accent: #f59e0b;
        --success: #10b981;
        --danger: #ef4444;
        --dark: #1f2937;
        --light: #f9fafb;
        --border: #e5e7eb;
    }
    
    html, body {
        height: 100%;
        font-family: 'Inter', sans-serif;
        background: linear-gradient(135deg, var(--light) 0%, #f3e8ff 100%);
        color: var(--dark);
        overflow: hidden;
    }
    
    body {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }
    
    .app-container {
        width: 100%;
        max-width: 700px;
        height: 100%;
        max-height: 900px;
        background: white;
        border-radius: 24px;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.12);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .header {
        background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
        color: white;
        padding: 28px 24px;
        text-align: center;
        position: relative;
        overflow: hidden;
    }
    
    .header::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
        background-size: 20px 20px;
        animation: movePattern 20s linear infinite;
    }
    
    @keyframes movePattern {
        0% { transform: translate(0, 0); }
        100% { transform: translate(20px, 20px); }
    }
    
    .header-content {
        position: relative;
        z-index: 1;
    }
    
    .header h1 {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        margin-bottom: 8px;
        font-weight: 700;
    }
    
    .header-meta {
        font-size: 13px;
        opacity: 0.9;
        display: flex;
        justify-content: center;
        gap: 16px;
        flex-wrap: wrap;
    }
    
    .meta-item {
        display: flex;
        align-items: center;
        gap: 4px;
    }
    
    .main-content {
        flex: 1;
        overflow-y: auto;
        padding: 32px 24px;
        scroll-behavior: smooth;
    }
    
    .section {
        margin-bottom: 32px;
        animation: fadeIn 0.5s ease-out forwards;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .section:nth-child(1) { animation-delay: 0.1s; }
    .section:nth-child(2) { animation-delay: 0.2s; }
    .section:nth-child(3) { animation-delay: 0.3s; }
    .section:nth-child(4) { animation-delay: 0.4s; }
    
    .section-label {
        font-size: 12px;
        color: var(--primary);
        text-transform: uppercase;
        letter-spacing: 1.5px;
        font-weight: 600;
        margin-bottom: 12px;
    }
    
    .sentence-card {
        background: linear-gradient(135deg, #f3e8ff 0%, #fef3c7 100%);
        border: 2px solid var(--border);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 24px;
        position: relative;
        overflow: hidden;
    }
    
    .sentence-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--primary), var(--secondary), var(--accent));
    }
    
    .sentence-text {
        font-size: 18px;
        font-weight: 600;
        color: var(--dark);
        margin-bottom: 12px;
        line-height: 1.6;
        font-style: italic;
    }
    
    .sentence-context {
        font-size: 12px;
        color: #6b7280;
        font-weight: 500;
    }
    
    .grammar-box {
        background: #f0f9ff;
        border-left: 4px solid var(--primary);
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 24px;
        font-size: 14px;
        line-height: 1.6;
        color: #1f2937;
    }
    
    .keywords-container {
        display: grid;
        gap: 16px;
        margin-bottom: 24px;
    }
    
    .keyword-card {
        background: white;
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 16px;
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    .keyword-card:hover {
        border-color: var(--primary);
        box-shadow: 0 8px 24px rgba(139, 92, 246, 0.1);
        transform: translateY(-2px);
    }
    
    .keyword-card.expanded {
        background: linear-gradient(135deg, #f3e8ff 0%, #fef3c7 100%);
        border-color: var(--primary);
    }
    
    .keyword-title {
        font-weight: 600;
        color: var(--primary);
        margin-bottom: 8px;
        font-size: 15px;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .keyword-content {
        display: none;
        padding-top: 12px;
        border-top: 1px solid var(--border);
    }
    
    .keyword-card.expanded .keyword-content {
        display: block;
    }
    
    .keyword-section {
        margin-bottom: 12px;
        font-size: 14px;
    }
    
    .keyword-section label {
        font-weight: 600;
        color: var(--dark);
        display: block;
        margin-bottom: 4px;
    }
    
    .keyword-section p {
        color: #6b7280;
        line-height: 1.5;
        margin-bottom: 8px;
    }
    
    .synonym-box {
        background: #f9fafb;
        border-radius: 8px;
        padding: 12px;
        margin-top: 8px;
        font-size: 13px;
    }
    
    .synonym-box strong {
        color: var(--secondary);
        display: block;
        margin-bottom: 4px;
    }
    
    .synonym-box p {
        color: #6b7280;
        margin: 2px 0;
    }
    
    .example-section {
        background: #ecfdf5;
        border-left: 4px solid var(--success);
        border-radius: 8px;
        padding: 16px;
        margin-top: 24px;
    }
    
    .example-title {
        font-weight: 600;
        color: var(--success);
        margin-bottom: 12px;
        font-size: 14px;
    }
    
    .example-item {
        background: white;
        padding: 12px;
        border-radius: 6px;
        margin-bottom: 10px;
        border-left: 3px solid var(--success);
        font-size: 13px;
    }
    
    .example-item:last-child {
        margin-bottom: 0;
    }
    
    .example-sentence {
        font-style: italic;
        color: var(--dark);
        margin-bottom: 4px;
        font-weight: 500;
    }
    
    .example-translation {
        color: #6b7280;
        font-size: 12px;
        margin-bottom: 4px;
    }
    
    .example-note {
        color: var(--success);
        font-size: 12px;
        font-weight: 500;
    }
    
    .input-section {
        background: linear-gradient(135deg, #fef3c7 0%, #fecaca 100%);
        border-radius: 12px;
        padding: 20px;
        margin-top: 24px;
        margin-bottom: 32px;
    }
    
    .input-label {
        font-weight: 600;
        color: var(--dark);
        margin-bottom: 12px;
        font-size: 14px;
    }
    
    textarea {
        width: 100%;
        min-height: 80px;
        padding: 12px;
        border: 2px solid var(--border);
        border-radius: 8px;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        resize: vertical;
        transition: all 0.2s ease;
    }
    
    textarea:focus {
        outline: none;
        border-color: var(--accent);
        box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
    }
    
    .footer {
        padding: 20px 24px;
        background: var(--light);
        border-top: 1px solid var(--border);
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
    }
    
    .btn {
        padding: 12px 20px;
        border: none;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .btn-primary {
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: white;
        flex: 1;
        min-width: 120px;
    }
    
    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(139, 92, 246, 0.3);
    }
    
    .btn-secondary {
        background: white;
        color: var(--primary);
        border: 2px solid var(--primary);
        flex: 1;
        min-width: 120px;
    }
    
    .btn-secondary:hover {
        background: var(--primary);
        color: white;
    }
    
    .stats-bar {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-top: 20px;
    }
    
    .stat {
        background: white;
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 12px;
        text-align: center;
        font-size: 12px;
    }
    
    .stat-value {
        font-size: 18px;
        font-weight: 700;
        color: var(--primary);
    }
    
    .stat-label {
        color: #6b7280;
        margin-top: 4px;
    }
    
    ::-webkit-scrollbar {
        width: 8px;
    }
    
    ::-webkit-scrollbar-track {
        background: transparent;
    }
    
    ::-webkit-scrollbar-thumb {
        background: var(--primary);
        border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: var(--secondary);
    }
    
    @media (max-width: 500px) {
        .header h1 {
            font-size: 24px;
        }
        
        .sentence-text {
            font-size: 16px;
        }
        
        .main-content {
            padding: 20px 16px;
        }
        
        .footer {
            flex-direction: column;
        }
        
        .btn {
            width: 100%;
        }
    }
</style>
```

</head>
<body>
    <div class="app-container">
        <div class="header">
            <div class="header-content">
                <h1>德文語法卡片</h1>
                <div class="header-meta">
                    <div class="meta-item">
                        <span id="currentNum">1</span> / <span id="totalNum">5</span>
                    </div>
                    <div class="meta-item">
                        ✓ <span id="successRate">0%</span> 正確率
                    </div>
                </div>
            </div>
        </div>

```
    <div class="main-content">
        <div id="cardsContainer"></div>
    </div>
    
    <div class="footer">
        <button class="btn btn-secondary" onclick="previousCard()">← 上一張</button>
        <button class="btn btn-primary" onclick="nextCard()">下一張 →</button>
    </div>
</div>

<script>
    let cardsData = [];
    let currentCardIndex = 0;
    let userAnswers = {};
    
    // 從 JSON 加載數據
    function loadCards() {
        // 假設 JSON 文件在同一目錄
        fetch('flashcard_data.json')
            .then(response => response.json())
            .then(data => {
                cardsData = data.cards;
                document.getElementById('totalNum').textContent = cardsData.length;
                renderCard();
            })
            .catch(() => {
                // 如果無法加載 JSON，使用默認數據
                loadDefaultData();
            });
    }
    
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
        
        // 添加造句練習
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
        
        // 添加例句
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
        
        // 恢復用戶之前的輸入
        if (userAnswers[card.id]) {
            document.getElementById('userInput').value = userAnswers[card.id];
            updateCardStatus();
        }
    }
    
    function toggleKeyword(element) {
        element.classList.toggle('expanded');
    }
    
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
    
    function updateSuccessRate() {
        let filled = 0;
        for (const key in userAnswers) {
            if (userAnswers[key].trim().length > 10) filled++;
        }
        const rate = Math.round((filled / cardsData.length) * 100);
        document.getElementById('successRate').textContent = rate + '%';
    }
    
    function saveInput() {
        const card = cardsData[currentCardIndex];
        const input = document.getElementById('userInput');
        userAnswers[card.id] = input.value;
        updateCardStatus();
    }
    
    function nextCard() {
        if (currentCardIndex < cardsData.length - 1) {
            saveInput();
            currentCardIndex++;
            renderCard();
            document.querySelector('.main-content').scrollTop = 0;
        }
    }
    
    function previousCard() {
        if (currentCardIndex > 0) {
            saveInput();
            currentCardIndex--;
            renderCard();
            document.querySelector('.main-content').scrollTop = 0;
        }
    }
    
    // 監聽輸入框變化
    document.addEventListener('input', (e) => {
        if (e.target.id === 'userInput') {
            saveInput();
        }
    });
    
    // 初始化
    loadCards();
</script>
```

</body>
</html>
