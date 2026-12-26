<template>
  <div class="progress-track">
    <div class="progress-fill" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  progress: number
}>()
</script>

<style scoped>
.progress-track {
  height: 8px;
  background: #f0e5ed;
  border-radius: 20px;
  margin-top: 25px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #e92c54;
  transition: width 0.3s;
}
</style>
