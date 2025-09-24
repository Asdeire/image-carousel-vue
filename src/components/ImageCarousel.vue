<template>
    <div class="carousel-container">
        <div class="carousel" ref="carouselRef">
            <button class="carousel-btn carousel-btn-prev" @click="prev" :disabled="images.length === 0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="15,18 9,12 15,6"></polyline>
                </svg>
            </button>

            <div class="carousel-track" :style="trackStyles">
                <div v-for="(image, index) in images" :key="index" class="carousel-item"
                    :class="{ selected: isSelected(image) }" :style="itemStyles" @click="selectImage(image)">
                    <img :src="image" :alt="`Image ${index + 1}`" @load="handleImageLoad" @error="handleImageError" />
                </div>
            </div>

            <button class="carousel-btn carousel-btn-next" @click="next" :disabled="images.length === 0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
    images: {
        type: Array,
        required: true,
        default: () => []
    }
})

const emit = defineEmits(['select-image'])

const carouselRef = ref(null)
const currentIndex = ref(0)
const containerWidth = ref(0)
const selectedImages = ref([])
const isMobile = ref(false)

const visibleItems = computed(() => {
    if (isMobile.value) return 1
    if (containerWidth.value < 600) return 2
    if (containerWidth.value < 900) return 3
    if (containerWidth.value < 1200) return 4
    return 5
})

const itemWidth = computed(() => {
    if (isMobile.value) return 100
    return (100 / visibleItems.value) - 1
})

const itemStyles = computed(() => ({
    width: `${itemWidth.value}%`,
    minWidth: isMobile.value ? '100%' : `${100 / visibleItems.value - 1}%`
}))

const trackStyles = computed(() => ({
    transform: `translateX(-${(currentIndex.value * itemWidth.value)}%)`,
    gap: isMobile.value ? '0' : '0.5rem'
}))

const maxIndex = computed(() => {
    return Math.max(0, props.images.length - visibleItems.value)
})

const updateContainerWidth = () => {
    if (carouselRef.value) {
        containerWidth.value = carouselRef.value.offsetWidth
        isMobile.value = window.innerWidth <= 768
    }
}

const next = () => {
    currentIndex.value = (currentIndex.value + 1) > maxIndex.value ? 0 : currentIndex.value + 1
}

const prev = () => {
    currentIndex.value = (currentIndex.value - 1) < 0 ? maxIndex.value : currentIndex.value - 1
}

const selectImage = (image) => {
    emit('select-image', image)
}

const isSelected = (image) => {
    return selectedImages.value.includes(image)
}

const handleImageLoad = (event) => {
    event.target.style.opacity = '1'
}

const handleImageError = (event) => {
    event.target.src = 'https://via.placeholder.com/400x250/cccccc/666666?text=Error'
}

watch(() => props.images, () => {
    currentIndex.value = 0
})

onMounted(() => {
    updateContainerWidth()
    window.addEventListener('resize', updateContainerWidth)
})

onUnmounted(() => {
    window.removeEventListener('resize', updateContainerWidth)
})
</script>

<style scoped>
.carousel-container {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    position: relative;
    margin-bottom: 2rem;
}

.carousel {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: 15px;
}

.carousel-track {
    display: flex;
    transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
    will-change: transform;
}

.carousel-item {
    flex: none;
    position: relative;
    cursor: pointer;
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;
}

.carousel-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.carousel-item img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    display: block;
    opacity: 0;
    transition: all 0.3s ease;
    border-radius: 12px;
}

.carousel-item:hover img {
    transform: scale(1.05);
}

.carousel-item.selected {
    transform: scale(0.95);
}

.carousel-item.selected::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(102, 126, 234, 0.3);
    z-index: 2;
    border-radius: 12px;
    border: 3px solid #667eea;
    animation: selectPulse 0.3s ease;
}

.carousel-item.selected::after {
    content: '✓';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #667eea;
    color: white;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: bold;
    z-index: 3;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    animation: checkmarkAppear 0.3s ease;
}

.carousel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
    transition: all 0.3s ease;
    color: white;
}

.carousel-btn svg {
    width: 24px;
    height: 24px;
    stroke-width: 2px;
}

.carousel-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.carousel-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.carousel-btn-prev {
    left: 1rem;
}

.carousel-btn-next {
    right: 1rem;
}

@keyframes selectPulse {
    0% {
        opacity: 0;
        transform: scale(1.1);
    }

    100% {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes checkmarkAppear {
    0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0);
    }

    50% {
        transform: translate(-50%, -50%) scale(1.2);
    }

    100% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
}

@media (max-width: 768px) {
    .carousel-container {
        padding: 1rem;
    }

    .carousel-item img {
        height: 200px;
    }

    .carousel-btn {
        width: 40px;
        height: 40px;
    }

    .carousel-btn svg {
        width: 20px;
        height: 20px;
    }
}
</style>