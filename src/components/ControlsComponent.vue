<template>
  <div>
    <div class="controls">
      <button class="control-button" @click="previous">
        <SkipBack :size="22" />
      </button>

      <button v-if="!isPlaying" class="play-button" @click="play">
        <Play :size="30" fill="white" />
      </button>

      <button v-else class="play-button" @click="pause">
        <Pause :size="30" fill="white" />
      </button>

      <button class="control-button" @click="next">
        <SkipForward :size="22" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Play, Pause, SkipBack, SkipForward } from 'lucide-vue-next'
import { onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  isPlaying: boolean
}>()

const emit = defineEmits<{
  (e: 'play'): void
  (e: 'pause'): void
  (e: 'next'): void
  (e: 'previous'): void
}>()

function previous(): void {
  emit('previous')
}

function play(): void {
  emit('play')
}

function pause(): void {
  emit('pause')
}

function next(): void {
  emit('next')
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.code === 'Space') {
    event.preventDefault()
    if (props.isPlaying) {
      pause()
    } else {
      play()
    }
  } else if (event.code === 'ArrowRight') {
    next()
  } else if (event.code === 'ArrowLeft') {
    previous()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 35px;
}

.control-button {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: #f1edf5;
  color: #655b83;
  cursor: pointer;
}

.play-button {
  width: 76px;
  height: 76px;
  border: none;
  border-radius: 50%;
  background: #e92c54;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 8px 20px #e92c5435;
}

.stop-button {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 25px auto;
  padding: 10px 20px;
  border: 1px solid #eee4ed;
  border-radius: 12px;
  background: white;
  color: #655b83;
  cursor: pointer;
}
</style>
