// Admin Dashboard Logic

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// Check authentication
checkAuth('admin');

// Load statistics
function loadStats() {
    const questions = JSON.parse(localStorage.getItem('assessmentQuestions')) || [];
    const careers = JSON.parse(localStorage.getItem('careers')) || [];
    const assessments = JSON.parse(localStorage.getItem('assessmentResults')) || [];
    
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('totalCareers').textContent = careers.length;
    document.getElementById('totalAssessments').textContent = assessments.length;
}

// Section navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    if (sectionName === 'overview') {
        document.getElementById('overviewSection').style.display = 'block';
        document.querySelector('.nav-item[href="admin-dashboard.html"]').classList.add('active');
    } else if (sectionName === 'questions') {
        document.getElementById('questionsSection').style.display = 'block';
        document.querySelector('.nav-item[data-section="questions"]').classList.add('active');
        loadQuestions();
    } else if (sectionName === 'careers') {
        document.getElementById('careersSection').style.display = 'block';
        document.querySelector('.nav-item[data-section="careers"]').classList.add('active');
        loadCareers();
    }
}

// Navigation handlers
document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        showSection(section);
    });
});

// Question Management
const addQuestionBtn = document.getElementById('addQuestionBtn');
const addQuestionForm = document.getElementById('addQuestionForm');
const cancelQuestionBtn = document.getElementById('cancelQuestionBtn');
const questionForm = document.getElementById('questionForm');

addQuestionBtn.addEventListener('click', () => {
    addQuestionForm.style.display = 'block';
});

cancelQuestionBtn.addEventListener('click', () => {
    addQuestionForm.style.display = 'none';
    questionForm.reset();
});

questionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const questionText = document.getElementById('questionText').value;
    const questionCategory = document.getElementById('questionCategory').value;
    const optionInputs = document.querySelectorAll('.option-input');
    
    const options = Array.from(optionInputs).map((input, index) => ({
        text: input.value,
        points: 5 - index // Decreasing points
    }));
    
    const questions = JSON.parse(localStorage.getItem('assessmentQuestions')) || [];
    const newQuestion = {
        id: questions.length + 1,
        text: questionText,
        category: questionCategory,
        options: options
    };
    
    questions.push(newQuestion);
    localStorage.setItem('assessmentQuestions', JSON.stringify(questions));
    
    showToast('Question added successfully!', 'success');
    questionForm.reset();
    addQuestionForm.style.display = 'none';
    loadQuestions();
    loadStats();
});

function loadQuestions() {
    const questions = JSON.parse(localStorage.getItem('assessmentQuestions')) || [];
    const questionsList = document.getElementById('questionsList');
    
    questionsList.innerHTML = questions.map(question => `
        <div class="item-card">
            <div class="item-content">
                <div class="item-title">${question.text}</div>
                <span class="item-category">${question.category}</span>
                <ul class="item-options">
                    ${question.options.map(opt => `<li>${opt.text} (${opt.points} points)</li>`).join('')}
                </ul>
            </div>
            <div class="item-actions">
                <button class="btn btn-danger" onclick="deleteQuestion(${question.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteQuestion(id) {
    if (!confirm('Are you sure you want to delete this question?')) return;
    
    let questions = JSON.parse(localStorage.getItem('assessmentQuestions')) || [];
    questions = questions.filter(q => q.id !== id);
    localStorage.setItem('assessmentQuestions', JSON.stringify(questions));
    
    showToast('Question deleted successfully!', 'success');
    loadQuestions();
    loadStats();
}

// Career Management
const addCareerBtn = document.getElementById('addCareerBtn');
const addCareerForm = document.getElementById('addCareerForm');
const cancelCareerBtn = document.getElementById('cancelCareerBtn');
const careerForm = document.getElementById('careerForm');

addCareerBtn.addEventListener('click', () => {
    addCareerForm.style.display = 'block';
});

cancelCareerBtn.addEventListener('click', () => {
    addCareerForm.style.display = 'none';
    careerForm.reset();
});

careerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const careerTitle = document.getElementById('careerTitle').value;
    const careerDescription = document.getElementById('careerDescription').value;
    const careerCategories = document.getElementById('careerCategories').value.split(',').map(c => c.trim());
    const careerSalary = document.getElementById('careerSalary').value;
    
    const careers = JSON.parse(localStorage.getItem('careers')) || [];
    const newCareer = {
        id: careers.length + 1,
        title: careerTitle,
        description: careerDescription,
        categories: careerCategories,
        requiredSkills: careerCategories,
        salaryRange: careerSalary,
        education: 'Varies'
    };
    
    careers.push(newCareer);
    localStorage.setItem('careers', JSON.stringify(careers));
    
    showToast('Career added successfully!', 'success');
    careerForm.reset();
    addCareerForm.style.display = 'none';
    loadCareers();
    loadStats();
});

function loadCareers() {
    const careers = JSON.parse(localStorage.getItem('careers')) || [];
    const careersList = document.getElementById('careersList');
    
    careersList.innerHTML = careers.map(career => `
        <div class="item-card">
            <div class="item-content">
                <div class="item-title">${career.title}</div>
                <p>${career.description}</p>
                <p><strong>Categories:</strong> ${career.categories.join(', ')}</p>
                <p><strong>Salary:</strong> ${career.salaryRange}</p>
            </div>
            <div class="item-actions">
                <button class="btn btn-danger" onclick="deleteCareer(${career.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteCareer(id) {
    if (!confirm('Are you sure you want to delete this career?')) return;
    
    let careers = JSON.parse(localStorage.getItem('careers')) || [];
    careers = careers.filter(c => c.id !== id);
    localStorage.setItem('careers', JSON.stringify(careers));
    
    showToast('Career deleted successfully!', 'success');
    loadCareers();
    loadStats();
}

// Make functions global
window.showSection = showSection;
window.deleteQuestion = deleteQuestion;
window.deleteCareer = deleteCareer;

// Initialize
loadStats();