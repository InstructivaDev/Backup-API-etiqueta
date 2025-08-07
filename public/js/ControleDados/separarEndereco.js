/**
 * Exemplo de função heurística para separar rua, número e complemento
 * e remover todas as vírgulas do texto.
 */
export function separarEnderecoLogicaEspecial(enderecoCompleto) {
  if (!enderecoCompleto || typeof enderecoCompleto !== "string") {
    return { rua: "", numero: "", complemento: "" };
  }

  // Remove todas as vírgulas do endereço antes de dividir
  enderecoCompleto = enderecoCompleto.replace(/,/g, "").trim();

  // Regex para pegar "Sn", "S/N", "s/n" no final
  const snMatch = enderecoCompleto.match(/(.*)\s+(S\/?N)$/i);
  if (snMatch) {
    return {
      rua: snMatch[1].trim(),
      numero: "Sn",
      complemento: "",
    };
  }

  // Regex para padrões tipo "lt 03", "ap 12", "bloco 5", etc
  const padraoNumero = /(.*?)(\b(?:lt|ap|bloco|casa|n[úu]mero|num|nº|quadra|qd|lote)\s*\d+[a-zA-Z]?\b)(.*)/i;
  const matchPadrao = enderecoCompleto.match(padraoNumero);
  if (matchPadrao) {
    return {
      rua: matchPadrao[1].trim(),
      numero: matchPadrao[2].trim(),
      complemento: matchPadrao[3].trim(),
    };
  }

  // Lógica antiga para outros casos
  const tokens = enderecoCompleto.split(/\s+/);
  let ruaTokens = [];
  let numero = "";
  let complementoTokens = [];
  let encontrouNumero = false;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const proximoToken = tokens[i + 1];

    if (!encontrouNumero && token.toLowerCase() === "casa" && proximoToken && /\d/.test(proximoToken)) {
      encontrouNumero = true;
      numero = token + " " + proximoToken;
      i++;
      continue;
    }

    if (!encontrouNumero && /\d/.test(token)) {
      encontrouNumero = true;
      numero = token;
      continue;
    }

    if (!encontrouNumero) {
      ruaTokens.push(token);
    } else {
      complementoTokens.push(token);
    }
  }

  return {
    rua: ruaTokens.join(" "),
    numero,
    complemento: complementoTokens.join(" "),
  };
}
