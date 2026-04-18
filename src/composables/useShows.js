import { ref, computed } from "vue";
import { fetchShowsPerPage } from "../services/tvmaze";

export function useShows() {
  /** Composable for managing TV shows list */
  const shows = ref([]);
  const loading = ref(false);
  const hasNewData = ref(false);
  const newShowsCount = ref(0);
  const page = ref(0);
  const error = ref(null);

  /** Fetch next page of shows and append to existing list */
  const getShows = async () => {
    if (loading.value) return;

    loading.value = true;
    error.value = null; 

    try {
      const isFirstLoad = shows.value.length === 0;

      const data = await fetchShowsPerPage(page.value);

      const addedCount = data.length;

      shows.value = [...shows.value, ...data];
      page.value++;

      if (!isFirstLoad) {
        hasNewData.value = true;
        newShowsCount.value += addedCount;
      }
    } catch (err) {
      console.error(err);

      error.value = "Failed to load shows. Please try again.";
    } finally {
      loading.value = false;
    }
  };

  /** Group shows by genres and sort by rating */
  const groupedShows = computed(() => {
    const genreGroups = {};

    shows.value.forEach((show) => {
      show.genres.forEach((genre) => {
        if (!genreGroups[genre]) {
          genreGroups[genre] = [];
        }
        genreGroups[genre].push(show);
      });
    });

    Object.keys(genreGroups).forEach((genre) => {
      genreGroups[genre].sort((a, b) => {
        const ratingA = a.rating?.average || 0;
        const ratingB = b.rating?.average || 0;

        return ratingB - ratingA;
      });
    });

    return genreGroups;
  });

  return {
    shows,
    page,
    loading,
    error,
    groupedShows,
    newShowsCount,
    hasNewData,
    getShows,
  };
}