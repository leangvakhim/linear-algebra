document.addEventListener("DOMContentLoaded", () => {
    // --- State ---
    let currentStep = 0;
    const totalSteps = 8;
    let matrixMode = 2; // 2 or 3

    let m2 = { a: 4, b: 7, c: 2, d: 6 };
    let m3 = {
        m11: 1, m12: 2, m13: 3,
        m21: 0, m22: 1, m23: 4,
        m31: 5, m32: 6, m33: 0
    };

    // --- DOM Elements ---
    const ui = {
        stepContent: document.getElementById('step-content'),
        title: document.getElementById('step-title'),
        desc: document.getElementById('step-desc'),
        mathDisplay: document.getElementById('math-display'),
        btnPrev: document.getElementById('btn-prev'),
        btnNext: document.getElementById('btn-next'),
        stepCounter: document.getElementById('step-counter'),
        progressDots: document.getElementById('progress-dots'),
        singularWarning: document.getElementById('singular-warning'),

        // Toggles
        btn2x2: document.getElementById('btn-2x2'),
        btn3x3: document.getElementById('btn-3x3'),
        toggleBg: document.getElementById('toggle-bg'),
        grid2x2: document.getElementById('grid-2x2'),
        grid3x3: document.getElementById('grid-3x3')
    };

    const inputs2x2 = {
        a: document.getElementById('mat2-a'),
        b: document.getElementById('mat2-b'),
        c: document.getElementById('mat2-c'),
        d: document.getElementById('mat2-d')
    };

    const inputs3x3 = {
        m11: document.getElementById('mat3-11'), m12: document.getElementById('mat3-12'), m13: document.getElementById('mat3-13'),
        m21: document.getElementById('mat3-21'), m22: document.getElementById('mat3-22'), m23: document.getElementById('mat3-23'),
        m31: document.getElementById('mat3-31'), m32: document.getElementById('mat3-32'), m33: document.getElementById('mat3-33')
    };

    // --- Helper Functions ---
    const formatNum = (num) => {
        if (Number.isInteger(num)) return num.toString();
        return parseFloat(num.toFixed(3)).toString();
    };

    // Switch Matrix Modes
    const setMode = (mode) => {
        matrixMode = mode;
        currentStep = 0;

        if (mode === 2) {
            ui.toggleBg.style.transform = 'translateX(0)';
            ui.btn2x2.classList.replace('text-slate-500', 'text-slate-800');
            ui.btn3x3.classList.replace('text-slate-800', 'text-slate-500');
            ui.grid2x2.classList.remove('hidden');
            ui.grid3x3.classList.add('hidden');
        } else {
            ui.toggleBg.style.transform = 'translateX(100%)';
            ui.btn3x3.classList.replace('text-slate-500', 'text-slate-800');
            ui.btn2x2.classList.replace('text-slate-800', 'text-slate-500');
            ui.grid3x3.classList.remove('hidden');
            ui.grid2x2.classList.add('hidden');
        }

        renderStep(0, true);
    };

    ui.btn2x2.addEventListener('click', () => setMode(2));
    ui.btn3x3.addEventListener('click', () => setMode(3));

    // Read inputs
    const updateMatrixFromInputs = () => {
        if (matrixMode === 2) {
            m2 = {
                a: parseFloat(inputs2x2.a.value) || 0,
                b: parseFloat(inputs2x2.b.value) || 0,
                c: parseFloat(inputs2x2.c.value) || 0,
                d: parseFloat(inputs2x2.d.value) || 0
            };
        } else {
            m3 = {
                m11: parseFloat(inputs3x3.m11.value) || 0, m12: parseFloat(inputs3x3.m12.value) || 0, m13: parseFloat(inputs3x3.m13.value) || 0,
                m21: parseFloat(inputs3x3.m21.value) || 0, m22: parseFloat(inputs3x3.m22.value) || 0, m23: parseFloat(inputs3x3.m23.value) || 0,
                m31: parseFloat(inputs3x3.m31.value) || 0, m32: parseFloat(inputs3x3.m32.value) || 0, m33: parseFloat(inputs3x3.m33.value) || 0,
            };
        }
        renderStep(currentStep, false);
    };

    // Add Input Event Listeners
    Object.values(inputs2x2).forEach(input => input.addEventListener('input', updateMatrixFromInputs));
    Object.values(inputs3x3).forEach(input => input.addEventListener('input', updateMatrixFromInputs));

    // Initialize progress dots
    for (let i = 0; i < totalSteps; i++) {
        const dot = document.createElement('div');
        dot.className = 'w-2 h-2 rounded-full transition-colors duration-300 bg-slate-200';
        dot.id = `dot-${i}`;
        ui.progressDots.appendChild(dot);
    }

    // --- Generate Step Content dynamically ---
    const getStepData2x2 = (step) => {
        const { a, b, c, d } = m2;
        const det = (a * d) - (b * c);
        const isSingular = det === 0;

        const steps = [
            {
                title: "1. The 2x2 Matrix A",
                desc: "Let's define our starting 2x2 matrix A. Modify values on the left.",
                math: `A = \\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix}`
            },
            {
                title: "2. The Inverse Formula",
                desc: "The formula for the inverse requires finding its determinant and adjugate matrix.",
                math: `A^{-1} = \\frac{1}{\\textcolor{teal}{|A|}} \\textcolor{indigo}{\\text{adj}(A)} = \\frac{1}{\\textcolor{teal}{ad - bc}} \\begin{bmatrix} \\textcolor{indigo}{d} & \\textcolor{indigo}{-b} \\\\ \\textcolor{indigo}{-c} & \\textcolor{indigo}{a} \\end{bmatrix}`
            },
            {
                title: "3. Calculate Determinant |A|",
                desc: "Multiply the main diagonal elements and subtract the product of the anti-diagonal.",
                math: `\\textcolor{teal}{|A|} = (${a})(${d}) - (${b})(${c}) = ${formatNum(a * d)} - ${formatNum(b * c)} = \\textcolor{teal}{\\mathbf{${formatNum(det)}}}`
            },
            {
                title: "4. Check Invertibility",
                desc: isSingular
                    ? "Since the determinant is 0, the matrix is singular. Division by zero is undefined; it has no inverse."
                    : `Since |A| = ${formatNum(det)}, the matrix is non-singular and invertible.`,
                math: isSingular ? `\\textcolor{teal}{|A|} = 0 \\implies \\text{No Inverse}` : `\\textcolor{teal}{|A|} = ${formatNum(det)} \\neq 0`
            },
            {
                title: "5. Adjugate Matrix: Swap Main Diagonal",
                desc: "To form the adjugate matrix adj(A), swap the elements on the main diagonal.",
                math: `\\text{Swap: } \\begin{bmatrix} \\textcolor{blue}{\\mathbf{${d}}} & ${b} \\\\ ${c} & \\textcolor{blue}{\\mathbf{${a}}} \\end{bmatrix}`
            },
            {
                title: "6. Adjugate Matrix: Negate Anti-Diagonal",
                desc: "Multiply the elements on the anti-diagonal by -1. The adjugate matrix is now complete.",
                math: `\\textcolor{indigo}{\\text{adj}(A)} = \\begin{bmatrix} ${d} & \\textcolor{red}{\\mathbf{${formatNum(-b)}}} \\\\ \\textcolor{red}{\\mathbf{${formatNum(-c)}}} & ${a} \\end{bmatrix}`
            },
            {
                title: "7. Multiply Adjugate by 1/|A|",
                desc: "Combine the pieces. Multiply the adjugate matrix by the scalar 1/|A|.",
                math: `A^{-1} = \\frac{1}{\\textcolor{teal}{${formatNum(det)}}} \\begin{bmatrix} \\textcolor{indigo}{${d}} & \\textcolor{indigo}{${formatNum(-b)}} \\\\ \\textcolor{indigo}{${formatNum(-c)}} & \\textcolor{indigo}{${a}} \\end{bmatrix}`
            },
            {
                title: "8. Final Inverse Matrix A^(-1)",
                desc: "Distribute the scalar fraction into every element of the matrix to get the final inverted result.",
                math: `A^{-1} = \\begin{bmatrix} ${formatNum(d / det)} & ${formatNum(-b / det)} \\\\ ${formatNum(-c / det)} & ${formatNum(a / det)} \\end{bmatrix}`
            }
        ];
        return steps[step];
    };

    const getStepData3x3 = (step) => {
        const { m11, m12, m13, m21, m22, m23, m31, m32, m33 } = m3;

        // Determinant by cofactor expansion along first row
        const term1 = m11 * (m22 * m33 - m23 * m32);
        const term2 = m12 * (m21 * m33 - m23 * m31);
        const term3 = m13 * (m21 * m32 - m22 * m31);
        const det = term1 - term2 + term3;
        const isSingular = det === 0;

        // Cofactors (Minors with alternating signs)
        const c11 = (m22 * m33 - m23 * m32);
        const c12 = -(m21 * m33 - m23 * m31);
        const c13 = (m21 * m32 - m22 * m31);

        const c21 = -(m12 * m33 - m13 * m32);
        const c22 = (m11 * m33 - m13 * m31);
        const c23 = -(m11 * m32 - m12 * m31);

        const c31 = (m12 * m23 - m13 * m22);
        const c32 = -(m11 * m23 - m13 * m21);
        const c33 = (m11 * m22 - m12 * m21);

        const steps = [
            {
                title: "1. The 3x3 Matrix A",
                desc: "A 3x3 matrix involves more steps. We need its Determinant and its Matrix of Cofactors.",
                math: `A = \\begin{bmatrix} ${m11} & ${m12} & ${m13} \\\\ ${m21} & ${m22} & ${m23} \\\\ ${m31} & ${m32} & ${m33} \\end{bmatrix}`
            },
            {
                title: "2. The Determinant Formula",
                desc: "Using cofactor expansion along the first row: |A| = a(ei-fh) - b(di-fg) + c(dh-eg).",
                math: `|A| = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31})`
            },
            {
                title: "3. Calculate Determinant |A|",
                desc: "Substitute the values to find the determinant of our 3x3 matrix.",
                math: `\\textcolor{teal}{|A|} = ${m11}(${m22}\\cdot${m33} - ${m23}\\cdot${m32}) - ${m12}(${m21}\\cdot${m33} - ${m23}\\cdot${m31}) + ${m13}(${m21}\\cdot${m32} - ${m22}\\cdot${m31}) = \\textcolor{teal}{\\mathbf{${formatNum(det)}}}`
            },
            {
                title: "4. Check Invertibility",
                desc: isSingular
                    ? "Since the determinant is 0, the matrix is singular. Division by zero is undefined; it has no inverse."
                    : `Since |A| = ${formatNum(det)} different from 0, the matrix is non-singular and invertible.`,
                math: isSingular ? `\\textcolor{teal}{|A|} = 0 \\implies \\text{No Inverse}` : `\\textcolor{teal}{|A|} = ${formatNum(det)} \\neq 0`
            },
            {
                title: "5. Matrix of Cofactors (C)",
                desc: "Replace each element with the determinant of its 2x2 minor matrix, applying an alternating +/- sign pattern.",
                math: `C = \\begin{bmatrix} ${formatNum(c11)} & ${formatNum(c12)} & ${formatNum(c13)} \\\\ ${formatNum(c21)} & ${formatNum(c22)} & ${formatNum(c23)} \\\\ ${formatNum(c31)} & ${formatNum(c32)} & ${formatNum(c33)} \\end{bmatrix}`
            },
            {
                title: "6. Adjugate Matrix (Transpose of C)",
                desc: "To find the adjugate matrix adj(A), we transpose the cofactor matrix (rows become columns).",
                math: `\\textcolor{indigo}{\\text{adj}(A)} = C^T = \\begin{bmatrix} \\textcolor{indigo}{${formatNum(c11)}} & \\textcolor{indigo}{${formatNum(c21)}} & \\textcolor{indigo}{${formatNum(c31)}} \\\\ \\textcolor{indigo}{${formatNum(c12)}} & \\textcolor{indigo}{${formatNum(c22)}} & \\textcolor{indigo}{${formatNum(c32)}} \\\\ \\textcolor{indigo}{${formatNum(c13)}} & \\textcolor{indigo}{${formatNum(c23)}} & \\textcolor{indigo}{${formatNum(c33)}} \\end{bmatrix}`
            },
            {
                title: "7. Multiply Adjugate by 1/|A|",
                desc: "Multiply the adjugate matrix by the scalar 1/|A| to form the inverse.",
                math: `A^{-1} = \\frac{1}{\\textcolor{teal}{${formatNum(det)}}} \\begin{bmatrix} \\textcolor{indigo}{${formatNum(c11)}} & \\textcolor{indigo}{${formatNum(c21)}} & \\textcolor{indigo}{${formatNum(c31)}} \\\\ \\textcolor{indigo}{${formatNum(c12)}} & \\textcolor{indigo}{${formatNum(c22)}} & \\textcolor{indigo}{${formatNum(c32)}} \\\\ \\textcolor{indigo}{${formatNum(c13)}} & \\textcolor{indigo}{${formatNum(c23)}} & \\textcolor{indigo}{${formatNum(c33)}} \\end{bmatrix}`
            },
            {
                title: "8. Final Inverse Matrix (A^(-1))",
                desc: "Distribute the scalar fraction into every element of the matrix to get the final inverted result.",
                math: `A^{-1} = \\begin{bmatrix} ${formatNum(c11 / det)} & ${formatNum(c21 / det)} & ${formatNum(c31 / det)} \\\\ ${formatNum(c12 / det)} & ${formatNum(c22 / det)} & ${formatNum(c32 / det)} \\\\ ${formatNum(c13 / det)} & ${formatNum(c23 / det)} & ${formatNum(c33 / det)} \\end{bmatrix}`
            }
        ];
        return steps[step];
    };

    // --- Render Logic ---
    const renderStep = (stepIndex, animate = true) => {
        let det, isSingular;

        if (matrixMode === 2) {
            const { a, b, c, d } = m2;
            det = (a * d) - (b * c);
        } else {
            const { m11, m12, m13, m21, m22, m23, m31, m32, m33 } = m3;
            det = m11 * (m22 * m33 - m23 * m32) - m12 * (m21 * m33 - m23 * m31) + m13 * (m21 * m32 - m22 * m31);
        }

        isSingular = det === 0;

        const stepData = matrixMode === 2 ? getStepData2x2(stepIndex) : getStepData3x3(stepIndex);

        const updateDOM = () => {
            // Update Text
            ui.title.innerText = stepData.title;
            ui.stepCounter.innerText = `Step ${stepIndex + 1} of ${totalSteps}`;
            ui.desc.innerHTML = stepData.desc.replace(/\$(.*?)\$/g, '<span class="math-inline">\\($1\\)</span>');

            // Render Main Math Equation
            try {
                katex.render(stepData.math, ui.mathDisplay, {
                    displayMode: true,
                    throwOnError: false,
                    colorIsTextColor: true
                });
            } catch (e) {
                ui.mathDisplay.innerText = "Error rendering math.";
            }

            // Update UI Controls
            ui.btnPrev.disabled = stepIndex === 0;

            // Logic to block progressing if matrix is singular (blocks at step 3)
            if (isSingular && stepIndex >= 3) {
                ui.btnNext.disabled = true;
                ui.singularWarning.classList.remove('hidden');
            } else {
                ui.btnNext.disabled = stepIndex === totalSteps - 1;
                ui.singularWarning.classList.add('hidden');
            }

            // Update Dots
            for (let i = 0; i < totalSteps; i++) {
                const dot = document.getElementById(`dot-${i}`);
                if (i === stepIndex) {
                    dot.className = 'w-3 h-3 rounded-full transition-all duration-300 bg-indigo-600 scale-110 shadow-sm shadow-indigo-300';
                } else if (i < stepIndex) {
                    dot.className = 'w-2 h-2 rounded-full transition-all duration-300 bg-indigo-300';
                } else {
                    dot.className = 'w-2 h-2 rounded-full transition-all duration-300 bg-slate-200';
                }
            }
        };

        if (animate) {
            ui.stepContent.classList.remove('fade-in');
            ui.stepContent.classList.add('fade-out');
            setTimeout(() => {
                updateDOM();
                ui.stepContent.classList.remove('fade-out');
                ui.stepContent.classList.add('fade-in');
            }, 150);
        } else {
            updateDOM();
        }
    };

    // --- Navigation Listeners ---
    ui.btnNext.addEventListener('click', () => {
        if (currentStep < totalSteps - 1) {
            currentStep++;
            renderStep(currentStep);
        }
    });

    ui.btnPrev.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            renderStep(currentStep);
        }
    });

    // Initial Render
    renderStep(currentStep, false);
});