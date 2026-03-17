import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
   items: JSON.parse(localStorage.getItem('cart') || '[]'),
  isOpen: false
  }),

  

  getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),

    totalCount: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0)
  },

  actions: {
    saveCart() {
  localStorage.setItem('cart', JSON.stringify(this.items))
},
    addToCart(product) {
     

  const existing = this.items.find(i => i.id === product.id)

  const image = product.image || product.images?.[0]

  if (existing) {
    existing.quantity++
  } else {
    this.items.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: image,
      quantity: 1
    })
  }
this.saveCart()
},

    removeFromCart(id: number) {
      this.items = this.items.filter(i => i.id !== id)
      this.saveCart()
    },

    clearCart() {
      this.items = []
      this.saveCart()
    },

    toggleCart() {
      this.isOpen = !this.isOpen
    }
  }
})