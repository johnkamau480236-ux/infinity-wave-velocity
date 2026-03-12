export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  GET_CLIENTS: "/api/clients",
  POST_CLIENTS: "/api/clients",
  PUT_CLIENT: "/api/clients/:id",
  GET_CLIENTS_AUTOCOMPLETE: "/api/clients/autocomplete",
  GET_CLIENTS_YET_TO_PAY: "/api/clients/yet-to-pay",
  GET_PAYMENTS: "/api/payments",
  POST_PAYMENT: "/api/payments",
  POST_PAYMENTS_BULK: "/api/payments/bulk",
  POST_REMINDERS_EMAIL: "/api/reminders/email",
  POST_REMINDERS_SMS: "/api/reminders/sms",
  GET_STOCK: "/api/stock",
  POST_STOCK: "/api/stock",
  PUT_STOCK: "/api/stock/:id",
  DELETE_STOCK: "/api/stock/:id",
  EXPORT_CLIENTS: "/api/export/clients"
};