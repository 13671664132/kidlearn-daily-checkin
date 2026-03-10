<template>
  <div id="app">
    <!-- 路由视图 -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
// 这里可以放置全局逻辑
</script>

<style scoped>
#app {
  width: 100%;
  height: 100vh;
  font-family: 'Arial Rounded MT Bold', 'Arial', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>