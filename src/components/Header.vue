<template>
  <div class="header">
    <div class="app-name">📺 Tv app dashboard</div>
    <SearchBar />
  </div>
</template>

<script setup>
import SearchBar from "./SearchBar.vue";
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 10px 10px 0;
  gap: 20px;
  flex-wrap: wrap; /* ✅ allows wrapping */
}

.app-name {
  font-size: 22px;
  font-weight: bold;
}

/* Mobile */
@media (max-width: 768px) {
  .header {
    flex-direction: column; /* stack vertically */
    align-items: stretch; /* full width */
    padding: 12px;
    min-width: 0;
  }

  .app-name {
    text-align: center;
  }

  :deep(input) {
    width: 100%; /* search full width */
  }
}
</style>
