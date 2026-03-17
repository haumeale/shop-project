import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import Catalog from '@/pages/Catalog.vue'
import Product from '@/pages/Product.vue'
import Wishlist from '@/pages/Wishlist.vue'
import NotFound from '@/views/NotFound.vue'
import Contacts from '@/pages/Contacts.vue'
import Search from '@/pages/Search.vue'
import Checkout from '@/pages/Checkout.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/catalog', name: 'catalog', component: Catalog },
  { path: '/product/:id', name: 'product', component: Product },
  { path: '/wishlist', name: 'wishlist', component: Wishlist },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  { path: '/contacts', name: 'contacts', component: Contacts },
  { path: '/search', name: 'search', component: Search },
  { path: '/checkout', name: 'checkout', component: Checkout },
]

const router = createRouter({
  history: createWebHistory('/shop-project/'),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router