<template>
  <!-- loads specific components based on the routes -->
  <div class="page">
    <router-view />
  </div>
</template>

<script setup></script>

<style scoped>
.page {
  padding: 20px;
  width: 100%;        /* ✅ ensures no overflow */
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .page {
    padding: 12px;
  }
}
</style>
