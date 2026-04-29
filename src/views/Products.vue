<template>
  <div>
    <h2>Products</h2>

    <p v-if="loading">Loading...</p>

    <div v-for="p in products" :key="p.id" style="margin-bottom:10px;">
      <h3>{{ p.title }}</h3>
      <p>${{ p.price }}</p>
      <button @click="addToCart(p)">Add</button>
    </div>

    <hr />
    <h3>Cart ({{ cart.length }})</h3>
    <p v-for="c in cart" :key="c.id">{{ c.title }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const products = ref([])
const loading = ref(true)
const cart = ref([])

onMounted(async () => {
  const res = await axios.get('https://fakestoreapi.com/products')
  products.value = res.data
  loading.value = false
})

function addToCart(product) {
  cart.value.push(product)
}
</script>