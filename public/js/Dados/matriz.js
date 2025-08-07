// Inicializa a matriz globalmente
export let matrizEtiquetas = [];

// Função para adicionar uma linha na matriz
export function adicionarNaMatriz(linha) {
    if (matrizEtiquetas.length >= 4) {
        console.warn("[matriz.js] A matriz já contém 4 linhas. Substituindo a mais antiga...");
        matrizEtiquetas.shift(); // Remove a linha mais antiga
    }
    matrizEtiquetas.push(linha);
    console.log("[matriz.js] Matriz atualizada:", matrizEtiquetas);
}

// Função para visualizar a matriz pelo console
export function exibirMatriz() {
    console.log("[matriz.js] Matriz atual:", matrizEtiquetas);
}

// Função para limpar a matriz
export function limparMatriz() {
    matrizEtiquetas = []; // Reseta a matriz
    console.log("[matriz.js] A matriz foi **LIMPA**.");
}

// Permite visualizar pelo console
console.matriz = exibirMatriz;
