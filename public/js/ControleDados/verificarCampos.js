import { mostrarAviso } from "./modalAviso.js";
import { separarEnderecoLogicaEspecial } from "./separarEndereco.js"; // Importa a nova função

/**
 * Verifica se o remetente do formulário está no JSON de endereços.
 * @param {Object} remetenteFormulario - Dados do remetente preenchido no formulário.
 * @returns {boolean} - True se o remetente for encontrado, False caso contrário.
 */
export async function verificarRemetente(remetenteFormulario) {
    try {
        const response = await fetch("https://api-etiqueta-production-d8ba.up.railway.app//data/endereco.json");
        if (!response.ok) {
            throw new Error("Erro ao carregar o JSON de remetentes.");
        }

        const { enderecos } = await response.json();

        console.log("Remetente do formulário:", remetenteFormulario);
        console.log("Endereços do JSON:", enderecos);

        if (!enderecos || !Array.isArray(enderecos)) {
            mostrarAviso("Erro: JSON de endereços inválido ou mal formatado.");
            return false;
        }

        // Procura o remetente correspondente no JSON
        const remetenteEncontrado = enderecos.find((remetenteJSON) => {
            const nome = (remetenteJSON?.nome || "").trim();
            const rua = (remetenteJSON?.rua || "").trim();
            const numero = (remetenteJSON?.numero || "").trim();
            const cidade = (remetenteJSON?.cidade || "").trim();
            const estado = (remetenteJSON?.estado || "").trim();
            const cep = (remetenteJSON?.cep || "").trim();

            // Comparação dos dados
            return (
                nome.toLowerCase() === remetenteFormulario.nome.toLowerCase() &&
                rua.toLowerCase() === remetenteFormulario.endereco.toLowerCase() &&
                numero === remetenteFormulario.numero &&
                cidade.toLowerCase() === remetenteFormulario.cidade.toLowerCase() &&
                estado.toLowerCase() === remetenteFormulario.estado.toLowerCase() &&
                cep === remetenteFormulario.cep
            );
        });

        if (!remetenteEncontrado) {
            mostrarAviso("Remetente não encontrado nos registros.");
            return false;
        }

        console.log("Remetente encontrado:", remetenteEncontrado);
        return true;
    } catch (error) {
        console.error("Erro ao verificar os remetentes:", error);
        mostrarAviso("Erro ao verificar os remetentes. Por favor, tente novamente.");
        return false;
    }
}

/**
 * Verifica se o destinatário do formulário está no JSON de pedidos.
 * @param {Object} destinatarioFormulario - Dados do destinatário preenchido no formulário.
 * @returns {boolean} - True se o destinatário for encontrado, False caso contrário.
 */
export async function verificarDestinatario(destinatarioFormulario) {
    try {
        const response = await fetch("/api/clientes");
        if (!response.ok) {
            throw new Error("Erro ao carregar o JSON de pedidos.");
        }

        const pedidos = await response.json();

        console.log("Destinatário do formulário:", destinatarioFormulario);
        console.log("Pedidos do JSON:", pedidos);

        if (!pedidos || !Array.isArray(pedidos)) {
            mostrarAviso("Erro: JSON de pedidos inválido ou mal formatado.");
            return false;
        }

        // Procura o destinatário correspondente no JSON
        const destinatarioEncontrado = pedidos.find((pedidoJSON) => {
            // Usa a nova função para separar o endereço
            const { rua, numero, complemento } = separarEnderecoLogicaEspecial(pedidoJSON?.endereco || "");

            const nome = (pedidoJSON?.nome_completo || "").trim();
            const bairro = (pedidoJSON?.bairro || "").trim();
            const cidade = (pedidoJSON?.cidade || "").trim();
            const estado = (pedidoJSON?.estado || "").trim();
            const cep = (pedidoJSON?.cep || "").trim();

            // Comparação dos dados, agora incluindo o bairro
            return (
                nome.toLowerCase() === destinatarioFormulario.nome.toLowerCase() &&
                rua.toLowerCase() === destinatarioFormulario.endereco.toLowerCase() &&
                numero === destinatarioFormulario.numero &&
                bairro.toLowerCase() === destinatarioFormulario.bairro.toLowerCase() &&
                cidade.toLowerCase() === destinatarioFormulario.cidade.toLowerCase() &&
                estado.toLowerCase() === destinatarioFormulario.estado.toLowerCase() &&
                cep === destinatarioFormulario.cep
            );
        });

        if (!destinatarioEncontrado) {
            mostrarAviso("Destinatário não encontrado nos registros.");
            return false;
        }

        console.log("Destinatário encontrado:", destinatarioEncontrado);
        return true;
    } catch (error) {
        console.error("Erro ao verificar os destinatários:", error);
        mostrarAviso("Erro ao verificar os destinatários. Por favor, tente novamente.");
        return false;
    }
}

/**
 * Função antiga para dividir endereço.
 * Agora não está sendo utilizada, pois usamos separarEnderecoLogicaEspecial.
 */
// function dividirEndereco(enderecoCompleto) {
//     const regex = /^([^,]+),\s*(\S+(?:\s+\S+)?)(?:\s+(.*))?$/; // Regex para dividir rua, número e complemento
//     const match = enderecoCompleto?.match(regex);

//     if (match) {
//         return {
//             rua: match[1]?.trim() || "",
//             numero: match[2]?.trim() || "",
//             complemento: match[3]?.trim() || "",
//         };
//     }
//     return { rua: enderecoCompleto || "", numero: "", complemento: "" };
// }
