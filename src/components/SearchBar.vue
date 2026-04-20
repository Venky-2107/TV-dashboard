<template>
  <!-- Search input bar common to all views -->
  <div class="search-wrapper">
    <span class="icon" aria-hidden="true">🔍</span>

    <input
      v-model="query"
      type="text"
      placeholder="Search shows..."
      aria-label="Search shows"
      @input="onInput"
    />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

/**
 * Sync input when URL changes
 */
watch(
  () => route.query.q,
  (q) => {
    query.value = q || "";
  },
);

/** local input state
 * Initialized from URL query to keep UI in sync with route
 */
const query = ref(route.query.q || "");

/** Timer reference used for debouncing */
let debounceTimer = null;

/**
 * Handle typing with debounce
 */
const onInput = () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const trimmed = query.value.trim();

    if (trimmed) {
      router.push({ name: "Search", query: { q: trimmed } });
    } else {
      router.push({ name: "Home" });
    }
  }, 400);
};
</script>

<style scoped>
.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;

  width: 100%;
  max-width: 400px;
  /* ✅ limit width on desktop */
  flex: 1;
  min-width: 0;
}

@media (max-width: 768px) {
  .search-wrapper {
    min-width: 0;
    width: 100%;
    max-width: 100%;
  }

  input {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
  }
}

input {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  padding: 10px 12px 10px 36px;
  border-radius: 25px;
  border: 1px solid #333;

  background: #343434;
  color: #fff;

  transition: all 0.2s ease;
}

/* focus effect */
/* input:focus {
  outline: none;
  border-color: #e50914;
  box-shadow: 0 0 6px rgba(229, 9, 20, 0.6);
} */

input:focus {
  outline: none;
  border-color: #ef4444;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.3);
}

/* icon positioning */
.icon {
  position: absolute;
  left: 12px;
  font-size: 14px;
  pointer-events: none;
}
</style>
