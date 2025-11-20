const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');
const { checkAuth } = require('../middleware/authMiddleware');

// Todas as rotas de email requerem autenticação
router.use(checkAuth);

// POST /email/send - Envia um email
router.post('/send', emailController.sendEmail);

// GET /email/list - Lista emails
router.get('/list', emailController.listEmails);

// GET /email/:id - Obtém email por ID
router.get('/:id', emailController.getEmailById);

// POST /email/search - Busca emails por string
router.post('/search', emailController.searchEmails);

module.exports = router;

