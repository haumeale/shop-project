import { defineStore } from 'pinia'

export const useWishlistStore = defineStore('wishlist', {
  id: 'wishlist',
  
  state: () => ({
    // Загружаем массив id из localStorage и убираем null/undefined/0
    ids: (JSON.parse(localStorage.getItem('wishlist') || '[]') as (number | null)[])
          .filter(Boolean),
  }),

  actions: {
    toggle(id: number) {
      if (!id) return // защита на всякий случай

      if (this.ids.includes(id)) {
        this.ids = this.ids.filter(item => item !== id)
      } else {
        this.ids.push(id)
      }

      // Сохраняем после каждого изменения
      localStorage.setItem('wishlist', JSON.stringify(this.ids))
    },

    isInWishlist(id: number) {
      return this.ids.includes(id)
    },

    // Геттер для проверки пуст ли wishlist
    isEmpty() {
      return this.ids.filter(Boolean).length === 0
    }
  }
})