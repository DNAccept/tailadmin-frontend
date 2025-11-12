<template>
  <FullScreenLayout>
    <div class="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
      <div
        class="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-gray-900"
      >
        <div class="flex flex-col flex-1 w-full lg:w-1/2">
          <div class="w-full max-w-md pt-10 mx-auto">
            <router-link
              to="/signin"
              class="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <svg
                class="stroke-current"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M12.7083 5L7.5 10.2083L12.7083 15.4167"
                  stroke=""
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Back to Sign In
            </router-link>
          </div>
          <div class="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
            <div>
              <div class="mb-5 sm:mb-8">
                <h1
                  class="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md"
                >
                  Forgot Password
                </h1>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  Enter your email to receive a password reset link.
                </p>
              </div>
              <div v-if="status" class="mb-4 font-medium text-sm text-green-600 dark:text-green-400">
                {{ status }}
              </div>
              <form @submit.prevent="handleSubmit">
                <div class="space-y-5">
                  <!-- Email -->
                  <div>
                    <label
                      for="email"
                      class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
                    >
                      Email<span class="text-error-500">*</span>
                    </label>
                    <input
                      v-model="email"
                      type="email"
                      id="email"
                      name="email"
                      placeholder="info@gmail.com"
                      class="dark:bg-dark-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <div v-if="errors.email" class="text-sm text-red-500 mt-1.5">{{ errors.email[0] }}</div>
                  </div>
                  <!-- Button -->
                  <div>
                    <button
                      :disabled="isProcessing"
                      type="submit"
                      class="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg shadow-theme-xs"
                      :class="isProcessing ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed' : 'bg-brand-500 hover:bg-brand-600'"
                    >
                      {{ isProcessing ? 'Sending...' : 'Send Reset Link' }}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div
          class="relative items-center hidden w-full h-full lg:w-1/2 bg-brand-950 dark:bg-white/5 lg:grid"
        >
          <div class="flex items-center justify-center z-1">
            <common-grid-shape />
            <div class="flex flex-col items-center max-w-xs">
              <router-link to="/" class="block mb-4">
                <img width="{231}" height="{48}" src="/images/logo/auth-logo.svg" alt="Logo" />
              </router-link>
              <p class="text-center text-gray-400 dark:text-white/60">
                Free and Open-Source Tailwind CSS Admin Dashboard Template
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </FullScreenLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CommonGridShape from '@/components/common/CommonGridShape.vue'
import FullScreenLayout from '@/components/layout/FullScreenLayout.vue'
import { forgotPassword, getCsrfCookie } from '@/api/axios'
import { isAxiosError } from 'axios'

const email = ref('')
const errors = ref<Record<string, string[]>>({})
const status = ref('')
const isProcessing = ref(false)

onMounted(() => {
  getCsrfCookie()
})

const handleSubmit = async () => {
  isProcessing.value = true
  errors.value = {}
  status.value = ''

  try {
    const response = await forgotPassword({ email: email.value })
    status.value = response.data.status
    if (response.status === 200) {
      email.value = '' // Clear email field on success
    }
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      if (error.response.status === 422) {
        errors.value = error.response.data.errors
      } else if (error.response.data.message) {
        errors.value = { email: [error.response.data.message] }
      }
    }  else {
      console.error('Forgot password request failed:', error)
    }
  } finally {
    isProcessing.value = false
  }
}

</script>