let matrixA = [];
let matrixB = [];
let rows = 3;
let cols = 3;

function generateMatrices() {
    rows = parseInt(document.getElementById('rows').value);
    cols = parseInt(document.getElementById('cols').value);
    
    if (rows < 1 || rows > 10 || cols < 1 || cols > 10) {
        alert('Ukuran matriks harus antara 1x1 dan 10x10');
        return;
    }
    
    generateMatrix('matrixA', 'A');
    generateMatrix('matrixB', 'B');
}

function generateMatrix(containerId, matrixName) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.step = 'any';
            input.value = Math.floor(Math.random() * 10);
            input.id = `${matrixName}_${i}_${j}`;
            container.appendChild(input);
        }
    }
}

function getMatrix(matrixName) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            const value = parseFloat(document.getElementById(`${matrixName}_${i}_${j}`).value) || 0;
            matrix[i][j] = value;
        }
    }
    return matrix;
}

function displayResult(matrix, title = 'Hasil') {
    const resultDiv = document.getElementById('result');
    
    if (!matrix || matrix.length === 0) {
        resultDiv.innerHTML = '<p class="error">Tidak ada hasil untuk ditampilkan</p>';
        return;
    }
    
    let html = `<h4>${title}</h4>`;
    
    if (typeof matrix === 'number') {
        html += `<p>Hasil: ${matrix.toFixed(4)}</p>`;
    } else {
        html += '<div class="result-matrix" style="grid-template-columns: repeat(' + matrix[0].length + ', 1fr)">';
        
        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[i].length; j++) {
                html += `<div class="result-cell">${matrix[i][j].toFixed(2)}</div>`;
            }
        }
        html += '</div>';
    }
    
    resultDiv.innerHTML = html;
}

function addMatrices() {
    const A = getMatrix('A');
    const B = getMatrix('B');
    
    if (A.length !== B.length || A[0].length !== B[0].length) {
        displayError('Ukuran matriks tidak sama untuk penjumlahan');
        return;
    }
    
    const result = [];
    for (let i = 0; i < rows; i++) {
        result[i] = [];
        for (let j = 0; j < cols; j++) {
            result[i][j] = A[i][j] + B[i][j];
        }
    }
    
    displayResult(result, 'A + B');
}

function subtractMatrices() {
    const A = getMatrix('A');
    const B = getMatrix('B');
    
    if (A.length !== B.length || A[0].length !== B[0].length) {
        displayError('Ukuran matriks tidak sama untuk pengurangan');
        return;
    }
    
    const result = [];
    for (let i = 0; i < rows; i++) {
        result[i] = [];
        for (let j = 0; j < cols; j++) {
            result[i][j] = A[i][j] - B[i][j];
        }
    }
    
    displayResult(result, 'A - B');
}

function multiplyMatrices() {
    const A = getMatrix('A');
    const B = getMatrix('B');
    
    if (A[0].length !== B.length) {
        displayError('Jumlah kolom A harus sama dengan jumlah baris B untuk perkalian');
        return;
    }
    
    const result = [];
    for (let i = 0; i < A.length; i++) {
        result[i] = [];
        for (let j = 0; j < B[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < A[0].length; k++) {
                sum += A[i][k] * B[k][j];
            }
            result[i][j] = sum;
        }
    }
    
    displayResult(result, 'A × B');
}

function transposeMatrix(matrixName) {
    const matrix = getMatrix(matrixName);
    const result = [];
    
    for (let i = 0; i < matrix[0].length; i++) {
        result[i] = [];
        for (let j = 0; j < matrix.length; j++) {
            result[i][j] = matrix[j][i];
        }
    }
    
    displayResult(result, `Transpose ${matrixName}`);
}

function determinantMatrix(matrixName) {
    const matrix = getMatrix(matrixName);
    
    if (matrix.length !== matrix[0].length) {
        displayError('Matriks harus berbentuk persegi untuk determinan');
        return;
    }
    
    const det = calculateDeterminant(matrix);
    displayResult(det, `Determinan ${matrixName}`);
}

function calculateDeterminant(matrix) {
    const n = matrix.length;
    
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    
    let det = 0;
    for (let i = 0; i < n; i++) {
        const subMatrix = [];
        for (let j = 1; j < n; j++) {
            subMatrix[j-1] = [];
            for (let k = 0; k < n; k++) {
                if (k !== i) {
                    subMatrix[j-1].push(matrix[j][k]);
                }
            }
        }
        det += (i % 2 === 0 ? 1 : -1) * matrix[0][i] * calculateDeterminant(subMatrix);
    }
    
    return det;
}

function inverseMatrix(matrixName) {
    const matrix = getMatrix(matrixName);
    
    if (matrix.length !== matrix[0].length) {
        displayError('Matriks harus berbentuk persegi untuk invers');
        return;
    }
    
    const det = calculateDeterminant(matrix);
    if (Math.abs(det) < 1e-10) {
        displayError('Matriks singular, tidak memiliki invers');
        return;
    }
    
    const result = calculateInverse(matrix);
    displayResult(result, `Invers ${matrixName}`);
}

function calculateInverse(matrix) {
    const n = matrix.length;
    const augmented = [];
    
    // Create augmented matrix [A|I]
    for (let i = 0; i < n; i++) {
        augmented[i] = matrix[i].slice();
        for (let j = 0; j < n; j++) {
            augmented[i].push(i === j ? 1 : 0);
        }
    }
    
    // Gauss-Jordan elimination
    for (let i = 0; i < n; i++) {
        // Make diagonal element 1
        const pivot = augmented[i][i];
        for (let j = 0; j < 2 * n; j++) {
            augmented[i][j] /= pivot;
        }
        
        // Make other elements in column 0
        for (let k = 0; k < n; k++) {
            if (k !== i) {
                const factor = augmented[k][i];
                for (let j = 0; j < 2 * n; j++) {
                    augmented[k][j] -= factor * augmented[i][j];
                }
            }
        }
    }
    
    // Extract inverse matrix
    const inverse = [];
    for (let i = 0; i < n; i++) {
        inverse[i] = [];
        for (let j = 0; j < n; j++) {
            inverse[i][j] = augmented[i][j + n];
        }
    }
    
    return inverse;
}

function displayError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `<p class="error">${message}</p>`;
}

function clearAll() {
    document.getElementById('result').innerHTML = '';
    document.getElementById('matrixA').innerHTML = '';
    document.getElementById('matrixB').innerHTML = '';
}

// Initialize with default matrices
window.onload = function() {
    generateMatrices();
};
