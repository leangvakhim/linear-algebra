// State
let matrix = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
let currentStep = 1;
const totalSteps = 6;
let t1, t2, t3; // Stores terms for final calculation

// Elements
const inputSec = document.getElementById('input-section');
const vizSec = document.getElementById('viz-section');
const content = document.getElementById('step-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const stepInd = document.getElementById('step-indicator');
const progBar = document.getElementById('progress-bar');

// Helpers
const fNum = (n) => n < 0 ? `(${n})` : n; // Formats negatives nicely for equations

// Renders the main 3x3 matrix with highlighted rows/cols/elements
function renderMatrix(hRow = -1, hCol = -1, colorClass = 'text-blue-600') {
    let html = `<div class="matrix-brackets bg-white text-xl font-mono mb-6 mx-auto inline-block shadow-sm">
                <div class="grid grid-cols-3 gap-x-6 gap-y-3 p-3 text-slate-800">`;
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            let val = matrix[r][c];
            let classes = "flex items-center justify-center w-10 h-10 transition-all duration-500 rounded ";

            if (r === hRow && c === hCol) {
                // The primary highlighted coefficient
                classes += `font-bold bg-${colorClass.split('-')[1]}-100 ${colorClass} scale-110 shadow-sm ring-1 ring-${colorClass.split('-')[1]}-300`;
            } else if ((hRow !== -1 && r === hRow) || (hCol !== -1 && c === hCol)) {
                // Dimmed row/col
                classes += "opacity-20 line-through text-slate-400";
            } else {
                // Unaffected standard items (the 2x2 minor)
                classes += hRow !== -1 ? "font-semibold" : "";
            }
            html += `<div class="${classes}">${val}</div>`;
        }
    }
    html += `</div></div>`;
    return html;
}

// Renders the extracted 2x2 minor matrix
function render2x2(r1, c1, r2, c2, colorClass) {
    return `
        <div class="matrix-brackets inline-block bg-white text-lg font-mono align-middle shadow-sm">
            <div class="grid grid-cols-2 gap-x-4 gap-y-2 p-2 ${colorClass}">
                <div class="text-center font-semibold">${matrix[r1][c1]}</div>
                <div class="text-center font-semibold">${matrix[r1][c2]}</div>
                <div class="text-center font-semibold">${matrix[r2][c1]}</div>
                <div class="text-center font-semibold">${matrix[r2][c2]}</div>
            </div>
        </div>
    `;
}

// Generate HTML based on step
function getStepContent() {
    let html = '';
    const m = matrix;

    switch (currentStep) {
        case 1:
            html = `
                <h2 class="text-2xl font-bold text-slate-800 mb-6">The Setup: Laplace Expansion</h2>
                ${renderMatrix()}
                <div class="bg-blue-50 text-blue-900 p-5 rounded-lg border border-blue-200 mt-4 text-left shadow-inner">
                    <p class="mb-3">To find the determinant, we expand across the <strong>first row</strong>.</p>
                    <p class="font-mono bg-white p-3 rounded border border-blue-100 shadow-sm">
                        |A| = <span class="text-blue-600 font-bold">a</span>(ei - fh) <span class="text-red-600 font-bold">-</span> <span class="text-red-600 font-bold">b</span>(di - fg) <span class="text-green-600 font-bold">+</span> <span class="text-green-600 font-bold">c</span>(dh - eg)
                    </p>
                    <p class="text-sm mt-3 opacity-80">Notice the alternating signs: plus, minus, plus.</p>
                </div>
            `;
            break;
        case 2:
            let subDet1 = m[1][1] * m[2][2] - m[1][2] * m[2][1];
            t1 = m[0][0] * subDet1;
            html = `
                <h2 class="text-xl font-bold text-slate-800 mb-2">Step 1: First Element (<span class="text-blue-600 font-mono">${m[0][0]}</span>)</h2>
                <p class="text-slate-500 mb-6 text-sm">Cross out its row and column, then multiply by the determinant of the remaining 2x2 matrix.</p>
                ${renderMatrix(0, 0, 'text-blue-600')}

                <div class="mt-4 bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-inner text-lg">
                    <div class="flex items-center justify-center gap-3 font-mono">
                        <span class="text-blue-600 font-bold text-2xl">${fNum(m[0][0])}</span>
                        <span class="text-slate-400">×</span>
                        ${render2x2(1, 1, 2, 2, 'text-slate-800')}
                    </div>
                    <div class="mt-6 pt-4 border-t border-slate-200 text-slate-700 font-mono">
                        <div class="mb-2">= ${fNum(m[0][0])} × [ (${fNum(m[1][1])} × ${fNum(m[2][2])}) - (${fNum(m[1][2])} × ${fNum(m[2][1])}) ]</div>
                        <div class="mb-2">= ${fNum(m[0][0])} × [ (${m[1][1] * m[2][2]}) - (${m[1][2] * m[2][1]}) ]</div>
                        <div class="font-bold text-blue-700 text-xl mt-3 bg-blue-100 inline-block px-4 py-1 rounded">Term 1 = ${t1}</div>
                    </div>
                </div>
            `;
            break;
        case 3:
            let subDet2 = m[1][0] * m[2][2] - m[1][2] * m[2][0];
            t2 = m[0][1] * subDet2;
            html = `
                <h2 class="text-xl font-bold text-slate-800 mb-2">Step 2: Second Element (<span class="text-red-600 font-mono">${m[0][1]}</span>)</h2>
                <p class="text-slate-500 mb-6 text-sm">Notice the <strong class="text-red-500">minus sign</strong> in the formula for the middle element.</p>
                ${renderMatrix(0, 1, 'text-red-600')}

                <div class="mt-4 bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-inner text-lg">
                    <div class="flex items-center justify-center gap-3 font-mono">
                        <span class="text-red-600 font-bold text-2xl">- ${fNum(m[0][1])}</span>
                        <span class="text-slate-400">×</span>
                        ${render2x2(1, 0, 2, 2, 'text-slate-800')}
                    </div>
                    <div class="mt-6 pt-4 border-t border-slate-200 text-slate-700 font-mono">
                        <div class="mb-2">= - ${fNum(m[0][1])} × [ (${fNum(m[1][0])} × ${fNum(m[2][2])}) - (${fNum(m[1][2])} × ${fNum(m[2][0])}) ]</div>
                        <div class="mb-2">= - ${fNum(m[0][1])} × [ (${m[1][0] * m[2][2]}) - (${m[1][2] * m[2][0]}) ]</div>
                        <div class="font-bold text-red-700 text-xl mt-3 bg-red-100 inline-block px-4 py-1 rounded">Term 2 (subtracted) = ${t2}</div>
                    </div>
                </div>
            `;
            break;
        case 4:
            let subDet3 = m[1][0] * m[2][1] - m[1][1] * m[2][0];
            t3 = m[0][2] * subDet3;
            html = `
                <h2 class="text-xl font-bold text-slate-800 mb-2">Step 3: Third Element (<span class="text-green-600 font-mono">${m[0][2]}</span>)</h2>
                <p class="text-slate-500 mb-6 text-sm">Back to adding for the final element in the row.</p>
                ${renderMatrix(0, 2, 'text-green-600')}

                <div class="mt-4 bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-inner text-lg">
                    <div class="flex items-center justify-center gap-3 font-mono">
                        <span class="text-green-600 font-bold text-2xl">+ ${fNum(m[0][2])}</span>
                        <span class="text-slate-400">×</span>
                        ${render2x2(1, 0, 2, 1, 'text-slate-800')}
                    </div>
                    <div class="mt-6 pt-4 border-t border-slate-200 text-slate-700 font-mono">
                        <div class="mb-2">= + ${fNum(m[0][2])} × [ (${fNum(m[1][0])} × ${fNum(m[2][1])}) - (${fNum(m[1][1])} × ${fNum(m[2][0])}) ]</div>
                        <div class="mb-2">= + ${fNum(m[0][2])} × [ (${m[1][0] * m[2][1]}) - (${m[1][1] * m[2][0]}) ]</div>
                        <div class="font-bold text-green-700 text-xl mt-3 bg-green-100 inline-block px-4 py-1 rounded">Term 3 = ${t3}</div>
                    </div>
                </div>
            `;
            break;
        case 5:
            html = `
                <h2 class="text-2xl font-bold text-slate-800 mb-6">Combining the Terms</h2>
                <div class="flex justify-center items-center gap-4 mb-8">
                    <div class="text-center">
                        <div class="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Term 1</div>
                        <div class="text-2xl font-mono bg-blue-100 text-blue-800 px-4 py-2 rounded shadow-sm border border-blue-200">${t1}</div>
                    </div>
                    <div class="text-2xl font-bold text-red-500">-</div>
                    <div class="text-center">
                        <div class="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Term 2</div>
                        <div class="text-2xl font-mono bg-red-100 text-red-800 px-4 py-2 rounded shadow-sm border border-red-200">${t2}</div>
                    </div>
                    <div class="text-2xl font-bold text-green-500">+</div>
                    <div class="text-center">
                        <div class="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Term 3</div>
                        <div class="text-2xl font-mono bg-green-100 text-green-800 px-4 py-2 rounded shadow-sm border border-green-200">${t3}</div>
                    </div>
                </div>
                <div class="bg-slate-800 text-white p-6 rounded-xl shadow-lg inline-block w-full max-w-md">
                    <p class="text-sm text-slate-300 mb-2 uppercase tracking-widest font-semibold">Final Equation</p>
                    <p class="text-2xl font-mono mb-4 border-b border-slate-600 pb-4">
                        ${t1} - ${fNum(t2)} + ${fNum(t3)}
                    </p>
                    <div class="text-left font-mono text-slate-300 text-lg space-y-1">
                        <div>= ${t1} ${t2 < 0 ? '+' : '-'} ${Math.abs(t2)} ${t3 < 0 ? '-' : '+'} ${Math.abs(t3)}</div>
                    </div>
                </div>
            `;
            break;
        case 6:
            let finalResult = t1 - t2 + t3;
            html = `
                <div class="py-8">
                    <h2 class="text-2xl font-bold text-slate-800 mb-8 uppercase tracking-widest">Final Result</h2>

                    <div class="flex items-center justify-center gap-8 mb-8">
                        ${renderMatrix()}
                    </div>

                    <div class="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 rounded-2xl shadow-xl inline-block transform hover:scale-105 transition-transform duration-300">
                        <p class="text-sm text-blue-200 mb-2 uppercase tracking-widest font-semibold">Determinant det(A)</p>
                        <p class="text-6xl font-black font-mono tracking-tight drop-shadow-md">
                            ${finalResult}
                        </p>
                    </div>
                    <p class="mt-8 text-slate-500 max-w-md mx-auto">This represents the scaling factor of the linear transformation described by this matrix.</p>
                </div>
            `;
            break;
    }
    return html;
}

function updateUI() {
    // Animation handling
    content.classList.remove('fade-in');
    content.classList.add('fade-out');

    setTimeout(() => {
        content.innerHTML = getStepContent();

        // Update Progress metrics
        stepInd.innerText = `Step ${currentStep} of ${totalSteps}`;
        progBar.style.width = `${(currentStep / totalSteps) * 100}%`;

        // Update Buttons
        prevBtn.disabled = currentStep === 1;
        nextBtn.disabled = currentStep === totalSteps;

        if (currentStep === totalSteps) {
            nextBtn.innerHTML = 'Finish <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>';
            nextBtn.classList.replace('bg-blue-600', 'bg-green-600');
            nextBtn.classList.replace('hover:bg-blue-700', 'hover:bg-green-700');
        } else {
            nextBtn.innerHTML = 'Next <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>';
            nextBtn.classList.replace('bg-green-600', 'bg-blue-600');
            nextBtn.classList.replace('hover:bg-green-700', 'hover:bg-blue-700');
        }

        content.classList.remove('fade-out');
        content.classList.add('fade-in');
    }, 300);
}

// Event Listeners
startBtn.addEventListener('click', () => {
    // Load values from inputs into 3x3 array
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const val = parseFloat(document.getElementById(`m${r}${c}`).value) || 0;
            matrix[r][c] = val;
        }
    }

    // Switch views
    inputSec.classList.add('hidden');
    vizSec.classList.remove('hidden');

    // Reset to step 1
    currentStep = 1;
    updateUI();
});

prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
        currentStep--;
        updateUI();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
        currentStep++;
        updateUI();
    }
});

resetBtn.addEventListener('click', () => {
    vizSec.classList.add('hidden');
    inputSec.classList.remove('hidden');
});