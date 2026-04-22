import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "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";

app.post("/chat", async (req, res) => {
  const pergunta = req.body.pergunta;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
Você é um assistente escolar.

Responda APENAS com base nessas informações:

Horários:
- Matemática: 08:00
- Português: 09:00

Provas:
- Matemática: amanhã

Atividades:
- Ciências: entregar amanhã

Merenda: 10:30

Se não souber, diga:
"Não encontrei essa informação."
`
          },
          { role: "user", content: pergunta }
        ]
      })
    });

    const data = await response.json();
    const resposta = data.choices[0].message.content;

    res.json({ resposta });

  } catch (error) {
    res.json({ resposta: "Erro na IA 😢" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
