<template>
  <main>
    <div v-if="loading"><LoadingSpinner /></div>

    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <div v-else-if="show" class="details-page">
      <div class="bg-image" :style="backgroundStyle"></div>
      <div class="overlay"></div>
      
      <div class="content">
        <!-- back to home button -->
        <button class="back-btn" @click="backToHome">
          <span aria-hidden="true">←</span> Back to home
        </button>

        <div class="netflix-layout">
          <!-- LEFT SIDE: INFO -->
          <div class="info-section">
            <h1 class="title">{{ show.name }}</h1>

            <div class="meta-row">
              <span class="match" v-if="show.rating?.average">
                {{ Math.round((show.rating.average / 10) * 100) }}% Match
              </span>
              <span class="year" v-if="show.premiered">{{ show.premiered.substring(0, 4) }}</span>
              <span class="certification" v-if="show.network?.country?.code">{{ show.network.country.code }}</span>
              <span class="runtime" v-if="show.runtime">{{ show.runtime }}m</span>
              <span class="network" v-if="show.network?.name">{{ show.network.name }}<template v-if="show.type">, {{ show.type }}</template></span>
            </div>
            
            <div class="genres-row">
              {{ show.genres?.join(", ") }}
            </div>

            <!-- summary -->
            <div class="summary clamp-3" v-html="show.summary"></div>

            <div class="actions">
              <button class="btn-primary">
                <span class="icon">▶</span> WATCH
              </button>
              <button class="btn-circle" title="Add to My List">
                <span>+</span>
              </button>
              <button class="btn-circle" title="Share">
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg></span>
              </button>
              <button class="btn-circle" title="Rate">
                <span>👍</span>
              </button>
              <button class="btn-circle" title="Dislike">
                <span>👎</span>
              </button>
            </div>
          </div>

          <!-- RIGHT SIDE: CAST -->
          <div class="cast-sidebar" v-if="cast.length">
            <h3>CAST</h3>
            <div class="cast-list">
              <div v-for="member in cast.slice(0, 6)" :key="member.person.id" class="cast-item">
                <img v-if="member.person.image" :src="member.person.image.medium" @error="onImageError" :alt="member.person.name" />
                <div v-else class="fallback-avatar"></div>
                <div class="cast-names">
                  <p class="real-name">{{ member.person.name }}</p>
                  <p class="char-name">{{ member.character?.name }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted, computed } from "vue";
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

const backgroundStyle = computed(() => {
  const imageUrl = show.value?.image?.original || show.value?.image?.medium;
  if (!imageUrl) return {};

  return {
    backgroundImage: `url('${imageUrl}')`,
  };
});

function backToHome() {
  router.push({ name: "Home" });
}
</script>

<style scoped>
.details-page {
  min-height: 100vh;
  position: relative;
  background: #000;
  color: #fff;
  display: flex;
  overflow-x: hidden;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

.bg-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 20%;
  background-repeat: no-repeat;
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(to right, #000 0%, rgba(0,0,0,0.85) 35%, transparent 60%, rgba(0,0,0,0.85) 80%, #000 100%),
    linear-gradient(to top, #000 0%, transparent 60%);
  z-index: 1;
}

.content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 30px 4vw;
  display: flex;
  flex-direction: column;
}

.back-btn {
  background: transparent;
  border: none;
  color: #ccc;
  font-size: 16px;
  cursor: pointer;
  align-self: flex-start;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2rem;
  padding: 0;
}
.back-btn:hover {
  color: #fff;
}

.netflix-layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-end; /* Push to bottom naturally */
  flex: 1;
  margin-top: 5vh;
  padding-bottom: 5vh;
}

/* LEFT INFO SECTION */
.info-section {
  max-width: 600px;
}

.title {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 4.5rem;
  font-weight: 700;
  letter-spacing: -1px;
  margin-bottom: 15px;
  line-height: 1.1;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.8);
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: #bcbcbc;
  text-shadow: 1px 1px 4px rgba(0,0,0,0.8);
}

.match {
  color: #46d369; /* Netflix green */
  font-weight: 800;
}

.certification, .year, .runtime, .network {
  color: #fff;
}
.certification {
  border: 1px solid rgba(255,255,255,0.5);
  padding: 1px 4px;
  font-size: 0.85rem;
  border-radius: 3px;
  opacity: 0.9;
}

.genres-row {
  color: #fff;
  font-size: 1rem;
  margin-bottom: 20px;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.8);
}

.summary {
  font-size: 1.15rem;
  line-height: 1.5;
  color: #fff;
  margin-bottom: 30px;
  text-shadow: 1px 1px 4px rgba(0,0,0,0.8);
}
.summary :deep(p) {
  margin: 0;
}

.clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ACTIONS */
.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  color: #000;
  border: none;
  padding: 10px 28px;
  border-radius: 4px;
  font-weight: 800;
  font-size: 1.1rem;
  cursor: pointer;
  transition: opacity 0.2s;
  letter-spacing: 1px;
}
.btn-primary:hover {
  background: rgba(255,255,255,0.8);
}
.btn-primary .icon {
  color: #e50914; /* Netflix red */
  font-size: 1.2rem;
}

.btn-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(42,42,42,0.6);
  border: 2px solid rgba(255,255,255,0.5);
  color: #fff;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-circle:hover {
  border-color: #fff;
  background: rgba(255,255,255,0.1);
}

/* RIGHT CAST SECTION */
.cast-sidebar {
  width: 250px;
}

.cast-sidebar h3 {
  font-size: 1.1rem;
  margin-bottom: 15px;
  letter-spacing: 2px;
  color: #fff;
  font-weight: 700;
}

.cast-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cast-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.cast-item img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.fallback-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #333;
}

.cast-names {
  display: flex;
  flex-direction: column;
}

.real-name {
  font-size: 0.95rem;
  color: #fff;
  font-weight: 600;
  margin: 0 0 2px 0;
}

.char-name {
  font-size: 0.8rem;
  color: #a3a3a3;
  margin: 0;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .netflix-layout {
    flex-direction: column;
    align-items: flex-start;
  }
  .cast-sidebar {
    width: 100%;
    margin-top: 50px;
  }
  .title {
    font-size: 3rem;
  }
  .overlay {
    background: linear-gradient(to top, #000 0%, rgba(0,0,0,0.9) 40%, transparent 100%);
  }
  .cast-list {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 20px;
  }
  .cast-item {
    flex-basis: calc(50% - 20px);
  }
}
@media (max-width: 600px) {
  .cast-item {
    flex-basis: 100%;
  }
  .actions {
    flex-wrap: wrap;
  }
}
</style>
