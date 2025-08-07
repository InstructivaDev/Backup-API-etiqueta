document.addEventListener("DOMContentLoaded", () => {
    const btnCancelar = document.getElementById("fecharModal");
    const modal = document.getElementById("modalSelecionarEtiquetas");
    const loadingOverlay = document.getElementById("loadingOverlay");

    if (!btnCancelar || !modal || !loadingOverlay) {
        console.error("[btnCancelar] Elementos do modal não encontrados.");
        return;
    }

    btnCancelar.addEventListener("click", () => {
        modal.style.display = "none";
        console.log("[btnCancelar] Modal fechado. Exibindo tela de carregamento...");

        // Exibe o overlay de carregamento
        loadingOverlay.style.display = "flex";

        // Aguarda 2 segundos antes de recarregar a página
        setTimeout(() => {
            console.log("[btnCancelar] Recarregando página e limpando cache...");

            // Opção 1: Recarrega completamente sem cache (usando um parâmetro aleatório)
            window.location.href = window.location.pathname + "?noCache=" + new Date().getTime();

            // Opção 2: Substituir a URL atual e forçar reload sem cache (mais agressivo)
            // window.location.replace(window.location.pathname + "?clear=" + new Date().getTime());

        }, 2000);
    });
});
