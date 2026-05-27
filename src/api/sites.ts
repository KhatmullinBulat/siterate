import { apiFetch } from '@/src/api/client'

export interface CreateSitePayload {
  name: string
  description: string
  url: string
}

export interface Site {
  id: number | string
  name: string
  description: string
  url: string
  slug?: string
}

export const sitesApi = {
  list() {
    return apiFetch<Site[]>('/api/v1/site', {
      method: 'GET',
    })
  },

  create(payload: CreateSitePayload) {
    return apiFetch<Site>('/api/v1/site', {
      method: 'POST',
      body: {
        name: payload.name,
        description: payload.description,
        url: payload.url,
        img: "1",
      },
    })
  },
}
