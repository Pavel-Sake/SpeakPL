<script setup lang="ts">
import {
  MessageCircle,
  Plane,
  House,
  Utensils,
  GraduationCap,
  Briefcase,
  ChevronRight,
  Trophy,
} from 'lucide-vue-next'

import { computed } from 'vue'
import { topics } from '../data/topics'


// const topics = ref([
//   {
//     id: 1,
//     title: 'Основные фразы',
//     count: 20,
//     icon: MessageCircle,
//     color: 'pink',
//     progress: 0,
//   },
//   {
//     id: 2,
//     title: 'Путешествия',
//     count: 20,
//     icon: Plane,
//     color: 'purple',
//     progress: 0,
//   },
//   {
//     id: 3,
//     title: 'Быт и жизнь',
//     count: 20,
//     icon: House,
//     color: 'orange',
//     progress: 0,
//   },
//   {
//     id: 4,
//     title: 'Еда и напитки',
//     count: 20,
//     icon: Utensils,
//     color: 'blue',
//     progress: 0,
//   },
//   {
//     id: 5,
//     title: 'Грамматика',
//     count: 25,
//     icon: GraduationCap,
//     color: 'purple',
//     progress: 0,
//   },
//   {
//     id: 6,
//     title: 'Работа и учёба',
//     count: 20,
//     icon: Briefcase,
//     color: 'blue',
//     progress: 0,
//   },
// ])

const totalPhrases = computed(() => topics.reduce((sum, topic) => sum + topic.count, 0))

const learnedPhrases = computed(() => topics.reduce((sum, topic) => sum + topic.progress, 0))

const progress = computed(() => Math.round((learnedPhrases.value / totalPhrases.value) * 100))
</script>

<template>
  <div class="topics-page">
    <!-- Header -->
    <section class="page-banner">
      <div class="banner-content">
        <h1>Темы</h1>
        <p>Выберите тему, чтобы начать обучение</p>
      </div>

      <div class="banner-decoration">🇵🇱</div>
    </section>

    <!-- Topics -->
    <section class="topics-grid">
      <router-link
        v-for="topic in topics"
        :key="topic.id"
        :to="`/topics/${topic.id}`"
        class="topic-card"
        :class="topic.color"
      >
        <div class="topic-icon">
          <component :is="topic.icon" :size="43" />
        </div>

        <div class="topic-info">
          <h3>{{ topic.title }}</h3>
          <p>{{ topic.count }} фраз</p>

          <!-- <div class="mini-progress">
            <div
              class="mini-progress-fill"
              :style="{
                width: `${(topic.progress / topic.count) * 100}%`,
              }"
            ></div>
          </div> -->
        </div>

        <ChevronRight class="arrow" :size="25" />
      </router-link>
    </section>

    <!-- Overall progress -->
    <section class="progress-card">
      <div class="trophy">
        <Trophy :size="42" />
      </div>

      <div class="progress-info">
        <h3>Ваш прогресс</h3>
        <p>{{ learnedPhrases }} из {{ totalPhrases }} фраз</p>

        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
        </div>
      </div>

      <div class="progress-percent">{{ progress }}%</div>
    </section>
  </div>
</template>

<style scoped>
.topics-page {
  padding: 20px;
  min-height: calc(100vh - 40px);
  background: #fcf9fd;
  border-radius: 25px;
  color: #19182f;
}

/* Banner */

.page-banner {
  position: relative;
  min-height: 230px;
  padding: 45px;
  border-radius: 25px;
  overflow: hidden;

  display: flex;
  align-items: center;

  background: linear-gradient(110deg, #fce0eb, #f9e9f5);
}

.banner-content {
  position: relative;
  z-index: 1;
}

.banner-content h1 {
  margin: 0 0 12px;
  font-size: 46px;
  font-weight: 750;
}

.banner-content p {
  margin: 0;
  font-size: 20px;
  color: #655b83;
}

.banner-decoration {
  position: absolute;
  right: 60px;
  bottom: 20px;
  font-size: 110px;
  opacity: 0.9;
}

/* Grid */

.topics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  margin-top: 30px;
}

.topic-card {
  min-height: 152px;
  padding: 20px 28px;
  display: flex;
  align-items: center;
  gap: 28px;

  text-decoration: none;
  color: inherit;

  border-radius: 25px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.topic-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px #29204412;
}

/* Colors */

.pink {
  background: #fce4ed;
  --accent: #ec2850;
}

.purple {
  background: #f2e7fb;
  --accent: #8c4ac9;
}

.orange {
  background: #fff0e9;
  --accent: #ed6d50;
}

.blue {
  background: #e6f4f8;
  --accent: #398bd2;
}

/* Topic icon */

.topic-icon {
  width: 116px;
  height: 116px;
  flex-shrink: 0;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  color: var(--accent);
  background: #ffffff55;
}

/* Topic info */

.topic-info {
  flex: 1;
  min-width: 0;
}

.topic-info h3 {
  font-size: 23px;
  margin: 0 0 7px;
  font-weight: 700;
}

.topic-info p {
  margin: 0;
  font-size: 17px;
  color: #665c85;
}

.mini-progress {
  height: 5px;
  margin-top: 12px;
  background: #ffffff90;
  border-radius: 10px;
  overflow: hidden;
}

.mini-progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 10px;
}

.arrow {
  color: #74698c;
  flex-shrink: 0;
}

/* Overall progress */

.progress-card {
  display: flex;
  align-items: center;
  gap: 25px;

  margin-top: 40px;
  padding: 25px 35px;

  background: #fce5ed;
  border-radius: 25px;
}

.trophy {
  color: #f4a900;
}

.progress-info {
  flex: 1;
}

.progress-info h3 {
  margin: 0 0 8px;
  font-size: 21px;
}

.progress-info p {
  margin: 0;
  color: #655b83;
}

.progress-bar {
  height: 14px;
  margin-top: 15px;
  background: #ead4e4;
  border-radius: 20px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #ed2850;
  border-radius: 20px;
  transition: width 0.3s;
}

.progress-percent {
  font-size: 34px;
  font-weight: 750;
}

/* Responsive */

@media (max-width: 900px) {
  .topics-grid {
    grid-template-columns: 1fr;
  }

  .banner-decoration {
    right: 20px;
    font-size: 75px;
  }
}

@media (max-width: 500px) {
  .topics-page {
    padding: 12px;
  }

  .page-banner {
    min-height: 170px;
    padding: 25px;
  }

  .banner-content h1 {
    font-size: 34px;
  }

  .banner-content p {
    font-size: 15px;
  }

  .topic-card {
    padding: 15px;
    gap: 15px;
    min-height: 110px;
  }

  .topic-icon {
    width: 65px;
    height: 65px;
  }

  .topic-info h3 {
    font-size: 17px;
  }

  .topic-info p {
    font-size: 14px;
  }

  .progress-card {
    padding: 20px 15px;
    gap: 12px;
  }
}
</style>
