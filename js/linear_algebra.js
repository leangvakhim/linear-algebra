// --- Data Definitions ---
const concepts = {
    scalar: {
        id: 'scalar',
        title: 'Scalar (Rank-0)',
        icon: 'S',
        color: 'text-emerald-600',
        bg: 'bg-emerald-500',
        border: 'border-emerald-500',
        description: 'A scalar is a single, fundamental numerical value. It possesses only magnitude (size) and no direction. It is the fundamental building block of all other linear algebra structures.',
        math: `
            <p class="mb-2 text-slate-600">Represented by a single lowercase letter (usually italicized):</p>
            <div class="bg-white p-4 rounded-lg math-font text-emerald-600 text-lg border border-slate-200 flex flex-col gap-2 shadow-sm">
                <span>x = 42</span>
                <span>λ = 3.1415</span>
                <span>mass = 50 kg</span>
            </div>
        `,
        details: `
            <ul class="list-disc list-inside space-y-2 text-slate-600">
                <li><strong>Dimensions:</strong> 0D (Zero-dimensional)</li>
                <li><strong>Programming equivalent:</strong> A primitive number variable (e.g., <code class="math-font text-xs bg-slate-100 text-slate-700 px-1 py-0.5 rounded border border-slate-200">let x = 5;</code>)</li>
                <li><strong>Operations:</strong> Standard arithmetic (addition, subtraction, multiplication, division).</li>
            </ul>
        `
    },
    vector: {
        id: 'vector',
        title: 'Vector (Rank-1)',
        icon: 'V',
        color: 'text-blue-600',
        bg: 'bg-blue-500',
        border: 'border-blue-500',
        description: 'A vector is an ordered 1D array of scalars. Mathematically, it represents both magnitude and direction in space. It represents a specific point or a directed arrow from the origin in an n-dimensional space.',
        math: `
            <p class="mb-2 text-slate-600">Represented by a bold lowercase letter or with an arrow over it:</p>
            <div class="bg-white p-4 rounded-lg math-font text-blue-600 text-lg border border-slate-200 flex items-center gap-4 shadow-sm">
                <span>v = </span>
                <div class="matrix-bracket flex flex-col items-center gap-1 text-base text-slate-800">
                    <span>x₁</span>
                    <span>x₂</span>
                    <span>x₃</span>
                </div>
                <span class="text-slate-400 mx-2">or</span>
                <span>u = [ 2, -1, 5 ]</span>
            </div>
        `,
        details: `
            <ul class="list-disc list-inside space-y-2 text-slate-600">
                <li><strong>Dimensions:</strong> 1D (One-dimensional array)</li>
                <li><strong>Programming equivalent:</strong> A standard array or list (e.g., <code class="math-font text-xs bg-slate-100 text-slate-700 px-1 py-0.5 rounded border border-slate-200">const v = [1, 2, 3];</code>)</li>
                <li><strong>Operations:</strong> Dot product, cross product, vector addition, scalar multiplication.</li>
            </ul>
        `
    },
    matrix: {
        id: 'matrix',
        title: 'Matrix (Rank-2)',
        icon: 'M',
        color: 'text-purple-600',
        bg: 'bg-purple-500',
        border: 'border-purple-500',
        description: 'A matrix is a 2D grid (rows and columns) of numbers. Matrices are used to represent systems of linear equations, linear transformations (like scaling or rotating space), and datasets.',
        math: `
            <p class="mb-2 text-slate-600">Represented by an uppercase bold or italicized letter:</p>
            <div class="bg-white p-4 rounded-lg math-font text-purple-600 text-lg border border-slate-200 flex items-center gap-4 shadow-sm">
                <span>A = </span>
                <div class="matrix-bracket flex flex-col gap-1 text-base text-center text-slate-800">
                    <div class="flex gap-4"><span>a₁₁</span><span>a₁₂</span></div>
                    <div class="flex gap-4"><span>a₂₁</span><span>a₂₂</span></div>
                    <div class="flex gap-4"><span>a₃₁</span><span>a₃₂</span></div>
                </div>
                <span class="text-sm text-slate-400 ml-2">(3×2 Matrix)</span>
            </div>
        `,
        details: `
            <ul class="list-disc list-inside space-y-2 text-slate-600">
                <li><strong>Dimensions:</strong> 2D (Rows × Columns)</li>
                <li><strong>Programming equivalent:</strong> An array of arrays (e.g., <code class="math-font text-xs bg-slate-100 text-slate-700 px-1 py-0.5 rounded border border-slate-200">const m = [[1,2], [3,4]];</code>)</li>
                <li><strong>Operations:</strong> Matrix multiplication, transposition, inversion, determinants.</li>
            </ul>
        `
    },
    tensor: {
        id: 'tensor',
        title: 'Tensor (Rank-N)',
        icon: 'T',
        color: 'text-orange-600',
        bg: 'bg-orange-500',
        border: 'border-orange-500',
        description: 'A tensor is a generalized mathematical structure containing multi-dimensional arrays of numbers. A scalar is a Rank-0 tensor, a vector is Rank-1, and a matrix is Rank-2. A Rank-3 tensor can be visualized as a 3D cube of numbers (like an RGB image with width, height, and color channels).',
        math: `
            <p class="mb-2 text-slate-600">Represented usually by a bold uppercase letter or Calligraphic font:</p>
            <div class="bg-white p-4 rounded-lg math-font text-orange-600 text-lg border border-slate-200 flex flex-col gap-2 shadow-sm">
                <span>𝓣 ∈ ℝ<sup> c × h × w</sup></span>
                <span class="text-sm text-slate-500 mt-2">Example: An RGB image tensor of shape (3, 256, 256)</span>
                <span class="text-sm text-slate-500">T<sub>i,j,k</sub> = value at channel i, row j, column k</span>
            </div>
        `,
        details: `
            <ul class="list-disc list-inside space-y-2 text-slate-600">
                <li><strong>Dimensions:</strong> ND (N-dimensional, usually ≥ 3)</li>
                <li><strong>Programming equivalent:</strong> Deeply nested arrays or specialized objects in libraries like TensorFlow / PyTorch.</li>
                <li><strong>Operations:</strong> Tensor contraction, reshaping, broadcasting.</li>
            </ul>
        `
    }
};

let currentConcept = 'scalar';

// --- DOM Elements ---
const navMenu = document.getElementById('navMenu');
const infoPanel = document.getElementById('infoPanel');
const visualizerContainer = document.getElementById('visualizerContainer');
const randomizeBtn = document.getElementById('randomizeBtn');

// --- Utility Functions ---
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomFloat = (min, max) => (Math.random() * (max - min) + min).toFixed(2);

// --- Initialization ---
function init() {
    renderNav();
    setConcept(currentConcept);

    randomizeBtn.addEventListener('click', () => {
        renderVisualizer(currentConcept, true);

        // Add a small rotation animation to icon
        const icon = randomizeBtn.querySelector('svg');
        icon.style.transform = 'rotate(180deg)';
        icon.style.transition = 'transform 0.3s ease';
        setTimeout(() => { icon.style.transform = 'rotate(0deg)'; }, 300);
    });
}

// --- Navigation ---
function renderNav() {
    navMenu.innerHTML = '';
    Object.values(concepts).forEach(concept => {
        const btn = document.createElement('button');
        btn.className = `flex items-center gap-3 p-3 rounded-lg transition-all text-left min-w-[150px] md:min-w-0 ${currentConcept === concept.id ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 border border-transparent'}`;
        btn.onclick = () => setConcept(concept.id);

        btn.innerHTML = `
            <div class="w-8 h-8 rounded flex items-center justify-center font-bold math-font ${currentConcept === concept.id ? concept.bg + ' text-white' : 'bg-white text-slate-500 border border-slate-200 shadow-sm'}">
                ${concept.icon}
            </div>
            <span class="font-semibold">${concept.title.split(' ')[0]}</span>
        `;
        navMenu.appendChild(btn);
    });
}

function setConcept(id) {
    currentConcept = id;
    renderNav();
    renderInfo(id);
    renderVisualizer(id, true);
}

// --- Info Rendering ---
function renderInfo(id) {
    const data = concepts[id];

    // Remove animation class and force reflow to restart animation
    infoPanel.classList.remove('fade-in');
    void infoPanel.offsetWidth;
    infoPanel.classList.add('fade-in');

    infoPanel.innerHTML = `
        <div>
            <h2 class="text-3xl font-bold mb-2 flex items-center gap-3">
                <span class="${data.color}">${data.title}</span>
            </h2>
            <p class="text-slate-600 text-lg leading-relaxed">${data.description}</p>
        </div>

        <div class="bg-slate-50 rounded-xl p-5 border border-slate-200 shadow-sm">
            <h3 class="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">Mathematical Notation</h3>
            ${data.math}
        </div>

        <div class="bg-slate-50 rounded-xl p-5 border border-slate-200 shadow-sm">
            <h3 class="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">Technical Details</h3>
            ${data.details}
        </div>
    `;
}

// --- Visualizer Rendering ---
function renderVisualizer(id, randomize = false) {
    visualizerContainer.innerHTML = ''; // Clear
    const data = concepts[id];

    if (id === 'scalar') {
        renderScalar(randomize);
    } else if (id === 'vector') {
        renderVector(randomize);
    } else if (id === 'matrix') {
        renderMatrix(randomize);
    } else if (id === 'tensor') {
        renderTensor(randomize);
    }
}

function createBox(val, colorClass, borderClass, size = 'w-16 h-16') {
    const box = document.createElement('div');
    box.className = `${size} bg-white border-2 ${borderClass} rounded flex items-center justify-center math-font text-xl font-bold ${colorClass} shadow-sm`;
    box.innerText = val;
    return box;
}

function renderScalar(randomize) {
    const val = randomize ? getRandomFloat(-99.9, 99.9) : "42.0";
    const wrapper = document.createElement('div');
    wrapper.className = "flex flex-col items-center gap-4 fade-in";

    const box = createBox(val, concepts.scalar.color, concepts.scalar.border, 'w-32 h-32 text-3xl');
    // Add a pulse effect to emphasize it's a single point of data
    box.classList.add('animate-pulse');
    box.style.boxShadow = '0 0 30px rgba(5, 150, 105, 0.15)'; // Emerald glow on light bg

    wrapper.innerHTML = `<div class="text-emerald-600 math-font text-xl mb-2 font-bold">x = </div>`;
    wrapper.appendChild(box);
    wrapper.innerHTML += `<div class="mt-4 text-slate-500 text-sm text-center">A single value in a 0D space.<br>Shape: ()</div>`;

    visualizerContainer.appendChild(wrapper);
}

function renderVector(randomize) {
    // Draw a 1D Array and a 2D Arrow representation
    const length = 3;
    const vals = Array.from({ length }, () => randomize ? getRandomInt(-9, 9) : getRandomInt(1, 9));

    const wrapper = document.createElement('div');
    wrapper.className = "flex flex-col items-center gap-8 w-full fade-in";

    // 1. Array Representation
    const arrayDiv = document.createElement('div');
    arrayDiv.className = "flex items-center gap-4";
    arrayDiv.innerHTML = `<div class="text-blue-600 math-font text-xl font-bold">v = </div>`;

    const bracketDiv = document.createElement('div');
    bracketDiv.className = "matrix-bracket flex gap-2 p-2";

    vals.forEach(val => {
        bracketDiv.appendChild(createBox(val, concepts.vector.color, concepts.vector.border, 'w-14 h-14 text-lg'));
    });
    arrayDiv.appendChild(bracketDiv);

    // 2. Graphical Arrow Representation (using Canvas)
    const canvasWrapper = document.createElement('div');
    canvasWrapper.className = "relative w-48 h-48 bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden";
    canvasWrapper.innerHTML = `<canvas id="vectorCanvas" width="192" height="192"></canvas>`;

    wrapper.appendChild(arrayDiv);
    wrapper.appendChild(canvasWrapper);
    wrapper.innerHTML += `<div class="text-slate-500 text-sm">A 1D array. Shape: (${length},)</div>`;

    visualizerContainer.appendChild(wrapper);

    // Draw on canvas
    const canvas = document.getElementById('vectorCanvas');
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // Draw Grid
    ctx.strokeStyle = '#e2e8f0'; // slate-200
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy); // X axis
    ctx.moveTo(cx, 0); ctx.lineTo(cx, canvas.height); // Y axis
    ctx.stroke();

    // Draw Vector Arrow (taking first two values for 2D representation)
    const vx = vals[0] * 8; // Scale up for visibility
    const vy = vals[1] * -8; // Invert Y for canvas coordinates

    const targetX = cx + vx;
    const targetY = cy + vy;

    ctx.strokeStyle = '#2563eb'; // blue-600
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(targetX, targetY);
    ctx.stroke();

    // Draw Arrow Head
    const angle = Math.atan2(targetY - cy, targetX - cx);
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.moveTo(targetX, targetY);
    ctx.lineTo(targetX - 10 * Math.cos(angle - Math.PI / 6), targetY - 10 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(targetX - 10 * Math.cos(angle + Math.PI / 6), targetY - 10 * Math.sin(angle + Math.PI / 6));
    ctx.fill();

    // Draw Dot at origin
    ctx.fillStyle = '#0f172a'; // slate-900
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
}

function renderMatrix(randomize) {
    const rows = 3;
    const cols = 4;

    const wrapper = document.createElement('div');
    wrapper.className = "flex flex-col items-center gap-6 fade-in";

    const matrixContainer = document.createElement('div');
    matrixContainer.className = "flex items-center gap-4";
    matrixContainer.innerHTML = `<div class="text-purple-600 math-font text-xl font-bold">M = </div>`;

    const bracketDiv = document.createElement('div');
    bracketDiv.className = "matrix-bracket flex flex-col gap-2 p-3 bg-slate-50/50 rounded";

    for (let r = 0; r < rows; r++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = "flex gap-2";
        for (let c = 0; c < cols; c++) {
            const val = randomize ? getRandomInt(-9, 9) : (r * cols + c + 1);
            // Fade borders slightly from top-left to bottom-right
            const opacity = 1 - ((r + c) / (rows + cols)) * 0.4;
            const box = createBox(val, concepts.matrix.color, concepts.matrix.border, 'w-12 h-12 text-base');
            box.style.borderColor = `rgba(147, 51, 234, ${opacity})`; // purple-600 based
            rowDiv.appendChild(box);
        }
        bracketDiv.appendChild(rowDiv);
    }

    matrixContainer.appendChild(bracketDiv);
    wrapper.appendChild(matrixContainer);
    wrapper.innerHTML += `<div class="text-slate-500 text-sm text-center mt-2">A 2D grid of numbers.<br>Shape: (${rows}, ${cols})</div>`;

    visualizerContainer.appendChild(wrapper);
}

function renderTensor(randomize) {
    const depth = 3; // Channels (e.g. RGB)
    const rows = 3;
    const cols = 3;

    const wrapper = document.createElement('div');
    wrapper.className = "flex flex-col items-center justify-center w-full h-full fade-in tensor-container";

    const isoWrapper = document.createElement('div');
    isoWrapper.className = "isometric relative w-48 h-48 ml-12 mt-12";

    const colors = ['border-orange-500', 'border-rose-500', 'border-amber-500'];
    const textColors = ['text-orange-600', 'text-rose-600', 'text-amber-600'];

    for (let d = 0; d < depth; d++) {
        const layer = document.createElement('div');
        // Stack layers on Z axis - updated to white mode
        layer.className = "absolute top-0 left-0 bg-white/90 backdrop-blur-sm p-2 grid gap-1 border border-slate-200 rounded shadow-[0_0_15px_rgba(0,0,0,0.08)]";
        layer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        layer.style.transform = `translateZ(${d * 40}px)`; // Spacing between layers

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const val = randomize ? getRandomInt(0, 9) : (d + 1);
                const box = createBox(val, textColors[d], colors[d], 'w-10 h-10 text-sm');
                box.style.borderWidth = '1px';
                box.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                layer.appendChild(box);
            }
        }
        isoWrapper.appendChild(layer);
    }

    wrapper.appendChild(isoWrapper);

    const label = document.createElement('div');
    label.className = "text-slate-600 text-sm text-center mt-16";
    label.innerHTML = `A 3D array (Rank-3 Tensor) shown as stacked matrices.<br>Shape: (${depth}, ${rows}, ${cols})<br><span class="text-xs text-orange-600 mt-1 block font-semibold">Hover to inspect 3D structure</span>`;

    wrapper.appendChild(label);
    visualizerContainer.appendChild(wrapper);
}

// Run application
init();