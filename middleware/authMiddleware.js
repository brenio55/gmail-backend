const { getTokens, getOAuth2Client } = require('../config/auth');

const checkAuth = (req, res, next) => {
  const tokens = getTokens();
  
  if (!tokens || !tokens.access_token) {
    return res.status(401).json({ 
      error: 'Não autenticado. Use /auth/google para autenticar.' 
    });
  }
  
  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials(tokens);
  next();
};

module.exports = {
  checkAuth
};

