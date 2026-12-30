<template>
  <div class="app">
    <Sidebar />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f7f3f9;
}

.app {
  display: flex;
  gap: 12px;
  height: 100dvh;
  min-height: 0;
  padding: 20px;
}

.content {
  flex: 1;
  min-width: 0;
  height: 100%;
}
</style>
