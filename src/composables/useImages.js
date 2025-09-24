import { ref, onMounted } from 'vue'

export function useImages() {
    const images = ref([])
    const selectedImages = ref([])

    const fetchImages = async () => {
        const imageUrls = []
        for (let i = 0; i < 20; i++) {
            const id = Math.floor(Math.random() * 1000) + 1
            imageUrls.push(`https://picsum.photos/400/250?random=${id}`)
        }
        images.value = imageUrls
    }

    const handleImageSelect = (imageUrl) => {
        const index = selectedImages.value.indexOf(imageUrl)
        if (index > -1) {
            selectedImages.value.splice(index, 1)
        } else {
            selectedImages.value.push(imageUrl)
        }
    }

    const clearAllImages = () => {
        selectedImages.value = []
    }

    onMounted(() => {
        fetchImages()
    })

    return {
        images,
        selectedImages,
        fetchImages,
        handleImageSelect,
        clearAllImages
    }
}
