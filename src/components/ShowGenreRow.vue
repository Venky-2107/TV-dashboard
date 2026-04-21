<template>
  <div class="row">
    <h2 class="genre-title">{{ genre }}</h2>

    <div class="row-wrapper">
      <button
        class="scroll-btn left"
        aria-label="scroll left"
        @click="scrollLeft"
        v-if="showLeft"
      >
        ‹
      </button>

      <div
        class="row-container"
        role="list"
        ref="container"
        @scroll="updateScrollButtons"
      >
        <ShowCard
          v-for="show in shows.slice(0, visibleCount)"
          :key="show.id"
          :show="show"
          role="listitem"
        />
      </div>

      <button
        class="scroll-btn right"
        aria-label="scroll right"
        @click="scrollRight"
        v-if="showRight"
      >
        ›
      </button>
    </div>
  </div>
</template>

<script setup>
import ShowCard from "./ShowCard.vue";
import { onMounted, ref, watch } from "vue";

const visibleCount = ref(10);
const container = ref(null);
const scrollAmount = 300;
const showLeft = ref(false);
const showRight = ref(true);

const props = defineProps({
  genre: String,
  shows: Array,
});

watch(
  () => props.shows.length,
  (newvalue, oldvalue) => {
    if (newvalue > oldvalue) {
      visibleCount.value += 5;
    }
  },
);

onMounted(() => {
  updateScrollButtons();
});

const updateScrollButtons = () => {
  const el = container.value;
  console.log("container value", el.scrollLeft);

  if (!el) return;

  showLeft.value = el.scrollLeft > 0;

  showRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
};

const scrollLeft = () => {
  if (!container.value) return;
  container.value.scrollBy({
    left: -scrollAmount,
    behavior: "smooth",
  });
};

const scrollRight = () => {
  if (!container.value) return;
  container.value.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });
};
</script>

<style scoped>
.row {
  padding: 0;
}
.row-wrapper {
  position: relative;
}

.row-wrapper::before,
.row-wrapper::after {
  content: "";
  position: absolute;
  top: 0;
  width: 40px;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.row-wrapper::before {
  left: 0;
  background: linear-gradient(to right, #111, transparent);
}

.row-wrapper::after {
  right: 0;
  background: linear-gradient(to left, #111, transparent);
}

.row-container {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  max-width: 100%;
}

/* hide scrollbar (optional clean look) */
.row-container::-webkit-scrollbar {
  display: none;
}

@media (max-width: 768px) {
  .row-container {
    max-width: 100%;
    overflow-x: auto;
  }
  .row-wrapper::before {
    background: none;
  }
  .scroll-btn {
    display: none;
  }
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  cursor: pointer;
  padding: 10px;
  z-index: 999;
  width: 40px;
  height: 60px;
  border-radius: 6px;
}

.scroll-btn.left {
  left: 0;
}

.scroll-btn.right {
  right: 0;
}

.row {
  margin-bottom: 30px;
  padding-left: 20px;
}

/* .row h2 {
  margin-bottom: 10px;
} */

.genre-title {
  text-align: left; /* ensure left alignment */
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 10px;
  margin-top: 24px;
  position: relative;
  border-bottom: 1px solid #333;
  padding-bottom: 6px;
  color: #fff;
  letter-spacing: 0.5px;
}

.genre-title::before {
  content: "";
  position: absolute;
  left: -10px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 30px;
  background: #e50914; /* Netflix red vibe */
  border-radius: 2px;
}
</style>
