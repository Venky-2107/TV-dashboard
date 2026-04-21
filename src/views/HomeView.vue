<template>
  <div class="container">
    <Header />
    <main>
      <div v-if="error" class="error" role="alert">
      {{ error }}
      <button @click="getShows">Retry</button>
    </div>
    <div>
      <div v-if="loading"><LoadingSpinner /></div>
      <div
        v-if="hasNewData"
        class="banner"
        role="status"
        @click="handleBannerClick"
      >
        {{ newShowsCount }} new shows added ↑ Click to view
      </div>

        <ShowGenreRow
          v-for="[genre, shows] in Object.entries(groupedShows).slice(0, 10)"
          :key="genre"
          :genre="genre"
          :shows="shows"
        />
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import { useShows } from "../composables/useShows";
import ShowGenreRow from "../components/ShowGenreRow.vue";
import Header from "../components/Header.vue";
import LoadingSpinner from "../components/LoadingSpinner.vue";

const { newShowsCount, loading, hasNewData, getShows, groupedShows, error } =
  useShows();
let hasTriggered = false;

onMounted(() => {
  // initial data load
  getShows();

  // attach scroll listener
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  // cleanup listener to avoid memory leaks
  window.removeEventListener("scroll", handleScroll);
});

const handleScroll = async () => {
  // check if user is near bottom of page

  const bottom =
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

  if (bottom && !hasTriggered) {
    hasTriggered = true;

    await getShows(); // fetch next page
  }

  // reset trigger when user scrolls up
  if (!bottom) {
    hasTriggered = false;
  }
};

const handleBannerClick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  // reset banner state
  hasNewData.value = false;
  newShowsCount.value = 0;
};
</script>

<style scoped>
.banner {
  position: fixed; /* 🔥 instead of sticky */
  bottom: 20px; /* show near bottom */
  left: 50%;
  transform: translateX(-50%);

  background: #1f1f1f;
  color: white;
  padding: 12px 20px;
  border-radius: 25px;

  cursor: pointer;
  z-index: 9999;

  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  animation: fadeInUp 0.3s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate(-50%, 20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}

.error {
  background: #2a1a1a;
  color: #ff6b6b;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.error button {
  background: #e50914;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
}
</style>
