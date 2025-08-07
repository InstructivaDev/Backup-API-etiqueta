// Referências aos elementos do modal
const modalAviso = document.getElementById("modalAviso");
const mensagemAviso = document.getElementById("mensagemAviso");
const btnFecharAviso = document.getElementById("fecharAviso");

// Verifica se os elementos necessários existem
if (!modalAviso || !mensagemAviso || !btnFecharAviso) {
    console.error("[modalAviso] Erro: Elementos do modal de aviso não encontrados.");
}

// Função para exibir o modal de aviso com uma mensagem personalizada
export function mostrarAviso(mensagem) {
    if (!modalAviso || !mensagemAviso) {
        console.error("[modalAviso] Erro: Modal ou elemento da mensagem não encontrado.");
        return;
    }

    mensagemAviso.textContent = mensagem; // Atualiza o texto da mensagem
    modalAviso.style.display = "flex"; // Exibe o modal
    console.log("[modalAviso] Aviso exibido:", mensagem);
}

// Evento para fechar o modal de aviso
btnFecharAviso?.addEventListener("click", () => {
    if (modalAviso) {
        modalAviso.style.display = "none"; // Oculta o modal
        console.log("[modalAviso] Modal fechado.");
    }
});
