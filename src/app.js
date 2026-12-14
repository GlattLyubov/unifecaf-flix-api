const express = require('express');
const filmeRoutes = require('./routes/filmeRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API UniFECAF Flix rodando com sucesso!'
  });
});

app.use('/api', filmeRoutes);

app.use((req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada.'
  });
});

module.exports = app;