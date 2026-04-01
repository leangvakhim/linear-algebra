// Using String.raw allows us to write LaTeX with single backslashes safely!
const steps = [
    {
        title: "The Core Concept",
        content: String.raw`
            <p>Imagine a matrix $A$ acting on a vector $\mathbf{v}$. Usually, multiplying a matrix by a vector changes the vector's direction and length.</p>
            <p>But for a given matrix, there are special vectors that <strong>do not change direction</strong> when multiplied. They are only stretched or shrunk. These are called <strong>Eigenvectors</strong>, and the amount they stretch is the <strong>Eigenvalue</strong> ($\lambda$).</p>
            <div class="bg-indigo-50 p-4 rounded-lg border border-indigo-100 my-4 text-center">
                The fundamental equation is:
                $$ A \mathbf{v} = \lambda \mathbf{v} $$
            </div>
            <p>Let's calculate this manually for a simple matrix: $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$</p>
        `
    },
    {
        title: "The Setup",
        content: String.raw`
            <p>To solve $A \mathbf{v} = \lambda \mathbf{v}$, we move everything to one side:</p>
            $$ A \mathbf{v} - \lambda \mathbf{v} = \mathbf{0} $$
            <p>We can factor out $\mathbf{v}$ by using the Identity Matrix ($I$):</p>
            $$ (A - \lambda I)\mathbf{v} = \mathbf{0} $$
            <p>For our specific matrix $A$, this subtraction looks like:</p>
            $$ \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix} - \begin{bmatrix} \lambda & 0 \\ 0 & \lambda \end{bmatrix} = \begin{bmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{bmatrix} $$
            <p class="text-sm italic text-slate-500 mt-2">Note: If $\mathbf{v}$ is just zero, it's useless. For a non-zero eigenvector $\mathbf{v}$ to exist, the determinant of this new matrix must be exactly zero.</p>
        `
    },
    {
        title: "The Characteristic Equation",
        content: String.raw`
            <p>To find the eigenvalues ($\lambda$), we set the determinant to zero. This is called the <strong>Characteristic Equation</strong>.</p>
            $$ \det \begin{bmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{bmatrix} = 0 $$
            <p>The determinant of a 2x2 matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is $(ad - bc)$. Let's calculate it:</p>
            $$ (2-\lambda)(2-\lambda) - (1)(1) = 0 $$
            $$ (\lambda^2 - 4\lambda + 4) - 1 = 0 $$
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mt-4 text-center">
                $$ \lambda^2 - 4\lambda + 3 = 0 $$
            </div>
        `
    },
    {
        title: "Finding the Eigenvalues (λ)",
        content: String.raw`
            <p>Now we just need to solve the quadratic polynomial we just found:</p>
            $$ \lambda^2 - 4\lambda + 3 = 0 $$
            <p>We can factor this equation easily by finding two numbers that multiply to 3 and add up to -4. Those numbers are -3 and -1.</p>
            $$ (\lambda - 3)(\lambda - 1) = 0 $$
            <p>This gives us our two <strong>Eigenvalues</strong>!</p>
            <div class="flex justify-center gap-8 mt-4">
                <div class="bg-indigo-100 text-indigo-800 px-6 py-3 rounded-lg font-bold text-xl">
                    $\lambda_1 = 3$
                </div>
                <div class="bg-indigo-100 text-indigo-800 px-6 py-3 rounded-lg font-bold text-xl">
                    $\lambda_2 = 1$
                </div>
            </div>
        `
    },
    {
        title: "Finding Eigenvector 1 (for λ = 3)",
        content: String.raw`
            <p>Now that we have $\lambda_1 = 3$, we plug it back into our setup equation: $(A - \lambda I)\mathbf{v} = \mathbf{0}$</p>
            $$ \begin{bmatrix} 2-3 & 1 \\ 1 & 2-3 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} $$
            $$ \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} $$
            <p>This translates to the equation: $-x + y = 0$, which means $x = y$.</p>
            <p>We can pick any numbers that fit this rule. The simplest choice is $x=1, y=1$.</p>
            <div class="text-center mt-2">
                <strong>First Eigenvector:</strong> $\quad \mathbf{v_1} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$
            </div>
        `
    },
    {
        title: "Finding Eigenvector 2 (for λ = 1)",
        content: String.raw`
            <p>We do the exact same thing for our second eigenvalue, $\lambda_2 = 1$:</p>
            $$ \begin{bmatrix} 2-1 & 1 \\ 1 & 2-1 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} $$
            $$ \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} $$
            <p>This translates to the equation: $x + y = 0$, which means $x = -y$.</p>
            <p>The simplest choice here is $x=-1, y=1$.</p>
            <div class="text-center mt-2">
                <strong>Second Eigenvector:</strong> $\quad \mathbf{v_2} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$
            </div>
        `
    },
    {
        title: "Connecting back to np.linalg.eig()",
        content: String.raw`
            <p>You just did the exact math that Python does under the hood!</p>
            <p>If you run this code in Python:</p>
            <pre class="bg-slate-800 text-green-400 p-3 rounded text-sm overflow-x-auto my-3"><code>import numpy as np
A = np.array([[2, 1], [1, 2]])
eigenvalues, eigenvectors = np.linalg.eig(A)</code></pre>
            <p><strong>Python Output:</strong></p>
            <ul class="list-disc pl-6 space-y-2 mt-2">
                <li><code>eigenvalues</code> will be <code>[3., 1.]</code></li>
                <li><code>eigenvectors</code> will be <code>[[0.707, -0.707], [0.707, 0.707]]</code></li>
            </ul>
            <p class="text-sm bg-blue-50 p-3 rounded border border-blue-200 mt-4">
                <strong>Wait, why are the vectors decimals?</strong><br>
                NumPy automatically <em>normalizes</em> eigenvectors so their total length is 1. If you take our vector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and divide it by its length ($\sqrt{2}$), you get $\begin{bmatrix} 1/\sqrt{2} \\ 1/\sqrt{2} \end{bmatrix} \approx \begin{bmatrix} 0.707 \\ 0.707 \end{bmatrix}$. They point in the exact same mathematical direction!
            </p>
        `
    },
    {
        title: "Why does this matter in ML & DL?",
        content: String.raw`
            <p>You might be wondering: <em>"Why do I need to find the vectors that don't change direction?"</em> In Machine Learning and Deep Learning, eigenvalues and eigenvectors are the secret engines behind many powerful algorithms!</p>
            <div class="space-y-4 mt-4">
                <div class="bg-white p-4 rounded-lg border-l-4 border-indigo-500 shadow-sm">
                    <h3 class="font-bold text-slate-800">1. Dimensionality Reduction (PCA)</h3>
                    <p class="text-sm mt-1 text-slate-600">If you have data with 1,000 features, analyzing it is very slow. <strong>Principal Component Analysis (PCA)</strong> uses eigenvectors to find the "primary directions" where your data spreads out the most. The eigenvalues tell you <em>how important</em> each direction is, letting you compress 1,000 features down to 10 without losing the big picture.</p>
                </div>
                <div class="bg-white p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
                    <h3 class="font-bold text-slate-800">2. Network Analysis</h3>
                    <p class="text-sm mt-1 text-slate-600">Algorithms like Google's original <strong>PageRank</strong> or social network friend recommendations use eigenvectors to figure out which nodes (websites or people) are the absolute most important in a giant, interconnected web.</p>
                </div>
                <div class="bg-white p-4 rounded-lg border-l-4 border-purple-500 shadow-sm">
                    <h3 class="font-bold text-slate-800">3. Deep Learning Stability</h3>
                    <p class="text-sm mt-1 text-slate-600">In neural networks (especially Recurrent Neural Networks), multiplying weight matrices over and over can cause the math to "explode" to infinity or "vanish" to zero. By keeping the eigenvalues of these weight matrices close to 1, researchers ensure the network learns stably.</p>
                </div>
            </div>
        `
    }
];

let currentStep = 0;

// DOM Elements
const titleEl = document.getElementById('step-title');
const descEl = document.getElementById('step-description');
const counterEl = document.getElementById('step-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const dotsContainer = document.getElementById('dots-container');
const contentContainer = document.getElementById('content-container');

// Initialize dots
function initDots() {
    steps.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `w-2 h-2 rounded-full transition-colors ${index === 0 ? 'bg-indigo-600' : 'bg-slate-300'}`;
        dot.id = `dot-${index}`;
        dotsContainer.appendChild(dot);
    });
}

function updateUI() {
    // Animation out
    contentContainer.classList.remove('fade-in');
    contentContainer.classList.add('fade-out');

    setTimeout(() => {
        // Update content
        const step = steps[currentStep];
        titleEl.innerHTML = step.title;
        descEl.innerHTML = step.content;
        counterEl.innerText = `Step ${currentStep + 1} of ${steps.length}`;

        // Update Progress bar
        const progressPercentage = ((currentStep + 1) / steps.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Update Dots
        steps.forEach((_, index) => {
            const dot = document.getElementById(`dot-${index}`);
            if (index === currentStep) {
                dot.className = 'w-2 h-2 rounded-full transition-colors bg-indigo-600 scale-125';
            } else if (index < currentStep) {
                dot.className = 'w-2 h-2 rounded-full transition-colors bg-indigo-400';
            } else {
                dot.className = 'w-2 h-2 rounded-full transition-colors bg-slate-300';
            }
        });

        // Render Math with KaTeX
        renderMathInElement(descEl, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ],
            throwOnError: false
        });

        // Animation in
        contentContainer.classList.remove('fade-out');
        contentContainer.classList.add('fade-in');

        // Update Buttons
        prevBtn.disabled = currentStep === 0;

        if (currentStep === steps.length - 1) {
            nextBtn.innerHTML = `
                Finish
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
            `;
            nextBtn.classList.replace('bg-indigo-600', 'bg-green-600');
            nextBtn.classList.replace('hover:bg-indigo-700', 'hover:bg-green-700');
            nextBtn.classList.replace('shadow-indigo-200', 'shadow-green-200');
        } else {
            nextBtn.innerHTML = `
                Next Step
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            `;
            nextBtn.classList.replace('bg-green-600', 'bg-indigo-600');
            nextBtn.classList.replace('hover:bg-green-700', 'hover:bg-indigo-700');
            nextBtn.classList.replace('shadow-green-200', 'shadow-indigo-200');
        }

    }, 300); // Matches the CSS transition time
}

// Event Listeners
prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        updateUI();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentStep < steps.length - 1) {
        currentStep++;
        updateUI();
    } else {
        // Optional: Action on finish, like a reset or celebration alert
        currentStep = 0;
        updateUI();
    }
});

// Initialize when window loads to ensure KaTeX is ready
window.addEventListener('DOMContentLoaded', () => {
    initDots();
    // Minor delay to ensure KaTeX scripts loaded from CDN are fully parsed
    setTimeout(updateUI, 100);
});