import bwipjs from "bwip-js";
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const outputPath = "caminho/para/o/arquivo.pdf";

// Função auxiliar para quebrar o texto em linhas com até X caracteres
function formatText(text, maxLength = 30) {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.match(new RegExp(`.{1,${maxLength}}`, "g")).join("\n");
}

async function gerarCodigoBarras(codigo) {
  return new Promise((resolve, reject) => {
    bwipjs.toBuffer(
      {
        bcid: "code128",
        text: codigo,
        scale: 2,
        height: 5,
        includetext: false,
        textxalign: "center",
      },
      (err, png) => {
        if (err) {
          console.error("Erro ao gerar código de barras:", err);
          reject(err);
        } else {
          resolve(png);
        }
      }
    );
  });
}

async function renderEtiqueta(doc, data, startX, startY, etiquetaWidth, etiquetaHeight) {
  const { remetente, destinatario, codigoPedido } = data;

  console.log("Dados recebidos para renderizar a etiqueta:", data);
  if (!remetente || !destinatario) {
    throw new Error("Dados incompletos para renderizar a etiqueta.");
  }
  if (!codigoPedido) {
    throw new Error("Código do pedido não fornecido.");
  }

  // Borda externa
  doc.rect(startX, startY, etiquetaWidth, etiquetaHeight).stroke();

  // Cabeçalho
  doc.fontSize(14).font("Helvetica-Bold").text(
    "USO EXCLUSIVO DA INSTRUCTIVA",
    startX + 10,
    startY + 10,
    { align: "center", width: etiquetaWidth - 20 }
  );

  // Área para o código identificador
  const borderX = startX + 10;
  const borderY = startY + 30;
  const borderWidth = etiquetaWidth - 20;
  const borderHeight = 98;

  doc.rect(borderX, borderY, borderWidth, borderHeight).stroke();
  doc.fontSize(10).font("Helvetica").text(
    "Cole aqui a etiqueta com o código identificador da encomenda",
    borderX + 5,
    borderY + 25,
    { align: "center", width: borderWidth - 10 }
  );

  // Texto “Entrega no vizinho não autorizada!”
  doc.rect(startX + 10, startY + 135, etiquetaWidth - 20, 20).stroke();
  doc.fillColor("black").fontSize(10).font("Helvetica").text(
    "Entrega no vizinho não autorizada!",
    startX + 15,
    startY + 140
  );

  // Área do destinatário
  const destinatarioStartY = startY + 160;

  // Caminho do logotipo
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  let logoPath;
  if (process.env.NODE_ENV === "production") {
    logoPath = path.join(process.cwd(), "public", "img", "icone.png");
  } else {
    logoPath = path.join(__dirname, "../../../public/img/icone.png");
  }

  // Tenta carregar o logotipo
  try {
    if (fs.existsSync(logoPath)) {
      const logoWidth = 45;
      const logoHeight = 35;
      const logoX = startX + 208;
      const logoY = destinatarioStartY + 155;
      doc.image(logoPath, logoX, logoY, { width: logoWidth, height: logoHeight });
    } else {
      console.error("Logotipo não encontrado:", logoPath);
    }
  } catch (error) {
    console.error("Erro ao adicionar o logotipo:", error);
  }

  // Retângulo do destinatário
  doc.rect(startX + 10, destinatarioStartY, etiquetaWidth - 20, 140).stroke();
  doc.rect(startX + 10, destinatarioStartY, etiquetaWidth - 20, 25)
    .fillAndStroke("black", "black");
  doc.fillColor("white").fontSize(12).text("DESTINATÁRIO", startX + 40, destinatarioStartY + 5);

  // Dados do destinatário
  doc.fillColor("black").fontSize(10);
  let currentY = destinatarioStartY + 28;
  const spacing = 1;

  // 1. Nome
  const nomeText = ` ${formatText(destinatario.nome, 37)}`;
  doc.text(nomeText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(nomeText, { width: etiquetaWidth - 20 }) + spacing;

  // 2. Endereço
  const enderecoCompleto = `${destinatario.endereco}, ${destinatario.numero || "-"}`;
  const enderecoText = ` ${formatText(enderecoCompleto, 40)}`;
  doc.text(enderecoText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(enderecoText, { width: etiquetaWidth - 20 }) + spacing;

  // 3. Bairro
  const bairroText = ` ${destinatario.bairro || "-"}`;
  doc.text(bairroText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(bairroText, { width: etiquetaWidth - 20 }) + spacing;

  // 4. Cidade - Estado
  const cidadeText = ` ${destinatario.cidade} - ${destinatario.estado}`;
  doc.text(cidadeText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(cidadeText, { width: etiquetaWidth - 20 }) + spacing;

  // 5. CEP
  const cepText = ` ${destinatario.cep}`;
  doc.text(cepText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(cepText, { width: etiquetaWidth - 20 }) + spacing;

  // 6. Complemento
  const complementoRaw = destinatario.complemento || "-";
  const complementoText = ` ${formatText(complementoRaw, 34)}`;
  doc.text(complementoText, startX + 15, currentY, { width: etiquetaWidth - 20 });
  currentY += doc.heightOfString(complementoText, { width: etiquetaWidth - 20 }) + spacing;

  // Posiciona o código de barras
  const destinatarioBottom = destinatarioStartY + 140;
  const barcodeHeight = 25;
  const offsetFromBottom = 15; // Aumentado para 15px (antes era 10)
  let barcodeY = destinatarioBottom - barcodeHeight - offsetFromBottom;

  // Se o texto for muito longo, ajusta para não sobrepor
  if (barcodeY < currentY + 0) {
    barcodeY = currentY + 0;
  }

  try {
    const png = await gerarCodigoBarras(destinatario.cep);

    doc.image(png, startX + 15, barcodeY, {
      width: 120,
      height: 25,
    });

    doc.fontSize(10).font("Helvetica-Bold")
      .text("Observação:", startX + etiquetaWidth - 100, barcodeY);
    doc.fontSize(7).font("Helvetica")
      .text(
        "Fechamento autorizado.\nPode ser aberto pela ECT",
        startX + etiquetaWidth - 100,
        barcodeY + 10
      );
  } catch (error) {
    console.error("Erro ao gerar o código de barras:", error);
    doc.fontSize(10).fillColor("red")
      .text("Erro ao gerar código de barras", startX + 15, startY + 300);
  }

  // Área do remetente
  const remetenteStartY = destinatarioStartY + 140 + 10;
  doc.rect(startX + 10, remetenteStartY, etiquetaWidth - 20, 70).stroke();
  doc.fontSize(10).font("Helvetica")
    .text(`REMETENTE: ${formatText(remetente.nome, 30)}`, startX + 15, remetenteStartY + 10);
  doc.text(
    `Endereço: ${remetente.endereco}, ${remetente.numero || "-"}`,
    startX + 15,
    remetenteStartY + 20
  );
  doc.text(
    `Bairro: ${remetente.bairro || "-"}`,
    startX + 15,
    remetenteStartY + 32
  );
  doc.text(
    `Cidade: ${remetente.cidade} - ${remetente.estado}`,
    startX + 15,
    remetenteStartY + 44
  );
  doc.text(
    `CEP: ${remetente.cep}`,
    startX + 15,
    remetenteStartY + 56
  );
}

export default renderEtiqueta;
