import { verificarRemetente, verificarDestinatario } from "../ControleDados/verificarCampos.js";
import { mostrarAviso } from "../ControleDados/modalAviso.js"; // Importa o modal de aviso

document.addEventListener("DOMContentLoaded", () => {
    const btnGerarEtiqueta = document.getElementById("btnGerarEtiqueta");
    const modal = document.getElementById("modalSelecionarEtiquetas");
    const btnFecharModal = document.getElementById("fecharModal");

    if (!btnGerarEtiqueta || !modal || !btnFecharModal) {
        console.error("Erro: Elementos essenciais não encontrados.");
        return;
    }

    // Função para validar campos antes de abrir o modal
    async function validarCampos() {
        const remetente = {
            nome: document.getElementById("remetenteNome")?.value?.trim() || "",
            endereco: document.getElementById("remetenteEndereco")?.value?.trim() || "",
            numero: document.getElementById("remetenteNumero")?.value?.trim() || "",
            cidade: document.getElementById("remetenteCidade")?.value?.trim() || "",
            estado: document.getElementById("remetenteEstado")?.value?.trim() || "",
            cep: document.getElementById("remetenteCep")?.value?.trim() || "",
        };

        const destinatario = {
            nome: document.getElementById("destinatarioNome")?.value?.trim() || "",
            bairro: document.getElementById("destinatarioBairro")?.value?.trim() || "", // Novo campo: Bairro
            endereco: document.getElementById("destinatarioEndereco")?.value?.trim() || "",
            numero: document.getElementById("destinatarioNumero")?.value?.trim() || "",
            cidade: document.getElementById("destinatarioCidade")?.value?.trim() || "",
            estado: document.getElementById("destinatarioEstado")?.value?.trim() || "",
            cep: document.getElementById("destinatarioCep")?.value?.trim() || "",
        };

        console.log("[btnGerarEtiqueta] Dados do remetente:", remetente);
        console.log("[btnGerarEtiqueta] Dados do destinatário:", destinatario);

        // Verifica se algum campo está vazio
        if (
            Object.values(remetente).some((campo) => campo === "") ||
            Object.values(destinatario).some((campo) => campo === "")
        ) {
            mostrarAviso("Preencha todos os campos antes de gerar a etiqueta.");
            console.warn("[btnGerarEtiqueta] Campos obrigatórios não preenchidos.");
            return false;
        }

        // Valida remetente e destinatário
        try {
            const remetenteValido = await verificarRemetente(remetente);
            const destinatarioValido = await verificarDestinatario(destinatario);

            if (!remetenteValido) {
                mostrarAviso("Os dados do remetente não correspondem aos registros.");
                return false;
            }

            if (!destinatarioValido) {
                mostrarAviso("Os dados do destinatário não correspondem aos registros.");
                return false;
            }

            return true;
        } catch (error) {
            console.error("[btnGerarEtiqueta] Erro ao validar os campos:", error);
            mostrarAviso("Ocorreu um erro ao validar os dados. Tente novamente.");
            return false;
        }
    }

    // Evento para abrir o modal ao clicar no botão "Gerar Etiqueta"
    btnGerarEtiqueta.addEventListener("click", async (event) => {
        event.preventDefault();

        const camposValidos = await validarCampos();
        if (!camposValidos) return;

        modal.style.display = "flex"; // Torna o modal visível e centralizado
        console.log("[btnGerarEtiqueta] Modal aberto.");
    });

    // Evento para fechar o modal ao clicar no botão "Fechar"
    btnFecharModal.addEventListener("click", () => {
        modal.style.display = "none";
        console.log("[btnGerarEtiqueta] Modal fechado.");
    });
});
