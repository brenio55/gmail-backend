const { getOAuth2Client, setTokens } = require('../config/auth');

/**
 * Gera URL de autenticação OAuth2
 */
const getAuthUrl = (req, res) => {
  try {
    const oauth2Client = getOAuth2Client();
    const authUrl = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: [
        'https://www.googleapis.com/auth/gmail.send',
        'https://www.googleapis.com/auth/gmail.readonly'
      ],
      prompt: 'consent'
    });
    
    res.json({ authUrl });
  } catch (error) {
    console.error('Erro ao gerar URL de autenticação:', error);
    res.status(500).json({ 
      error: 'Erro ao gerar URL de autenticação', 
      details: error.message 
    });
  }
};

/**
 * Processa o código de autorização OAuth2
 */
const handleCallback = async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Código de autorização não fornecido' });
    }

    const oauth2Client = getOAuth2Client();
    const { tokens: newTokens } = await oauth2Client.getToken(code);
    
    setTokens(newTokens);

    res.json({ 
      message: 'Autenticação realizada com sucesso',
      hasTokens: true 
    });
  } catch (error) {
    console.error('Erro na autenticação:', error);
    res.status(500).json({ 
      error: 'Erro ao processar autenticação', 
      details: error.message 
    });
  }
};

/**
 * Define tokens diretamente (útil para desenvolvimento)
 */
const setTokensDirectly = (req, res) => {
  try {
    const { access_token, refresh_token } = req.body;
    
    if (!access_token) {
      return res.status(400).json({ error: 'access_token é obrigatório' });
    }

    const tokens = {
      access_token,
      refresh_token
    };
    
    setTokens(tokens);

    res.json({ message: 'Tokens definidos com sucesso' });
  } catch (error) {
    console.error('Erro ao definir tokens:', error);
    res.status(500).json({ 
      error: 'Erro ao definir tokens', 
      details: error.message 
    });
  }
};

module.exports = {
  getAuthUrl,
  handleCallback,
  setTokensDirectly
};

