<template>
  <div>
    <section class="phrase-card sourceCard">
      <span class="language">{{ sourcesLanguage.toLocaleUpperCase() }}</span>

      <h2>{{ sourcesLanguageText }}</h2>

      <Volume2
        :size="24"
        :class="['volumeIcon', { active: currentStage === sourcesLanguage }]"
        @click="playAudio(sourcesLanguageText, sourcesLocale)"
      />
    </section>

    <section class="phrase-card targetCard" :class="{ hidden: !showPolish }">
      <span class="language">{{ targetLanguage.toLocaleUpperCase() }}</span>

      <h2>{{ showPolish ? targetLanguageText : '••••••••••' }}</h2>

      <Volume2
        v-if="showPolish"
        :size="24"
        :class="['volumeIcon', { active: currentStage === targetLanguage }]"
        @click="playAudio(targetLanguageText, targetLocale)"
      />

      <p v-if="!showPolish">Перевод появится после русского предложения</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { type Lesson } from '../types/types'
import { Volume2 } from '@lucide/vue'
import { computed } from 'vue'

const props = defineProps<{
  currentLesson: Lesson
  currentStage: string
  showPolish: boolean
  sourcesLanguage: string
  targetLanguage: string
  sourcesLocale: string
  targetLocale: string
}>()

const emit = defineEmits<{
  (e: 'playAudio', payload: { text: string; language: string }): void
}>()

const sourcesLanguageText = computed(
  () => props.currentLesson[props.sourcesLanguage as keyof Lesson] as string,
)
const targetLanguageText = computed(
  () => props.currentLesson[props.targetLanguage as keyof Lesson] as string,
)

function playAudio(text: string, language: string): void {
  emit('playAudio', { text, language })
}
</script>

<style scoped lang="scss">
.phrase-card {
  position: relative;
  padding: 27px;
  border-radius: 22px;
  margin-bottom: 17px;
  text-align: left;
}

.phrase-card {
  h2 {
    font-size: 29px;
    margin: 15px 0;

    @media (max-width: 600px) {
      font-size: 24px;
    }
  }
}

.phrase-card {
  svg {
    color: #e92c54;
  }
}

.sourceCard {
  background: #f1edf7;
}

.targetCard {
  background: #fce4ec;
  transition: opacity 0.3s;

  p {
    color: #817890;
    font-size: 13px;
  }
}

.targetCard.hidden {
  opacity: 0.65;
}

.language {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #817890;
}

.volumeIcon {
  cursor: pointer;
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
</style>
