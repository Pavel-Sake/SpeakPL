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
        <div class="topics-number">{{ topic.id }}</div>
        <div class="topic-icon">
          <component :is="topic.icon" :size="43" />
        </div>

        <div class="topic-info">
          <h3>{{ topic.title }}</h3>
          <p>{{ topicCount(topic.id) }} фраз</p>
        </div>

        <ChevronRight class="arrow" :size="25" />
      </router-link>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { topics } from '../data/topics'
import { type Lesson } from '../types/types'
import { lessons } from '../data/lessons'

function topicCount(topicId: number): number {
  const lessonsForTopic: Lesson[] = lessons[topicId] || []
  return lessonsForTopic.length
}
</script>

<style scoped>
.topics-page {
  display: flex;
  flex-direction: column;
  height: 100%;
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
  flex-shrink: 0;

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

  flex: 1;
  min-height: 0;
  overflow-y: auto;
  margin-top: 30px;
}

.topic-card {
  min-height: 152px;
  padding: 20px 28px;
  display: flex;
  align-items: center;
  gap: 28px;

  position: relative;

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

.topics-number {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  color: var(--accent);
  background: #ffffff55;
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
}
</style>
