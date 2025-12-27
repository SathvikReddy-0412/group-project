// Result Page Logic

// Get latest assessment results
function getLatestResults() {
    const results = JSON.parse(localStorage.getItem('assessmentResults')) || [];
    if (results.length === 0) {
        alert('No assessment results found!');
        window.location.href = 'student-dashboard.html';
        return null;
    }
    return results[results.length - 1];
}

// Display score breakdown
function displayScoreBreakdown(scores) {
    const scoreBreakdown = document.getElementById('scoreBreakdown');
    
    scoreBreakdown.innerHTML = Object.entries(scores).map(([category, score]) => `
        <div class="score-item">
            <div class="score-category">${category}</div>
            <div class="score-value">${score}%</div>
            <div class="score-bar">
                <div class="score-bar-fill" style="width: ${score}%"></div>
            </div>
        </div>
    `).join('');
}

// Get career recommendations based on scores
function getCareerRecommendations(scores) {
    const careers = JSON.parse(localStorage.getItem('careers')) || [];
    
    // Calculate match score for each career
    const careerMatches = careers.map(career => {
        let matchScore = 0;
        let matchCount = 0;
        
        career.categories.forEach(category => {
            if (scores[category]) {
                matchScore += scores[category];
                matchCount++;
            }
        });
        
        // Average match percentage
        const avgMatch = matchCount > 0 ? Math.round(matchScore / matchCount) : 0;
        
        return {
            ...career,
            matchPercentage: avgMatch
        };
    });
    
    // Sort by match percentage and return top 3
    return careerMatches
        .sort((a, b) => b.matchPercentage - a.matchPercentage)
        .slice(0, 3);
}

// Display career recommendations
function displayRecommendations(recommendations) {
    const recommendationsList = document.getElementById('recommendationsList');
    
    if (recommendations.length === 0) {
        recommendationsList.innerHTML = '<p>No recommendations available.</p>';
        return;
    }
    
    recommendationsList.innerHTML = recommendations.map((career, index) => `
        <div class="recommendation-card">
            <div>
                <span class="recommendation-rank">${index + 1}</span>
                <span class="recommendation-title">${career.title}</span>
                <span class="recommendation-match"> - ${career.matchPercentage}% Match</span>
            </div>
            <p class="recommendation-description">${career.description}</p>
            <div class="recommendation-details">
                <div class="detail-item">
                    <span class="detail-label">Required Skills</span>
                    <span class="detail-value">${career.requiredSkills.join(', ')}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Salary Range</span>
                    <span class="detail-value">${career.salaryRange}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Education</span>
                    <span class="detail-value">${career.education}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize results page
function initResults() {
    const latestResults = getLatestResults();
    if (!latestResults) return;
    
    displayScoreBreakdown(latestResults.scores);
    
    const recommendations = getCareerRecommendations(latestResults.scores);
    displayRecommendations(recommendations);
}

// Run on page load
initResults();