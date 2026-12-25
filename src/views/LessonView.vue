
<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { lessons } from '../data/lessons'
import {
  Volume2,
  Mic,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  RotateCcw
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const topicId = Number(route.params.id || 1)

// Получаем предложения выбранной темы
const topicLessons = computed(() =>
  lessons.filter(item => item.topicId === topicId)
)

const currentIndex = ref(0)
const isListening = ref(false)
const showResult = ref(false)
const recognizedText = ref('')
const resultMessage = ref('')

// Текущее предложение
const currentLesson = computed(() =>
  topicLessons.value[currentIndex.value]
)

// Прогресс
const progress = computed(() =>
  topicLessons.value.length
    ? ((currentIndex.value + 1) / topicLessons.value.length) * 100
    : 0
)

// Озвучивание польского текста
function speakPolish() {
  if (!currentLesson.value) return

  window.speechSynthesis.cancel()

  const speech = new SpeechSynthesisUtterance(
    currentLesson.value.polish
  )

  speech.lang = 'pl-PL'
  speech.rate = 0.85

  window.speechSynthesis.speak(speech)
}

// Распознавание речи
let recognition = null

function startListening() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition

  if (!SpeechRecognition) {
    resultMessage.value =
      'Ваш браузер не поддерживает распознавание речи'
    showResult.value = true
    return
  }

  recognition = new SpeechRecognition()
  recognition.lang = 'pl-PL'
  recognition.continuous = false
  recognition.interimResults = false

  isListening.value = true
  showResult.value = false
  recognizedText.value = ''

  recognition.onresult = (event) => {
    recognizedText.value =
      event.results[0][0].transcript

    const answer = recognizedText.value
      .toLowerCase()
      .replace(/[.,!?]/g, '')
      .trim()

    const correctAnswer = currentLesson.value.polish
      .toLowerCase()
      .replace(/[.,!?]/g, '')
      .trim()

    if (answer === correctAnswer) {
      resultMessage.value = 'Отлично! Правильно!'
    } else {
      resultMessage.value = 'Попробуйте ещё раз!'
    }

    showResult.value = true
  }

  recognition.onerror = () => {
    resultMessage.value = 'Не удалось распознать речь'
    showResult.value = true
  }

  recognition.onend = () => {
    isListening.value = false
  }

  recognition.start()
}

// Следующее предложение
function nextLesson() {
  if (currentIndex.value < topicLessons.value.length - 1) {
    currentIndex.value++
    resetLesson()
  } else {
    router.push('/topics')
  }
}

// Предыдущее предложение
function previousLesson() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    resetLesson()
  }
}

function resetLesson() {
  window.speechSynthesis.cancel()

  if (recognition) {
    recognition.abort()
    recognition = null
  }

  isListening.value = false
  showResult.value = false
  recognizedText.value = ''
  resultMessage.value = ''
}

onUnmounted(() => {
  window.speechSynthesis.cancel()

  if (recognition) {
    recognition.abort()
  }
})
</script>

<template>
  <div class="lesson-page">

    <template v-if="topicLessons.length && currentLesson">

      <!-- Header -->
      <header class="lesson-header">
        <button class="back-button" @click="router.push('/topics')">
          <ArrowLeft :size="20" />
          Назад к темам
        </button>

        <div class="lesson-counter">
          {{ currentIndex + 1 }} / {{ topicLessons.length }}
        </div>
      </header>

      <!-- Progress -->
      <div class="progress-track">
        <div
          class="progress-fill"
          :style="{ width: progress + '%' }"
        ></div>
      </div>

      <!-- Lesson content -->
      <section class="lesson-content">

        <div class="lesson-label">
          ПРАКТИКА ПОЛЬСКОГО
        </div>

        <h1>Повторите фразу</h1>

        <p class="subtitle">
          Прочитайте перевод и произнесите его по-польски
        </p>

        <!-- Russian phrase -->
        <div class="phrase-card russian-card">
          <span class="language-label">РУССКИЙ</span>
          <h2>{{ currentLesson.russian }}</h2>
        </div>

        <!-- Polish phrase -->
        <div class="phrase-card polish-card">
          <span class="language-label">POLSKI</span>

          <h2>{{ currentLesson.polish }}</h2>

          <button class="sound-button" @click="speakPolish">
            <Volume2 :size="21" />
            Прослушать произношение
          </button>
        </div>

        <!-- Microphone -->
        <div class="microphone-section">

          <p>Теперь произнесите фразу вслух</p>

          <button
            class="mic-button"
            :class="{ listening: isListening }"
            :disabled="isListening"
            @click="startListening"
          >
            <Mic :size="34" />
          </button>

          <span class="mic-caption">
            {{ isListening ? 'Слушаю вас...' : 'Нажмите и говорите' }}
          </span>

        </div>

        <!-- Result -->
        <div v-if="showResult" class="result-card">
          <CheckCircle :size="25" />

          <div>
            <strong>{{ resultMessage }}</strong>
            <p v-if="recognizedText">
              Вы сказали: {{ recognizedText }}
            </p>
          </div>

          <button
            class="retry-button"
            @click="resetLesson"
          >
            <RotateCcw :size="19" />
          </button>
        </div>

        <!-- Navigation -->
        <div class="lesson-navigation">

          <button
            class="previous-button"
            :disabled="currentIndex === 0"
            @click="previousLesson"
          >
            <ArrowLeft :size="19" />
            Назад
          </button>

          <button
            class="next-button"
            @click="nextLesson"
          >
            {{ currentIndex === topicLessons.length - 1
              ? 'Завершить'
              : 'Следующая фраза'
            }}
            <ArrowRight :size="19" />
          </button>

        </div>

      </section>

    </template>

    <div v-else class="empty-state">
      <h2>Пока нет предложений</h2>
      <p>Добавьте предложения в lessons.js</p>
      <button @click="router.push('/topics')">
        Вернуться к темам
      </button>
    </div>

  </div>
</template>

<style scoped>
.lesson-page {
  min-height: calc(100vh - 40px);
  padding: 25px;
  background: #fcf9fd;
  border-radius: 25px;
  color: #19182f;
}

.lesson-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-button {
  display: flex;
  align-items: center;
  gap: 9px;
  border: none;
  background: transparent;
  color: #655b83;
  font-size: 15px;
  cursor: pointer;
}

.lesson-counter {
  font-weight: 700;
  color: #e72b51;
}

.progress-track {
  height: 9px;
  background: #f0e5ed;
  border-radius: 20px;
  margin-top: 25px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #e92c54;
  border-radius: 20px;
  transition: width 0.3s;
}

.lesson-content {
  max-width: 650px;
  margin: 55px auto;
  text-align: center;
}

.lesson-label {
  color: #e72b51;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

h1 {
  font-size: 35px;
  margin: 15px 0 10px;
}

.subtitle {
  color: #77718d;
  margin-bottom: 35px;
}

.phrase-card {
  padding: 25px;
  border-radius: 22px;
  margin-bottom: 17px;
  text-align: left;
}

.russian-card {
  background: #f3eff8;
}

.polish-card {
  background: #fce4ec;
}

.language-label {
  color: #817890;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.phrase-card h2 {
  font-size: 29px;
  margin: 15px 0;
}

.sound-button {
  display: flex;
  align-items: center;
  gap: 9px;
  border: none;
  background: white;
  padding: 12px 16px;
  border-radius: 12px;
  color: #e72b51;
  cursor: pointer;
  font-size: 14px;
}

.microphone-section {
  margin: 35px 0;
}

.microphone-section p {
  color: #655b83;
  margin-bottom: 22px;
}

.mic-button {
  width: 85px;
  height: 85px;
  border-radius: 50%;
  border: none;
  background: #e92c54;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto;
  box-shadow: 0 8px 20px #e92c5440;
  transition: 0.2s;
}

.mic-button:hover {
  transform: scale(1.07);
}

.mic-button.listening {
  background: #a51d3b;
  animation: pulse 1s infinite;
}

.mic-button:disabled {
  cursor: default;
}

@keyframes pulse {
  50% {
    box-shadow: 0 0 0 15px #e92c5420;
  }
}

.mic-caption {
  display: block;
  margin-top: 15px;
  color: #77718d;
  font-size: 14px;
}

.result-card {
  display: flex;
  align-items: center;
  gap: 15px;
  text-align: left;
  background: #fce4ec;
  color: #d82950;
  padding: 18px;
  border-radius: 15px;
  margin-bottom: 25px;
}

.result-card p {
  margin: 5px 0 0;
  color: #655b83;
}

.retry-button {
  margin-left: auto;
  background: white;
  color: #e72b51;
  border: none;
  padding: 10px;
  border-radius: 10px;
  cursor: pointer;
}

.lesson-navigation {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 35px;
}

.previous-button,
.next-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 22px;
  border-radius: 13px;
  border: none;
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
}

.previous-button {
  background: #f1edf5;
  color: #655b83;
}

.previous-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.next-button {
  background: #e92c54;
  color: white;
}

.empty-state {
  text-align: center;
  padding: 100px 20px;
}

.empty-state button {
  padding: 12px 20px;
  border: none;
  border-radius: 12px;
  background: #e92c54;
  color: white;
  cursor: pointer;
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

  .lesson-navigation {
    flex-direction: column-reverse;
  }
}
</style>

