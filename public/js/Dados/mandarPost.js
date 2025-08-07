import { matrizEtiquetas } from "./matriz.js"; // Corrigida a importação

export async function mandarPost() {
    console.log("[mandarPost] Iniciando montagem do JSON para envio...");

    // 1️⃣ Gera o `codigoPedido` único
    const codigoPedido = `00000${Date.now()}`.slice(-6);

    // 2️⃣ Identifica a quantidade de etiquetas
    const quantidade = matrizEtiquetas.length;

    // 3️⃣ Inicializa o JSON com quantidade e código do pedido
    const jsonParaApi = {
        quantidade,
        codigoPedido,
    };

    // 4️⃣ Se for apenas 1 etiqueta, cria sem índices (_1)
if (quantidade === 1) {
    const [linha] = matrizEtiquetas; // Captura a única linha

    jsonParaApi.remetente_1 = {
        nome: linha[2],
        endereco: linha[3],
        numero: linha[4],
        complemento: linha[5],
        bairro: linha[6],       // Campo Bairro do remetente
        cidade: linha[7],
        estado: linha[8],
        cep: linha[9],
    };

    jsonParaApi.destinatario_1 = {
        nome: linha[10],
        bairro: linha[11],       // Campo Bairro do destinatário
        endereco: linha[12],
        numero: linha[13],
        complemento: linha[14],
        cidade: linha[15],
        estado: linha[16],
        cep: linha[17],
    };
} else {
    // Para múltiplas etiquetas, a mesma estrutura deve ser seguida
    matrizEtiquetas.forEach((linha, index) => {
        const remetenteKey = `remetente_${index + 1}`;
        const destinatarioKey = `destinatario_${index + 1}`;

        jsonParaApi[remetenteKey] = {
            nome: linha[2],
            endereco: linha[3],
            numero: linha[4],
            complemento: linha[5],
            bairro: linha[6],       // Campo Bairro do remetente
            cidade: linha[7],
            estado: linha[8],
            cep: linha[9],
        };

        jsonParaApi[destinatarioKey] = {
            nome: linha[10],
            bairro: linha[11],       // Campo Bairro do destinatário
            endereco: linha[12],
            numero: linha[13],
            complemento: linha[14],
            cidade: linha[15],
            estado: linha[16],
            cep: linha[17],
        };
    });
}


    console.log("[mandarPost] JSON montado para envio:", JSON.stringify(jsonParaApi, null, 2));

    try {
        // 7️⃣ Envia para a API
        console.log("[mandarPost] Enviando requisição para API...");
        const response = await fetch("https://api-etiqueta-production-d8ba.up.railway.app/data/endereco.json/generate-labels", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jsonParaApi)
        });

        if (!response.ok) {
            throw new Error(`[mandarPost] Erro no envio: ${response.statusText}`);
        }

        // ★ NOVO: Processa a resposta como blob para iniciar o download automaticamente
        const blob = await response.blob();
        if (!blob || blob.size === 0) {
            throw new Error("[mandarPost] Blob vazio – não há dados para download.");
        }
        console.log("[mandarPost] Blob recebido:", blob);

        // Cria uma URL temporária para o blob e dispara o download
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `etiqueta_${codigoPedido}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        console.log("[mandarPost] Download iniciado com sucesso!");

        console.log("[mandarPost] Envio bem-sucedido!");

        // 8️⃣ Cria a div para exibir a mensagem no centro da tela
        const modalSucesso = document.createElement("div");
        modalSucesso.id = "modalSucesso";
        modalSucesso.innerHTML = `
            <div class="modal-sucesso-content">
                <h2>✅ Etiqueta gerada com sucesso!</h2>
                <p>Sua etiqueta foi gerada e salva na pasta de etiquetas.</p>
                <button id="btnAbrirPasta">Abrir Pasta de Etiquetas</button>
            </div>
        `;
        
        // 9️⃣ Estiliza o modal (Centraliza na tela)
        modalSucesso.style.position = "fixed";
        modalSucesso.style.top = "0";
        modalSucesso.style.left = "0";
        modalSucesso.style.width = "100vw";
        modalSucesso.style.height = "100vh";
        modalSucesso.style.display = "flex";
        modalSucesso.style.alignItems = "center";
        modalSucesso.style.justifyContent = "center";
        modalSucesso.style.background = "rgba(0, 0, 0, 0.5)";
        modalSucesso.style.zIndex = "9999";

        const modalContent = modalSucesso.querySelector(".modal-sucesso-content");
        modalContent.style.background = "white";
        modalContent.style.padding = "20px";
        modalContent.style.borderRadius = "8px";
        modalContent.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.3)";
        modalContent.style.textAlign = "center";

        const btnAbrirPasta = modalSucesso.querySelector("#btnAbrirPasta");
        btnAbrirPasta.style.marginTop = "15px";
        btnAbrirPasta.style.padding = "10px 15px";
        btnAbrirPasta.style.border = "none";
        btnAbrirPasta.style.background = "#007BFF";
        btnAbrirPasta.style.color = "white";
        btnAbrirPasta.style.cursor = "pointer";
        btnAbrirPasta.style.borderRadius = "5px";

        // 1️⃣0️⃣ Adiciona o modal ao body
        document.body.appendChild(modalSucesso);

        // O botão "Abrir Pasta" mantém a funcionalidade já existente
        btnAbrirPasta.addEventListener("click", async () => {
            try {
                console.log("[INFO] Solicitando abertura da pasta de Downloads...");
        
                // ✅ Usa a rota correta para abrir a pasta Downloads
                const response = await fetch("https://api-etiqueta-production-d8ba.up.railway.app/abrir-pasta-downloads");
        
                if (!response.ok) {
                    throw new Error("Falha ao abrir a pasta de Downloads.");
                }
        
                const data = await response.json();
                console.log("[INFO] Pasta de Downloads aberta com sucesso:", data.message);
        
                // 🔄 Aguarda 1,5s antes de recarregar para garantir que a pasta abriu
                setTimeout(() => location.reload(), 1500);
        
            } catch (error) {
                console.error("[ERRO] Erro ao abrir a pasta de Downloads:", error);
        
                // 🔥 Exibe um loading na tela
                const loadingDiv = document.createElement("div");
                loadingDiv.innerHTML = `<div class="loading">Carregando...</div>`;
                loadingDiv.style.position = "fixed";
                loadingDiv.style.top = "0";
                loadingDiv.style.left = "0";
                loadingDiv.style.width = "100vw";
                loadingDiv.style.height = "100vh";
                loadingDiv.style.display = "flex";
                loadingDiv.style.alignItems = "center";
                loadingDiv.style.justifyContent = "center";
                loadingDiv.style.background = "rgba(0, 0, 0, 0.5)";
                loadingDiv.style.color = "white";
                loadingDiv.style.fontSize = "20px";
                loadingDiv.style.zIndex = "9999";
        
                document.body.appendChild(loadingDiv);
        
                alert("Erro ao abrir a pasta de Downloads. Tente manualmente.");
        
                // ⏳ Aguarda 2 segundos antes de recarregar
                setTimeout(() => {
                    document.body.removeChild(loadingDiv); // Remove o loading antes de recarregar
                    location.reload();
                }, 2000);
            }
        });
        
    } catch (erro) {
        console.error("[mandarPost] Falha ao enviar para API:", erro);
    }
}
