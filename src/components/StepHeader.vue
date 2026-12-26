<template>
  <header class="header">
    <button class="back-button" @click="router.push(path)">
      <ArrowLeft :size="19" />
      {{ title }}
    </button>

    <span class="counter"> {{ currentIndex + 1 }} / {{ topicLessons.length }} </span>
  </header>
</template>

<script setup lang="ts">
import { useRouter, type Router } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import { type Lesson } from '../data/lessons'

const router: Router = useRouter()

defineProps<{
  currentIndex: number
  topicLessons: Lesson[]
  path: string
  title: string
}>()
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-button {
  display: flex;
  align-items: center;
  gap: 9px;
  background: none;
  border: none;
  color: #655b83;
  cursor: pointer;
}

.counter {
  color: #e92c54;
  font-weight: 700;
}
</style>
