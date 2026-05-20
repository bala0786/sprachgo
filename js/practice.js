export function initPractice(fullData, intelligence) {
    let quizData = [];
    let currentQuestionIndex = 0;
    let score = 0;
    
    // UI Elements
    const setupEl = document.getElementById('practiceSetup');
    const arenaEl = document.getElementById('quizArena');
    const resultsEl = document.getElementById('quizResults');
    
    const quizLevelSel = document.getElementById('quizLevel');
    const quizTopicSel = document.getElementById('quizTopic');
    
    const questionTextEl = document.getElementById('quizQuestionText');
    const optionsEl = document.getElementById('quizOptions');
    const feedbackEl = document.getElementById('quizFeedback');
    const nextBtnContainer = document.getElementById('quizNextBtnContainer');
    const progressEl = document.getElementById('quizProgress');
    const progressBarEl = document.getElementById('quizProgressBar');
    const scoreEl = document.getElementById('quizScore');

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function generateQuiz() {
        const level = quizLevelSel.value;
        const topic = quizTopicSel.value;
        
        let pool = fullData.filter(w => w.level === level);
        
        // Ensure enough data
        if (pool.length < 10) {
            pool = pool.concat(fullData.filter(w => w.level !== level)).slice(0, 50);
        }
        
        shuffleArray(pool);
        
        // Take up to 10 questions
        const selection = pool.slice(0, 10);
        quizData = [];
        
        selection.forEach(item => {
            let question = {};
            if (topic === 'Vocabulary') {
                question = {
                    text: `What is the meaning of "<span class="notranslate" translate="no">${item.word_raw}</span>"?`,
                    answer: item.meanings[0],
                    wordId: item.id
                };
                
                // Generate wrong options
                const wrongOptions = pool
                    .filter(w => w.id !== item.id && w.meanings.length > 0)
                    .map(w => w.meanings[0])
                    .slice(0, 3);
                    
                question.options = [question.answer, ...wrongOptions];
                
            } else if (topic === 'Article') {
                if (item.pos === 'Noun' && item.article) {
                    question = {
                        text: `Which article belongs to "<span class="notranslate" translate="no">${item.word}</span>"?`,
                        answer: item.article,
                        options: ['der', 'die', 'das'],
                        wordId: item.id,
                        notranslateOptions: true
                    };
                }
            }
            
            if (question.text && question.options) {
                // Ensure 4 options by duplicating if needed (rare fallback)
                while(question.options.length < 4 && topic !== 'Article') {
                    question.options.push("Something else");
                }
                shuffleArray(question.options);
                quizData.push(question);
            }
        });
        
        // If not enough questions generated for topic, show alert
        if (quizData.length === 0) {
            alert(`Not enough matching data for ${level} - ${topic}`);
            return false;
        }
        
        return true;
    }

    function renderQuestion() {
        if (currentQuestionIndex >= quizData.length) {
            showResults();
            return;
        }
        
        const q = quizData[currentQuestionIndex];
        
        // Update UI
        questionTextEl.innerHTML = q.text;
        progressEl.innerText = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
        progressBarEl.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;
        scoreEl.innerText = `Score: ${score}`;
        
        optionsEl.innerHTML = '';
        feedbackEl.classList.add('d-none');
        nextBtnContainer.classList.add('d-none');
        
        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-outline-secondary btn-lg text-start px-4 rounded-pill';
            if (q.notranslateOptions) {
                btn.classList.add('notranslate');
                btn.setAttribute('translate', 'no');
            }
            btn.innerText = opt;
            btn.onclick = () => handleAnswer(opt, q.answer, btn);
            optionsEl.appendChild(btn);
        });
    }

    function handleAnswer(selected, correct, btnNode) {
        // Disable all buttons
        const buttons = optionsEl.querySelectorAll('button');
        buttons.forEach(b => {
            b.disabled = true;
            if (b.innerText === correct) {
                b.classList.remove('btn-outline-secondary');
                b.classList.add('btn-success', 'text-white');
            }
        });
        
        feedbackEl.classList.remove('d-none');
        
        if (selected === correct) {
            score++;
            scoreEl.innerText = `Score: ${score}`;
            btnNode.classList.add('btn-success', 'text-white');
            feedbackEl.className = 'alert alert-success mt-4';
            feedbackEl.innerHTML = '<i class="fa-solid fa-check-circle me-2"></i>Richtig! (Correct)';
            
            // Mark as learned in intelligence engine
            intelligence.markLearned(quizData[currentQuestionIndex].wordId);
        } else {
            btnNode.classList.remove('btn-outline-secondary');
            btnNode.classList.add('btn-danger', 'text-white');
            feedbackEl.className = 'alert alert-danger mt-4';
            feedbackEl.innerHTML = '<i class="fa-solid fa-xmark-circle me-2"></i>Falsch! (Incorrect)';
        }
        
        nextBtnContainer.classList.remove('d-none');
    }

    function showResults() {
        arenaEl.classList.add('d-none');
        resultsEl.classList.remove('d-none');
        
        document.getElementById('finalScore').innerText = score;
        document.getElementById('totalQuestions').innerText = quizData.length;
        
        // Save score
        intelligence.saveQuizScore(score, quizData.length, quizLevelSel.value);
    }

    return {
        startQuiz: () => {
            if (generateQuiz()) {
                currentQuestionIndex = 0;
                score = 0;
                setupEl.classList.add('d-none');
                arenaEl.classList.remove('d-none');
                renderQuestion();
            }
        },
        
        nextQuestion: () => {
            currentQuestionIndex++;
            renderQuestion();
        },
        
        resetQuiz: () => {
            resultsEl.classList.add('d-none');
            setupEl.classList.remove('d-none');
        }
    };
}
