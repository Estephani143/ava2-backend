const express = require('express');
const router = express.Router();
const agendamentoController = require('../controllers/agendamentoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, agendamentoController.criarAgendamento);
router.get('/', authMiddleware, agendamentoController.listarAgendamentos);

module.exports = router;
