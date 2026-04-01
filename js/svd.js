// Use String.raw to make writing LaTeX matrices much easier (avoids double backslash escaping issues)
const steps = [
    {
        title: "1. The Big Picture: What is SVD?",
        content: `
            <p class="text-lg leading-relaxed mb-4">
                Imagine a Matrix $A$ as a machine that transforms data. It might stretch, squish, and rotate shapes.
                <strong>Singular Value Decomposition (SVD)</strong> is a mathematical microscope that looks at this complex machine and says:
            </p>
            <p class="text-lg leading-relaxed font-semibold italic text-blue-700 mb-4 border-l-4 border-blue-400 pl-4 py-2 bg-blue-50">
                "Any complex transformation can be broken down into exactly three simple steps: A rotation, a stretch, and another rotation."
            </p>
            <p class="text-lg mb-2">When you call <code>np.linalg.svd(A)</code> in Python, it returns three components: <span class="text-blue-600 font-bold">U</span>, <span class="text-green-600 font-bold">S</span>, and <span class="text-orange-600 font-bold">Vᵀ</span>.</p>

            <div class="math-box text-center text-xl">
                $$ \\color{#7e22ce}{A} = \\color{#2563eb}{U} \\cdot \\color{#16a34a}{\\Sigma} \\cdot \\color{#ea580c}{V^T} $$
            </div>

            <ul class="list-disc pl-6 space-y-2 text-md mt-4">
                <li>$\\color{#ea580c}{V^T}$: The initial Rotation.</li>
                <li>$\\color{#16a34a}{\\Sigma}$ (or <strong>S</strong> in Python): The Stretching (scaling).</li>
                <li>$\\color{#2563eb}{U}$: The final Rotation.</li>
            </ul>
            <p class="mt-6 text-sm text-slate-500">Let's walk through how a computer actually calculates this using a real example!</p>
        `
    },
    {
        title: "2. Our Target Matrix",
        content: `
            <p class="text-lg mb-4">Let's look at a concrete 2x2 matrix, <span class="text-purple-700 font-bold">A</span>. This matrix performs some skewing and stretching transformation.</p>

            <div class="math-box text-center text-xl">
                $$ \\color{#7e22ce}{A} = \\begin{bmatrix} 2 & 2 \\\\ -1 & 1 \\end{bmatrix} $$
            </div>

            <p class="text-lg mt-6 mb-4">Our goal is to find the mathematical matrices <span class="text-blue-600 font-bold">U</span>, <span class="text-green-600 font-bold">S (Σ)</span>, and <span class="text-orange-600 font-bold">Vᵀ</span> such that multiplying them together gives us back <span class="text-purple-700 font-bold">A</span>.</p>

            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start space-x-3 mt-8">
                <span class="text-2xl">💡</span>
                <p class="text-sm text-yellow-800">
                    <strong>Think of it like prime factorization:</strong> Just as the number $12$ can be broken down into $2 \\times 2 \\times 3$, a matrix can be broken down into fundamental matrices!
                </p>
            </div>
        `
    },
    {
        title: "3. Finding Vᵀ (The First Rotation)",
        content: `
            <p class="text-lg mb-4">To find <span class="text-orange-600 font-bold">V</span>, we look at the matrix $A^T A$ (A transposed times A). This special multiplication squares our matrix, removing the final rotation and leaving only the stretch and initial rotation.</p>

            <div class="math-box text-md">
                $$ A^T A = \\begin{bmatrix} 2 & -1 \\\\ 2 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & 2 \\\\ -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 5 & 3 \\\\ 3 & 5 \\end{bmatrix} $$
            </div>

            <p class="text-lg mt-6 mb-2">We then find the <strong>Eigenvectors</strong> of this new matrix. Calculating eigenvectors is complex, but mathematically they point in the directions of maximum stretch.</p>

            <ul class="list-disc pl-6 space-y-2 mb-4 text-md">
                <li>Eigenvector 1 ($v_1$): $ \\begin{bmatrix} 1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{bmatrix} $</li>
                <li>Eigenvector 2 ($v_2$): $ \\begin{bmatrix} -1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{bmatrix} $</li>
            </ul>

            <p class="text-lg mb-2">Putting these columns together gives us <span class="text-orange-600 font-bold">V</span>. But the formula requires <span class="text-orange-600 font-bold">Vᵀ</span> (Transposed), so we swap rows and columns:</p>

            <div class="math-box text-center text-xl">
                $$ \\color{#ea580c}{V^T} = \\begin{bmatrix} 1/\\sqrt{2} & 1/\\sqrt{2} \\\\ -1/\\sqrt{2} & 1/\\sqrt{2} \\end{bmatrix} $$
            </div>
        `
    },
    {
        title: "4. Finding S / Σ (The Stretching)",
        content: `
            <p class="text-lg mb-4">Now for the stretching component, <span class="text-green-600 font-bold">S</span> (Mathematically noted as $\\Sigma$).</p>

            <p class="mb-4">We return to our $A^T A$ matrix from the previous step. We calculate its <strong>Eigenvalues</strong>. Our eigenvalues are exactly $8$ and $2$.</p>

            <p class="text-lg mb-4">The singular values (the stretch factors) are simply the <strong>square roots</strong> of these eigenvalues!</p>

            <ul class="list-disc pl-6 space-y-2 text-md mb-6">
                <li>$\\sigma_1 = \\sqrt{8} \\approx 2.83 $</li>
                <li>$\\sigma_2 = \\sqrt{2} \\approx 1.41 $</li>
            </ul>

            <p class="mb-2">We place these along the diagonal of a matrix to create $\\Sigma$:</p>

            <div class="math-box text-center text-xl">
                $$ \\color{#16a34a}{\\Sigma} = \\begin{bmatrix} \\sqrt{8} & 0 \\\\ 0 & \\sqrt{2} \\end{bmatrix} $$
            </div>

            <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg mt-6 text-sm text-blue-800">
                <strong>Python Tip:</strong> When using <code>np.linalg.svd(A)</code>, Python's NumPy doesn't return the whole matrix to save memory. Instead, it returns a 1D array: <code>S = [2.828, 1.414]</code>.
            </div>
        `
    },
    {
        title: "5. Finding U (The Final Rotation)",
        content: `
            <p class="text-lg mb-4">We have <span class="text-green-600 font-bold">S</span> and <span class="text-orange-600 font-bold">V</span>. Now we need the final rotation matrix, <span class="text-blue-600 font-bold">U</span>.</p>

            <p class="mb-4">We find the columns of $U$ using a clever formula that links everything together: $u_i = \\frac{1}{\\sigma_i} A v_i$. Basically, we push our $V$ vectors through the original matrix $A$, and divide by the stretch factor.</p>

            <div class="math-box text-md">
                $$ u_1 = \\frac{1}{\\sqrt{8}} \\begin{bmatrix} 2 & 2 \\\\ -1 & 1 \\end{bmatrix} \\begin{bmatrix} 1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} $$
                <br>
                $$ u_2 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 2 & 2 \\\\ -1 & 1 \\end{bmatrix} \\begin{bmatrix} -1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} $$
            </div>

            <p class="text-lg mt-6 mb-2">Combining these columns, we get our beautiful, clean <span class="text-blue-600 font-bold">U</span> matrix:</p>

            <div class="math-box text-center text-xl">
                $$ \\color{#2563eb}{U} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} $$
            </div>

            <p class="text-sm text-slate-500 mt-2">*(In this specific example, U happens to be the Identity matrix, meaning the final step doesn't rotate it further, but usually it contains complex fractions just like V).*</p>
        `
    },
    {
        title: "6. Putting it all together",
        content: `
            <p class="text-lg mb-6">We did it! We successfully mathematically decomposed our matrix. Let's write out the full $A = U \\Sigma V^T$ equation:</p>

            <div class="math-box overflow-x-auto text-lg flex items-center justify-center space-x-2">
                <span class="font-bold text-purple-700">A</span>
                <span>$=$</span>
                <span class="font-bold text-blue-600">U</span>
                <span class="font-bold text-green-600">$\\Sigma$</span>
                <span class="font-bold text-orange-600">Vᵀ</span>
            </div>

            <div class="math-box overflow-x-auto text-lg mt-4 text-center">
                $$
                \\color{#7e22ce}{\\begin{bmatrix} 2 & 2 \\\\ -1 & 1 \\end{bmatrix}} =
                \\color{#2563eb}{\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}}
                \\cdot
                \\color{#16a34a}{\\begin{bmatrix} \\sqrt{8} & 0 \\\\ 0 & \\sqrt{2} \\end{bmatrix}}
                \\cdot
                \\color{#ea580c}{\\begin{bmatrix} 1/\\sqrt{2} & 1/\\sqrt{2} \\\\ -1/\\sqrt{2} & 1/\\sqrt{2} \\end{bmatrix}}
                $$
            </div>

            <p class="text-lg mt-8">If you perform matrix multiplication on the right side, you will get exactly the original matrix $A$ on the left.</p>

            <div class="bg-gray-100 p-4 rounded-lg mt-6 border-l-4 border-gray-400 font-mono text-sm shadow-inner">
                # In Python:<br>
                import numpy as np<br>
                A = np.array([[2, 2], [-1, 1]])<br>
                U, S, VT = np.linalg.svd(A)<br>
                # Gives you the exact values we just calculated!
            </div>
        `
    },
    {
        title: "7. Why is SVD so incredibly important?",
        content: `
            <p class="text-lg mb-4 font-semibold text-slate-800">So we chopped a matrix into three pieces. Why do data scientists care?</p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 class="font-bold text-blue-800 mb-2">U Matrix (Concepts)</h3>
                    <p class="text-sm text-blue-900">Think of U as grouping your data's columns into "Hidden Concepts". For Netflix, this represents grouping Users by "Taste Genres".</p>
                </div>
                <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h3 class="font-bold text-green-800 mb-2">S Array (Importance)</h3>
                    <p class="text-sm text-green-900">S ranks these concepts by importance. Large numbers = Vital data. Tiny numbers = Noise/Static you can safely delete!</p>
                </div>
                <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <h3 class="font-bold text-orange-800 mb-2">Vᵀ Matrix (Mapping)</h3>
                    <p class="text-sm text-orange-900">Maps the original data back to the concepts. For Netflix, this assigns Movies to the "Taste Genres".</p>
                </div>
            </div>

            <h3 class="text-xl font-bold mt-8 mb-4 border-b pb-2">Real World Superpowers</h3>
            <ul class="space-y-4">
                <li class="flex items-start">
                    <span class="text-2xl mr-3">🖼️</span>
                    <div>
                        <strong>Image Compression:</strong> By deleting the tiny numbers in <span class="text-green-600 font-bold">S</span> and keeping only the big ones, you can compress a 10MB image down to 1MB with almost no visual loss!
                    </div>
                </li>
                <li class="flex items-start">
                    <span class="text-2xl mr-3">🧠</span>
                    <div>
                        <strong>Recommender Systems:</strong> It uncovers hidden links. If User A and User B share similar rows in <span class="text-blue-600 font-bold">U</span>, Netflix knows exactly what to recommend them.
                    </div>
                </li>
            </ul>

            <div class="mt-8 text-center text-blue-600 font-bold text-xl">
                You now understand the mathematical magic of SVD! 🎉
            </div>
        `
    }
];

let currentStep = 0;

function updateUI() {
    const container = document.getElementById('content-container');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const progressBar = document.getElementById('progress-bar');
    const stepCounter = document.getElementById('step-counter');

    // 1. Trigger Fade Out
    container.classList.remove('fade-in');
    container.classList.add('fade-out');

    // 2. Wait for fade out, then change content and fade in
    setTimeout(() => {
        // Update Content
        const step = steps[currentStep];
        container.innerHTML = `
            <h2 class="text-2xl font-bold text-slate-800 mb-6">${step.title}</h2>
            ${step.content}
        `;

        // Update Progress and Counters
        const progressPct = ((currentStep + 1) / steps.length) * 100;
        progressBar.style.width = `${progressPct}%`;
        stepCounter.innerText = `Step ${currentStep + 1} of ${steps.length}`;

        // Update Button States
        btnPrev.disabled = currentStep === 0;

        if (currentStep === steps.length - 1) {
            btnNext.innerHTML = `<span>Finish</span>`;
            btnNext.disabled = true;
            btnNext.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            btnNext.innerHTML = `
                <span>Next Step</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>`;
            btnNext.disabled = false;
            btnNext.classList.remove('opacity-50', 'cursor-not-allowed');
        }

        // Trigger MathJax re-render for the newly injected LaTeX
        if (window.MathJax && window.MathJax.typesetPromise) {
            MathJax.typesetPromise([container]).then(() => {
                // 3. Trigger Fade In after MathJax is done rendering
                container.classList.remove('fade-out');
                container.classList.add('fade-in');
            });
        } else {
            // Fallback if MathJax is slow
            container.classList.remove('fade-out');
            container.classList.add('fade-in');
        }

    }, 400); // 400ms matches the CSS transition time
}

function changeStep(direction) {
    const newStep = currentStep + direction;
    if (newStep >= 0 && newStep < steps.length) {
        currentStep = newStep;
        updateUI();
    }
}

// Initialize first step on load
window.onload = () => {
    // Initial render delay just to ensure MathJax is loaded
    setTimeout(updateUI, 100);
};