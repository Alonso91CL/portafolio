export const chatConfig = {
  webhookUrl: import.meta.env.PUBLIC_CHAT_WEBHOOK_URL || 'https://hook.make.com/your-webhook-url',
  initialMessage: {
    role: 'assistant',
    content: '¡Hola! Soy el asistente virtual de Germán. Puedo responderte preguntas sobre su experiencia, stack técnico, proyectos, o ayudarte a agendar una reunión. ¿En qué puedo ayudarte?',
  },
  sessionExpiry: 30 * 60 * 1000,
};
