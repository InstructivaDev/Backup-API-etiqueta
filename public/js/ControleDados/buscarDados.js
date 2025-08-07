// Função para buscar e preencher os dados do remetente
export async function buscarDadosRemetente(remetenteId) {
  try {
    const response = await fetch("https://api-etiqueta-production-d8ba.up.railway.app/data/endereco.json");
    if (!response.ok) {
      throw new Error("Erro ao carregar os dados de endereços.");
    }

    const data = await response.json();
    const remetente = data.enderecos.find((item) => item.id.toString() === remetenteId);

    if (remetente) {
      preencherCamposRemetente(remetente);
    } else {
      console.error("Remetente não encontrado.");
    }
  } catch (error) {
    console.error("Erro ao buscar os dados do remetente:", error);
  }
}

// Função auxiliar para dividir o endereço
function dividirEndereco(enderecoCompleto) {
  if (!enderecoCompleto || typeof enderecoCompleto !== "string") {
    console.warn("Endereço inválido ou não informado:", enderecoCompleto);
    return { rua: "", numero: "", complemento: "" };
  }

  const regex = /^(.+?),\s*(\S+)(?:\s*(.+))?$/;
  const match = enderecoCompleto.match(regex);

  if (match) {
    return {
      rua: match[1] || "",
      numero: match[2] || "",
      complemento: match[3] || "",
    };
  }

  return { rua: enderecoCompleto, numero: "", complemento: "" };
}

// Função para preencher os campos do remetente
function preencherCamposRemetente(remetente) {
  document.getElementById("remetenteNome").value = remetente.nome || "";
  document.getElementById("remetenteEndereco").value = remetente.rua || "";
  document.getElementById("remetenteNumero").value = remetente.numero || "";
  document.getElementById("remetenteComplemento").value = remetente.complemento || "";
  document.getElementById("remetenteCidade").value = remetente.cidade || "";
  document.getElementById("remetenteEstado").value = remetente.estado || "";
  document.getElementById("remetenteCep").value = remetente.cep || "";
  // Novo: Preenche o campo bairro, se existir no JSON
  document.getElementById("remetenteBairro").value = remetente.bairro || "";
}
