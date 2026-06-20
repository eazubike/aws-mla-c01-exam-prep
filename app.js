(function() {
    'use strict';

    const STATE_KEY = 'mla-c01-progress';
    const DARK_KEY = 'mla-c01-dark';
    let currentDomain = 'all';
    let currentMode = 'practice';
    let currentQIndex = null;
    let progress = loadProgress();
    let examState = null;
    let examTimer = null;

    // DOM
    const questionsContainer = document.getElementById('questions-container');
    const progressBar = document.getElementById('progress-bar');
    const correctTotal = document.getElementById('correct-total');
    const attemptedTotal = document.getElementById('attempted-total');
    const progressPercentage = document.getElementById('progress-percentage');
    const modalOverlay = document.getElementById('modal-overlay');
    const examOverlay = document.getElementById('exam-overlay');
    const resultsOverlay = document.getElementById('results-overlay');

    function init() {
        renderQuestions();
        updateProgress();
        setupListeners();
        loadDarkMode();
    }

    // === PERSISTENCE ===
    function loadProgress() {
        try { return JSON.parse(localStorage.getItem(STATE_KEY)) || {}; } catch(e) { return {}; }
    }
    function saveProgress() { localStorage.setItem(STATE_KEY, JSON.stringify(progress)); }

    function updateProgress() {
        const attempted = Object.keys(progress).length;
        const correct = Object.values(progress).filter(p => p.correct).length;
        const pct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
        correctTotal.textContent = correct;
        attemptedTotal.textContent = attempted;
        progressBar.style.width = pct + '%';
        progressPercentage.textContent = pct + '% mastery';
    }

    // === RENDER QUESTION LIST ===
    function renderQuestions() {
        const filtered = QUESTIONS.filter(q => currentDomain === 'all' || q.domain === currentDomain);
        questionsContainer.innerHTML = '';

        filtered.forEach((q, idx) => {
            const state = progress[q.id];
            let statusClass = '';
            if (state) statusClass = state.correct ? 'correct' : 'incorrect';

            const card = document.createElement('div');
            card.className = 'question-card ' + statusClass;
            card.innerHTML = `
                <div class="q-number">Q${q.id}</div>
                <div class="q-info">
                    <div class="q-title">${q.question.substring(0, 100)}${q.question.length > 100 ? '...' : ''}</div>
                    <div class="q-meta">
                        <span class="badge badge-domain">${q.domainLabel}</span>
                        <span class="badge badge-diff-${q.difficulty}">${q.difficulty === 'F' ? 'Foundation' : q.difficulty === 'I' ? 'Intermediate' : 'Advanced'}</span>
                    </div>
                </div>
                <div class="q-status"></div>
            `;
            card.addEventListener('click', () => openQuestion(q.id));
            questionsContainer.appendChild(card);
        });
    }

    // === OPEN QUESTION (Practice Mode) ===
    function openQuestion(qId) {
        currentQIndex = QUESTIONS.findIndex(q => q.id === qId);
        const q = QUESTIONS[currentQIndex];
        if (!q) return;

        document.getElementById('modal-domain-badge').textContent = q.domainLabel;
        const diffBadge = document.getElementById('modal-diff-badge');
        diffBadge.textContent = q.difficulty === 'F' ? 'Foundation' : q.difficulty === 'I' ? 'Intermediate' : 'Advanced';
        diffBadge.className = 'modal-diff-badge ' + q.difficulty;
        document.getElementById('modal-counter').textContent = `Q${q.id} of ${QUESTIONS.length}`;
        document.getElementById('modal-question').textContent = q.question;

        const optionsEl = document.getElementById('modal-options');
        optionsEl.innerHTML = '';
        const explanationBox = document.getElementById('explanation-box');
        explanationBox.className = 'explanation-box';
        explanationBox.innerHTML = '';

        const state = progress[q.id];
        const letters = ['A', 'B', 'C', 'D'];

        q.options.forEach((opt, i) => {
            const div = document.createElement('div');
            div.className = 'option-item';
            if (state) div.classList.add('disabled');
            if (state && state.selected === i) {
                div.classList.add(state.correct ? 'correct-answer' : 'wrong-answer');
            }
            if (state && !state.correct && i === q.correctIndex) {
                div.classList.add('correct-answer');
            }
            div.innerHTML = `<span class="opt-letter">${letters[i]}</span><span class="opt-text">${opt}</span>`;

            if (!state) {
                div.addEventListener('click', () => answerQuestion(q, i));
            }
            optionsEl.appendChild(div);
        });

        if (state) showExplanation(q, state.selected);

        document.getElementById('modal-prev').disabled = currentQIndex <= 0;
        document.getElementById('modal-next').disabled = currentQIndex >= QUESTIONS.length - 1;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function answerQuestion(q, selectedIdx) {
        const correct = selectedIdx === q.correctIndex;
        progress[q.id] = { correct, selected: selectedIdx, answeredAt: new Date().toISOString() };
        saveProgress();
        updateProgress();

        // Update UI
        const options = document.querySelectorAll('#modal-options .option-item');
        options.forEach((opt, i) => {
            opt.classList.add('disabled');
            if (i === selectedIdx && !correct) opt.classList.add('wrong-answer');
            if (i === q.correctIndex) opt.classList.add('correct-answer');
        });

        showExplanation(q, selectedIdx);
        renderQuestions();
    }

    function showExplanation(q, selectedIdx) {
        const box = document.getElementById('explanation-box');
        const correct = selectedIdx === q.correctIndex;
        box.className = 'explanation-box visible ' + (correct ? 'correct-exp' : 'incorrect-exp');
        box.innerHTML = `
            <h4 class="${correct ? 'correct-title' : 'incorrect-title'}">${correct ? '✓ Correct!' : '✗ Incorrect'}</h4>
            <p>${q.explanation}</p>
        `;
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // === EXAM MODE ===
    function startExam() {
        const allQs = QUESTIONS.filter(q => currentDomain === 'all' || q.domain === currentDomain);
        const shuffled = [...allQs].sort(() => Math.random() - 0.5);
        const examQs = shuffled.slice(0, 65);

        examState = { questions: examQs, answers: new Array(65).fill(null), currentIdx: 0, flagged: new Set() };
        renderExamQuestion();
        examOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        let timeLeft = 170 * 60;
        document.getElementById('exam-timer').textContent = '170:00';
        examTimer = setInterval(() => {
            timeLeft--;
            const m = Math.floor(timeLeft / 60);
            const s = timeLeft % 60;
            document.getElementById('exam-timer').textContent = `${m}:${s.toString().padStart(2,'0')}`;
            if (timeLeft <= 0) { clearInterval(examTimer); submitExam(); }
        }, 1000);
    }

    function renderExamQuestion() {
        if (!examState) return;
        const q = examState.questions[examState.currentIdx];
        const idx = examState.currentIdx;

        document.getElementById('exam-counter').textContent = `${idx + 1} / ${examState.questions.length}`;
        document.getElementById('exam-progress-fill').style.width = ((idx + 1) / examState.questions.length * 100) + '%';
        document.getElementById('exam-question').textContent = q.question;

        const optionsEl = document.getElementById('exam-options');
        optionsEl.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];

        q.options.forEach((opt, i) => {
            const div = document.createElement('div');
            div.className = 'option-item' + (examState.answers[idx] === i ? ' selected' : '');
            div.innerHTML = `<span class="opt-letter">${letters[i]}</span><span class="opt-text">${opt}</span>`;
            div.addEventListener('click', () => {
                examState.answers[idx] = i;
                renderExamQuestion();
            });
            optionsEl.appendChild(div);
        });

        document.getElementById('exam-prev').disabled = idx === 0;
        const isLast = idx === examState.questions.length - 1;
        document.getElementById('exam-next').style.display = isLast ? 'none' : '';
        document.getElementById('exam-submit').style.display = isLast ? '' : 'none';
    }

    function submitExam() {
        if (examTimer) clearInterval(examTimer);
        let correct = 0;
        examState.questions.forEach((q, i) => {
            if (examState.answers[i] === q.correctIndex) correct++;
        });
        const pct = Math.round((correct / examState.questions.length) * 100);
        const pass = pct >= 72;

        examOverlay.classList.remove('active');
        resultsOverlay.classList.add('active');

        document.getElementById('results-body').innerHTML = `
            <h2 style="margin-bottom:0.5rem;">${pass ? '🎉 Passed!' : '📚 Keep Studying'}</h2>
            <div class="results-score ${pass ? 'pass' : 'fail'}">${pct}%</div>
            <p style="color:var(--text-secondary);margin-bottom:1.5rem;">Passing score: 72% (720/1000)</p>
            <div class="results-grid">
                <div class="rg-item"><span class="rg-value" style="color:var(--success-green)">${correct}</span><span class="rg-label">Correct</span></div>
                <div class="rg-item"><span class="rg-value" style="color:var(--error-red)">${examState.questions.length - correct}</span><span class="rg-label">Incorrect</span></div>
            </div>
            <button class="btn btn-submit" onclick="document.getElementById('results-overlay').classList.remove('active');document.body.style.overflow='';">Close</button>
        `;
    }

    // === DARK MODE ===
    function loadDarkMode() { if (localStorage.getItem(DARK_KEY) === 'true') document.body.classList.add('dark-mode'); }
    function toggleDark() { document.body.classList.toggle('dark-mode'); localStorage.setItem(DARK_KEY, document.body.classList.contains('dark-mode')); }

    // === LISTENERS ===
    function setupListeners() {
        document.querySelectorAll('.domain-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentDomain = tab.dataset.domain;
                renderQuestions();
            });
        });

        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentMode = btn.dataset.mode;
                if (currentMode === 'exam') startExam();
            });
        });

        document.getElementById('modal-close').addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

        document.getElementById('modal-prev').addEventListener('click', () => {
            if (currentQIndex > 0) { currentQIndex--; openQuestion(QUESTIONS[currentQIndex].id); }
        });
        document.getElementById('modal-next').addEventListener('click', () => {
            if (currentQIndex < QUESTIONS.length - 1) { currentQIndex++; openQuestion(QUESTIONS[currentQIndex].id); }
        });

        document.getElementById('exam-close').addEventListener('click', () => { if (examTimer) clearInterval(examTimer); examOverlay.classList.remove('active'); document.body.style.overflow = ''; });
        document.getElementById('exam-prev').addEventListener('click', () => { if (examState.currentIdx > 0) { examState.currentIdx--; renderExamQuestion(); } });
        document.getElementById('exam-next').addEventListener('click', () => { if (examState.currentIdx < examState.questions.length - 1) { examState.currentIdx++; renderExamQuestion(); } });
        document.getElementById('exam-submit').addEventListener('click', submitExam);
        document.getElementById('exam-flag').addEventListener('click', () => { examState.flagged.has(examState.currentIdx) ? examState.flagged.delete(examState.currentIdx) : examState.flagged.add(examState.currentIdx); });

        document.getElementById('results-close').addEventListener('click', () => { resultsOverlay.classList.remove('active'); document.body.style.overflow = ''; });
        document.getElementById('dark-mode-btn').addEventListener('click', toggleDark);

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') { closeModal(); examOverlay.classList.remove('active'); resultsOverlay.classList.remove('active'); document.body.style.overflow = ''; }
            if (modalOverlay.classList.contains('active')) {
                if (e.key === 'ArrowLeft') document.getElementById('modal-prev').click();
                if (e.key === 'ArrowRight') document.getElementById('modal-next').click();
            }
        });
    }

    init();
})();
