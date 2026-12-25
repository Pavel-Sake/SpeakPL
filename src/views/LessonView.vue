<script setup lang="ts">
import { ref, computed, onUnmounted, type Ref } from 'vue'
import { useRoute, useRouter, type RouteLocationNormalizedLoaded, type Router } from 'vue-router'
import { lessons, type Lesson } from '../data/lessons'
import { topics } from '../data/topics'
import { Play, Pause, Square, SkipBack, SkipForward, ArrowLeft, Volume2 } from 'lucide-vue-next'

const route: RouteLocationNormalizedLoaded = useRoute()
const router: Router = useRouter()

const topicId: number = Number(route.params.id || 1)

const topicLessons: Ref<Lesson[]> = computed(() => lessons[topicId] || [])

console.log('topicLessons', topicLessons)

const topicTitle: Ref<string> = computed(() => {
  return topics.find((item) => item.id === topicId)?.title || 'Тема'
})

const currentIndex: Ref<number> = ref(0)
const isPlaying: Ref<boolean> = ref(false)
const showPolish: Ref<boolean> = ref(false)
const currentStage: Ref<string> = ref('')
const switchSpeed: Ref<number> = ref(2)
const speechSpeed: Ref<number> = ref(0.85)

let timer: ReturnType<typeof setTimeout> | null = null
let session: number = 0

const currentLesson: Ref<Lesson | undefined> = computed(
  () => topicLessons.value[currentIndex.value],
)

const progress: Ref<number> = computed(() =>
  topicLessons.value.length ? ((currentIndex.value + 1) / topicLessons.value.length) * 100 : 0,
)

// Остановка таймера и голоса
function stop(): void {
  isPlaying.value = false
  session++

  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }

  window.speechSynthesis.cancel()
  currentStage.value = ''
}

// Озвучивание текста
function speak(text: string, lang: string): Promise<void> {
  return new Promise((resolve) => {
    window.speechSynthesis.cancel()

    const utterance: SpeechSynthesisUtterance = new SpeechSynthesisUtterance(text)

    utterance.lang = lang
    utterance.rate = 0.85

    utterance.onend = resolve
    utterance.onerror = resolve

    window.speechSynthesis.speak(utterance)
  })
}

// Задержка между этапами
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    timer = setTimeout(resolve, ms)
  })
}

// Проверка актуальности запуска
function isCurrent(id: number): boolean {
  return session === id && isPlaying.value
}

// Запуск одной фразы
async function playLesson(id: number): Promise<void> {
  if (!isCurrent(id)) return
  if (!currentLesson.value) return

  const lesson: Lesson = currentLesson.value

  showPolish.value = false

  // Русское предложение
  currentStage.value = 'russian'

  await speak(lesson.russian, 'ru-RU')

  if (!isCurrent(id)) return

  await wait(switchSpeed.value * 1000)

  if (!isCurrent(id)) return

  // Показываем польский перевод
  showPolish.value = true
  currentStage.value = 'polish'

  await speak(lesson.polish, 'pl-PL')

  if (!isCurrent(id)) return

  await wait(1000)

  if (!isCurrent(id)) return

  // Следующая фраза
  if (currentIndex.value < topicLessons.value.length - 1) {
    currentIndex.value++
    playLesson(id)
  } else {
    stop()
    currentStage.value = 'finished'
  }
}

// Запуск тренажёра
function play(): void {
  if (!topicLessons.value.length) return

  if (isPlaying.value) return

  if (currentStage.value === 'finished') {
    currentIndex.value = 0
  }

  window.speechSynthesis.cancel()

  isPlaying.value = true
  const id: number = ++session

  playLesson(id)
}

// Пауза
function pause(): void {
  stop()
}

// Переключение вручную
function next(): void {
  stop()

  if (currentIndex.value < topicLessons.value.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }

  showPolish.value = false
  currentStage.value = ''
}

// Предыдущая фраза
function previous(): void {
  stop()

  if (currentIndex.value > 0) {
    currentIndex.value--
  }

  showPolish.value = false
  currentStage.value = ''
}

onUnmounted(() => {
  stop()
})
</script>

<template>
  <div class="lesson-page">
    <template v-if="currentLesson">
      <!-- Header -->
      <header class="header">
        <button class="back-button" @click="router.push('/topics')">
          <ArrowLeft :size="19" />
          Назад к темам
        </button>

        <span class="counter"> {{ currentIndex + 1 }} / {{ topicLessons.length }} </span>
      </header>

      <!-- Progress -->
      <div class="progress-track">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>

      <!-- Main -->
      <main class="lesson-content">
        <span class="label">ТРЕНАЖЁР ПОЛЬСКОГО</span>

        <h1>Тема: {{ topicTitle }}</h1>

        <p class="subtitle">Сначала слушай русский, затем польский</p>

        <!-- Russian -->
        <section class="phrase-card russian">
          <span class="language">РУССКИЙ</span>

          <h2>{{ currentLesson.russian }}</h2>

          <Volume2 :size="22" :class="{ active: currentStage === 'russian' }" />
        </section>

        <!-- Polish -->
        <section class="phrase-card polish" :class="{ hidden: !showPolish }">
          <span class="language">POLSKI</span>

          <h2>{{ showPolish ? currentLesson.polish : '••••••••••' }}</h2>

          <Volume2 v-if="showPolish" :size="22" :class="{ active: currentStage === 'polish' }" />

          <p v-if="!showPolish">Перевод появится после русского предложения</p>
        </section>

        <!-- Status -->
        <div class="status">
          <span v-if="isPlaying && currentStage === 'russian'">
            🔊 Произносится на русском...
          </span>

          <span v-else-if="isPlaying && currentStage === 'polish'">
            🔊 Произносится на польском...
          </span>

          <span v-else-if="currentStage === 'finished'"> 🎉 Тренировка завершена! </span>

          <span v-else> Нажмите Play, чтобы начать </span>
        </div>

        <!-- Controls -->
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

        <button class="stop-button" @click="stop">
          <Square :size="15" />
          Stop
        </button>
        <div class="settings-controls">
          <div class="setting">
            <label>
              Переключение фраз:
              <span>{{ switchSpeed }} сек.</span>
            </label>

            <input v-model.number="switchSpeed" type="range" min="1" max="10" step="1" />
          </div>

          <div class="setting">
            <label>
              Скорость речи:
              <span>{{ speechSpeed.toFixed(2) }}x</span>
            </label>

            <input v-model.number="speechSpeed" type="range" min="0.5" max="1.5" step="0.05" />
          </div>
        </div>
      </main>
    </template>

    <div v-else class="empty">В этой теме пока нет предложений.</div>
  </div>
</template>

<style scoped>
.lesson-page {
  min-height: calc(100vh - 40px);
  padding: 25px;
  border-radius: 25px;
  background: #fcf9fd;
  color: #19182f;
}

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

.lesson-content {
  max-width: 600px;
  margin: 55px auto;
  text-align: center;
}

.label {
  color: #e92c54;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

h1 {
  font-size: 34px;
  margin: 15px 0 10px;
}

.subtitle {
  color: #77718d;
  margin-bottom: 35px;
}

.phrase-card {
  position: relative;
  padding: 27px;
  border-radius: 22px;
  margin-bottom: 17px;
  text-align: left;
}

.phrase-card h2 {
  font-size: 29px;
  margin: 15px 0;
}

.phrase-card svg {
  color: #e92c54;
}

.russian {
  background: #f1edf7;
}

.polish {
  background: #fce4ec;
  transition: opacity 0.3s;
}

.polish.hidden {
  opacity: 0.65;
}

.language {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #817890;
}

.polish p {
  color: #817890;
  font-size: 13px;
}

.active {
  color: #e92c54;
  animation: pulse 0.8s infinite alternate;
}

@keyframes pulse {
  to {
    opacity: 0.3;
    transform: scale(1.2);
  }
}

.status {
  min-height: 35px;
  margin: 25px 0;
  color: #655b83;
  font-size: 15px;
}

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

.empty {
  padding: 100px 20px;
  text-align: center;
}

@media (max-width: 600px) {
  .lesson-page {
    padding: 15px;
  }

  .lesson-content {
    margin: 35px auto;
  }

  h1 {
    font-size: 27px;
  }

  .phrase-card h2 {
    font-size: 24px;
  }
}

.settings-controls {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-left: 20px;
}

.setting {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 150px;
}

.setting label {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: #777;
}

.setting label span {
  color: #e56b85;
  font-weight: 600;
}

.setting input {
  width: 100%;
  accent-color: #e56b85;
  cursor: pointer;
}

@media (max-width: 700px) {
  .settings-controls {
    flex-direction: column;
    align-items: stretch;
    margin: 15px 0;
    width: 100%;
  }
}
</style>
