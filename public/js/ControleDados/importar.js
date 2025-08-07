import { buscarDadosRemetente } from "./buscarDados.js";
import { separarEnderecoLogicaEspecial } from "./separarEndereco.js"; // Importa a nova função

document.addEventListener("DOMContentLoaded", () => {
  const selectRemetente = document.getElementById("selecionarRemetente");
  const codigoPedidoInput = document.getElementById("codigoPedido");

  // Função para carregar e filtrar endereços do JSON
  async function carregarEnderecos() {
    try {
      const response = await fetch("https://api-etiqueta-production-d8ba.up.railway.app/data/endereco.json");
      if (!response.ok) {
        throw new Error("Erro ao carregar os dados de endereços.");
      }

      const data = await response.json();
      const enderecos = data.enderecos;

      selectRemetente.innerHTML = '<option value="">Selecione um endereço</option>';
      enderecos.forEach((endereco) => {
        const option = document.createElement("option");
        option.value = endereco.id;
        option.textContent = `${endereco.nome} - ${endereco.cidade}`;
        selectRemetente.appendChild(option);
      });
    } catch (error) {
      console.error("Erro ao carregar os endereços:", error);
      alert("Erro ao carregar os dados de endereços. Tente novamente mais tarde.");
    }
  }

  // Função para buscar e preencher os dados do pedido
  async function buscarDadosPedido(codigoPedido) {
    try {
      const response = await fetch("/api/clientes");
      if (!response.ok) {
        throw new Error("Erro ao carregar os dados de pedidos.");
      }

      const data = await response.json();
      const pedido = data.find((item) => item.id.toString() === codigoPedido);

      if (pedido) {
        preencherCamposDestinatario(pedido);
      } else {
        alert("Pedido não encontrado. Verifique o código inserido e tente novamente.");
        limparCamposDestinatario(); // Limpa os campos do destinatário
      }
    } catch (error) {
      console.error("Erro ao buscar os dados do pedido:", error);
      alert("Erro ao buscar os dados do pedido. Tente novamente mais tarde.");
    }
  }

  // Função para preencher os campos do destinatário
  function preencherCamposDestinatario(destinatario) {
    // Usa a nova função para separar o endereço
    const { rua, numero, complemento } = separarEnderecoLogicaEspecial(destinatario.endereco || "");

    document.getElementById("destinatarioNome").value = destinatario.nome || "";
    document.getElementById("destinatarioBairro").value = destinatario.bairro || "";
    document.getElementById("destinatarioEndereco").value = rua || "";
    document.getElementById("destinatarioNumero").value = numero || "";
    document.getElementById("destinatarioComplemento").value = complemento || "";
    document.getElementById("destinatarioCidade").value = destinatario.cidade || "";
    document.getElementById("destinatarioEstado").value = destinatario.estado || "";
    document.getElementById("destinatarioCep").value = destinatario.cep || "";
  }

  // Função para limpar os campos do destinatário
  function limparCamposDestinatario() {
    const camposDestinatario = [
      "destinatarioNome",
      "destinatarioBairro",  // Novo: campo bairro
      "destinatarioEndereco",
      "destinatarioNumero",
      "destinatarioComplemento",
      "destinatarioCidade",
      "destinatarioEstado",
      "destinatarioCep",
    ];

    camposDestinatario.forEach((campoId) => {
      const campo = document.getElementById(campoId);
      if (campo) campo.value = "";
    });
  }

  // Eventos de alteração
  selectRemetente.addEventListener("change", () => {
    const remetenteId = selectRemetente.value;
    if (remetenteId) {
      buscarDadosRemetente(remetenteId); // Função importada de outro módulo
    }
  });

  codigoPedidoInput.addEventListener("blur", () => {
    const codigoPedido = codigoPedidoInput.value.trim();
    if (codigoPedido) {
      buscarDadosPedido(codigoPedido);
    }
  });

  // Carrega os endereços ao iniciar
  carregarEnderecos();
});
