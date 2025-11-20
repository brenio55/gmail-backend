/**
 * Extrai o conteúdo do corpo do email
 */
const extractEmailBody = (emailPayload) => {
  let body = '';
  
  if (emailPayload.body && emailPayload.body.data) {
    body = Buffer.from(emailPayload.body.data, 'base64').toString('utf-8');
  } else if (emailPayload.parts) {
    // Buscar conteúdo nas partes do email
    const textPart = emailPayload.parts.find(part => 
      part.mimeType === 'text/plain' || part.mimeType === 'text/html'
    );
    
    if (textPart && textPart.body && textPart.body.data) {
      body = Buffer.from(textPart.body.data, 'base64').toString('utf-8');
    } else if (textPart && textPart.parts) {
      // Caso tenha partes aninhadas
      const nestedPart = textPart.parts.find(part => 
        part.mimeType === 'text/plain' || part.mimeType === 'text/html'
      );
      if (nestedPart && nestedPart.body && nestedPart.body.data) {
        body = Buffer.from(nestedPart.body.data, 'base64').toString('utf-8');
      }
    }
  }
  
  return body;
};

/**
 * Formata um email da API do Gmail para o formato da resposta
 */
const formatEmail = (email) => {
  const headers = email.payload.headers;
  const getHeader = (name) => headers.find(h => h.name === name)?.value || '';

  const body = extractEmailBody(email.payload);

  return {
    id: email.id,
    threadId: email.threadId,
    from: getHeader('From'),
    to: getHeader('To'),
    subject: getHeader('Subject'),
    date: getHeader('Date'),
    snippet: email.snippet,
    body: body,
    labels: email.labelIds
  };
};

module.exports = {
  extractEmailBody,
  formatEmail
};

