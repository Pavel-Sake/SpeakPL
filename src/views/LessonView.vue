<template>
  <div class="lesson-page">
    <template v-if="currentLesson">
      <!-- Header -->
      <StepHeader
        :current-index="currentIndex"
        :topic-lessons="topicLessons"
        path="/topics"
        title=" Назад к темам"
      />

      <!-- Progress -->
      <ProgressTrack :progress="progress" />

      <!-- Main -->
      <main class="lesson-wrapper">
        <div class="lesson-content">
          <SettingsPanel
            class="settings-panel"
            v-model:switchSpeed="switchSpeed"
            v-model:speechSpeed="speechSpeed"
            v-model:shuffleLessons="shuffleLessons"
            v-model:repeatCount="repeatCount"
          />

          <span class="label">ТРЕНАЖЁР ПОЛЬСКОГО</span>

          <h1>Тема: {{ topicTitle }}</h1>

          <p class="subtitle">Сначала слушай русский, затем польский</p>

          <PhraseCards
            :current-lesson="currentLesson"
            :current-stage="currentStage"
            :show-polish="showPolish"
            :sourcesLanguage="LANGUAGE.RUSSIAN"
            :targetLanguage="LANGUAGE.POLISH"
            :sourcesLocale="LOCALE.RUSSIAN"
            :targetLocale="LOCALE.POLISH"
            @playAudio="playAudio"
          />

          <!-- Status -->
          <div class="status">
            <span v-if="isPlaying && currentStage === LANGUAGE.RUSSIAN">
              🔊 Произносится на русском...
            </span>

            <span v-else-if="isPlaying && currentStage === LANGUAGE.POLISH">
              🔊 Произносится на польском...
            </span>

            <span v-else-if="currentStage === 'finished'"> 🎉 Тренировка завершена! </span>

            <span v-else> Нажмите Play, чтобы начать </span>
          </div>

          <ControlsComponent
            :is-playing="isPlaying"
            @play="play"
            @pause="pause"
            @next="next"
            @previous="previous"
          />
        </div>
      </main>
    </template>

    <div v-else class="empty">В этой теме пока нет предложений.</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted, type Ref, type ComputedRef } from 'vue'
import { useRoute, type RouteLocationNormalizedLoaded } from 'vue-router'
import { lessons } from '../data/lessons'
import { type Lesson } from '../types/types'
import { topics } from '../data/topics'
import ControlsComponent from '../components/ControlsComponent.vue'
import ProgressTrack from '../components/ProgressTrack.vue'
import StepHeader from '../components/StepHeader.vue'
import PhraseCards from '../components/PhraseCards.vue'
import { LANGUAGE, LOCALE } from '../types/types'
import SettingsPanel from '../components/SettingsPanel.vue'

const route: RouteLocationNormalizedLoaded = useRoute()
const topicId: number = Number(route.params.id || 1)

const currentIndex: Ref<number> = ref(0)
const isPlaying: Ref<boolean> = ref(false)
const showPolish: Ref<boolean> = ref(false)
const currentStage: Ref<string> = ref('')
const switchSpeed: Ref<number> = ref(2)
const speechSpeed: Ref<number> = ref(0.85)
const repeatCount: Ref<number> = ref(2)
const shuffleLessons: Ref<boolean> = ref(false)

function shuffleArray<T>(items: readonly T[]): T[] {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = result[i]
    const target = result[j]

    if (current !== undefined && target !== undefined) {
      result[i] = target
      result[j] = current
    }
  }

  return result
}

const topicLessons: ComputedRef<Lesson[]> = computed(() => {
  const baseLessons = lessons[topicId] ?? []

  // Повторяем массив выбранное количество раз
  const duplicatedLessons = Array.from({ length: repeatCount.value }, () => baseLessons).flat()

  // Перемешиваем только если включена настройка
  return shuffleLessons.value ? shuffleArray(duplicatedLessons) : duplicatedLessons
})

const topicTitle: Ref<string> = computed(() => {
  return topics.find((item) => item.id === topicId)?.title || 'Тема'
})

let timer: ReturnType<typeof setTimeout> | null = null
let session: number = 0

const currentLesson: Ref<Lesson | undefined> = computed(
  () => topicLessons.value[currentIndex.value],
)

const progress: Ref<number> = computed(() =>
  topicLessons.value.length ? ((currentIndex.value + 1) / topicLessons.value.length) * 100 : 0,
)

function playAudio(payload: { text: string; language: string }): void {
  speak(payload.text, payload.language)
}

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
    utterance.rate = speechSpeed.value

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
  currentStage.value = LANGUAGE.RUSSIAN

  await speak(lesson.russian, LOCALE.RUSSIAN)

  if (!isCurrent(id)) return

  await wait(switchSpeed.value * 1000)

  if (!isCurrent(id)) return

  // Показываем польский перевод
  showPolish.value = true
  currentStage.value = LANGUAGE.POLISH

  await speak(lesson.polish, LOCALE.POLISH)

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

<style scoped lang="scss">
.lesson-page {
  min-height: calc(100vh - 40px);
  padding: 25px;
  border-radius: 25px;
  background: #fcf9fd;
  color: #19182f;

  @media (max-width: 600px) {
    padding: 15px;
  }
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

.lesson-wrapper {
  display: flex;
  justify-content: center;
  position: relative;
}

.lesson-content {
  width: 100%;
  max-width: 600px;
  margin: 55px auto;

  text-align: center;

  @media (max-width: 600px) {
    margin: 35px auto;
  }
}

.settings-panel {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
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

  @media (max-width: 600px) {
    font-size: 27px;
  }
}

.subtitle {
  color: #77718d;
  margin-bottom: 35px;
}

.status {
  min-height: 35px;
  margin: 25px 0;
  color: #655b83;
  font-size: 15px;
}

.empty {
  padding: 100px 20px;
  text-align: center;
}
</style>
