// Data and State
const matrixA = [
    [1, 2],
    [3, 4],
    [5, 6]
];

let currentStep = 0;
const totalSteps = 4; // 0: Start, 1: Row 1, 2: Row 2, 3: Row 3, 4: Finish

const descriptions = [
    "Let's calculate the transpose. The operation reflects the matrix over its main diagonal, turning rows into columns.",
    "Step 1: The 1st row of A becomes the 1st column of Aᵀ.",
    "Step 2: The 2nd row of A becomes the 2nd column of Aᵀ.",
    "Step 3: The 3rd row of A becomes the 3rd column of Aᵀ.",
    "Complete! Matrix A has been successfully transposed. Notice the dimensions changed from 3×2 to 2×3."
];

// Initialization
function init() {
    createMatrixA();
    createMatrixAT();
    createProgressDots();
    updateUI();

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextStep();
        if (e.key === 'ArrowLeft') prevStep();
    });
}

// DOM Element Creation
function createMatrixA() {
    const container = document.getElementById('matrix-a-grid');
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
            const cell = document.createElement('div');
            cell.id = `a-${r}-${c}`;
            cell.innerText = matrixA[r][c];
            // Base styles
            cell.className = 'w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg bg-gray-100 text-gray-700 transition-all duration-500 border border-gray-200 shadow-sm';
            container.appendChild(cell);
        }
    }
}

function createMatrixAT() {
    const container = document.getElementById('matrix-at-grid');
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
            const cell = document.createElement('div');
            cell.id = `at-${r}-${c}`;
            // Base styles (hidden initially)
            cell.className = 'w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg bg-gray-50 border border-gray-100 text-transparent transition-all duration-500 scale-90 opacity-0';
            container.appendChild(cell);
        }
    }
}

function createProgressDots() {
    const container = document.getElementById('progress-dots');
    for (let i = 0; i <= totalSteps; i++) {
        const dot = document.createElement('div');
        dot.id = `dot-${i}`;
        dot.className = 'w-3 h-3 rounded-full bg-gray-300 transition-colors duration-300';
        container.appendChild(dot);
    }
}

// Navigation logic
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateUI();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        updateUI();
    }
}

// Core Visualization Engine
function updateUI() {
    // 1. Update Buttons
    document.getElementById('prev-btn').disabled = currentStep === 0;
    document.getElementById('next-btn').disabled = currentStep === totalSteps;

    // 2. Update Text and Dots
    document.getElementById('step-description').innerHTML = descriptions[currentStep];

    for (let i = 0; i <= totalSteps; i++) {
        const dot = document.getElementById(`dot-${i}`);
        if (i === currentStep) {
            dot.classList.add('bg-blue-600', 'scale-125');
            dot.classList.remove('bg-gray-300', 'bg-green-500');
        } else if (i < currentStep) {
            dot.classList.add('bg-green-500');
            dot.classList.remove('bg-gray-300', 'bg-blue-600', 'scale-125');
        } else {
            dot.classList.add('bg-gray-300');
            dot.classList.remove('bg-blue-600', 'bg-green-500', 'scale-125');
        }
    }

    // 3. Central Arrow Dynamics
    const arrowSvg = document.getElementById('transformation-arrow');
    const actionLabel = document.getElementById('action-label');

    if (currentStep > 0 && currentStep < totalSteps) {
        arrowSvg.classList.remove('text-gray-300');
        arrowSvg.classList.add('text-blue-500', 'translate-x-3', 'scale-110');
        actionLabel.classList.remove('opacity-0');
        actionLabel.innerText = `Row ${currentStep} → Col ${currentStep}`;
    } else {
        arrowSvg.classList.add('text-gray-300');
        arrowSvg.classList.remove('text-blue-500', 'translate-x-3', 'scale-110');
        actionLabel.classList.add('opacity-0');
    }

    // 4. Reset All Cells to Base State
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
            const el = document.getElementById(`a-${r}-${c}`);
            el.className = 'w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg bg-gray-100 text-gray-700 transition-all duration-500 border border-gray-200 shadow-sm scale-100';
        }
    }

    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
            const el = document.getElementById(`at-${r}-${c}`);
            el.className = 'w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg bg-gray-50 border border-gray-100 text-transparent transition-all duration-500 scale-90 opacity-0';
            el.innerText = '';
        }
    }

    // 5. Apply states up to current step
    const highlightA = 'bg-blue-500 text-white border-blue-600 shadow-lg scale-110 ring-4 ring-blue-500/30 z-10 relative';
    const highlightAT = 'bg-green-500 text-white border-green-600 shadow-lg scale-110 opacity-100 ring-4 ring-green-500/30 z-10 relative';
    const settledAT = 'bg-indigo-50 text-indigo-900 border-indigo-200 shadow-sm scale-100 opacity-100';

    for (let step = 1; step <= currentStep; step++) {
        if (step > 3) break; // Finished state logic below

        const r = step - 1; // Row index in A (0, 1, 2)
        const cAT = step - 1; // Col index in AT (0, 1, 2)

        // Populate values mapping A(r, 0) -> AT(0, cAT) and A(r, 1) -> AT(1, cAT)
        document.getElementById(`at-0-${cAT}`).innerText = matrixA[r][0];
        document.getElementById(`at-1-${cAT}`).innerText = matrixA[r][1];

        if (step === currentStep && currentStep !== totalSteps) {
            // Active Animation Highlights
            document.getElementById(`a-${r}-0`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 ${highlightA}`;
            document.getElementById(`a-${r}-1`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 delay-100 ${highlightA}`;

            document.getElementById(`at-0-${cAT}`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 delay-200 ${highlightAT}`;
            document.getElementById(`at-1-${cAT}`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 delay-300 ${highlightAT}`;
        } else {
            // Previously completed steps
            document.getElementById(`at-0-${cAT}`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 ${settledAT}`;
            document.getElementById(`at-1-${cAT}`).className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg transition-all duration-500 ${settledAT}`;
        }
    }

    // 6. Final success state flourish
    if (currentStep === totalSteps) {
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 2; c++) {
                document.getElementById(`a-${r}-${c}`).classList.add('opacity-60');
            }
        }
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                const el = document.getElementById(`at-${r}-${c}`);
                el.innerText = matrixA[c][r]; // Ensuring data maps fully
                el.className = `w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl font-bold rounded-lg bg-green-100 text-green-900 border border-green-300 shadow-sm scale-100 opacity-100 transition-all duration-700`;
            }
        }
    }
}

// Run application
init();