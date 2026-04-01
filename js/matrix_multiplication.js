// Constants
const A = [
    [1, 2],
    [3, 4]
];

const B = [
    [5, 6],
    [7, 8]
];

// State
let step = 0;
const totalSteps = A.length * B[0].length;

// Determine which row of A and column of B are currently active
function getActiveIndices() {
    if (step === 0) return { r: -1, c: -1 };
    const idx = step - 1;
    return {
        r: Math.floor(idx / B[0].length),
        c: idx % B[0].length
    };
}

// Calculate the current state of Matrix C
function getMatrixC() {
    let C = [
        ['?', '?'],
        ['?', '?']
    ];
    let currentCalculation = null;

    for (let i = 0; i < step; i++) {
        let r = Math.floor(i / B[0].length);
        let c = i % B[0].length;

        let dotProduct = 0;
        let calcSteps = [];
        let sumSteps = [];

        for (let k = 0; k < A[r].length; k++) {
            dotProduct += A[r][k] * B[k][c];
            calcSteps.push(`(${A[r][k]} &times; ${B[k][c]})`);
            sumSteps.push(`${A[r][k] * B[k][c]}`);
        }

        C[r][c] = dotProduct;

        if (i === step - 1) {
            currentCalculation = {
                row: r + 1,
                col: c + 1,
                equation: `${calcSteps.join(' + ')} = ${sumSteps.join(' + ')} = ${dotProduct}`,
                result: dotProduct
            };
        }
    }
    return { C, currentCalculation };
}

// Helper to generate HTML for a matrix
function generateMatrixHTML(matrix, name, getHighlightStyle) {
    let rowsHtml = '';

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            const val = matrix[i][j];
            const highlightStyle = getHighlightStyle(i, j);
            rowsHtml += `<div class="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center text-xl sm:text-2xl font-mono rounded-md transition-colors duration-300 ${highlightStyle}">${val}</div>`;
        }
    }

    return `
        <div class="flex flex-col items-center mx-2 sm:mx-4">
            <div class="text-lg font-semibold mb-2 text-slate-700">Matrix ${name}</div>
            <div class="relative flex items-center justify-center">
                <div class="absolute left-0 top-0 bottom-0 w-2 border-t-4 border-b-4 border-l-4 border-slate-800 rounded-l-lg"></div>
                <div class="absolute right-0 top-0 bottom-0 w-2 border-t-4 border-b-4 border-r-4 border-slate-800 rounded-r-lg"></div>
                <div class="grid grid-cols-2 gap-2 p-4">
                    ${rowsHtml}
                </div>
            </div>
        </div>
    `;
}

// Main render function to update the UI
function updateUI() {
    const { r: activeRow, c: activeCol } = getActiveIndices();
    const { C, currentCalculation } = getMatrixC();

    // Render Matrices
    document.getElementById('matrix-a-container').innerHTML = generateMatrixHTML(A, 'A', (i, j) =>
        i === activeRow ? 'bg-blue-200 text-blue-900 shadow-inner' : 'bg-slate-100 text-slate-600'
    );

    document.getElementById('matrix-b-container').innerHTML = generateMatrixHTML(B, 'B', (i, j) =>
        j === activeCol ? 'bg-emerald-200 text-emerald-900 shadow-inner' : 'bg-slate-100 text-slate-600'
    );

    document.getElementById('matrix-c-container').innerHTML = generateMatrixHTML(C, 'C', (i, j) => {
        if (i === activeRow && j === activeCol) return 'bg-purple-300 text-purple-900 font-bold scale-110 shadow-md';
        if (C[i][j] !== '?') return 'bg-purple-100 text-purple-800';
        return 'bg-slate-100 text-slate-300';
    });

    // Update Calculation Details
    const calcContainer = document.getElementById('calculation-container');
    if (step === 0) {
        calcContainer.innerHTML = `<p class="text-xl text-slate-500 font-medium animate-pulse">Click "Next" to begin the calculation.</p>`;
    } else {
        calcContainer.innerHTML = `
            <div class="space-y-2">
                <p class="text-lg font-semibold text-slate-700">
                    <span class="text-blue-600">Row ${currentCalculation.row} of A</span>
                    &bull;
                    <span class="text-emerald-600">Column ${currentCalculation.col} of B</span>
                </p>
                <p class="text-2xl font-mono text-purple-700 bg-white px-4 py-2 rounded-lg shadow-sm">
                    ${currentCalculation.equation}
                </p>
            </div>
        `;
    }

    // Update Counters and Buttons
    document.getElementById('step-counter').innerText = `${step} / ${totalSteps}`;

    const btnPrev = document.getElementById('btn-prev');
    if (step === 0) {
        btnPrev.className = "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all bg-slate-100 text-slate-400 cursor-not-allowed";
        btnPrev.disabled = true;
    } else {
        btnPrev.className = "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all bg-slate-800 text-white hover:bg-slate-700 active:scale-95 shadow-md hover:shadow-lg";
        btnPrev.disabled = false;
    }

    const btnNext = document.getElementById('btn-next');
    if (step === totalSteps) {
        btnNext.className = "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all bg-slate-100 text-slate-400 cursor-not-allowed";
        btnNext.disabled = true;
    } else {
        btnNext.className = "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-md hover:shadow-lg";
        btnNext.disabled = false;
    }
}

// Event Listeners
document.getElementById('btn-next').addEventListener('click', () => {
    if (step < totalSteps) {
        step++;
        updateUI();
    }
});

document.getElementById('btn-prev').addEventListener('click', () => {
    if (step > 0) {
        step--;
        updateUI();
    }
});

document.getElementById('btn-reset').addEventListener('click', () => {
    step = 0;
    updateUI();
});

// Initial render
updateUI();