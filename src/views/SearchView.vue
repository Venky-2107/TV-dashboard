<template>
  <Header />
  <div v-if="error" class="error">
    {{ error }}
  </div>
  <div>
    <h1 class="results-for">Results for "{{ $route.query.q }}"</h1>
    <h2>{{ searchResults.length }} results found</h2>

    <div v-if="loading"><LoadingSpinner /></div>

    <div v-else class="results">
      <ShowCard v-for="show in searchResults" :key="show.id" :show="show" />
    </div>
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
const fallback =
  "https://via.placeholder.com/210x295?text=No+Image";

const onImageError = (e) => {
  e.target.src = fallback;
};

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
