// Assessment Logic

let currentQuestionIndex = 0;
let answers = [];
let questions = [];

// Load questions from localStorage
function loadQuestions() {
    questions = JSON.parse(localStorage.getItem('assessmentQuestions')) || [];
    if (questions.length === 0) {
        alert('No questions available. Please contact administrator.');
        window.location.href = 'student-dashboard.html';
    }
}

// Initialize assessment
function initAssessment() {
    loadQuestions();
    document.getElementById('totalQuestions').textContent = questions.length;
    showQuestion();
}

// Show current question
function showQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('questionText').textContent = question.text;
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = question.options.map((option, index) => `
        <div class="option" data-index="${index}">
            ${option.text}
        </div>
    `).join('');
    
    // Add click handlers to options
    const optionElements = document.querySelectorAll('.option');
    optionElements.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            optionElements.forEach(opt => opt.classList.remove('selected'));
            // Add selected class to clicked option
            option.classList.add('selected');
            // Enable next button
            document.getElementById('nextBtn').disabled = false;
        });
    });
    
    // Show/hide previous button
    const prevBtn = document.getElementById('prevBtn');
    if (currentQuestionIndex === 0) {
        prevBtn.style.visibility = 'hidden';
    } else {
        prevBtn.style.visibility = 'visible';
    }
    
    // Update next button text
    const nextBtn = document.getElementById('nextBtn');
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Submit';
    } else {
        nextBtn.textContent = 'Next →';
    }
    
    // Disable next button until answer is selected
    nextBtn.disabled = true;
    
    // Pre-select previous answer if exists
    if (answers[currentQuestionIndex] !== undefined) {
        const selectedIndex = answers[currentQuestionIndex].selectedIndex;
        optionElements[selectedIndex].classList.add('selected');
        nextBtn.disabled = false;
    }
}

// Save answer
function saveAnswer() {
    const selectedOption = document.querySelector('.option.selected');
    if (!selectedOption) return false;
    
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const question = questions[currentQuestionIndex];
    const selectedAnswer = question.options[selectedIndex];
    
    answers[currentQuestionIndex] = {
        questionId: question.id,
        category: question.category,
        selectedIndex: selectedIndex,
        points: selectedAnswer.points
    };
    
    return true;
}

// Calculate results
function calculateResults() {
    const categoryScores = {};
    
    answers.forEach(answer => {
        if (!categoryScores[answer.category]) {
            categoryScores[answer.category] = 0;
        }
        categoryScores[answer.category] += answer.points;
    });
    
    // Normalize scores to percentage
    const maxPointsPerCategory = {};
    questions.forEach(q => {
        if (!maxPointsPerCategory[q.category]) {
            maxPointsPerCategory[q.category] = 0;
        }
        maxPointsPerCategory[q.category] += 5; // Max points per question
    });
    
    const normalizedScores = {};
    Object.keys(categoryScores).forEach(category => {
        normalizedScores[category] = Math.round(
            (categoryScores[category] / maxPointsPerCategory[category]) * 100
        );
    });
    
    return normalizedScores;
}

// Next button handler
document.getElementById('nextBtn').addEventListener('click', () => {
    if (!saveAnswer()) return;
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        // Submit assessment
        const results = calculateResults();
        
        // Save results to localStorage
        const assessmentResults = JSON.parse(localStorage.getItem('assessmentResults')) || [];
        assessmentResults.push({
            date: new Date().toISOString(),
            scores: results,
            answers: answers
        });
        localStorage.setItem('assessmentResults', JSON.stringify(assessmentResults));
        
        // Redirect to results page
        window.location.href = 'result.html';
    }
});

// Previous button handler
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
});

// Initialize when page loads
initAssessment();