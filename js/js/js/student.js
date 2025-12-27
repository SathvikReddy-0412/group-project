// Student Dashboard Logic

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
const currentUser = checkAuth('student');
if (currentUser) {
    document.getElementById('studentName').textContent = currentUser.username;
}

// View Results Button
const viewResultsBtn = document.getElementById('viewResultsBtn');
const viewResultsNav = document.getElementById('viewResultsNav');

function checkForResults() {
    const results = JSON.parse(localStorage.getItem('assessmentResults')) || [];
    const hasResults = results.length > 0;
    
    if (!hasResults) {
        viewResultsBtn.disabled = true;
        viewResultsBtn.textContent = 'No Results Yet';
    } else {
        viewResultsBtn.disabled = false;
        viewResultsBtn.addEventListener('click', () => {
            window.location.href = 'result.html';
        });
        
        viewResultsNav.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'result.html';
        });
    }
}

checkForResults();

// Explore Careers Button and Modal
const exploreCareersBtn = document.getElementById('exploreCareersBtn');
const careerModal = document.getElementById('careerModal');
const closeModal = document.querySelector('.close-modal');

exploreCareersBtn.addEventListener('click', () => {
    displayCareers();
    careerModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    careerModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === careerModal) {
        careerModal.style.display = 'none';
    }
});

function displayCareers() {
    const careers = JSON.parse(localStorage.getItem('careers')) || [];
    const careerList = document.getElementById('careerList');
    
    if (careers.length === 0) {
        careerList.innerHTML = '<p>No careers available.</p>';
        return;
    }
    
    careerList.innerHTML = careers.map(career => `
        <div class="recommendation-card">
            <h3>${career.title}</h3>
            <p>${career.description}</p>
            <div class="recommendation-details">
                <div class="detail-item">
                    <span class="detail-label">Skills Required</span>
                    <span class="detail-value">${career.requiredSkills.join(', ')}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Salary Range</span>
                    <span class="detail-value">${career.salaryRange}</span>
                </div>
            </div>
        </div>
    `).join('');
}