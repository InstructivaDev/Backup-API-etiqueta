document.addEventListener("DOMContentLoaded", () => {
    const btnGerarEtiqueta = document.getElementById("btnGerarEtiqueta");
    const btnContinuarGerarEtiqueta = document.getElementById("btnContinuarGerarEtiqueta");
    const selectQuantidade = document.getElementById("numeroEtiquetas");

    if (!btnGerarEtiqueta || !btnContinuarGerarEtiqueta || !selectQuantidade) {
        console.error("[controle.js] Elementos essenciais não encontrados.");
        return;
    }

    // Configuração inicial de transições
    btnGerarEtiqueta.style.transition = "opacity 0.5s ease-in-out";
    btnContinuarGerarEtiqueta.style.transition = "opacity 0.5s ease-in-out";

    // Função para alternar os botões com animação
    function atualizarBotoes() {
        const quantidade = parseInt(selectQuantidade.value, 10);

        if (quantidade < 2) {
            // Esconde suavemente o botão de continuar e mostra o de gerar
            btnContinuarGerarEtiqueta.style.opacity = "0";
            setTimeout(() => {
                btnContinuarGerarEtiqueta.style.display = "none";
                btnGerarEtiqueta.style.display = "block";
                btnGerarEtiqueta.style.opacity = "1";
            }, 500); // Aguarda a animação de fade-out antes de trocar
        } else {
            // Esconde suavemente o botão de gerar e mostra o de continuar
            btnGerarEtiqueta.style.opacity = "0";
            setTimeout(() => {
                btnGerarEtiqueta.style.display = "none";
                btnContinuarGerarEtiqueta.style.display = "block";
                btnContinuarGerarEtiqueta.style.opacity = "1";
            }, 500);
        }
    }

    // Atualiza os botões sempre que o usuário alterar a quantidade
    selectQuantidade.addEventListener("change", atualizarBotoes);

    // Executa a verificação inicial ao carregar a página
    atualizarBotoes();
});
