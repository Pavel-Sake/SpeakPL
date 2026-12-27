<template>
  <aside class="settings-panel">
    <h3>Настройки тренажёра</h3>

    <div class="setting">
      <label>
        Переключение фраз
        <span>{{ switchSpeed }} сек.</span>
      </label>

      <input v-model.number="switchSpeed" type="range" min="0.5" max="10" step="0.5" />
    </div>

    <div class="setting">
      <label>
        Скорость речи
        <span>{{ speechSpeed.toFixed(2) }}x</span>
      </label>

      <input v-model.number="speechSpeed" type="range" min="0.5" max="1.5" step="0.05" />
    </div>

    <div class="setting">
      <label>Количество повторений</label>

      <select v-model.number="repeatCount">
        <option :value="1">1 раз</option>
        <option :value="2">2 раза</option>
        <option :value="3">3 раза</option>
        <option :value="4">4 раза</option>
        <option :value="5">5 раз</option>
        <option :value="10">10 раз</option>
      </select>
    </div>

    <div class="setting checkbox-setting">
      <label for="shuffle"> Перемешивать фразы </label>

      <input id="shuffle" v-model="shuffleLessons" type="checkbox" />
    </div>
  </aside>
</template>

<script setup lang="ts">
const switchSpeed = defineModel<number>('switchSpeed', { required: true })
const speechSpeed = defineModel<number>('speechSpeed', { required: true })
const shuffleLessons = defineModel<boolean>('shuffleLessons', { required: true })
const repeatCount = defineModel<number>('repeatCount', { required: true })

</script>

<style scoped>
.settings-panel {
  width: 250px;
  box-sizing: border-box;
  padding: 22px;
  background: #fff;
  border: 1px solid #f1e5e8;
  border-radius: 18px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
}

.settings-panel h3 {
  margin: 0 0 24px;
  font-size: 16px;
  color: #333;
}

.setting {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.setting label {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.setting label span {
  color: #e56b85;
  font-weight: 600;
}

.setting input[type="range"] {
  width: 100%;
  accent-color: #e56b85;
}

.setting select {
  padding: 10px;
  border: 1px solid #f0dce1;
  border-radius: 10px;
  background: white;
}

.checkbox-setting {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0;
}

.checkbox-setting input {
  accent-color: #e56b85;
}

@media (max-width: 900px) {
  .lesson-page {
    grid-template-columns: 1fr;
  }

  .lesson-center {
    max-width: 100%;
  }

  .settings-panel {
    width: 100%;
  }
}
</style>
