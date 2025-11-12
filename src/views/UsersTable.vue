<template>
  <AdminLayout>
    <div
      class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1"
    >
      <h4 class="mb-6 text-xl font-semibold text-black dark:text-white">
        Users
      </h4>

      <div v-if="loading" class="text-center py-10">Loading...</div>
      <div v-if="error" class="text-center py-10 text-red-500">{{ error }}</div>

      <div v-if="!loading && !error" class="flex flex-col">
        <div class="grid grid-cols-3 rounded-sm bg-gray-2 dark:bg-meta-4 sm:grid-cols-5">
          <div class="p-2.5 xl:p-5">
            <h5 class="text-sm font-medium uppercase xsm:text-base">Name</h5>
          </div>
          <div class="p-2.5 text-center xl:p-5">
            <h5 class="text-sm font-medium uppercase xsm:text-base">Email</h5>
          </div>
          <div class="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 class="text-sm font-medium uppercase xsm:text-base">Created At</h5>
          </div>
          <div class="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 class="text-sm font-medium uppercase xsm:text-base">Updated At</h5>
          </div>
          <div class="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 class="text-sm font-medium uppercase xsm:text-base">ID</h5>
          </div>
        </div>

        <div
          v-for="user in users"
          :key="user.id"
          class="grid grid-cols-3 border-b border-stroke dark:border-strokedark sm:grid-cols-5"
        >
          <div class="flex items-center gap-3 p-2.5 xl:p-5">
            <p class="hidden text-black dark:text-white sm:block">{{ user.name }}</p>
          </div>

          <div class="flex items-center justify-center p-2.5 xl:p-5">
            <p class="text-meta-3">{{ user.email }}</p>
          </div>

          <div class="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
            <p class="text-black dark:text-white">{{ new Date(user.created_at).toLocaleDateString() }}</p>
          </div>

          <div class="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
            <p class="text-black dark:text-white">{{ new Date(user.updated_at).toLocaleDateString() }}</p>
          </div>

          <div class="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
            <p class="text-meta-5">{{ user.id }}</p>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import apiClient from '@/api/axios'

interface User {
  id: number
  name: string
  email: string
  created_at: string
  updated_at: string
}

const users = ref<User[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    const response = await apiClient.get('/api/users')
    users.value = response.data
  } catch (err) {
    console.error('Failed to fetch users:', err)
    error.value = 'Failed to load users. Please try again later.'
  } finally {
    loading.value = false
  }
})
</script>
