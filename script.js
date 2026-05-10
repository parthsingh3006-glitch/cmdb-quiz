// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Determine target directory depending on where JS was loaded from. Wait, I shouldn't hardcode paths.
    const elements = {
        appHeader: document.getElementById('app-header'),
        welcomeArea: document.getElementById('welcome-area'),
        startBtn: document.getElementById('start-btn'),
        questionText: document.getElementById('question-text'),
        optionsContainer: document.getElementById('options-container'),
        currentQNum: document.getElementById('current-q'),
        totalQNum: document.getElementById('total-q'),
        progressBar: document.getElementById('progress-bar'),
        checkBtn: document.getElementById('check-btn'),
        nextBtn: document.getElementById('next-btn'),
        feedbackPanel: document.getElementById('feedback-panel'),
        feedbackIcon: document.getElementById('feedback-icon'),
        feedbackTitle: document.getElementById('feedback-title'),
        feedbackExplanation: document.getElementById('feedback-explanation'),
        quizArea: document.getElementById('quiz-area'),
        resultsArea: document.getElementById('results-area'),
        finalScore: document.getElementById('final-score'),
        correctCount: document.getElementById('correct-count'),
        totalCount: document.getElementById('total-count'),
        restartBtn: document.getElementById('restart-btn')
    };

    // State
    let state = {
        questions: (typeof quizData !== 'undefined') ? quizData : [],
        currentIndex: 0,
        score: 0,
        selectedOptions: new Set(),
        isEvaluated: false
    };

    // Initialize
    function init() {
        if (state.questions.length === 0) {
            elements.questionText.textContent = "Error loading questions. Check JSON data.";
            return;
        }
        elements.totalQNum.textContent = state.questions.length;
    }

    // Load a question
    function loadQuestion() {
        const q = state.questions[state.currentIndex];
        
        // Reset state
        state.selectedOptions.clear();
        state.isEvaluated = false;
        
        // Update UI
        elements.currentQNum.textContent = state.currentIndex + 1;
        
        const progressPercent = (state.currentIndex / state.questions.length) * 100;
        elements.progressBar.style.width = `${progressPercent}%`;
        
        elements.questionText.textContent = q.text;
        elements.optionsContainer.innerHTML = '';
        
        // Hide feedback and buttons
        elements.feedbackPanel.classList.add('hidden');
        elements.feedbackPanel.className = 'feedback-panel hidden'; // reset classes
        elements.nextBtn.classList.add('hidden');
        elements.checkBtn.classList.remove('hidden');
        elements.checkBtn.disabled = true;

        if (q.options && q.options.length > 0) {
            q.options.forEach((optText, i) => {
                const optDiv = document.createElement('div');
                optDiv.className = 'option';
                optDiv.dataset.index = i;
                optDiv.dataset.text = optText;
                
                const checkbox = document.createElement('div');
                checkbox.className = 'option-checkbox';
                if (q.type === 'single') {
                    // For single choice, make checkbox round
                    checkbox.style.borderRadius = '50%';
                }
                
                const textSpan = document.createElement('span');
                textSpan.textContent = optText;
                
                optDiv.appendChild(checkbox);
                optDiv.appendChild(textSpan);
                
                optDiv.addEventListener('click', () => handleOptionClick(optDiv, q));
                
                elements.optionsContainer.appendChild(optDiv);
            });
        } else {
            // No options, prob raw text question or just info
            // Show "Reveal Answer" instead
            elements.checkBtn.textContent = 'Reveal Answer';
            elements.checkBtn.disabled = false;
        }

        // small animation
        elements.questionText.animate([
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 400, easing: 'ease-out' });
        
        const opts = elements.optionsContainer.children;
        for(let i=0; i<opts.length; i++) {
            opts[i].animate([
                { opacity: 0, transform: 'translateY(10px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 400, delay: i * 50, easing: 'ease-out', fill: 'both' });
        }
    }

    function handleOptionClick(optDiv, q) {
        if (state.isEvaluated) return;
        
        const idx = parseInt(optDiv.dataset.index);
        
        if (q.type === 'single') {
            // Clear others
            Array.from(elements.optionsContainer.children).forEach(c => c.classList.remove('selected'));
            state.selectedOptions.clear();
            
            optDiv.classList.add('selected');
            state.selectedOptions.add(idx);
            elements.checkBtn.disabled = false;
        } else {
            // Multiple
            if (state.selectedOptions.has(idx)) {
                state.selectedOptions.delete(idx);
                optDiv.classList.remove('selected');
            } else {
                state.selectedOptions.add(idx);
                optDiv.classList.add('selected');
            }
            elements.checkBtn.disabled = state.selectedOptions.size === 0;
        }
    }

    function evaluateAnswer() {
        if (state.isEvaluated) return;
        state.isEvaluated = true;
        
        const q = state.questions[state.currentIndex];
        
        // Hide check, show next
        elements.checkBtn.classList.add('hidden');
        elements.nextBtn.classList.remove('hidden');
        
        // If there are no options, it's just a info/reveal question
        if (!q.options || q.options.length === 0) {
            showFeedback('info', 'Information', `Answer/Info: ${q.correct || 'N/A'}`);
            // Don't score these directly, just skip count or give free point
            return;
        }
        
        // Simple heuristic evaluate: 
        // We'll just check if selected options strings are partially present in the correct string
        // Or if we can parse the letters. The provided 'correct' string has things like "A. foo \n B. bar"
        const correctStr = q.correct.toLowerCase();
        
        let isFullyCorrect = false;
        let anyWrong = false;
        let correctOptionsCount = 0;
        
        const optionsNodes = Array.from(elements.optionsContainer.children);
        
        // If the correct string contains the option letter, it's likely correct
        // Example correct string: " A. Use a scheduled data import"
        optionsNodes.forEach((node, i) => {
            const optText = node.dataset.text.toLowerCase();
            // Check if the optText belongs to correct answer
            // A strong heuristic: Does the correct string contain this exact option string
            // or the first 5 chars if it's long, or option "A." 
            const letterMatch = optText.match(/^([a-e])\./i);
            const isOptInCorrect = correctStr.includes(optText.trim()) || 
                                   (letterMatch && correctStr.includes(letterMatch[1].toLowerCase() + "."));
            
            const isSelected = state.selectedOptions.has(i);
            
            if (isOptInCorrect) {
                correctOptionsCount++;
                if (isSelected) {
                    node.classList.add('correct'); // They guessed right
                } else {
                    node.style.border = '2px dashed var(--success)'; // Missed correct answer
                }
            } else {
                if (isSelected) {
                    node.classList.add('incorrect'); // They guessed wrong
                    anyWrong = true;
                }
            }
        });
        
        // Evaluator
        // If selected matches exactly the correct ones
        let selectedCount = state.selectedOptions.size;
        
        if (q.type === 'single') {
            isFullyCorrect = !anyWrong && selectedCount === 1 && correctOptionsCount > 0; 
        } else {
            isFullyCorrect = !anyWrong && selectedCount === correctOptionsCount;
        }

        // Just trust heuristic. If correctOptionsCount is 0, heuristic failed, string match
        if (correctOptionsCount === 0) {
             showFeedback('info', 'Check your answer!', `The correct answer is: \n${q.correct}`);
             // Assume they read it.
        } else {
            if (isFullyCorrect) {
                state.score++;
                showFeedback('success', 'Correct!', q.correct ? `Details:\n${q.correct}` : '');
            } else {
                showFeedback('error', 'Incorrect', `The correct answer was:\n${q.correct}`);
            }
        }
    }
    
    function showFeedback(type, title, text) {
        elements.feedbackPanel.className = `feedback-panel ${type}`;
        
        switch(type) {
            case 'success':
                elements.feedbackIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
                break;
            case 'error':
                elements.feedbackIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
                break;
            case 'info':
                elements.feedbackIcon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
                break;
        }
        
        elements.feedbackTitle.textContent = title;
        elements.feedbackExplanation.textContent = text;
    }

    function nextQuestion() {
        state.currentIndex++;
        if (state.currentIndex >= state.questions.length) {
            showResults();
        } else {
            loadQuestion();
        }
    }
    
    function showResults() {
        elements.quizArea.classList.add('hidden');
        elements.progressBar.style.width = '100%';
        
        const percentage = Math.round((state.score / state.questions.length) * 100);
        
        elements.finalScore.textContent = `${percentage}%`;
        elements.correctCount.textContent = state.score;
        elements.totalCount.textContent = state.questions.length;
        
        elements.resultsArea.classList.remove('hidden');
        
        const circle = document.querySelector('.score-circle');
        circle.style.background = `conic-gradient(var(--primary) ${percentage}%, rgba(255,255,255,0.1) ${percentage}%)`;
    }
    
    function restart() {
        state.currentIndex = 0;
        state.score = 0;
        
        elements.resultsArea.classList.add('hidden');
        elements.quizArea.classList.remove('hidden');
        
        loadQuestion();
    }

    // Event Listeners
    if (elements.startBtn) {
        elements.startBtn.addEventListener('click', () => {
            elements.welcomeArea.classList.add('hidden');
            if (elements.appHeader) elements.appHeader.classList.remove('hidden');
            elements.quizArea.classList.remove('hidden');
            loadQuestion();
        });
    }
    elements.checkBtn.addEventListener('click', evaluateAnswer);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.restartBtn.addEventListener('click', restart);

    // Run
    init();
});
