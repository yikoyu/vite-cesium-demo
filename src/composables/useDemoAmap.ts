import { onBeforeUnmount, ref } from 'vue'

type MapTypeId = 'roadmap' | 'satellite'

type DistrictInfo = {
  adcode?: string | number
  adCode?: string | number
  boundaries?: any[]
  center?: {
    lng?: number
    lat?: number
    getLng?: () => number
    getLat?: () => number
  } | [number, number]
  districtList?: DistrictInfo[]
  level?: string
  name?: string
}

declare global {
  interface Window {
    AMap: any
    onLoaded?: () => void
  }
}

const DEFAULT_AMAP_KEY = ''
const CHINA_CENTER: [number, number] = [104.188488, 35.679687]
const CHINA_ZOOM = 4.4

export function useDemoAmap(containerId = 'housemap') {
  const imgUrl = 'https://web-static-pub.oss-cn-beijing.aliyuncs.com'
  const mapTypeId = ref<MapTypeId>('satellite')
  const searchKeyword = ref('')
  const currentDistrictName = ref('全国')
  const isSearching = ref(false)
  const loadError = ref('')

  const amapKey = import.meta.env.VITE_AMAP_KEY?.trim() || DEFAULT_AMAP_KEY

  let map: any = null
  let district: any = null
  let satellite: any = null
  let countryLayer: any = null
  let provinceLayer: any = null
  let object3DLayer: any = null
  let wallOverlay: any = null
  let outerPolylines: any[] = []
  let innerPolylines: any[] = []
  let textArr: any[] = []
  let renderVersion = 0

  function getCenter(center: DistrictInfo['center']): [number, number] {
    if (Array.isArray(center)) {
      return [Number(center[0]), Number(center[1])]
    }

    if (center && typeof center.getLng === 'function' && typeof center.getLat === 'function') {
      return [center.getLng(), center.getLat()]
    }

    return [Number(center?.lng ?? CHINA_CENTER[0]), Number(center?.lat ?? CHINA_CENTER[1])]
  }

  function getAdcode(data: DistrictInfo) {
    return String(data.adcode ?? data.adCode ?? '')
  }

  function getProvinceAdcode(data: DistrictInfo) {
    const adcode = getAdcode(data)
    if (!adcode || adcode === '100000') {
      return 100000
    }

    return Number(`${adcode.slice(0, 2)}0000`)
  }

  function getZoomByLevel(target: DistrictInfo) {
    switch (target.level) {
      case 'province':
        return 7.2
      case 'city':
        return 8.8
      case 'district':
        return 10.2
      default:
        return CHINA_ZOOM
    }
  }

  function clearTextLabels() {
    textArr.forEach((item) => item?.setMap?.(null))
    textArr = []
  }

  function clearBoundaryPolylines() {
    outerPolylines.forEach((item) => item?.setMap?.(null))
    innerPolylines.forEach((item) => item?.setMap?.(null))
    outerPolylines = []
    innerPolylines = []
  }

  function clearLayers() {
    countryLayer?.setMap?.(null)
    provinceLayer?.setMap?.(null)
    countryLayer = null
    provinceLayer = null
  }

  function clear3DOverlays() {
    if (object3DLayer && wallOverlay) {
      object3DLayer.remove(wallOverlay)
    }
    wallOverlay = null
    object3DLayer = null
  }

  function destroyMap() {
    clearTextLabels()
    clearBoundaryPolylines()
    clearLayers()
    clear3DOverlays()
    map?.destroy?.()
    map = null
    satellite = null
  }

  function setLabelColor(color: string) {
    textArr.forEach((item) => {
      item.setStyle({
        color,
      })
    })
  }

  function bindMapCommonEvents() {
    if (!map) {
      return
    }

    map.on('zoomchange', () => {
      if (map.getZoom() > 15) {
        map.setZoom(15)
      }
    })
  }

  function applyCurrentMapType() {
    if (!satellite) {
      return
    }

    if (mapTypeId.value === 'roadmap') {
      satellite.hide()
      setLabelColor('#666')
    } else {
      satellite.show()
      setLabelColor('#fff')
    }
  }

  // function createCountryLayer() {
  //   return new window.AMap.DistrictLayer.Country({
  //     SOC: 'CHN',
  //     zIndex: 12,
  //     depth: 1,
  //     styles: {
  //       fill(properties: Record<string, unknown>) {
  //         const adcode = String(properties.adcode_pro ?? properties.adcode ?? '')
  //         const tail = Number(adcode.slice(-2) || 0)
  //         const alpha = 0.42 + (tail % 4) * 0.08
  //         return `rgba(7,119,255,${alpha})`
  //       },
  //       'province-stroke': '#99ffff',
  //       'city-stroke': 'rgba(153,255,255,0.2)',
  //       'county-stroke': 'rgba(153,255,255,0.12)',
  //     },
  //   })
  // }

  function createProvinceLayer(target: DistrictInfo, isCountry = false) {
    if (isCountry) {
      return new window.AMap.DistrictLayer.Country({
        SOC: 'CHN',
        zIndex: 12,
        depth: 1,
        styles: {
          fill() {
            return 'rgba(7,119,255,0.4)'
          },
          'county-stroke': '#02b5ff',
          'city-stroke': '#02b5ff',
        },
      })
    }

    return new window.AMap.DistrictLayer.Province({
      zIndex: 12,
      adcode: [getProvinceAdcode(target)],
      depth: 1,
      styles: {
        fill() {
          return 'rgba(7,119,255,0.4)'
        },
        'county-stroke': '#02b5ff',
        'city-stroke': '#02b5ff',
      },
    })
  }

  function getText(item: DistrictInfo) {
    return new window.AMap.Text({
      text: item.name,
      anchor: 'center',
      draggable: false,
      style: {
        'background-color': 'transparent',
        'border-width': 0,
        'box-shadow': 'none',
        'text-align': 'center',
        'font-size': '16px',
        color: mapTypeId.value === 'satellite' ? '#fff' : '#666',
        cursor: 'default',
      },
      position: getCenter(item.center),
    })
  }

  function runDistrictSearch(searcher: any, keyword: string | number) {
    return new Promise<DistrictInfo>((resolve, reject) => {
      searcher.search(keyword, (status: string, result: any) => {
        if (status !== 'complete' || !result?.districtList?.length) {
          reject(new Error(`未找到区域：${keyword}`))
          return
        }

        resolve(result.districtList[0] as DistrictInfo)
      })
    })
  }

  // function createBaseMap() {
  //   map = new window.AMap.Map(containerId, {
  //     resizeEnable: true,
  //     zoom: CHINA_ZOOM,
  //     center: CHINA_CENTER,
  //     showLabel: true,
  //     viewMode: '2D',
  //   })

  //   satellite = new window.AMap.TileLayer.Satellite({
  //     map,
  //   })

  //   map.addControl(new window.AMap.ControlBar())
  //   bindMapCommonEvents()
  //   applyCurrentMapType()
  // }

  // async function getNationalDistrict() {
  //   const countrySearch = new window.AMap.DistrictSearch({
  //     subdistrict: 1,
  //     extensions: 'all',
  //     level: 'country',
  //   })

  //   return runDistrictSearch(countrySearch, '中国')
  // }

  function addWallOverlay(bounds: any[]) {
    console.time('_addWallOverlay: ')
    if (!map || !bounds.length) {
      return
    }

    object3DLayer = new window.AMap.Object3DLayer({ zIndex: 1 })
    map.add(object3DLayer)

    wallOverlay = new window.AMap.Object3D.Wall({
      path: bounds,
      height: -40000,
      color: 'rgba(0, 113, 167, 0.5)',
    })
    wallOverlay.transparent = true
    object3DLayer.add(wallOverlay)

    const polylineList = bounds.map((item) => {
      return new window.AMap.Polyline({
        path: item,
        strokeColor: '#99ffff',
        strokeWeight: 5,
      })
    })

    outerPolylines.push(...polylineList)
    map.add(polylineList)
    console.timeEnd('_addWallOverlay: ')
  }

  function createMaskedMap(target: DistrictInfo) {
    const bounds = target.boundaries ?? []
    const mask = bounds.map((item) => [item])
    const center = getCenter(target.center)

    map = new window.AMap.Map(containerId, {
      mask: mask,
      disableSocket: true,
      viewMode: '3D',
      showLabel: true,
      labelzIndex: 130,
      pitch: 40,
      zoom: 4,
      layers: [new window.AMap.TileLayer.Satellite()]
    })

    addWallOverlay(bounds)
    // map.addControl(new window.AMap.ControlBar())
    bindMapCommonEvents()
    applyCurrentMapType()
  }

  async function drawBoundsCHN(target: DistrictInfo) {
    console.time('drawBoundsCHN: ')
    const res = await fetch("https://geo.datav.aliyun.com/areas_v3/bound/geojson?code=100000_full");
    const geojsonData = await res.json();

    // 2. 🔥 高德 1.4 官方 AMap.GeoJSON 用法
    const geoJsonLayer = new window.AMap.GeoJSON({
      geoJSON: geojsonData,
      // 关键：自定义省边界样式（颜色、宽度）
      getPolygon: (geojson, lnglats) => {
        return new window.AMap.Polygon({
          path: lnglats,
          fillOpacity: 0,
          zIndex: 3,
          strokeColor: '#5594f6',
          strokeWeight: 5,
        });
      },
    });
    map.add(geoJsonLayer);

    const cityList = target.districtList ?? []
    for (const item of cityList) {

      const text = getText(item)
      text.setMap(map)
      textArr.push(text)
    }

    console.timeEnd('drawBoundsCHN: ')
  }

  async function drawBounds(target: DistrictInfo, version: number) {
    console.time('_drawBounds: ')
    clearTextLabels()
    innerPolylines.forEach((item) => item?.setMap?.(null))
    innerPolylines = []

    const opts = {
      subdistrict: 1,
      extensions: 'all',
      level: 'province',
    }

    const district1 = new window.AMap.DistrictSearch(opts)
    const cityList = target.districtList ?? []

    for (const item of cityList) {
      if (version !== renderVersion || !map) {
        return
      }

      const text = getText(item)
      text.setMap(map)
      textArr.push(text)

      try {
        const child = await runDistrictSearch(district1, item.name!)
        if (version !== renderVersion || !map) {
          return
        }

        const childBounds = child.boundaries ?? []
        const _polylineList = childBounds.map((boundary) => {
          return new window.AMap.Polyline({
              zIndex: 3,
              path: boundary,
              strokeColor: '#5594f6',
              strokeWeight: 5,
          })
        })

        innerPolylines.push(..._polylineList)
        map.add(_polylineList)
      } catch {
        continue
      }
    }

    if (outerPolylines.length > 0) {
      map.setFitView(outerPolylines, false, [80, 80, 80, 80])
    } else {
      map.setCenter(getCenter(target.center))
      map.setZoom(getZoomByLevel(target))
    }
    console.timeEnd('_drawBounds: ')
  }

  // async function renderNationalMap() {
  //   const version = ++renderVersion

  //   try {
  //     const nationalDistrict = await getNationalDistrict()
  //     destroyMap()
  //     createMaskedMap(nationalDistrict)
  //     countryLayer = createCountryLayer()
  //     countryLayer.setMap(map)
  //     await drawBounds(nationalDistrict, version)
  //     currentDistrictName.value = '全国'
  //   } catch {
  //     destroyMap()
  //     createBaseMap()
  //     countryLayer = createCountryLayer()
  //     countryLayer.setMap(map)
  //     currentDistrictName.value = '全国'
  //   }
  // }

  async function renderDistrictMap(target: DistrictInfo, isCountry = false) {
    console.log('renderDistrictMap :>> ', target.name);
    isCountry = target.level === 'country'
    const version = ++renderVersion
    destroyMap()
    createMaskedMap(target)
    provinceLayer = createProvinceLayer(target, isCountry)
    provinceLayer.setMap(map)

    if (isCountry) {
      await drawBoundsCHN(target)
    } else {
      await drawBounds(target, version)
    }
    // currentDistrictName.value = target.name || '区域'
  }

  async function searchDistrict(keyword: string, isCountry = false) {
    const normalized = keyword.trim()
    // if (!normalized || normalized === '全国' || normalized === '中国') {
    //   await renderNationalMap()
    //   return
    // }

    district = new window.AMap.DistrictSearch({
      subdistrict: 1,
      extensions: 'all',
      level: 'district',
    })

    const result = await runDistrictSearch(district, normalized)
    console.log('searchDistrict [result] :>> ', result);
    await renderDistrictMap(result, isCountry)
  }

  function changeMap(content: MapTypeId) {
    mapTypeId.value = content
    applyCurrentMapType()
  }

  function initUI() {
    if (!document.getElementById('mapgd2')) {
      const script = document.createElement('script')
      script.id = 'mapgd2'
      script.type = 'text/javascript'
      script.src = 'https://webapi.amap.com/ui/1.1/main.js?v=1.1.1'
      document.body.appendChild(script)
      script.onload = function () {
        // void renderNationalMap()
        searchDistrict('中国', true)
        // searchDistrict('浙江')
      }
    } else {
      searchDistrict('中国', true)
      // searchDistrict('浙江')
      // void renderNationalMap()
    }
  }

  function initMap() {
    if (!document.getElementById('mapgd')) {
      const script = document.createElement('script')
      script.id = 'mapgd'
      script.type = 'text/javascript'
      script.src =
        `https://webapi.amap.com/maps?v=1.4.15&key=${amapKey}` +
        '&plugin=AMap.DistrictSearch,AMap.ControlBar,AMap.RangingTool,AMap.MouseTool,AMap.DistrictLayer,AMap.DistrictLayer,AMap.Geocoder,Map3D&callback=onLoaded'
      document.body.appendChild(script)
      window.onLoaded = function () {
        initUI()
      }
    } else {
      initUI()
    }
  }

  async function handleSearch() {
    isSearching.value = true
    loadError.value = ''

    try {
      await searchDistrict(searchKeyword.value)
    } catch (error) {
      loadError.value = error instanceof Error ? error.message : '区域搜索失败'
    } finally {
      isSearching.value = false
    }
  }

  async function resetToNational() {
    searchKeyword.value = ''
    await handleSearch()
  }

  onBeforeUnmount(() => {
    destroyMap()
    window.onLoaded = undefined
  })

  return {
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
  }
}
