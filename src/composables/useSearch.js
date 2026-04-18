import { ref } from "vue";
import { searchShows } from "../services/tvmaze";

/**
Composable for search functionality
*/
export function useSearch() {
  const searchResults = ref([]);
  const loading = ref(false);
  const error = ref(null);

  /**
  Fetch search results based on query
  Normalizes API response for UI usage
  */
  const search = async (query) => {
    if (!query) return;

    loading.value = true;
    error.value = null;

    try {
      const data = await searchShows(query);
      searchResults.value = data.map((item) => item.show);
    } catch (err) {
      console.error(err);
      error.value = "Search failed. Please try again.";
    } finally {
      loading.value = false;
    }
  };

  return {
    searchResults,
    loading,
    error,
    search,
  };
}
