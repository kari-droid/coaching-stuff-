document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('coaching-questionnaire');
    const submitBtn = document.getElementById('submit-btn');
    const results = document.getElementById('results');
    const restartBtn = document.getElementById('restart-btn');

    let currentAnswers = {};

    // Track form completion
    form.addEventListener('change', function(e) {
        if (e.target.type === 'radio') {
            currentAnswers[e.target.name] = e.target.value;
            checkFormCompletion();
        }
    });

    function checkFormCompletion() {
        const requiredQuestions = ['question1', 'question2', 'question3', 'question4', 'question5'];
        const allAnswered = requiredQuestions.every(q => currentAnswers[q]);

        submitBtn.disabled = !allAnswered;

        if (allAnswered) {
            submitBtn.style.background = 'var(--gradient-primary)';
        }
    }

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateAndShowResults();
    });

    function calculateAndShowResults() {
        // Calculate numerical score (questions 1-4, excluding question 5)
        let numericScore = 0;
        for (let i = 1; i <= 4; i++) {
            const value = parseInt(currentAnswers[`question${i}`]);
            numericScore += value;
        }

        // Get support preference
        const supportPreference = currentAnswers['question5'];

        // Display results
        displayResults(numericScore, supportPreference);
    }

    function displayResults(score, supportPreference) {
        form.style.display = 'none';
        results.classList.remove('hidden');

        // Display score
        document.getElementById('score-number').textContent = score;

        // Generate recommendation based on score and support preference
        const recommendation = generateRecommendation(score, supportPreference);
        document.getElementById('recommendation-content').innerHTML = recommendation;

        // Scroll to results
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function generateRecommendation(score, supportPreference) {
        let level, description, recommendations;

        // Determine coaching readiness level
        if (score <= 6) {
            level = "Strong Foundation";
            description = "You have a solid foundation in your career and leadership approach. You're managing well but could benefit from targeted growth strategies to reach the next level.";
            recommendations = [
                "Strategic career planning to accelerate growth",
                "Advanced leadership skill development",
                "Executive presence and influence building",
                "Networking and relationship building strategies"
            ];
        } else if (score <= 9) {
            level = "Growth Opportunity";
            description = "You're experiencing some challenges that are common for ambitious professionals. With the right support and strategies, you can overcome these obstacles and thrive.";
            recommendations = [
                "Leadership confidence building",
                "Stress management and resilience techniques",
                "Communication and people management skills",
                "Work-life integration strategies"
            ];
        } else {
            level = "High Coaching Value";
            description = "You're facing significant challenges that are impacting your effectiveness and well-being. Professional coaching could provide tremendous value in helping you navigate these obstacles.";
            recommendations = [
                "Comprehensive leadership development program",
                "Career clarity and direction setting",
                "Stress management and burnout prevention",
                "Team dynamics and people management training",
                "Personal productivity and time management systems"
            ];
        }

        // Customize based on support preference
        let focusArea = "";
        switch(supportPreference) {
            case 'career':
                focusArea = "We recommend starting with our <strong>Career Growth Program</strong> to clarify your direction and accelerate your professional development.";
                break;
            case 'leadership':
                focusArea = "Our <strong>Leadership Excellence Program</strong> would be ideal for developing your confidence and effectiveness as a leader.";
                break;
            case 'balance':
                focusArea = "Our <strong>Work-Life Integration Coaching</strong> can help you create sustainable success without sacrificing your personal well-being.";
                break;
            case 'all':
                focusArea = "Our <strong>Comprehensive Executive Coaching Program</strong> addresses all these areas in an integrated approach tailored to your specific needs.";
                break;
        }

        return `
            <div class="recommendation-card">
                <h3>${level}</h3>
                <p>${description}</p>

                <h4 style="color: var(--primary-navy); margin: 1.5rem 0 1rem 0;">Recommended Focus Areas:</h4>
                <ul class="recommendation-list">
                    ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
                </ul>

                <div style="background: var(--neutral-white); padding: 1.5rem; border-radius: 10px; margin-top: 1.5rem; border: 2px solid var(--primary-gold);">
                    <h4 style="color: var(--primary-navy); margin-bottom: 1rem;">Personalized Recommendation:</h4>
                    <p>${focusArea}</p>
                </div>
            </div>
        `;
    }

    // Handle restart
    restartBtn.addEventListener('click', function() {
        // Reset form
        form.reset();
        currentAnswers = {};

        // Hide results and show form
        results.classList.add('hidden');
        form.style.display = 'block';

        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.style.background = 'var(--text-light)';

        // Scroll back to form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Add hover effects to question cards
    const questionCards = document.querySelectorAll('.question-card');
    questionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 15px 35px var(--shadow-soft)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px var(--shadow-soft)';
        });
    });

    // Handle CTA button click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('cta-button')) {
            // Add animation
            e.target.style.transform = 'scale(0.95)';
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
            }, 150);

            // Show modal or redirect (placeholder)
            showConsultationModal();
        }
    });

    function showConsultationModal() {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        `;

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        `;

        modalContent.innerHTML = `
            <h3 style="color: var(--primary-navy); margin-bottom: 1rem; font-family: 'Playfair Display', serif;">Ready to Get Started?</h3>
            <p style="margin-bottom: 2rem; color: var(--text-medium); line-height: 1.6;">
                Thank you for completing the assessment! In a real implementation, this would connect you
                directly with dB Coaching Group to schedule your complimentary consultation and begin your
                leadership development journey.
            </p>
            <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--neutral-light); border-radius: 10px;">
                <p style="color: var(--primary-navy); font-weight: 600;">Next Steps:</p>
                <p style="margin: 0.5rem 0; color: var(--text-medium);">• Schedule your free 30-minute consultation</p>
                <p style="margin: 0.5rem 0; color: var(--text-medium);">• Discuss your specific goals and challenges</p>
                <p style="margin: 0.5rem 0; color: var(--text-medium);">• Explore how dB Coaching can support your growth</p>
            </div>
            <button style="background: var(--gradient-primary); color: white; border: none; padding: 1rem 2rem; border-radius: 50px; font-weight: 600; cursor: pointer;" onclick="this.closest('.modal-overlay').remove()">
                Got it!
            </button>
            <br><br>
            <small style="color: var(--text-light);">This is a demo assessment. Contact dB Coaching Group directly to get started.</small>
        `;

        modalOverlay.className = 'modal-overlay';
        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);

        // Close modal when clicking overlay
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                modalOverlay.remove();
            }
        });
    }

    // Smooth scrolling for any anchor links
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});