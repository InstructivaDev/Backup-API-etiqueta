
// Importa outras funções úteis
import { limparCamposDestinatario } from "ControleDados/verificarCampos.js";

// Obtém referência ao modal
export const modal = document.getElementById("modalSelecionarEtiquetas");

// Verifica se os elementos necessários estão presentes
const btnGerarEtiqueta = document.getElementById("btnGerarEtiqueta");
const btnContinuarGerarEtiqueta = document.getElementById("btnContinuarGerarEtiqueta");

if (!modal || !btnGerarEtiqueta || !btnContinuarGerarEtiqueta) {
    console.error("Erro: Alguns elementos essenciais não foram encontrados no DOM.");
}

// Função global para reiniciar o sistema
export function reiniciarSistema() {
    console.log("[main.js] Reiniciando sistema...");

    // Oculta botões e reseta estado
    btnGerarEtiqueta.style.display = "inline-block";
    btnContinuarGerarEtiqueta.style.display = "none";
    
    // Limpa campos e reseta a matriz
    limparCamposDestinatario();
    
    // Você pode implementar uma função para limpar a matriz, se necessário
    // Exemplo:
    // limparMatrizEtiquetas();

    console.log("[main.js] Sistema reiniciado com sucesso.");
}

// Exibe no console que o `main.js` foi carregado corretamente
console.log("[main.js] Arquivo carregado com sucesso.");
