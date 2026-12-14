const db = require('../config/db');

async function buscarTodosFilmes() {
  const [rows] = await db.query('SELECT * FROM tbl_filme ORDER BY id ASC');
  return rows;
}

async function buscarFilmePorId(id) {
  const [rows] = await db.query('SELECT * FROM tbl_filme WHERE id = ?', [id]);
  return rows[0] || null;
}

async function buscarFilmesPorTermo(termo) {
  const busca = `%${termo}%`;
  const [rows] = await db.query(
    'SELECT * FROM tbl_filme WHERE nome LIKE ? OR sinopse LIKE ? ORDER BY id ASC',
    [busca, busca]
  );
  return rows;
}

module.exports = {
  buscarTodosFilmes,
  buscarFilmePorId,
  buscarFilmesPorTermo
};