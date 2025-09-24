<template>
    <div class="selected-container" v-if="selectedImages.length > 0">
        <h2 class="selected-title">
            Selected Images ({{ selectedImages.length }})
        </h2>

        <div class="selected-grid">
            <TransitionGroup name="selected-item" tag="div" class="selected-items">
                <div v-for="(image, index) in selectedImages" :key="image" class="selected-item"
                    :style="{ '--delay': index * 0.1 + 's' }">
                    <div class="selected-image-wrapper">
                        <img :src="image" :alt="`Selected ${index + 1}`" @load="handleImageLoad" />
                        <div class="selected-overlay">
                            <span class="selected-index">{{ index + 1 }}</span>
                        </div>
                    </div>
                    <div class="selected-url">
                        <span>{{ formatUrl(image) }}</span>
                        <button class="copy-btn" @click="copyUrl(image)" :class="{ copied: copiedUrl === image }">
                            {{ copiedUrl === image ? '✓' : '📋' }}
                        </button>
                    </div>
                </div>
            </TransitionGroup>
        </div>

        <div class="selected-actions">
            <button class="clear-btn" @click="clearAll">
                Clear All ({{ selectedImages.length }})
            </button>
            <button class="copy-all-btn" @click="copyAllUrls">
                Copy All URLs
            </button>
        </div>
    </div>

    <div v-else class="empty-state">
        <div class="empty-icon">🖼️</div>
        <p>No images selected</p>
        <p class="empty-subtitle">Click on images in the carousel to select them</p>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    selectedImages: {
        type: Array,
        required: true,
        default: () => []
    }
})

const emit = defineEmits(['clear-all'])

const copiedUrl = ref('')
const copiedAll = ref(false)

const formatUrl = (url) => {
    return url.length > 50 ? url.substring(0, 50) + '...' : url
}

const copyUrl = async (url) => {
    try {
        await navigator.clipboard.writeText(url)
        copiedUrl.value = url
        setTimeout(() => {
            copiedUrl.value = ''
        }, 2000)
    } catch (err) {
        console.error('Failed to copy URL:', err)
    }
}

const copyAllUrls = async () => {
    try {
        const allUrls = props.selectedImages.join('\n')
        await navigator.clipboard.writeText(allUrls)
        copiedAll.value = true
        setTimeout(() => {
            copiedAll.value = false
        }, 2000)
    } catch (err) {
        console.error('Failed to copy all URLs:', err)
    }
}

const clearAll = () => {
    emit('clear-all')
}

const handleImageLoad = (event) => {
    event.target.style.opacity = '1'
}
</script>

<style scoped>
.selected-container {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.selected-title {
    color: white;
    font-size: 1.5rem;
    font-weight: 300;
    margin-bottom: 2rem;
    text-align: center;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.selected-items {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.selected-item {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;
    animation: slideIn 0.5s ease var(--delay);
}

.selected-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.selected-image-wrapper {
    position: relative;
    width: 100%;
    height: 120px;
    overflow: hidden;
}

.selected-image-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.selected-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8));
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.selected-item:hover .selected-overlay {
    opacity: 1;
}

.selected-index {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.selected-url {
    padding: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
}

.selected-url span {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.8rem;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.copy-btn {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    border-radius: 6px;
    padding: 0.25rem 0.5rem;
    color: white;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.3s ease;
    flex-shrink: 0;
}

.copy-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
}

.copy-btn.copied {
    background: #4ade80;
    animation: copySuccess 0.3s ease;
}

.selected-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

.clear-btn,
.copy-all-btn {
    background: rgba(220, 38, 127, 0.8);
    color: white;
    border: none;
    border-radius: 25px;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.copy-all-btn {
    background: rgba(102, 126, 234, 0.8);
}

.clear-btn:hover {
    background: rgba(220, 38, 127, 1);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(220, 38, 127, 0.4);
}

.copy-all-btn:hover {
    background: rgba(102, 126, 234, 1);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.empty-state {
    text-align: center;
    color: rgba(255, 255, 255, 0.8);
    padding: 3rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 20px;
    border: 2px dashed rgba(255, 255, 255, 0.2);
}

.empty-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-state p {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
}

.empty-subtitle {
    font-size: 0.9rem;
    opacity: 0.7;
}

/* Transitions */
.selected-item-enter-active,
.selected-item-leave-active {
    transition: all 0.5s ease;
}

.selected-item-enter-from {
    opacity: 0;
    transform: scale(0.8) translateY(30px);
}

.selected-item-leave-to {
    opacity: 0;
    transform: scale(0.8) translateY(-30px);
}

.selected-item-move {
    transition: transform 0.5s ease;
}

@keyframes slideIn {
    0% {
        opacity: 0;
        transform: translateY(30px) scale(0.9);
    }

    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes copySuccess {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.2);
    }

    100% {
        transform: scale(1);
    }
}

@media (max-width: 768px) {
    .selected-items {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 0.5rem;
    }

    .selected-container {
        padding: 1rem;
    }

    .selected-actions {
        flex-direction: column;
        align-items: center;
    }

    .clear-btn,
    .copy-all-btn {
        width: 100%;
        max-width: 200px;
    }
}
</style>