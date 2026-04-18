import { ref } from "vue";
import { fetchShowById, fetchShowCast } from "../services/tvmaze";

/**
 * composable to fetch the details of particular show
 */
export function useShowDetails() {
  const show = ref(null);
  const cast = ref([]);
  const loading = ref(false);
  const error = ref(null);

   const getShowDetails = async (id) => {
    loading.value = true;
    error.value = null;

    try {
      const [showData, castData] = await Promise.all([
        fetchShowById(id),
        fetchShowCast(id),
      ]);

      show.value = showData;
      cast.value = castData;
    } catch (err) {
      console.error(err);
      error.value = "Failed to load show details.";
    } finally {
      loading.value = false;
    }
  };

  return {
    show,
    cast,
    loading,
    error,
    getShowDetails,
  };
}
