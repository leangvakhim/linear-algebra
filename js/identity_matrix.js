document.addEventListener('DOMContentLoaded', () => {
    let N = 4;
    let totalSteps = N * N;
    let currentStep = -1; // -1 means initial empty state

    // DOM Elements
    const gridEl = document.getElementById('grid');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnReset = document.getElementById('btn-reset');
    const expContent = document.getElementById('explanation-content');
    const stepCounter = document.getElementById('step-counter');

    const rowLabelsContainer = document.getElementById('row-labels');
    const colLabelsContainer = document.getElementById('col-labels');
    const sizeInput = document.getElementById('matrix-size');
    const sizeDisplay = document.getElementById('size-display');

    // Setup Matrix based on N
    function setupMatrix() {
        N = parseInt(sizeInput.value);
        totalSteps = N * N;
        currentStep = -1;
        sizeDisplay.innerText = N;

        // Update Grid CSS
        gridEl.style.gridTemplateColumns = `repeat(${N}, minmax(0, 1fr))`;
        colLabelsContainer.style.gridTemplateColumns = `repeat(${N}, minmax(0, 1fr))`;

        // Generate Labels
        rowLabelsContainer.innerHTML = '';
        colLabelsContainer.innerHTML = '';
        for (let i = 0; i < N; i++) {
            const rLabel = document.createElement('div');
            rLabel.className = 'text-slate-400 cell-transition h-14 flex items-center';
            rLabel.innerText = `i=${i}`;
            rowLabelsContainer.appendChild(rLabel);

            const cLabel = document.createElement('div');
            cLabel.className = 'text-slate-400 cell-transition';
            cLabel.innerText = `j=${i}`;
            colLabelsContainer.appendChild(cLabel);
        }

        initGrid();
        render();
    }

    // Initialize Grid HTML
    function initGrid() {
        gridEl.innerHTML = '';
        for (let i = 0; i < totalSteps; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell-transition w-14 h-14 flex items-center justify-center text-xl font-mono font-bold rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 text-slate-300';
            cell.innerText = '?';
            cell.id = `cell-${i}`;
            gridEl.appendChild(cell);
        }
    }

    // Render State
    function render() {
        // Update Step Counter
        stepCounter.innerText = `Step ${Math.max(0, currentStep + 1)} / ${totalSteps}`;

        // Determine active row and col
        let activeRow = -1;
        let activeCol = -1;

        if (currentStep >= 0 && currentStep < totalSteps) {
            activeRow = Math.floor(currentStep / N);
            activeCol = currentStep % N;
        }

        // Update Labels Highlights
        const rowLabels = rowLabelsContainer.children;
        const colLabels = colLabelsContainer.children;

        for (let i = 0; i < N; i++) {
            rowLabels[i].className = i === activeRow ? 'text-blue-600 font-bold scale-110 cell-transition h-14 flex items-center' : 'text-slate-400 cell-transition h-14 flex items-center';
            colLabels[i].className = i === activeCol ? 'text-blue-600 font-bold scale-110 cell-transition' : 'text-slate-400 cell-transition';
        }

        // Update Grid Cells
        for (let idx = 0; idx < totalSteps; idx++) {
            const cell = document.getElementById(`cell-${idx}`);
            const r = Math.floor(idx / N);
            const c = idx % N;

            if (idx < currentStep) {
                // Past cells (Computed)
                const isDiagonal = r === c;
                cell.innerText = isDiagonal ? '1' : '0';
                cell.className = isDiagonal
                    ? 'cell-transition w-14 h-14 flex items-center justify-center text-xl font-mono font-bold rounded-lg border-2 border-green-500 bg-green-50 text-green-600 shadow-sm'
                    : 'cell-transition w-14 h-14 flex items-center justify-center text-xl font-mono font-bold rounded-lg border-2 border-slate-200 bg-slate-100 text-slate-400 shadow-sm opacity-60';
            } else if (idx === currentStep) {
                // Current cell (Active)
                cell.innerText = r === c ? '1' : '0';
                cell.className = 'cell-transition w-14 h-14 flex items-center justify-center text-2xl font-mono font-extrabold rounded-lg border-4 border-blue-500 bg-blue-100 text-blue-700 shadow-md ring-4 ring-blue-200 transform scale-110 z-10';
            } else {
                // Future cells (Pending)
                cell.innerText = '?';
                cell.className = 'cell-transition w-14 h-14 flex items-center justify-center text-xl font-mono font-bold rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 text-slate-300';
            }
        }

        // Update Explanation Box
        if (currentStep === -1) {
            expContent.innerHTML = `
                <h3 class="text-xl font-bold text-slate-800">Ready to calculate!</h3>
                <p class="text-slate-600">Click <strong>Next Step</strong> to start evaluating the matrix cells one by one based on their row (<span class="italic">i</span>) and column (<span class="italic">j</span>) indexes.</p>
            `;
        } else if (currentStep >= totalSteps) {
            expContent.innerHTML = `
                <div class="text-green-500 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-slate-800">Calculation Complete!</h3>
                <p class="text-slate-600">The ${N}x${N} Identity Matrix has been successfully generated using <code class="bg-slate-200 px-1 rounded text-sm font-mono text-pink-600">np.eye(${N})</code>.</p>
            `;
            stepCounter.innerText = "DONE";
        } else {
            const isDiagonal = activeRow === activeCol;
            const valueStr = isDiagonal ? '<span class="text-green-600 font-extrabold text-2xl">1</span>' : '<span class="text-slate-500 font-extrabold text-2xl">0</span>';
            const relationStr = isDiagonal ? '<span class="font-bold text-green-600">Equal (i = j)</span>' : '<span class="font-bold text-red-500">Not Equal (i ≠ j)</span>';
            const explanationText = isDiagonal
                ? 'Because this cell is on the <strong>main diagonal</strong>, its value is set to 1.'
                : 'Because this cell is not on the main diagonal, its value is set to 0.';

            expContent.innerHTML = `
                <h3 class="text-lg font-bold text-blue-700 border-b pb-2">Evaluating Cell (${activeRow}, ${activeCol})</h3>
                <div class="mt-4 space-y-3">
                    <div class="flex justify-between items-center bg-white p-2 rounded border border-slate-100 shadow-sm">
                        <span class="text-slate-500 font-mono">Row Index <span class="italic">(i)</span>:</span>
                        <span class="font-bold text-lg">${activeRow}</span>
                    </div>
                    <div class="flex justify-between items-center bg-white p-2 rounded border border-slate-100 shadow-sm">
                        <span class="text-slate-500 font-mono">Column Index <span class="italic">(j)</span>:</span>
                        <span class="font-bold text-lg">${activeCol}</span>
                    </div>
                    <div class="pt-2 text-center text-slate-600">
                        Condition: ${relationStr}
                    </div>
                    <div class="pt-2 text-center">
                        <span class="text-slate-500 mr-2">Resulting Value:</span>
                        ${valueStr}
                    </div>
                    <p class="text-sm text-slate-500 text-center mt-2 leading-relaxed">
                        ${explanationText}
                    </p>
                </div>
            `;
        }

        // Update Button States
        btnPrev.disabled = currentStep === -1;
        btnNext.disabled = currentStep >= totalSteps;
    }

    // Event Listeners
    btnNext.addEventListener('click', () => {
        if (currentStep < totalSteps) {
            currentStep++;
            render();
        }
    });

    btnPrev.addEventListener('click', () => {
        if (currentStep > -1) {
            currentStep--;
            render();
        }
    });

    btnReset.addEventListener('click', () => {
        currentStep = -1;
        render();
    });

    sizeInput.addEventListener('input', () => {
        setupMatrix();
    });

    // Initial setup
    setupMatrix();
});