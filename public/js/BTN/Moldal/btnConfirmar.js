import { mandarPost } from "../../Dados/mandarPost.js";
import { adicionarNaMatriz, exibirMatriz, limparMatriz } from "../../Dados/matriz.js"; // Importa funções da matriz

document.addEventListener("DOMContentLoaded", () => {
    const btnConfirmar = document.getElementById("confirmarEtiquetas");
    const modal = document.getElementById("modalSelecionarEtiquetas");
    const selectQuantidade = document.getElementById("numeroEtiquetas");
    const loadingOverlay = document.getElementById("loadingOverlay"); // Tela de carregamento

    if (!btnConfirmar || !modal || !selectQuantidade || !loadingOverlay) {
        console.error("[btnConfirmar] Elementos essenciais não encontrados.");
        return;
    }

    btnConfirmar.addEventListener("click", () => {
        console.log("[btnConfirmar] Confirmação iniciada...");

        // 1️⃣ Obtém a quantidade de etiquetas selecionada
        const quantidade = parseInt(selectQuantidade.value, 10);
        if (isNaN(quantidade) || quantidade <= 0) {
            console.error("[btnConfirmar] Quantidade inválida.");
            return;
        }

        // 2️⃣ Gera um ID único para a etiqueta
        const idEtiqueta = `ETQ-${Date.now()}`;

        // 3️⃣ Captura os dados do formulário
        const remetente = {
            nome: document.getElementById("remetenteNome").value.trim(),
            rua: document.getElementById("remetenteEndereco").value.trim(),
            numero: document.getElementById("remetenteNumero").value.trim(),
            complemento: document.getElementById("remetenteComplemento").value.trim(),
            bairro: document.getElementById("remetenteBairro").value.trim(), // Novo campo: Bairro do remetente
            cidade: document.getElementById("remetenteCidade").value.trim(),
            estado: document.getElementById("remetenteEstado").value.trim(),
            cep: document.getElementById("remetenteCep").value.trim(),
        };

        const destinatario = {
            nome: document.getElementById("destinatarioNome").value.trim(),
            bairro: document.getElementById("destinatarioBairro").value.trim(), // Novo campo: Bairro
            rua: document.getElementById("destinatarioEndereco").value.trim(),
            numero: document.getElementById("destinatarioNumero").value.trim(),
            complemento: document.getElementById("destinatarioComplemento").value.trim(),
            cidade: document.getElementById("destinatarioCidade").value.trim(),
            estado: document.getElementById("destinatarioEstado").value.trim(),
            cep: document.getElementById("destinatarioCep").value.trim(),
        };

        const codigoPedido = document.getElementById("codigoPedido").value.trim();

        // 4️⃣ Cria a estrutura da matriz (com 19 colunas)
        const linhaMatriz = [
            quantidade,             // 0: Quantidade de etiquetas
            idEtiqueta,             // 1: ID da Etiqueta
            remetente.nome,         // 2: Nome do Remetente
            remetente.rua,          // 3: Rua do Remetente
            remetente.numero,       // 4: Número do Remetente
            remetente.complemento,  // 5: Complemento do Remetente
            remetente.bairro,       // 6: Bairro do Remetente
            remetente.cidade,       // 7: Cidade do Remetente
            remetente.estado,       // 8: Estado do Remetente
            remetente.cep,          // 9: CEP do Remetente
            destinatario.nome,      // 10: Nome do Destinatário
            destinatario.bairro,    // 11: Bairro do Destinatário
            destinatario.rua,       // 12: Rua do Destinatário
            destinatario.numero,    // 13: Número do Destinatário
            destinatario.complemento, // 14: Complemento do Destinatário
            destinatario.cidade,    // 15: Cidade do Destinatário
            destinatario.estado,    // 16: Estado do Destinatário
            destinatario.cep,       // 17: CEP do Destinatário
            codigoPedido            // 18: Código do Pedido
        ];

        // 5️⃣ Armazena os dados na matriz global via matriz.js
        adicionarNaMatriz(linhaMatriz);

        // 6️⃣ Exibe a tela de carregamento antes de limpar os campos
        loadingOverlay.style.display = "flex";

        setTimeout(() => {
            // Limpa os campos do destinatário **E TAMBÉM O CÓDIGO DO PEDIDO**
            document.getElementById("destinatarioNome").value = "";
            document.getElementById("destinatarioBairro").value = "";
            document.getElementById("destinatarioEndereco").value = "";
            document.getElementById("destinatarioNumero").value = "";
            document.getElementById("destinatarioComplemento").value = "";
            document.getElementById("destinatarioCidade").value = "";
            document.getElementById("destinatarioEstado").value = "";
            document.getElementById("destinatarioCep").value = "";
            document.getElementById("codigoPedido").value = "";

            console.log("[btnConfirmar] Campos do destinatário e código do pedido foram **LIMPADOS**.");

            loadingOverlay.style.display = "none";
        }, 2000);

        // 7️⃣ Se a quantidade for 1, simula o envio para mandarPost.js
        if (quantidade === 1) {
            console.log("[btnConfirmar] Quantidade = 1. Simulando envio para mandarPost.js...");

            loadingOverlay.style.display = "flex";

            setTimeout(async () => {
                await mandarPost();
                limparMatriz();
                console.log("[btnConfirmar] Envio concluído. Página será recarregada em 3 segundos...");
                setTimeout(() => {
                    // Aqui pode ser adicionado um location.reload() se necessário
                }, 3000);
            }, 2500);
        } else {
            console.log(`[btnConfirmar] Quantidade maior que 1 (${quantidade}). Apenas armazenando os dados.`);
        }

        // 9️⃣ Fecha o modal após a confirmação
        modal.style.display = "none";
        console.log("[btnConfirmar] Modal fechado.");
    });
});
