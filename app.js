// Station 2: Mass - Interactive Webpage Logic

document.addEventListener('DOMContentLoaded', () => {
    initUnitExplorer();
    initMassSimulator();
    initToolsCatalog();
    initQuiz();
});

// ==========================================
// 1. UNIT EXPLORER LOGIC
// ==========================================
function initUnitExplorer() {
    const slider = document.getElementById('unit-slider');
    const unitName = document.getElementById('unit-name');
    const unitScale = document.getElementById('unit-scale');
    const unitIcon = document.getElementById('unit-icon');
    const unitText = document.getElementById('unit-comparison-text');
    const labels = document.querySelectorAll('.slider-labels span');

    const unitData = {
        1: {
            name: "Milligram (mg)",
            scale: "1 mg = 0.001 grams",
            icon: "🏖️",
            text: "About the mass of a single grain of sand or an eyelash! Tiny!"
        },
        2: {
            name: "Gram (g)",
            scale: "1 g = 0.001 kilograms",
            icon: "💵",
            text: "About the mass of a single one-dollar bill! Good for kitchen scales."
        },
        3: {
            name: "Kilogram (kg)",
            scale: "1 kilogram (kg) - SI Base Unit",
            icon: "📘",
            text: "About the mass of a standard science textbook! The standard scale."
        }
    };

    function updateUnitDisplay(value) {
        const data = unitData[value];
        if (!data) return;

        // Update active label styling
        labels.forEach(label => {
            if (parseInt(label.getAttribute('data-val')) === parseInt(value)) {
                label.classList.add('active');
            } else {
                label.classList.remove('active');
            }
        });

        // Animate text changes
        unitName.style.opacity = 0;
        unitText.style.opacity = 0;

        setTimeout(() => {
            unitName.textContent = data.name;
            unitScale.textContent = data.scale;
            unitIcon.textContent = data.icon;
            unitText.textContent = data.text;

            unitName.style.opacity = 1;
            unitText.style.opacity = 1;
        }, 150);
    }

    slider.addEventListener('input', (e) => {
        updateUnitDisplay(e.target.value);
    });

    // Make labels clickable
    labels.forEach(label => {
        label.addEventListener('click', () => {
            const val = label.getAttribute('data-val');
            slider.value = val;
            updateUnitDisplay(val);
        });
    });
}

// ==========================================
// 2. TRIPLE BEAM BALANCE SIMULATOR LOGIC
// ==========================================
function initMassSimulator() {
    const beam100 = document.getElementById('beam-100');
    const beam10 = document.getElementById('beam-10');
    const beam1 = document.getElementById('beam-1');

    const val100 = document.getElementById('val-100');
    const val10 = document.getElementById('val-10');
    const val1 = document.getElementById('val-1');

    const totalMassRead = document.getElementById('total-mass-read');
    const matchStatus = document.getElementById('match-status');
    const statusBox = document.getElementById('matching-status-box');
    const checkBtn = document.getElementById('btn-check-mass');
    const movingArm = document.getElementById('moving-balance-arm');
    const bookGraphic = document.getElementById('sim-textbook');
    const panAssembly = document.getElementById('pivoting-pan-assembly');

    const targetMass = 243.5; // g

    function updateBalance() {
        const w100 = parseInt(beam100.value);
        const w10 = parseInt(beam10.value);
        const w1 = parseFloat(beam1.value);

        // Update rider labels
        val100.textContent = `${w100} g`;
        val10.textContent = `${w10} g`;
        val1.textContent = `${w1.toFixed(1)} g`;

        // Calculate total mass
        const totalMass = parseFloat((w100 + w10 + w1).toFixed(1));
        totalMassRead.textContent = `${totalMass.toFixed(1)} g`;

        // Calculate discrepancy
        const diff = totalMass - targetMass;

        // Needle pivot math
        // Adjust scaling factor so it rotates reasonably. Clamp between -4.5 and +4.5 degrees.
        let angle = diff * 0.02; // 0.02 degrees per gram discrepancy
        const maxAngle = 4.5;
        if (angle > maxAngle) angle = maxAngle;
        if (angle < -maxAngle) angle = -maxAngle;

        // Update SVG pivot rotation: pivot is at (195, 85)
        movingArm.setAttribute('transform', `rotate(${angle}, 195, 85)`);
        
        // Counter-rotate the pan assembly at (90, 85) to keep it perfectly vertical/horizontal
        panAssembly.setAttribute('transform', `rotate(${-angle}, 90, 85)`);

        // Update status box classes and help tips
        statusBox.className = "result-box"; // Reset coloring

        if (totalMass === 0) {
            matchStatus.textContent = "Move the riders to balance the beams!";
        } else if (totalMass === targetMass) {
            matchStatus.textContent = "Perfectly balanced! Hit Check.";
            statusBox.classList.add('highlight-green');
        } else if (Math.abs(diff) <= 0.5) {
            matchStatus.textContent = "Needle is almost centered. Micro-adjust!";
            statusBox.classList.add('highlight-green');
        } else if (diff < 0) {
            matchStatus.textContent = "Too light! (Needle points UP). Add more weight.";
        } else {
            matchStatus.textContent = "Too heavy! (Needle points DOWN). Reduce weight.";
        }
    }

    // Bind slider listeners
    beam100.addEventListener('input', updateBalance);
    beam10.addEventListener('input', updateBalance);
    beam1.addEventListener('input', updateBalance);

    // Verify balance checking
    checkBtn.addEventListener('click', () => {
        const w100 = parseInt(beam100.value);
        const w10 = parseInt(beam10.value);
        const w1 = parseFloat(beam1.value);
        const totalMass = parseFloat((w100 + w10 + w1).toFixed(1));

        if (totalMass === targetMass) {
            statusBox.className = "result-box highlight-green";
            matchStatus.textContent = `Success! Balanced exactly at ${targetMass} g!`;
            triggerConfetti();
        } else {
            statusBox.className = "result-box highlight-red";
            matchStatus.textContent = `Beams are not aligned. Look closely at the zero line!`;
            
            // Shake book graphic inside pan
            bookGraphic.classList.add('shake');
            setTimeout(() => bookGraphic.classList.remove('shake'), 500);
        }
    });

    // Initialize balance
    updateBalance();
}

// ==========================================
// 3. TOOLS CATALOG LOGIC
// ==========================================
function initToolsCatalog() {
    const cards = document.querySelectorAll('.tool-card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
}

// ==========================================
// 4. QUIZ LOGIC
// ==========================================
function initQuiz() {
    const optionBtns = document.querySelectorAll('.quiz-option-btn');
    const feedbackBox = document.getElementById('quiz-feedback');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackDesc = document.getElementById('feedback-desc');

    const explanations = {
        true: {
            title: "Excellent choice! 🔬",
            icon: "🔬",
            desc: "Analytical Balances are the most precise. They are enclosed inside glass shields because even a slight drift of room air, a draft from an air conditioner, or your breath can create forces on the pan and skew measurements of microscopic powder samples!"
        },
        false: {
            "triple-beam": "Triple Beam Balances are mechanical and only read down to 0.1 grams (100 mg). This is far too coarse for weighing milligram powder samples safely.",
            digital: "Standard classroom digital balances read down to 0.01 grams (10 mg). While helpful, they are not sensitive enough for professional micro-gram chemical powder analysis.",
            "spring-scale": "Spring scales measure weight (force) using a spring, typically for large items like hanging produce. They are completely unsuitable for tiny powder masses."
        }
    };

    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isCorrect = btn.getAttribute('data-correct') === 'true';

            if (isCorrect) {
                // Clear any previous incorrect styles
                optionBtns.forEach(b => {
                    b.classList.remove('correct', 'incorrect');
                    b.disabled = true; // Lock choices
                });

                btn.classList.add('correct');
                
                // Show Correct Feedback
                feedbackBox.className = "quiz-feedback-box";
                feedbackIcon.textContent = explanations.true.icon;
                feedbackTitle.textContent = explanations.true.title;
                feedbackDesc.textContent = explanations.true.desc;
                feedbackBox.classList.remove('hidden');

                triggerConfetti();
            } else {
                // Mark this button as incorrect
                btn.classList.add('incorrect');
                btn.classList.add('shake');
                setTimeout(() => btn.classList.remove('shake'), 400);

                // Find explanation key
                const textContent = btn.querySelector('.option-text').textContent;
                let explKey = 'triple-beam';
                if (textContent.includes("Digital")) explKey = "digital";
                if (textContent.includes("Spring")) explKey = "spring-scale";

                // Show Incorrect Feedback
                feedbackBox.className = "quiz-feedback-box incorrect-feedback";
                feedbackIcon.textContent = "❌";
                feedbackTitle.textContent = "Try again!";
                feedbackDesc.textContent = explanations.false[explKey];
                feedbackBox.classList.remove('hidden');
            }
        });
    });
}

// ==========================================
// 5. CONFETTI FX GENERATOR
// ==========================================
function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#06b6d4', '#6366f1', '#ec4899', '#10b981', '#f4d068'];
    
    for (let i = 0; i < 45; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        const startX = Math.random() * 100; // vw %
        const size = Math.random() * 8 + 4; // 4px to 12px
        const color = colors[Math.floor(Math.random() * colors.length)];
        const delay = Math.random() * 0.5; // up to 0.5s delay
        const duration = Math.random() * 1.5 + 1.5; // 1.5s to 3s
        
        confetti.style.left = `${startX}vw`;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.animationDelay = `${delay}s`;
        confetti.style.animationDuration = `${duration}s`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000);
    }
}
