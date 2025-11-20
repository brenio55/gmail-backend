const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// GET /auth/google - Obtém URL de autenticação
router.get('/google', authController.getAuthUrl);

// POST /auth/callback - Processa código de autorização
router.post('/callback', authController.handleCallback);

// POST /auth/tokens - Define tokens diretamente
router.post('/tokens', authController.setTokensDirectly);

module.exports = router;

