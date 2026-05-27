import { apiFetch } from '@/src/api/client'

export interface SendTestEmailPayload {
  email_to: string
  subject: string
  body: string
}

export const emailApi = {
  sendTestEmail(payload: SendTestEmailPayload) {
    return apiFetch<void>('/api/v1/send-test-email', {
      method: 'POST',
      body: {
        email_to: payload.email_to,
        subject: payload.subject,
        body: payload.body,
      },
    })
  },
}
