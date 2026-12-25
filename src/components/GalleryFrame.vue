<script setup>
import { ref } from "vue";

const props = defineProps(["full", "thumbnail", "title", "description"]);

const loaded = ref(false);
</script>

<template>
  <figure
    class="frame-container"
    :data-src="props.full"
    :data-sub-html="`<h4>${props.title}</h4><p>${props.description}</p>`"
  >
    <div class="image-box" :class="{ loaded }">
      <img
        :src="props.thumbnail"
        :alt="props.title"
        class="image"
        loading="lazy"
        decoding="async"
        @load="loaded = true"
        @error="loaded = true"
      />
      <figcaption v-if="props.description" class="description">
        {{ props.description }}
      </figcaption>
    </div>
  </figure>
</template>

<style scoped>
.frame-container {
  position: relative;
  margin: 0;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.06);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  cursor: pointer;
}

.frame-container:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
}

.image-box {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: linear-gradient(
    110deg,
    rgba(255, 255, 255, 0.1) 25%,
    rgba(255, 255, 255, 0.24) 37%,
    rgba(255, 255, 255, 0.1) 63%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}

.image-box.loaded {
  animation: none;
  background: #1a1a1a;
}

.image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.image-box.loaded .image {
  opacity: 1;
}

.frame-container:hover .image-box.loaded .image {
  transform: scale(1.05);
}

.description {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 12px;
  font-size: 0.9rem;
  line-height: 1.4;
  color: #1c1c1c;
  background: linear-gradient(
    to top,
    rgba(255, 255, 255, 0.9),
    rgba(255, 255, 255, 0.55)
  );
  backdrop-filter: blur(2px);
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .image-box {
    animation: none;
  }
  .frame-container,
  .image {
    transition: none;
  }
}
</style>
