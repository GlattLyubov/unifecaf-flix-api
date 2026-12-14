const filmeModel = require('../models/filmeModel');

async function listarFilmes(req, res) {
  try {
    const { nome } = req.query;

    if (nome !== undefined) {
      const termo = String(nome).trim();

      if (!termo) {
        return res.status(400).json({
          erro: 'O parâmetro "nome" não pode estar vazio.'
        });
      }

      const filmesFiltrados = await filmeModel.buscarFilmesPorTermo(termo);
      return res.status(200).json({
        total: filmesFiltrados.length,
        dados: filmesFiltrados
      });
    }

    const filmes = await filmeModel.buscarTodosFilmes();
    return res.status(200).json({
      total: filmes.length,
      dados: filmes
    });
  } catch (error) {
    console.error('Erro ao listar filmes:', error);
    return res.status(500).json({
      erro: 'Erro interno do servidor ao buscar filmes.'
    });
  }
}

async function buscarFilmePorId(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido. Informe um número inteiro positivo.'
      });
    }

    const filme = await filmeModel.buscarFilmePorId(id);

    if (!filme) {
      return res.status(404).json({
        erro: 'Filme não encontrado.'
      });
    }

    return res.status(200).json(filme);
  } catch (error) {
    console.error('Erro ao buscar filme por ID:', error);
    return res.status(500).json({
      erro: 'Erro interno do servidor ao buscar o filme.'
    });
  }
}

module.exports = {
  listarFilmes,
  buscarFilmePorId
};