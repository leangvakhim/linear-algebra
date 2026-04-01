        // State
        let a = [1, 2, 3];
        let b = [4, 5, 6];
        let step = 0;

        const stepsData = [
            { title: "Initialize Vectors", desc: "Define arrays a and b. We setup a 3x3 matrix to find the determinant for the cross product." },
            { title: "Calculate X component (i)", desc: "Ignore the 'i' column and top row. Cross-multiply the remaining 2x2 matrix." },
            { title: "Calculate Y component (j)", desc: "Ignore the 'j' column. Cross-multiply the remaining. Note the mandatory MINUS sign (-) placed in front for the middle term in matrix expansion." },
            { title: "Calculate Z component (k)", desc: "Ignore the 'k' column and top row. Cross-multiply the remaining 2x2 matrix." },
            { title: "Final Result", desc: "Combine the scalar components into the final orthogonal vector c." }
        ];

        // State Mutators
        function handleNext() { step = Math.min(step + 1, 4); render(); }
        function handlePrev() { step = Math.max(step - 1, 0); render(); }
        function handleReset() { step = 0; render(); }

        function handleInputChange(vector, index, value) {
            const num = parseFloat(value) || 0;
            if (vector === 'a') a[index] = num;
            else b[index] = num;
            step = 0; // Reset to beginning if inputs change
            render();
        }

        // Keyboard navigation
        window.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        });

        // Helper: Matrix cell styling logic
        function getCellStyles(r, c) {
            const base = "flex items-center justify-center p-3 rounded-lg font-mono text-lg transition-all duration-300 ";

            if (step === 0 || step === 4) return base + "bg-white text-slate-800 border border-slate-200 shadow-sm";

            // Header Row behavior
            if (r === 0) {
                if ((step === 1 && c === 0) || (step === 2 && c === 1) || (step === 3 && c === 2)) {
                    return base + "bg-indigo-500 text-white font-bold ring-2 ring-indigo-300 shadow-lg scale-110 z-10";
                }
                return base + "bg-slate-50 text-slate-300 opacity-40 border border-slate-100";
            }

            // Excluded columns based on step
            if ((step === 1 && c === 0) || (step === 2 && c === 1) || (step === 3 && c === 2)) {
                return base + "bg-slate-50 text-slate-300 opacity-40 border border-slate-100";
            }

            // Active cross multiplication cells
            if (step === 1) {
                if ((r === 1 && c === 1) || (r === 2 && c === 2)) return base + "bg-blue-50 text-blue-700 border-2 border-blue-400 font-bold";
                if ((r === 1 && c === 2) || (r === 2 && c === 1)) return base + "bg-red-50 text-red-700 border-2 border-red-400 font-bold";
            }
            if (step === 2) {
                if ((r === 1 && c === 0) || (r === 2 && c === 2)) return base + "bg-blue-50 text-blue-700 border-2 border-blue-400 font-bold";
                if ((r === 1 && c === 2) || (r === 2 && c === 0)) return base + "bg-red-50 text-red-700 border-2 border-red-400 font-bold";
            }
            if (step === 3) {
                if ((r === 1 && c === 0) || (r === 2 && c === 1)) return base + "bg-blue-50 text-blue-700 border-2 border-blue-400 font-bold";
                if ((r === 1 && c === 1) || (r === 2 && c === 0)) return base + "bg-red-50 text-red-700 border-2 border-red-400 font-bold";
            }

            return base + "bg-white text-slate-800 border border-slate-200";
        }

        // Main Render Function
        function render() {
            // 1. Math calculations
            const cx = a[1] * b[2] - a[2] * b[1];
            const cy = -(a[0] * b[2] - a[2] * b[0]);
            const cz = a[0] * b[1] - a[1] * b[0];

            // 2. Sync Inputs
            for (let i = 0; i < 3; i++) {
                document.getElementById(`input-a-${i}`).value = a[i];
                document.getElementById(`input-b-${i}`).value = b[i];
            }

            // 3. Update Matrix
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const el = document.getElementById(`matrix-${r}-${c}`);
                    el.className = getCellStyles(r, c);
                    if (r === 1) el.innerText = a[c];
                    if (r === 2) el.innerText = b[c];
                }
            }

            // 4. Update Math Display Panel
            const mathDisplay = document.getElementById('math-display');
            if (step === 0) {
                mathDisplay.innerHTML = `<span class="text-slate-500 italic">Waiting to start calculation...</span>`;
            } else if (step === 1) {
                mathDisplay.innerHTML = `
          <div class="text-xl font-mono text-center">
            <div>c_x = (<span class="text-blue-600">${a[1]}</span> * <span class="text-blue-600">${b[2]}</span>) - (<span class="text-red-600">${a[2]}</span> * <span class="text-red-600">${b[1]}</span>)</div>
            <div class="mt-2 font-bold text-indigo-700">= ${cx}</div>
          </div>`;
            } else if (step === 2) {
                mathDisplay.innerHTML = `
          <div class="text-xl font-mono text-center">
            <div>c_y = - ( (<span class="text-blue-600">${a[0]}</span> * <span class="text-blue-600">${b[2]}</span>) - (<span class="text-red-600">${a[2]}</span> * <span class="text-red-600">${b[0]}</span>) )</div>
            <div class="mt-2 font-bold text-indigo-700">= ${cy}</div>
          </div>`;
            } else if (step === 3) {
                mathDisplay.innerHTML = `
          <div class="text-xl font-mono text-center">
            <div>c_z = (<span class="text-blue-600">${a[0]}</span> * <span class="text-blue-600">${b[1]}</span>) - (<span class="text-red-600">${a[1]}</span> * <span class="text-red-600">${b[0]}</span>)</div>
            <div class="mt-2 font-bold text-indigo-700">= ${cz}</div>
          </div>`;
            } else if (step === 4) {
                mathDisplay.innerHTML = `
          <div class="text-2xl font-mono text-center font-bold text-indigo-700">
            c = [ ${cx}, ${cy}, ${cz} ]
          </div>`;
            }

            // 5. Update Step Description
            document.getElementById('step-number').innerText = step;
            document.getElementById('step-title').innerText = stepsData[step].title;
            document.getElementById('step-desc').innerText = stepsData[step].desc;

            // 6. Update Python Code Panel (Light Theme Version)
            const codeLines = [
                { text: `import numpy as np`, active: step === 0 },
                { text: ` `, active: step === 0 },
                { text: `a = np.array([${a.join(', ')}])`, active: step === 0 },
                { text: `b = np.array([${b.join(', ')}])`, active: step === 0 },
                { text: ` `, active: false },
                { text: `# Step 1: Calculate X component (i)`, active: step === 1 },
                { text: `c_x = a[1]*b[2] - a[2]*b[1]`, active: step === 1 },
                { text: `# c_x = ${a[1]}*${b[2]} - ${a[2]}*${b[1]} = ${cx}`, active: step === 1 },
                { text: ` `, active: false },
                { text: `# Step 2: Calculate Y component (j)`, active: step === 2 },
                { text: `c_y = -(a[0]*b[2] - a[2]*b[0])`, active: step === 2 },
                { text: `# c_y = -(${a[0]}*${b[2]} - ${a[2]}*${b[0]}) = ${cy}`, active: step === 2 },
                { text: ` `, active: false },
                { text: `# Step 3: Calculate Z component (k)`, active: step === 3 },
                { text: `c_z = a[0]*b[1] - a[1]*b[0]`, active: step === 3 },
                { text: `# c_z = ${a[0]}*${b[1]} - ${a[1]}*${b[0]} = ${cz}`, active: step === 3 },
                { text: ` `, active: false },
                { text: `# Final Cross Product Vector`, active: step === 4 },
                { text: `c = np.array([c_x, c_y, c_z])`, active: step === 4 },
                { text: `print(c) # Output: [${cx} ${cy} ${cz}]`, active: step === 4 },
                { text: ` `, active: false },
                { text: `# This is exactly what numpy does:`, active: step === 4 },
                { text: `# np.cross(a, b) == [${cx} ${cy} ${cz}]`, active: step === 4 }
            ];

            const codeHtml = codeLines.map(line => {
                const classes = line.active
                    ? 'bg-indigo-100 border-indigo-500 text-indigo-900 font-semibold shadow-sm'
                    : 'border-transparent text-slate-600';
                return `<div class="px-4 py-1 border-l-4 font-mono text-sm whitespace-pre transition-colors duration-200 ${classes}">${line.text}</div>`;
            }).join('');
            document.getElementById('code-container').innerHTML = codeHtml;

            // 7. Update Buttons Status
            const btnPrev = document.getElementById('btn-prev');
            const btnNext = document.getElementById('btn-next');

            if (step === 0) {
                btnPrev.disabled = true;
                btnPrev.className = "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 bg-slate-200 text-slate-400 cursor-not-allowed";
            } else {
                btnPrev.disabled = false;
                btnPrev.className = "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 bg-indigo-600 text-white hover:bg-indigo-500 hover:-translate-x-1 shadow-lg hover:shadow-indigo-500/30";
            }

            if (step === 4) {
                btnNext.disabled = true;
                btnNext.className = "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 bg-slate-200 text-slate-400 cursor-not-allowed";
            } else {
                btnNext.disabled = false;
                btnNext.className = "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 bg-indigo-600 text-white hover:bg-indigo-500 hover:translate-x-1 shadow-lg hover:shadow-indigo-500/30";
            }
        }

        // Initialize the view on load
        render();