<template>
  <!-- Displays each card with image and show name in bottom -->
  <div class="card" @click="showCardDetails" @keyup.enter="showCardDetails">
    <div class="image-wrapper">
      <!-- Image -->
      <img
        v-if="show.image"
        :src="show.image.medium"
        @error="onImageError"
        alt=""
      />

      <!-- Fallback -->
      <div v-else class="fallback">No Image</div>

      <!-- Rating (always inside wrapper) -->
      <div class="rating" aria-label="Rating">
        <span aria-hidden="true">⭐</span> {{ show.rating?.average || "N/A" }}
      </div>
    </div>

    <p class="title">{{ show.name }}</p>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const props = defineProps({
  show: Object,
});

const router = useRouter();
const fallback = "https://via.placeholder.com/210x295?text=No+Image";

const onImageError = (e) => {
  e.target.src = fallback;
};

/** Triggers when the user clicks on any of the show card */
function showCardDetails() {
  router.push({ name: "ShowDetails", params: { id: props.show.id } });
}
</script>

<style scoped>
.card {
  min-width: 160px;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card:hover {
  transform: scale(1.07);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
}

/* wrapper needed for overlay positioning */
.image-wrapper {
  position: relative;
  width: 100%;
  height: 240px;
  border-radius: 8px;
  overflow: hidden;
  background: #222;

  display: flex;
  align-items: center;
  justify-content: center;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-wrapper .fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  font-size: 14px;
}

/* image */
img {
  width: 100%;
  border-radius: 8px;
  display: block;
}

/* gradient overlay (bottom fade) */
.overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  border-radius: 8px;
}

/* rating badge */
.rating {
  position: absolute;
  bottom: 4px;
  left: 4px;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.7);
  padding: 4px 6px;
  border-radius: 4px;
}

/* title below image */
.title {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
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
</style>
