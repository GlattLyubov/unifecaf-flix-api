const express = require('express');
const router = express.Router();
const filmeController = require('../controllers/filmeController');

router.get('/filmes', filmeController.listarFilmes);
router.get('/filmes/:id', filmeController.buscarFilmePorId);

module.exports = router;