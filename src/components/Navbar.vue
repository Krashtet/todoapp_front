<template>
    <nav class="navbar">
        <router-link to="/" class="nav-link">Задачи</router-link>
        <router-link to="/profile" class="nav-link">Профиль</router-link>
    </nav>
</template>

<script>
export default {
    name: "Navbar",
}
</script>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #f0f0f0;
    height: 60px;
    border-top: 1px solid #e0e0e0;
}

.nav-link {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    font-size: 16px;
}
</style>