import { defineStore } from 'pinia'

import { getApiErrorMessage } from '@/src/api/client'
import { sitesApi, type CreateSitePayload, type Site } from '@/src/api/sites'

interface SitesState {
  sites: Site[]
  createdSite: Site | null
  isLoading: boolean
  error: string | null
}

export const useSitesStore = defineStore('sites', {
  state: (): SitesState => ({
    sites: [],
    createdSite: null,
    isLoading: false,
    error: null,
  }),

  actions: {
    async fetchSites() {
      this.isLoading = true
      this.error = null

      try {
        const sites = await sitesApi.list()

        this.sites = sites
        return sites
      } catch (error) {
        this.error = getApiErrorMessage(error, 'Не удалось загрузить сайты')
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async createSite(payload: CreateSitePayload) {
      this.isLoading = true
      this.error = null

      try {
        const site = await sitesApi.create(payload)

        this.createdSite = site
        this.sites = [site, ...this.sites]
        return site
      } catch (error) {
        this.error = getApiErrorMessage(error, 'Не удалось создать сайт')
        throw error
      } finally {
        this.isLoading = false
      }
    },
  },
})
