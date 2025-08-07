import { adicionarNaMatriz, matrizEtiquetas } from "../Dados/matriz.js";
import { mandarPost } from "../Dados/mandarPost.js";

document.addEventListener("DOMContentLoaded", () => {
    const btnContinuarGerando = document.getElementById("btnContinuarGerarEtiqueta");
    const btnGerarEtiqueta = document.getElementById("btnGerarEtiqueta");
    const selectQuantidade = document.getElementById("numeroEtiquetas");
    const loadingOverlay = document.getElementById("loadingOverlay");

    if (!btnContinuarGerando || !btnGerarEtiqueta || !selectQuantidade || !loadingOverlay) {
        console.error("[btnContinuarGerando] Elementos essenciais não encontrados.");
        return;
    }

    let etiquetasPreenchidas = 1;

    btnContinuarGerando.addEventListener("click", () => {
        console.log("[btnContinuarGerando] Adicionando nova etiqueta...");

        const destinatario = {
            nome: document.getElementById("destinatarioNome").value.trim(),
            bairro: document.getElementById("destinatarioBairro").value.trim(),
            rua: document.getElementById("destinatarioEndereco").value.trim(),
            numero: document.getElementById("destinatarioNumero").value.trim(),
            complemento: document.getElementById("destinatarioComplemento").value.trim(),
            cidade: document.getElementById("destinatarioCidade").value.trim(),
            estado: document.getElementById("destinatarioEstado").value.trim(),
            cep: document.getElementById("destinatarioCep").value.trim(),
        };

        if (
            !destinatario.nome ||
            !destinatario.bairro ||
            !destinatario.rua ||
            !destinatario.numero ||
            !destinatario.cidade ||
            !destinatario.estado ||
            !destinatario.cep
        ) {
            console.warn("[btnContinuarGerando] Dados do destinatário incompletos.");
            return;
        }

        const codigoPedido = document.getElementById("codigoPedido").value.trim();
        const idEtiqueta = `ETQ-${Date.now()}`;
        const linhaMatriz = [
            etiquetasPreenchidas + 1,         // 0
            idEtiqueta,                       // 1
            matrizEtiquetas[0][2],            // 2: Nome do Remetente
            matrizEtiquetas[0][3],            // 3: Rua do Remetente
            matrizEtiquetas[0][4],            // 4: Número do Remetente
            matrizEtiquetas[0][5],            // 5: Complemento do Remetente
            matrizEtiquetas[0][6],            // 6: Bairro do Remetente
            matrizEtiquetas[0][7],            // 7: Cidade do Remetente
            matrizEtiquetas[0][8],            // 8: Estado do Remetente
            matrizEtiquetas[0][9],            // 9: CEP do Remetente
            destinatario.nome,                // 10: Nome do Destinatário
            destinatario.bairro,              // 11: Bairro do Destinatário
            destinatario.rua,                 // 12: Rua do Destinatário
            destinatario.numero,              // 13: Número do Destinatário
            destinatario.complemento,         // 14: Complemento do Destinatário
            destinatario.cidade,              // 15: Cidade do Destinatário
            destinatario.estado,              // 16: Estado do Destinatário
            destinatario.cep,                 // 17: CEP do Destinatário
            codigoPedido                      // 18: Código do Pedido
        ];

        adicionarNaMatriz(linhaMatriz);
        console.log("[btnContinuarGerando] Linha adicionada à matriz:", linhaMatriz);
        etiquetasPreenchidas++;

        loadingOverlay.style.display = "flex";
        setTimeout(() => {
            document.getElementById("destinatarioNome").value = "";
            document.getElementById("destinatarioBairro").value = "";
            document.getElementById("destinatarioEndereco").value = "";
            document.getElementById("destinatarioNumero").value = "";
            document.getElementById("destinatarioComplemento").value = "";
            document.getElementById("destinatarioCidade").value = "";
            document.getElementById("destinatarioEstado").value = "";
            document.getElementById("destinatarioCep").value = "";
            document.getElementById("codigoPedido").value = "";
            console.log("[btnContinuarGerando] Campos do destinatário foram limpos.");
            loadingOverlay.style.display = "none";
        }, 2000);

        const quantidadeTotal = parseInt(selectQuantidade.value, 10);
        if (etiquetasPreenchidas >= quantidadeTotal) {
            console.log("[btnContinuarGerando] Todas as etiquetas preenchidas. Enviando para a API...");
            loadingOverlay.style.display = "flex";
            setTimeout(() => {
                mandarPost();
                setTimeout(() => {
                    console.log("[btnContinuarGerando] Página será recarregada...");
                    location.reload(true);
                }, 1000);
            }, 1000);
        }
    });
});
