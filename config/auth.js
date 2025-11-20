const { google } = require('googleapis');
require('dotenv').config();

// Configuração OAuth2
const oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  process.env.REDIRECT_URI
);

// Armazenar tokens (em produção, use um banco de dados)
let tokens = null;

// Funções para gerenciar tokens
const setTokens = (newTokens) => {
  tokens = newTokens;
  if (tokens) {
    oauth2Client.setCredentials(tokens);
  }
};

const getTokens = () => {
  return tokens;
};

const getOAuth2Client = () => {
  return oauth2Client;
};

const isAuthenticated = () => {
  return tokens !== null && tokens.access_token !== undefined;
};

module.exports = {
  oauth2Client,
  setTokens,
  getTokens,
  getOAuth2Client,
  isAuthenticated
};

