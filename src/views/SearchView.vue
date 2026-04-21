<template>
  <div class="container">
    <Header />
    <main>
      <div v-if="error" class="error" role="alert">
      {{ error }}
    </div>
    <div>
      <h1 class="results-for">Results for "{{ $route.query.q }}"</h1>
      <h2 aria-live="polite">{{ searchResults.length }} results found</h2>

      <div v-if="loading"><LoadingSpinner /></div>

        <div v-else class="results">
          <ShowCard v-for="show in searchResults" :key="show.id" :show="show" />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { useSearch } from "../composables/useSearch";
import ShowCard from "../components/ShowCard.vue";
import LoadingSpinner from "../components/LoadingSpinner.vue";
import Header from "../components/Header.vue";

const route = useRoute();
const { searchResults, loading, search, error } = useSearch();

onMounted(() => {
  search(route.query.q);
  console.log("search results", searchResults);
});

watch(
  () => route.query.q,
  (newQuery) => {
    search(newQuery);
  },
);
</script>

<style scoped>
.results {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
  margin-top: 30px;
}
.results-for {
  font-weight: bold;
}
</style>
