<template>
    <div class="profile-container">
        <h2>Профиль</h2>
        <div class="profile-info">
            <p><strong>Имя:</strong> {{ user.name }}</p>
            <p><strong>ID:</strong> {{ user.id }}</p>
            <p><strong>Выполнено задач:</strong> {{ user.completedTasks }}</p>
        </div>
    </div>
</template>

<script>
export default {
    name: "ProfileView",
    data() {
        return {
            user: {
                name: "",
                id: "",
                completedTasks: 0,
            },
        }
    },
    async mounted() {
        await this.fetchProfile();
    },
    methods: {
        async fetchProfile() {
            try {
                const tg_user = window.Telegram.WebApp.initDataUnsafe?.user;
                const response = await fetch(`https://handoverlearn.ru/api/main/${tg_user.id}`);
                const data = await response.json();
                this.user.id = tg_user.id;
                this.user.name = tg_user.name;
                this.user.completedTasks = data.completedTasks;
            } catch (error) {
                console.error("Ошибка при загрузке данных профиля:", error);
            }
        }
    }
}
</script>


<style scoped>
.profile-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 20px;
}
</style>