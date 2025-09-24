<template>
  <div class="app-container">
    <h1 class="title">Image Carousel</h1>
    <ImageCarousel :images="images" @select-image="handleImageSelect" />
    <SelectedImages :selected-images="selectedImages" @clear-all="clearAllImages" />
  </div>
</template>

<script setup>
import ImageCarousel from './components/ImageCarousel.vue'
import SelectedImages from './components/SelectedImages.vue'
import { useImages } from './composables/useImages'

const { images, selectedImages, handleImageSelect, clearAllImages } = useImages()
</script>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.title {
  text-align: center;
  color: white;
  font-size: 2.5rem;
  font-weight: 300;
  margin-bottom: 3rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}
</style>