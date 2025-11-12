import { defineStore } from 'pinia'
import { getAuthenticatedUser } from '@/api/axios'

interface User {
  id: number
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async fetchUser() {
      try {
        const { data } = await getAuthenticatedUser()
        this.user = data
      } catch (error) {
        this.user = null
        console.error('Failed to fetch user:', error)
      }
    },
  },
})
