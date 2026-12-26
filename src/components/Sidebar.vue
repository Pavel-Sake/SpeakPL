<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <div class="polish-flag">
        <div></div>
      </div>

      <div class="logo-text">
        <h2>Polski</h2>
        <span>Ucz się łatwo!</span>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="navigation">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="nav-item"
        active-class="active"
      >
        <component :is="item.icon" :size="23" :stroke-width="2.3" />
        <span>{{ item.title }}</span>
      </router-link>
    </nav>

    <!-- Decorative city -->
    <div class="city-decoration">
      <span class="cloud cloud-one"></span>
      <span class="cloud cloud-two"></span>

      <div class="tower">
        <div class="tower-roof"></div>
        <div class="tower-body">
          <span v-for="n in 12" :key="n"></span>
        </div>
      </div>

      <div class="city-bottom"></div>
    </div>
  </aside>
</template>
<script setup lang="ts">
import { Home, BookOpen, Dumbbell, ChartNoAxesColumnIncreasing, Settings } from 'lucide-vue-next'

const menuItems = [
  { title: 'Главная', icon: Home, path: '/' },
  { title: 'Темы', icon: BookOpen, path: '/topics' },
  { title: 'Тренажёры', icon: Dumbbell, path: '/training' },
  {
    title: 'Статистика',
    icon: ChartNoAxesColumnIncreasing,
    path: '/statistics',
  },
  { title: 'Настройки', icon: Settings, path: '/settings' },
]
</script>

<style scoped lang="scss">
.sidebar {
  position: relative;
  width: 218px;
  min-width: 218px;
  height: 100vh;
  overflow: hidden;
  padding: 38px 15px;
  box-sizing: border-box;

  background: linear-gradient(180deg, #fff 0%, #fff8fb 100%);
  border: 1px solid #eee5ef;
  border-radius: 25px;

  display: flex;
  flex-direction: column;
}

/* Logo */

.logo {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 12px;
  margin-bottom: 55px;
}

.polish-flag {
  width: 47px;
  height: 47px;
  border-radius: 50%;
  border: 2px solid #eee5ef;
  background: white;
  overflow: hidden;
  flex-shrink: 0;
}

.polish-flag {
  div {
    height: 50%;
    margin-top: 50%;
    background: #e91e48;
  }
}

.logo-text {
  h2 {
    font-size: 23px;
    margin: 0;
    color: #17172f;
    font-weight: 750;
  }
}

.logo-text {
  span {
    font-size: 13px;
    color: #77718d;
  }
}

/* Navigation */

.navigation {
  display: flex;
  flex-direction: column;
  gap: 9px;
  z-index: 2;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 17px;

  padding: 16px 19px;
  border-radius: 15px;

  color: #383451;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;

  transition: all 0.2s ease;
}

.nav-item:hover {
  background: #fff0f4;
  color: #e91e48;
}

.nav-item.active {
  background: #fce1e9;
  color: #e91e48;
  font-weight: 650;
}

/* City decoration */

.city-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 35%;
  overflow: hidden;
  opacity: 0.8;
  pointer-events: none;

  background: linear-gradient(to bottom, transparent, #fce0e8);
}

.cloud {
  position: absolute;
  width: 55px;
  height: 15px;
  background: #f9dce6;
  border-radius: 30px 30px 0 0;

  &::before {
    content: '';
    position: absolute;
    width: 27px;
    height: 27px;
    left: 13px;
    bottom: 0;
    background: inherit;
    border-radius: 50%;
  }
}

.cloud-one {
  top: 20%;
  left: 10px;
}

.cloud-two {
  top: 32%;
  right: -15px;
  transform: scale(1.3);
}

.tower {
  position: absolute;
  bottom: 12%;
  right: 25px;
  width: 49px;
  height: 180px;
}

.tower-roof {
  width: 0;
  height: 0;
  margin: auto;
  border-left: 17px solid transparent;
  border-right: 17px solid transparent;
  border-bottom: 35px solid #d87c91;
}

.tower-body {
  height: 145px;
  background: #e9a0b0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 12px 8px;
}

.tower-body {
  span {
    width: 7px;
    height: 12px;
    background: #c65e78;
    border-radius: 2px;
  }
}

.city-bottom {
  position: absolute;
  bottom: 0;
  left: -10%;
  width: 120%;
  height: 25%;
  background: #d66f86;
  border-radius: 50% 50% 0 0;
}
</style>
