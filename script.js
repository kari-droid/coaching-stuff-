const questions = [
    {
        id: 1,
        text: "How clear are you about your personal and professional goals?",
        options: [
            { text: "Very clear - I have specific, written goals", value: 1 },
            { text: "Somewhat clear - I have general ideas", value: 5 },
            { text: "Unclear - I'm not sure what I want", value: 10 }
        ]
    },
    {
        id: 2,
        text: "How often do you struggle with time management and productivity?",
        options: [
            { text: "Rarely - I manage my time very well", value: 2 },
            { text: "Sometimes - I have occasional challenges", value: 6 },
            { text: "Frequently - I often feel overwhelmed", value: 10 }
        ]
    },
    {
        id: 3,
        text: "How satisfied are you with your work-life balance?",
        options: [
            { text: "Very satisfied - I have great balance", value: 1 },
            { text: "Somewhat satisfied - could be better", value: 5 },
            { text: "Not satisfied - I struggle with balance", value: 10 }
        ]
    },
    {
        id: 4,
        text: "How confident are you when making important decisions?",
        options: [
            { text: "Very confident - I trust my judgment", value: 2 },
            { text: "Moderately confident - I sometimes doubt myself", value: 6 },
            { text: "Not confident - I often second-guess decisions", value: 10 }
        ]
    },
    {
        id: 5,
        text: "How motivated are you to work on personal development?",
        options: [
            { text: "Highly motivated - I actively seek growth", value: 2 },
            { text: "Somewhat motivated - I think about it sometimes", value: 5 },
            { text: "Not very motivated - I rarely focus on it", value: 9 }
        ]
    },
    {
        id: 6,
        text: "How well do you follow through on commitments to yourself?",
        options: [
            { text: "Very well - I keep my promises to myself", value: 1 },
            { text: "Sometimes - I follow through about half the time", value: 6 },
            { text: "Poorly - I often break commitments to myself", value: 10 }
        ]
    },
    {
        id: 7,
        text: "How do you handle stress and pressure?",
        options: [
            { text: "Very well - I have effective coping strategies", value: 2 },
            { text: "Moderately well - I manage but could improve", value: 6 },
            { text: "Poorly - stress significantly affects me", value: 10 }
        ]
    },
    {
        id: 8,
        text: "How satisfied are you with your career progress?",
        options: [
            { text: "Very satisfied - I'm on track with my goals", value: 1 },
            { text: "Somewhat satisfied - making some progress", value: 5 },
            { text: "Not satisfied - I feel stuck or behind", value: 10 }
        ]
    },
    {
        id: 9,
        text: "How open are you to learning new skills and approaches?",
        options: [
            { text: "Very open - I actively seek new learning", value: 1 },
            { text: "Somewhat open - I learn when necessary", value: 4 },
            { text: "Not very open - I prefer familiar methods", value: 8 }
        ]
    },
    {
        id: 10,
        text: "How strong is your support system for achieving goals?",
        options: [
            { text: "Very strong - I have great support", value: 2 },
            { text: "Moderate - some support but could be better", value: 6 },
            { text: "Weak - I often feel like I'm on my own", value: 10 }
        ]
    }
];

let currentAnswers = {};

function initializeQuestionnaire() {
    const questionsContainer = document.getElementById('questions-container');

    questions.forEach(question => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';

        questionDiv.innerHTML = `
            <h3><span class="question-number">Question ${question.id}:</span> ${question.text}</h3>
            <div class="options">
                ${question.options.map(option => `
                    <div class="option">
                        <input type="radio" id="q${question.id}_${option.value}"
                               name="question${question.id}" value="${option.value}">
                        <label for="q${question.id}_${option.value}">${option.text}</label>
                    </div>
                `).join('')}
            </div>
        `;

        questionsContainer.appendChild(questionDiv);
    });

    addEventListeners();
}

function addEventListeners() {
    const form = document.getElementById('questionnaire');
    const submitBtn = document.getElementById('submit-btn');
    const restartBtn = document.getElementById('restart-btn');

    form.addEventListener('change', (e) => {
        if (e.target.type === 'radio') {
            const questionId = e.target.name.replace('question', '');
            currentAnswers[questionId] = parseInt(e.target.value);

            checkFormCompletion();
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateAndShowResults();
    });

    restartBtn.addEventListener('click', restartQuestionnaire);
}

function checkFormCompletion() {
    const submitBtn = document.getElementById('submit-btn');
    const allAnswered = Object.keys(currentAnswers).length === questions.length;

    submitBtn.disabled = !allAnswered;
}

function calculateAndShowResults() {
    const totalScore = Object.values(currentAnswers).reduce((sum, value) => sum + value, 0);
    const percentage = Math.round(totalScore);

    displayResults(percentage);
}

function displayResults(percentage) {
    const questionnaire = document.getElementById('questionnaire');
    const results = document.getElementById('results');
    const scoreElement = document.getElementById('score-percentage');
    const recommendationElement = document.getElementById('recommendation');

    questionnaire.classList.add('hidden');
    results.classList.remove('hidden');

    scoreElement.textContent = `${percentage}%`;

    let recommendation;
    let needLevel;

    if (percentage <= 40) {
        needLevel = 'low-need';
        recommendation = {
            title: "Low Coaching Need",
            message: "Great job! You seem to have strong self-management skills and clear direction. You might benefit from occasional check-ins or specialized coaching for specific goals, but you're generally on a good path. Consider our coaching services for advanced skill development or when facing new challenges."
        };
    } else if (percentage <= 70) {
        needLevel = 'moderate-need';
        recommendation = {
            title: "Moderate Coaching Need",
            message: "You have some solid foundations but there are areas where coaching could make a significant difference. Our services could help you develop better strategies, increase accountability, and accelerate your progress toward your goals. Consider scheduling a consultation to discuss your specific needs."
        };
    } else {
        needLevel = 'high-need';
        recommendation = {
            title: "High Coaching Need",
            message: "You would likely benefit greatly from professional coaching support. The areas you're struggling with are common challenges that coaching can effectively address. Our personalized approach can help you gain clarity, develop better systems, and create sustainable positive changes. We strongly recommend scheduling a consultation to get started."
        };
    }

    results.className = `results ${needLevel}`;
    recommendationElement.innerHTML = `
        <h3>${recommendation.title}</h3>
        <p>${recommendation.message}</p>
    `;
}

function restartQuestionnaire() {
    currentAnswers = {};

    const questionnaire = document.getElementById('questionnaire');
    const results = document.getElementById('results');
    const submitBtn = document.getElementById('submit-btn');

    questionnaire.classList.remove('hidden');
    results.classList.add('hidden');

    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => radio.checked = false);

    submitBtn.disabled = true;
}

document.addEventListener('DOMContentLoaded', initializeQuestionnaire);