import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import path from "path";
import PDFDocument from "pdfkit";
import { fileURLToPath } from "url";
import { dirname } from "path";
import renderEtiqueta from "../modelTicket.js"; // Função para renderizar etiquetas
import { exec } from "child_process";

// Se estiver utilizando Node v18+ o fetch já é global. Caso contrário, instale e importe node-fetch:
// import fetch from 'node-fetch';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Ativa o CORS para todas as origens
app.use(cors());

// Para interpretar dados enviados via formulário (application/x-www-form-urlencoded)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Exponha a pasta "data" para acesso via frontend
app.use(
  "/data",
  express.static(path.join(__dirname, "../../../public/data"))
);

// Exponha a pasta "public" para arquivos estáticos (HTML, CSS, JS, imagens, etc.)
app.use(express.static(path.join(__dirname, "../../../public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/index.html"));
});

// Novo endpoint para ocultar a URL com token
app.get("/api/clientes", async (req, res) => {
  try {
    const response = await fetch("https://dev.instructivacursos.com.br/siteLivros/front-and/json/clientes.php?token=ShallNeverSurrender");
    if (!response.ok) {
      return res.status(response.status).json({ error: "Erro ao carregar os dados dos clientes" });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Erro ao buscar dados dos clientes:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
});

// Rota para gerar etiquetas
app.post("/generate-labels", async (req, res) => {
  const { quantidade, codigoPedido, ...dadosDinamicos } = req.body;

  try {
    console.log(`Iniciando a geração de ${quantidade} etiqueta(s)...`);

    // Define o header para download e também o Content-Type para PDF
    res.attachment(`etiqueta_${codigoPedido}.pdf`);
    res.setHeader("Content-Type", "application/pdf");

    // Cria o documento PDF e o direciona para a resposta
    const doc = new PDFDocument({ size: "A4", margin: 0 });
    doc.pipe(res);

    // Log quando o PDF for enviado completamente
    res.on("finish", () => {
      console.log("PDF enviado com sucesso.");
    });

    // Define as posições das etiquetas
    const positions = [
      { x: 15, y: 15 },
      { x: 300, y: 15 },
      { x: 15, y: 450 },
      { x: 300, y: 450 }
    ];

    // Gera as etiquetas com base na quantidade
    for (let i = 1; i <= quantidade; i++) {
      const remetente = dadosDinamicos[`remetente_${i}`];
      const destinatario = dadosDinamicos[`destinatario_${i}`];
      const posicao = positions[i - 1];
      try {
        await renderEtiqueta(
          doc,
          { remetente, destinatario, codigoPedido: `${codigoPedido}-${i}` },
          posicao.x,
          posicao.y,
          265,
          385
        );
      } catch (err) {
        console.error(`Erro ao renderizar a etiqueta ${i}:`, err);
        return res.status(500).end("Erro ao renderizar a etiqueta.");
      }
    }

    doc.end();
  } catch (error) {
    console.error("Erro ao gerar etiquetas:", error);
    res.status(500).json({ message: "Erro ao gerar as etiquetas." });
  }
});

app.get("/abrir-pasta-downloads", (req, res) => {
  const downloadsPath = "Pasta local não utilizada em ambiente online.";
  console.log(`[INFO] Tentativa de abrir pasta de Downloads: ${downloadsPath}`);
  res.status(200).json({ message: downloadsPath });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
