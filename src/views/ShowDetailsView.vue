<template>
  <main id="main-content">
    <!-- Skip to main content link for keyboard users -->
    <a href="#show-info" class="skip-link">Skip to show information</a>

    <div
      v-if="loading"
      role="status"
      aria-live="polite"
      aria-label="Loading show details"
      class="loading-screen"
    >
      <LoadingSpinner />
      <span class="sr-only">Loading show details, please wait…</span>
    </div>

    <div
      v-else-if="error"
      role="alert"
      aria-live="assertive"
      class="error-screen"
    >
      <p>{{ error }}</p>
      <button @click="backToHome" class="back-btn">← Back to home</button>
    </div>

    <div
      v-else-if="show"
      class="details-page"
      :aria-label="`Show details for ${show.name}`"
    >
      <!-- BACKGROUND: dark left, poster right -->
      <div class="bg-left" aria-hidden="true"></div>
      <div
        class="bg-poster"
        :style="posterStyle"
        role="img"
        :aria-label="`Poster image for ${show.name}`"
      ></div>
      <div class="bg-poster-fade" aria-hidden="true"></div>

      <!-- MAIN CONTENT: bottom-left -->
      <div class="content">
        <button
          class="back-btn"
          @click="backToHome"
          aria-label="Go back to home page"
        >
          ← Back
        </button>

        <section
          id="show-info"
          class="info-section"
          :aria-label="`Details for ${show.name}`"
        >
          <h1 class="title">{{ show.name }}</h1>

          <div class="meta-row" role="list" aria-label="Show metadata">
            <span
              v-if="show.rating?.average"
              class="match"
              role="listitem"
              :aria-label="`${Math.round((show.rating.average / 10) * 100)} percent match`"
            >
              {{ Math.round((show.rating.average / 10) * 100) }}% Match
            </span>
            <span
              v-if="show.premiered"
              role="listitem"
              :aria-label="`Released in ${show.premiered.substring(0, 4)}`"
            >
              {{ show.premiered.substring(0, 4) }}
            </span>
            <span
              v-if="show.network?.country?.code"
              class="badge"
              role="listitem"
              :aria-label="`Country: ${show.network.country.code}`"
            >
              {{ show.network.country.code }}
            </span>
            <span
              v-if="show.runtime"
              role="listitem"
              :aria-label="`Runtime: ${show.runtime} minutes`"
            >
              {{ show.runtime }}m
            </span>
            <span
              v-if="show.network?.name"
              role="listitem"
              :aria-label="`Network: ${show.network.name}`"
            >
              {{ show.network.name
              }}<template v-if="show.type">, {{ show.type }}</template>
            </span>
          </div>

          <div
            class="summary"
            v-html="show.summary"
            aria-label="Show summary"
          ></div>

          <div
            class="actions"
            role="group"
            :aria-label="`Actions for ${show.name}`"
          >
            <button class="btn-watch" :aria-label="`Watch ${show.name}`">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="14"
                height="14"
                aria-hidden="true"
                focusable="false"
              >
                <polygon points="5,3 19,12 5,21" />
              </svg>
              WATCH
            </button>

            <button class="btn-icon" aria-label="Add to My List">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                width="16"
                height="16"
                aria-hidden="true"
                focusable="false"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>

            <button class="btn-icon" aria-label="Share this show">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                width="16"
                height="16"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            </button>

            <span class="divider" role="separator" aria-hidden="true"></span>

            <button
              class="btn-icon"
              aria-label="Like this show"
              aria-pressed="false"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                width="16"
                height="16"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"
                />
                <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
            </button>

            <button
              class="btn-icon"
              aria-label="Dislike this show"
              aria-pressed="false"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                width="16"
                height="16"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"
                />
                <path
                  d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"
                />
              </svg>
            </button>
          </div>
        </section>
      </div>

      <!-- RIGHT PANEL -->
      <aside class="right-panel" aria-label="Show sidebar: episodes and cast">
        <!-- Mini show card -->
        <div
          class="now-showing"
          v-if="show.image"
          aria-label="Currently viewing"
        >
          <img
            :src="show.image.medium"
            :alt="`Poster for ${show.name}`"
            class="now-img"
            @error="onImageError"
            loading="lazy"
          />
          <div class="now-info">
            <p class="now-title">{{ show.name }}</p>
            <p class="now-meta" aria-label="Year and genre">
              {{ show.premiered?.substring(0, 4) }} · {{ show.genres?.[0] }}
            </p>
          </div>
        </div>

        <!-- Episodes -->
        <section aria-labelledby="episodes-heading">
          <h2 id="episodes-heading" class="panel-heading">EPISODES</h2>
          <ul class="episode-list" role="list">
            <li v-for="n in 3" :key="n" class="episode-item" role="listitem">
              <div class="episode-thumb" aria-hidden="true">
                <img
                  v-if="show.image"
                  :src="show.image.medium"
                  :alt="`Episode ${n} thumbnail`"
                  @error="onImageError"
                  loading="lazy"
                />
              </div>
              <div class="episode-info">
                <p class="ep-title">Episode {{ n }}</p>
                <p class="ep-runtime" :aria-label="`${show.runtime} minutes`">
                  {{ show.runtime }}m
                </p>
              </div>
            </li>
          </ul>
          <button class="view-more" aria-label="View all episodes">
            + View More Episodes
          </button>
        </section>

        <!-- Cast -->
        <section v-if="cast.length" aria-labelledby="cast-heading">
          <h2 id="cast-heading" class="panel-heading">CAST</h2>
          <ul class="cast-list" role="list">
            <li
              v-for="member in cast.slice(0, 5)"
              :key="member.person.id"
              class="cast-item"
              role="listitem"
            >
              <img
                v-if="member.person.image"
                :src="member.person.image.medium"
                :alt="`Photo of ${member.person.name}`"
                class="cast-avatar"
                @error="onImageError"
                loading="lazy"
              />
              <div
                v-else
                class="cast-avatar fallback"
                role="img"
                :aria-label="`No photo available for ${member.person.name}`"
              >
                {{ member.person.name?.charAt(0) }}
              </div>
              <div class="cast-names">
                <p class="cast-real">{{ member.person.name }}</p>
                <p class="cast-char">
                  <span class="sr-only">as </span>{{ member.character?.name }}
                </p>
              </div>
            </li>
          </ul>
        </section>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useShowDetails } from "../composables/useShowDetails";
import LoadingSpinner from "../components/LoadingSpinner.vue";

const route = useRoute();
const router = useRouter();
const { cast, show, loading, error, getShowDetails } = useShowDetails();

const onImageError = (e) => {
  e.target.style.visibility = "hidden";
};

onMounted(() => {
  getShowDetails(route.params.id);
});

// Use the portrait poster (medium/original) as a contained image on the right
const posterStyle = computed(() => {
  const imageUrl = show.value?.image?.original || show.value?.image?.medium;
  if (!imageUrl) return {};
  return { backgroundImage: `url('${imageUrl}')` };
});

function backToHome() {
  router.push({ name: "Home" });
}
</script>

<style scoped>
/* ── RESET ── */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
ul {
  list-style: none;
}

/* ── ACCESSIBILITY ── */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  top: -100%;
  left: 1rem;
  z-index: 9999;
  background: #fff;
  color: #000;
  padding: 10px 16px;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 4px;
  text-decoration: none;
}
.skip-link:focus {
  top: 1rem;
}

/* Keyboard focus ring on all interactive elements */
:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
  border-radius: 3px;
}

/* ── LOADING / ERROR ── */
.loading-screen,
.error-screen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #0a0a0a;
  color: #fff;
  gap: 16px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

/* ── PAGE ── */
.details-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #0a0a0a;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: #fff;
}

/* ── BACKGROUND LAYERS ── */

/* Solid dark base */
.bg-left {
  position: absolute;
  inset: 0;
  background: #0a0a0a;
  z-index: 0;
}

/*
  Portrait poster sits on the right half.
  background-size: contain  → never crops or stretches the poster.
  background-color: #0a0a0a → fills the empty bars (letterbox/pillarbox) with the page bg.
  background-position: right center → anchors the poster to the right edge.
*/
.bg-poster {
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right center;
  background-color: #0a0a0a;
  z-index: 1;
}

/*
  Horizontal fade that blends the poster into the dark left side.
  Starts fully opaque dark, goes transparent over the poster area.
*/
.bg-poster-fade {
  position: absolute;
  top: 0;
  left: 0;
  width: 70%;
  height: 100%;
  background: linear-gradient(
    to right,
    #0a0a0a 0%,
    #0a0a0a 35%,
    rgba(10, 10, 10, 0.9) 55%,
    rgba(10, 10, 10, 0.4) 75%,
    transparent 100%
  );
  z-index: 2;
}

/* ── MAIN CONTENT ── */
.content {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 4vw 6vh;
  pointer-events: none;
}

.back-btn {
  position: absolute;
  top: 24px;
  left: 4vw;
  background: transparent;
  border: none;
  color: #aaa;
  font-size: 0.85rem;
  cursor: pointer;
  pointer-events: all;
  letter-spacing: 0.4px;
  transition: color 0.2s;
}
.back-btn:hover {
  color: #fff;
}

.info-section {
  max-width: 500px;
  pointer-events: all;
}

.title {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 4.5vw, 3.8rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
}

.meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.82rem;
  color: #bbb;
  margin-bottom: 14px;
}
.match {
  color: #46d369;
  font-weight: 700;
}
.badge {
  border: 1px solid rgba(255, 255, 255, 0.35);
  padding: 1px 6px;
  border-radius: 2px;
  font-size: 0.72rem;
  color: #bbb;
}

.summary {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #ccc;
  margin-bottom: 24px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.summary :deep(p) {
  margin: 0;
}

/* ── ACTIONS ── */
.actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-watch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #e50914;
  color: #fff;
  border: none;
  padding: 10px 22px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.1s;
}
.btn-watch:hover {
  background: #f40612;
}
.btn-watch:active {
  transform: scale(0.97);
}

.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}
.btn-icon:hover {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.14);
}
.btn-icon[aria-pressed="true"] {
  background: rgba(255, 255, 255, 0.2);
  border-color: #fff;
}

.divider {
  display: inline-block;
  width: 1px;
  height: 22px;
  background: rgba(255, 255, 255, 0.18);
  margin: 0 2px;
}

/* ── RIGHT PANEL ── */
.right-panel {
  position: absolute;
  top: 0;
  right: 0;
  width: 260px;
  height: 100vh;
  background: linear-gradient(
    to left,
    rgba(0, 0, 0, 0.95) 0%,
    rgba(0, 0, 0, 0.8) 100%
  );
  z-index: 4;
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  gap: 20px;
  overflow-y: auto;
  scrollbar-width: none;
}
.right-panel::-webkit-scrollbar {
  display: none;
}

.now-showing {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.now-img {
  width: 54px;
  height: 76px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}
.now-title {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 4px;
}
.now-meta {
  font-size: 0.72rem;
  color: #777;
}

.panel-heading {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: #999;
  margin-bottom: 10px;
}

.episode-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
}

.episode-item {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  border-radius: 4px;
  padding: 2px;
  transition: background 0.15s;
}
.episode-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.episode-thumb {
  width: 86px;
  height: 48px;
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;
  background: #1c1c1c;
}
.episode-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ep-title {
  font-size: 0.8rem;
  color: #fff;
  font-weight: 500;
  margin-bottom: 3px;
}
.ep-runtime {
  font-size: 0.7rem;
  color: #666;
}

.view-more {
  background: transparent;
  border: none;
  color: #888;
  font-size: 0.72rem;
  cursor: pointer;
  text-align: left;
  padding: 0;
  transition: color 0.2s;
}
.view-more:hover {
  color: #fff;
}

.cast-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cast-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cast-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #1c1c1c;
}
.cast-avatar.fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 600;
  color: #aaa;
  background: #2a2a2a;
}

.cast-real {
  font-size: 0.8rem;
  color: #fff;
  font-weight: 500;
  margin-bottom: 2px;
}
.cast-char {
  font-size: 0.7rem;
  color: #e50914;
}

/* ── REDUCED MOTION ── */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}

/* ── HIGH CONTRAST ── */
@media (prefers-contrast: more) {
  .meta-row,
  .summary,
  .now-meta,
  .ep-runtime {
    color: #fff;
  }
  .badge {
    border-color: #fff;
    color: #fff;
  }
  .btn-icon {
    border-color: #fff;
  }
  .panel-heading {
    color: #fff;
  }
}

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  .details-page {
    height: auto;
    min-height: 100vh;
    overflow-y: auto;
  }

  /* On mobile, show poster as a banner at the top */
  .bg-poster {
    position: relative;
    width: 100%;
    height: 55vw;
    background-size: cover;
    background-position: center top;
  }
  .bg-left {
    display: none;
  }
  .bg-poster-fade {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 55vw;
    background: linear-gradient(to top, #0a0a0a 0%, transparent 60%);
  }

  .content {
    position: relative;
    padding: 20px 5vw 36px;
    justify-content: flex-start;
  }
  .back-btn {
    position: relative;
    top: auto;
    left: auto;
    margin-bottom: 16px;
  }

  .right-panel {
    position: relative;
    width: 100%;
    height: auto;
    background: #0a0a0a;
    padding: 24px 5vw;
  }
  .episode-list {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .episode-item {
    flex-basis: calc(50% - 5px);
  }
}

@media (max-width: 480px) {
  .episode-item {
    flex-basis: 100%;
  }
  .actions {
    flex-wrap: wrap;
  }
  .title {
    font-size: 2rem;
  }
}
</style>
