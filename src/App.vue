<template>
  <div class="app">
    <!-- NAVBAR -->
    <header class="navbar">
      <div class="logo">SmartShop</div>

      <input v-model="search" class="search" placeholder="Search products..." />

      <div class="cart">
        🛒 <span>{{ cart.length }}</span>
      </div>
    </header>

    <!-- HERO -->
    <section class="hero">
      <h1>Welcome to SmartShop 🛍️</h1>
      <p>Best deals. Best prices. All in one place.</p>
      <button @click="scrollToProducts">Shop Now</button>
    </section>

    <!-- PRODUCTS -->
    <section ref="productsSection" class="products">
      <h2>Featured Products</h2>

      <div class="grid">
        <div v-for="item in filteredProducts" :key="item.id" class="card">
          <img :src="item.image" />

          <div class="info">
            <h3>{{ item.title }}</h3>
            <p class="category">{{ item.category }}</p>

            <p class="rating">⭐ {{ item.rating?.rate }} ({{ item.rating?.count }})</p>

            <div class="bottom">
              <span class="price">$ {{ item.price }}</span>
              <button @click="addToCart(item)">Add</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
      <p>© 2026 SmartShop. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      search: "",
      cart: [],
      products: []
    };
  },

  computed: {
    filteredProducts() {
      return this.products.filter(p =>
        p.title.toLowerCase().includes(this.search.toLowerCase())
      );
    }
  },

  methods: {
    addToCart(item) {
      this.cart.push(item);
    },

    scrollToProducts() {
      this.$refs.productsSection.scrollIntoView({ behavior: "smooth" });
    },

    async fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        this.products = data;
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    }
  },

  mounted() {
    this.fetchProducts();
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

.app {
  background: #f5f7fb;
  min-height: 100vh;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: white;
  position: sticky;
  top: 0;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
}

.logo {
  font-size: 22px;
  font-weight: bold;
  color: #6c5ce7;
}

.search {
  width: 40%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.cart {
  font-size: 18px;
  background: #6c5ce7;
  color: white;
  padding: 8px 12px;
  border-radius: 10px;
}

.hero {
  text-align: center;
  padding: 80px 20px;
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  color: white;
}

.hero button {
  margin-top: 20px;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
}

.products {
  padding: 50px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  padding: 10px;
}

.info {
  padding: 15px;
}

.category {
  font-size: 12px;
  color: gray;
}

.rating {
  font-size: 12px;
  margin: 5px 0;
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.price {
  font-weight: bold;
  color: #6c5ce7;
}

button {
  background: #6c5ce7;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
}

.footer {
  text-align: center;
  padding: 20px;
  margin-top: 50px;
  background: #fff;
}
</style>
