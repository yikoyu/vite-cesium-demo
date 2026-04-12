<script setup lang="ts">
import { onMounted } from 'vue'
import { useDemoAmap } from '../composables/useDemoAmap'

const {
  imgUrl,
  mapTypeId,
  searchKeyword,
  currentDistrictName,
  isSearching,
  loadError,
  initMap,
  changeMap,
  handleSearch,
  resetToNational,
} = useDemoAmap()

onMounted(() => {
  initMap()
})
</script>

<template>
  <div class="h-mainContain">
    <div id="housemap"></div>

    <div class="searchPanel">
      <div class="searchInner">
        <input
          v-model.trim="searchKeyword"
          class="searchInput"
          type="text"
          placeholder="搜索省市区，例如：浙江"
          @keyup.enter="handleSearch"
        >
        <button class="searchBtn" type="button" :disabled="isSearching" @click="handleSearch">
          {{ isSearching ? '搜索中' : '搜索' }}
        </button>
        <button class="resetBtn" type="button" @click="resetToNational">
          全国
        </button>
      </div>
      <p class="searchTips">当前区域：{{ currentDistrictName }}</p>
      <p v-if="loadError" class="searchError">{{ loadError }}</p>
    </div>

    <div class="changeMapType">
      <p>
        <img
          :src="imgUrl + '/cloud-src-assets-image-gisMap/map.png'"
          alt="地图"
          :class="{ blueBorder: mapTypeId === 'roadmap' }"
          @click="changeMap('roadmap')"
        >
        <span>地图</span>
      </p>
      <p>
        <img
          :src="imgUrl + '/cloud-src-assets-image-gisMap/earth.png'"
          alt="卫星"
          :class="{ blueBorder: mapTypeId === 'satellite' }"
          @click="changeMap('satellite')"
        >
        <span>卫星</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.h-mainContain {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

#housemap {
  position: absolute;
  width: 100%;
  height: 100%;
}

img {
  border: 2px solid #ffffff;
}

.blueBorder {
  border-color: #45aefd;
}

.changeMapType {
  position: absolute;
  display: flex;
  bottom: 4px;
  right: 20px;
  z-index: 2;
}

.changeMapType p {
  display: inline-block;
  position: relative;
  margin: 0 0 0 12px;
  cursor: pointer;
}

.changeMapType p span {
  position: absolute;
  right: 0;
  bottom: 6px;
  padding: 3px 4px 0;
  color: #ffffff;
  font-size: 12px;
  line-height: 1;
  background: rgba(0, 0, 0, 0.3);
}

.searchPanel {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  width: min(460px, calc(100vw - 32px));
  padding: 14px 16px;
  border-radius: 8px;
  background: rgba(37, 48, 76, 0.78);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
}

.searchInner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 8px;
}

.searchInput {
  min-width: 0;
  height: 36px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.94);
  color: #333333;
  outline: none;
}

.searchInput:focus {
  border-color: #45aefd;
}

.searchBtn,
.resetBtn {
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 4px;
  color: #ffffff;
  cursor: pointer;
}

.searchBtn {
  background: #1b88e4;
}

.searchBtn:disabled {
  cursor: wait;
  opacity: 0.8;
}

.resetBtn {
  background: rgba(255, 255, 255, 0.18);
}

.searchTips {
  margin: 10px 0 0;
  color: #ffffff;
  font-size: 13px;
}

.searchError {
  margin: 8px 0 0;
  color: #ffd2c5;
  font-size: 13px;
}

@media (max-width: 640px) {
  .searchInner {
    grid-template-columns: 1fr;
  }

  .changeMapType {
    right: 12px;
    bottom: 12px;
  }

  .changeMapType p {
    margin-left: 8px;
  }
}
</style>
