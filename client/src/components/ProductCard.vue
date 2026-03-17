<template>
  <router-link :to="`/product/${id}`" class="group cursor-pointer"
  :class="{
    'max-w-[160px]': size === 'xs',
    'max-w-[240px]': size === 'sm',
    'max-w-[320px]': size === 'md',
    'max-w-[380px]': size === 'lg',
  }"
  >
    <!-- IMAGE -->
    <div class="relative overflow-hidden border-b border-pink-300 border-p-0">
      <img
        :src="image"
  :alt="title"
  class="w-full object-cover transition-transform duration-300 "
  :class="{
    'h-[200px]': size === 'xs',
    'h-[300px]': size === 'sm',
    'h-[420px]': size === 'md',
    'h-[650px]': size === 'lg',
  }"
      />

       <!-- HEART -->
      <button
        @click.stop.prevent="toggleFavorite"
        class="absolute top-3 right-3 w-12 h-12 flex  items-center justify-center
               rounded-full bg-transparent 
               hover:scale-110 transition"
      >
         <svg
  width="25"
  height="20"
  viewBox="0 0 22 20"
  xmlns="http://www.w3.org/2000/svg"
  class="transition-all duration-200 stroke-neutral-800"
  :class="isFavorite
    ? 'fill-red-500'
    : 'fill-transparent'"
>
  <path
    d="M19.0744 12.0246C15.7911 14.6831 12.1064 16.5613 9.51617 19.7399C9.33376 19.9422 9.04191 19.9711 8.75006 19.8844C8.56765 20.0289 8.23932 20.0578 7.98395 19.8555C4.99244 17.1681 3.20481 14.0473 1.92795 10.7242C0.906456 8.06578 -1.20949 3.93358 0.90646 1.4196C2.29277 -0.256397 5.10187 -0.343083 7.32726 0.610499C9.80803 1.67967 10.7566 3.64461 11.2308 5.63847C12.2158 4.19365 13.6751 2.95111 15.9735 2.69105C18.6366 2.40208 20.9715 3.818 21.7376 5.75406C22.6496 8.12357 21.0444 10.4064 19.0744 12.0246Z"
    stroke-width="1.8"
  />
</svg>

      </button>

      <!-- BADGE -->
      <span
        v-if="badge"
        class="absolute top-3 left-3 bg-pink-300 text-white text-xs px-2 py-1 uppercase"
      >
        {{ badge }}
      </span>
    </div>

    <!-- INFO -->
    <div class="mt-5 flex justify-between items-center gap-3">
      <h3 class="text-sm sm:text-base md:text-lg lg:text-xl ">
        {{ title }}
      </h3>

      <p class="text-lg ">
        {{ category }}
      </p>

      <div class="flex gap-1 items-center">
        <span class="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-pink-300">
          {{ price }}&nbsp;₽
        </span>

        <span
          v-if="oldPrice"
          class="text-xs sm:text-sm md:text-base text-gray-400 line-through"
        >
          {{ oldPrice }} 
        </span>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useWishlistStore } from '@/store/wishlist'




const props = defineProps<{
  id: number
  title: string
  image: string
  price: number
  oldPrice?: number
  badge?: string
  size?: 'sm' | 'md' | 'lg' | 'xs'
}>()

const wishlist = useWishlistStore()

const isFavorite = computed(() =>
  wishlist.isInWishlist(props.id)
)

const toggleFavorite = () => {
  wishlist.toggle(props.id)
}

</script>
