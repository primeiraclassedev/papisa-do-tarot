'use strict';

/**
 * Função isolada responsável pelo envio dos dados de inscrição da Leitura Anual 2027.
 * Recebe o objeto `formData` validado pelo formulário e retorna uma Promise.
 *
 * Estrutura esperada de `formData`:
 * {
 *   modalidade: string,
 *   nome: string,
 *   dataNascimento: string (YYYY-MM-DD),
 *   email: string,
 *   whatsapp: string,
 *   formaPagamento: string ("Pix" | "Cartão de Crédito"),
 *   submittedAt: string (ISO 8601)
 * }
 */
async function submitLeituraAnual2027(formData) {
  // TODO: Conectar aqui a integração real de destino dos dados:
  // - Opção 1: Enviar via fetch(..., { method: 'POST', ... }) para webhook/API própria ou endpoint de Google Apps Script (planilha Google Sheets)
  // - Opção 2: Enviar via serviço de e-mail transacional / formulário (ex: Formspree, EmailJS, Resend via backend)
  // - Opção 3: Disparar notificação interna para o WhatsApp ou CRM da equipe antes de retornar sucesso

  // Enquanto o destino não estiver conectado, NÃO simular sucesso:
  // retorna erro honesto para a página orientar a concluir pelo WhatsApp.
  // Ao conectar a integração acima, retornar { ok: true, data: formData }
  // somente depois da confirmação real do destino.
  return Promise.resolve({
    ok: false,
    code: 'DESTINO_NAO_CONECTADO',
    message:
      'O envio pelo site ainda não está ativo. Conclua sua inscrição pelo WhatsApp (86) 98882-7270.',
  });
}

if (typeof window !== 'undefined') {
  window.submitLeituraAnual2027 = submitLeituraAnual2027;
}