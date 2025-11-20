const { google } = require('googleapis');
const { getOAuth2Client } = require('../config/auth');
const { formatEmail } = require('../utils/emailFormatter');

/**
 * Envia um email através do Gmail
 */
const sendEmail = async (req, res) => {
  try {
    const { to, subject, text, html } = req.body;

    if (!to || !subject || (!text && !html)) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios: to, subject, e (text ou html)' 
      });
    }

    const oauth2Client = getOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    // Criar o email em formato RFC 2822
    const emailLines = [
      `To: ${to}`,
      `Subject: ${subject}`,
      'Content-Type: text/html; charset=utf-8',
      '',
      html || text
    ];
    const email = emailLines.join('\r\n').trim();

    // Codificar em base64url
    const encodedEmail = Buffer.from(email)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const response = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedEmail
      }
    });

    res.json({ 
      message: 'Email enviado com sucesso',
      messageId: response.data.id 
    });
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    res.status(500).json({ 
      error: 'Erro ao enviar email', 
      details: error.message 
    });
  }
};

/**
 * Lista emails da conta
 */
const listEmails = async (req, res) => {
  try {
    const { maxResults = 10, query = '' } = req.query;
    const oauth2Client = getOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    const response = await gmail.users.messages.list({
      userId: 'me',
      maxResults: parseInt(maxResults),
      q: query
    });

    const messages = response.data.messages || [];
    
    // Buscar detalhes de cada email
    const emailsDetails = await Promise.all(
      messages.map(async (msg) => {
        const email = await gmail.users.messages.get({
          userId: 'me',
          id: msg.id,
          format: 'full'
        });
        return email.data;
      })
    );

    // Processar e formatar os emails
    const formattedEmails = emailsDetails.map(email => formatEmail(email));

    res.json({
      total: formattedEmails.length,
      emails: formattedEmails
    });
  } catch (error) {
    console.error('Erro ao listar emails:', error);
    res.status(500).json({ 
      error: 'Erro ao listar emails', 
      details: error.message 
    });
  }
};

/**
 * Obtém um email específico por ID
 */
const getEmailById = async (req, res) => {
  try {
    const { id } = req.params;
    const oauth2Client = getOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    const response = await gmail.users.messages.get({
      userId: 'me',
      id: id,
      format: 'full'
    });

    const formattedEmail = formatEmail(response.data);

    res.json(formattedEmail);
  } catch (error) {
    console.error('Erro ao obter email:', error);
    res.status(500).json({ 
      error: 'Erro ao obter email', 
      details: error.message 
    });
  }
};

/**
 * Busca emails por string no conteúdo
 */
const searchEmails = async (req, res) => {
  try {
    const { query, maxResults = 10 } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query de busca é obrigatória' });
    }

    const oauth2Client = getOAuth2Client();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    // Buscar emails que contenham a string
    const listResponse = await gmail.users.messages.list({
      userId: 'me',
      maxResults: parseInt(maxResults),
      q: query
    });

    const messages = listResponse.data.messages || [];
    
    // Buscar detalhes de cada email
    const emailsDetails = await Promise.all(
      messages.map(async (msg) => {
        const email = await gmail.users.messages.get({
          userId: 'me',
          id: msg.id,
          format: 'full'
        });
        return email.data;
      })
    );

    // Processar e formatar os emails
    const formattedEmails = emailsDetails.map(email => formatEmail(email));

    res.json({
      query: query,
      total: formattedEmails.length,
      emails: formattedEmails
    });
  } catch (error) {
    console.error('Erro ao buscar emails:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar emails', 
      details: error.message 
    });
  }
};

module.exports = {
  sendEmail,
  listEmails,
  getEmailById,
  searchEmails
};

