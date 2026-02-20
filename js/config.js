// js/config.js — Update the bracketed values with your actual production data
const CONFIG = {
  GOOGLE_CLIENT_ID: '[CLIENT_ID_DARI_BAB_4]',
  ALLOWED_DOMAIN: 'morataindonesia.com',
  N8N_WEBHOOK_SINGLE: 'https://n8n.morataindonesia.com/webhook/generate-single',
  N8N_WEBHOOK_BATCH:  'https://n8n.morataindonesia.com/webhook/generate-batch',
  N8N_WEBHOOK_APPROVAL: 'https://n8n.morataindonesia.com/webhook/approval-request',
  N8N_WEBHOOK_GET_PENDING: 'https://n8n.morataindonesia.com/webhook/get-pending', // Inferred from approval flow
  N8N_WEBHOOK_APPROVE: 'https://n8n.morataindonesia.com/webhook/process-approve',
  N8N_WEBHOOK_REJECT: 'https://n8n.morataindonesia.com/webhook/process-reject',
  N8N_WEBHOOK_HISTORY: 'https://n8n.morataindonesia.com/webhook/get-history',
  SHEETS_HISTORY_ID: '[SPREADSHEET_ID_DARI_BAB_4]',
  ADMIN_EMAILS: ['[EMAIL_BOS_1]', '[EMAIL_BOS_2]']
};