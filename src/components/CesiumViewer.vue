<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import {
  Cartesian2,
  Cartesian3,
  Color,
  EllipsoidTerrainProvider,
  HeadingPitchRange,
  ImageryLayer,
  Ion,
  IonWorldImageryStyle,
  LabelStyle,
  Math as CesiumMath,
  VerticalOrigin,
  Viewer,
  createWorldImageryAsync,
} from 'cesium'

const HANGZHOU = {
  lng: 120.1551,
  lat: 30.2741,
  height: 18000,
}

const containerRef = ref<HTMLDivElement | null>(null)
const viewerRef = shallowRef<Viewer | null>(null)
const ionToken = import.meta.env.VITE_CESIUM_ION_TOKEN?.trim()

onMounted(() => {
  if (!containerRef.value) {
    return
  }

  if (!ionToken) {
    throw new Error('Missing VITE_CESIUM_ION_TOKEN')
  }

  Ion.defaultAccessToken = ionToken

  const viewer = new Viewer(containerRef.value, {
    animation: false,
    baseLayerPicker: false,
    baseLayer: ImageryLayer.fromProviderAsync(
      createWorldImageryAsync({
        style: IonWorldImageryStyle.AERIAL_WITH_LABELS,
      }),
    ),
    fullscreenButton: false,
    geocoder: false,
    homeButton: false,
    infoBox: false,
    navigationHelpButton: false,
    sceneModePicker: false,
    selectionIndicator: false,
    terrainProvider: new EllipsoidTerrainProvider(),
    timeline: false,
  })

  viewerRef.value = viewer

  const destination = Cartesian3.fromDegrees(HANGZHOU.lng, HANGZHOU.lat, HANGZHOU.height)
  const hangzhouEntity = viewer.entities.add({
    position: Cartesian3.fromDegrees(HANGZHOU.lng, HANGZHOU.lat),
    point: {
      color: Color.fromCssColorString('#ffb347'),
      outlineColor: Color.WHITE,
      outlineWidth: 2,
      pixelSize: 12,
    },
    label: {
      text: 'Hangzhou',
      fillColor: Color.WHITE,
      font: '16px "Segoe UI", "PingFang SC", sans-serif',
      pixelOffset: new Cartesian2(0, 16),
      showBackground: true,
      style: LabelStyle.FILL,
      verticalOrigin: VerticalOrigin.TOP,
    },
  })

  viewer.camera.setView({
    destination,
  })

  viewer.flyTo(hangzhouEntity, {
    duration: 0,
    offset: new HeadingPitchRange(
      CesiumMath.toRadians(0),
      CesiumMath.toRadians(-45),
      50000,
    ),
  })
})

onBeforeUnmount(() => {
  viewerRef.value?.destroy()
  viewerRef.value = null
})
</script>

<template>
  <section class="viewer-page">
    <div ref="containerRef" class="viewer-canvas" />

    <div class="viewer-panel">
      <p class="eyebrow">Cesium Ion Demo</p>
      <h1>Hangzhou, China</h1>
      <p class="summary">Cesium Ion imagery with the default camera centered on Hangzhou.</p>
      <dl class="meta">
        <div>
          <dt>Longitude</dt>
          <dd>120.1551</dd>
        </div>
        <div>
          <dt>Latitude</dt>
          <dd>30.2741</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.viewer-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #020b16;
}

.viewer-canvas {
  height: 100vh;
  width: 100%;
}

.viewer-panel {
  position: absolute;
  top: 24px;
  left: 24px;
  z-index: 1;
  width: min(360px, calc(100vw - 32px));
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  background: rgba(4, 16, 30, 0.72);
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
}

.eyebrow {
  margin: 0 0 8px;
  color: #8fb8ff;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(30px, 5vw, 42px);
  line-height: 1.05;
}

.summary {
  margin: 12px 0 0;
  color: rgba(235, 242, 255, 0.82);
  font-size: 14px;
}

.meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 18px 0 0;
}

.meta div {
  padding: 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
}

dt {
  margin: 0 0 4px;
  color: rgba(201, 217, 255, 0.72);
  font-size: 12px;
}

dd {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
}

:deep(.cesium-viewer-bottom) {
  left: auto;
  right: 8px;
}

@media (max-width: 640px) {
  .viewer-panel {
    top: 16px;
    left: 16px;
    padding: 16px;
  }
}
</style>
