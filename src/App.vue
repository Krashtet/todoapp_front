<template>
  <div class="app-container">
    <router-view />
    <Navbar />
    <h1>Todo List</h1>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';

export default {
  name: "App",
  components: {
    Navbar,
  },
};

</script>

<style scoped>
.app-container {
  height: 98vh;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>