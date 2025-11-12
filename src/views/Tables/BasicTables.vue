<template>
  <AdminLayout>
    <PageBreadcrumb pageTitle="Tables" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Users">
        <UsersTable />
      </ComponentCard>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import PageBreadcrumb from "@/components/common/PageBreadcrumb.vue";
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import UsersTable from '@/views/UsersTable.vue'
</script>
