<script setup lang="ts">
import Header from '@/components/Header.vue'
import CartDrawer from '@/components/CartDrawer.vue';
</script>

<template>
  <div>
    <Header />
    <CartDrawer/>

    <main>
      <router-view />
    </main>
  </div>
</template>