const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>🚀 Rodando direto do GitHub!</h1>');
});

app.get('/teste', (req, res) => {
  res.json({ mensagem: "Isso foi criado via interface do GitHub" });
});

app.listen(PORT, () => {
  console.log(`Servidor ativo na porta ${PORT}`);
});