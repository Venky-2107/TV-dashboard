<template>
  <main>
    <!-- Loading state -->
    <div v-if="loading"><LoadingSpinner /></div>

    <!-- Error if any -->
    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <!-- hero section with cast details  -->
    <div v-else-if="show">
      <div class="details-page" v-if="show">
        <!-- back to home button -->
        <button class="back-btn" @click="backToHome">
          <span aria-hidden="true">←</span> Back to home
        </button>

        <!-- HERO SECTION -->
        <div class="hero" v-if="show">
          <!-- LEFT: image -->
          <div class="poster">
            <img
              v-if="show.image"
              :src="show.image.medium"
              @error="onImageError"
              :alt="`Poster of ${show.name}`"
            />

            <div v-else class="fallback">No Image</div>
          </div>

          <!-- RIGHT: info -->
          <div class="details">
            <h1 class="title">{{ show.name }}</h1>

            <p class="rating">
              <span aria-hidden="true">⭐</span>
              {{ show.rating?.average || "N/A" }}
            </p>

            <!-- genres -->
            <div class="genres">
              <span v-for="g in show.genres" :key="g">{{ g }}</span>
            </div>

            <!-- summary -->
            <p class="summary" v-html="show.summary"></p>
          </div>
        </div>

        <!-- CAST SECTION -->
        <div class="cast-section" v-if="cast.length">
          <h2>Cast</h2>

          <div class="cast-grid">
            <div
              v-for="member in cast.slice(0, 12)"
              :key="member.person.id"
              class="cast-card"
            >
              <div v-if="!member.person.image" class="fallback small">N/A</div>

              <img
                v-else
                :src="member.person.image.medium"
                @error="onImageError"
                :alt="`Photo of ${member.person.name}`"
              />
              <p>{{ member.person.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useShowDetails } from "../composables/useShowDetails";
import LoadingSpinner from "../components/LoadingSpinner.vue";
import { ssrExportNameKey } from "vite/module-runner";

const route = useRoute();
const router = useRouter();
const { cast, show, loading, error, getShowDetails } = useShowDetails();
const fallback = "https://via.placeholder.com/210x295?text=No+Image";

const onImageError = (e) => {
  e.target.src = fallback;
};

onMounted(() => {
  getShowDetails(route.params.id);
});

function backToHome() {
  router.push({ name: "Home" });
}
</script>

<style scoped>
.details-page {
  margin: 50px 20px 20px 20px;
}
.cast-section {
  margin-top: 30px;
  overflow-x: auto;
}

.cast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 20px;
  margin-top: 15px;
}

.cast-card {
  text-align: center;
}

.cast-card img {
  width: 80px;
  height: 80px;
  border-radius: 50%; /* 🔥 makes it circular */
  object-fit: cover; /* prevents stretching */
  margin-bottom: 8px;
}

.cast-card p {
  font-size: 12px;
  color: #ccc;
}

.cast-card:hover img {
  transform: scale(1.1);
  transition: 0.2s ease;
}

.cast-card img {
  border: 2px solid #333;
}

.hero {
  display: flex;
  gap: 30px;
  align-items: flex-start;
  margin-bottom: 40px;
}

.poster {
  width: 220px;
  height: 320px; /* 🔥 fixed height */
  border-radius: 10px;
  overflow: hidden; /* ensures clean edges */
  background: #222;

  display: flex;
  align-items: center;
  justify-content: center;
}

/* image always fits container */
.poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* fallback fills same space */
.poster .fallback {
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #888;
  font-size: 14px;
}
.details {
  max-width: 700px;
}
.title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 10px;
}

.rating {
  font-size: 16px;
  margin-bottom: 10px;
  color: #ffd700;
}

.genres {
  margin-bottom: 15px;
}

.genres span {
  background: #333;
  padding: 6px 12px;
  margin-right: 8px;
  border-radius: 20px;
  font-size: 12px;
}

.summary {
  line-height: 1.6;
  color: #ccc;
}

.summary p {
  margin-bottom: 10px;
}
.fallback {
  width: 100%;
  height: 240px;
  background: #222;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  border-radius: 8px;
}

.fallback.small {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  font-size: 12px;
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    align-items: center;
  }

  .poster img {
    width: 180px;
  }

  .details {
    text-align: center;
  }
}

.hero {
  border-bottom: 1px solid #222;
  padding-bottom: 20px;
}

.back-btn {
  background: transparent;
  border: none;

  color: #ffffff;
  font-size: 14px;

  cursor: pointer;
  padding: 6px 10px;

  border-radius: 6px;

  display: inline-flex;
  align-items: center;
  gap: 6px;

  transition: all 0.2s ease;
  margin: 10px;
}

.back-btn:hover {
  background: #ffffff;
  color: #111827; /* dark text on white bg */
}
</style>
