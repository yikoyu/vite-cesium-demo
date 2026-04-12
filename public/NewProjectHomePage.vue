<template>
    <div class="h-mainContain">
        <GpahtlPage v-if="$store.state.SecName == 'gpahtl' && screenType !== 'bigScreen'"></GpahtlPage>
        <GpxjkjyjPage v-if="$store.state.SecName == 'gpxjkjyj' && screenType !== 'bigScreen'"></GpxjkjyjPage>
        <template v-else>
            <GpxjkjyjPage v-if="$store.state.SecName == 'gpxjkjyj' && !isBig"></GpxjkjyjPage>
            <template v-if="isBig">
                <div id="housemap" :class="{ isBig: screenType === 'bigScreen' }"></div>
                <!-- 切换地图样式 -->
                <!-- <div class="changeMapType" v-show="$store.state.SecName !== 'gpqzxy' || ($store.state.SecName === 'gpqzxy' && screenType !== 'bigScreen')" :class="{ changeMapType1: hideToolist, bigScreenRightFix: screenType === 'bigScreen',changeMapType2:hideSideMenu && screenType==='bigScreen'  }"> -->
                <div
                    class="changeMapType"
                    v-show="$store.state.SecName.indexOf('gp') >= 0 && screenType !== 'bigScreen'"
                    :class="{
                        changeMapType1: hideToolist,
                        bigScreenRightFix: screenType === 'bigScreen',
                        changeMapType2: hideSideMenu && screenType === 'bigScreen',
                    }"
                >
                    <p>
                        <img
                            :src="imgUrl + '/cloud-src-assets-image-gisMap/map.png'"
                            alt
                            :class="{ blueBorder: mapTypeId == 'roadmap' }"
                            @click="changeMap('roadmap')"
                        />
                        <span>{{ $t('ProjectMannage.map') }}</span>
                    </p>
                    <p>
                        <img
                            :src="imgUrl + '/cloud-src-assets-image-gisMap/earth.png'"
                            alt
                            :class="{ blueBorder: mapTypeId == 'satellite' }"
                            @click="changeMap('satellite')"
                        />
                        <span>{{ $t('ProjectMannage.earth') }}</span>
                    </p>
                </div>
                <div v-if="screenType === 'smScreen'" class="toolList" v-show="toolList.length > 0" :class="{ toolList1: hideToolist }">
                    <ul>
                        <li
                            @mouseover="showsetTool(item.menu, item.multiply)"
                            @mouseleave="hidesetTool(item.multiply)"
                            @click="showCoverage(item)"
                            v-show="item.active"
                            class="tool0"
                            :class="{
                                tool1: item.menu === 1,
                                tool2: item.menu === 2,
                                tool3: item.menu === 3,
                                tool4: item.menu === 4,
                                tool5: item.menu === 1 && item.activited === true,
                                tool6: item.menu === 2 && item.activited === true,
                                tool7: item.menu === 3 && item.activited === true,
                                tool8: item.menu === 4 && item.activited === true,
                            }"
                            :style="{ marginTop: item.multiply === 0 ? '0px' : '16px' }"
                            v-for="(item, i) in toolList"
                            :key="i"
                        ></li>
                    </ul>
                    <div
                        v-show="setTools === 1"
                        :style="{ top: multiply * 48 + 17 + 'px', marginTop: multiply === 0 ? '0px' : '16px', pointerEvents: 'auto' }"
                        @mouseleave="hidesetTool()"
                        class="tools"
                    >
                        <div @click="rangEv(0)">
                            <span class="icons iconDis"></span>
                            <span class="Ceju" :class="{ active: selectedCeju }">测距</span>
                        </div>
                        <span class="cl">|</span>
                        <div @click="rangEv(1)">
                            <span class="icons iconArea"></span>
                            <span class="Ceface" :class="{ active: selectedCeFace }">测面</span>
                        </div>
                    </div>
                    <template v-if="!['gpxjkjyj', 'gpckqsdxljcdz'].includes($store.state.SecName)">
                        <div class="tools tools1" v-show="setTools === 2" :style="{ top: multiply * 48 + 17 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconDisaster"></span>
                            <!-- 缙云县精瑞工模具公司工业物联网演示特殊化 -->
                            <span class="dzfx" v-if="this.$store.state.SecName === 'gpgywlw'">风险等级预报</span>
                            <span class="dzfx" v-else>地灾风险等级预报</span>
                        </div>
                        <div class="tools tools2" v-show="setTools === 3" :style="{ top: multiply * 48 + 17 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconRain"></span>
                            <span class="jiangyu">降水量</span>
                        </div>
                        <div class="tools tools3" v-show="setTools === 4" :style="{ top: multiply * 48 + 17 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconTaifeng"></span>
                            <span class="tfgj">台风轨迹</span>
                        </div>
                    </template>
                </div>
                <!-- 地灾6.0大屏 -->
                <!-- :style="{'background-image': `url(${imgUrl}/dz6.0-BigSreen/toolList/${hideSideMenu ? 'expand' : 'packup'}.png)`}"  -->
                <div
                    v-if="screenType === 'bigScreen' && $store.state.SecName !== TENANT_SXJNDY"
                    class="toolList toolListBig"
                    v-show="toolList.length > 0"
                    :class="{ toolList1: hideToolist }"
                    :style="{ right: hideSideMenu ? '16px' : '402px' }"
                >
                    <div
                        class="expandWrap"
                        :style="{
                            'background-image': `url(${imgUrl}/dz6.0-BigSreen/toolList/${
                                hideSideMenu ? (!selectStyle ? 'expand' : 'slideOpen_down') : !selectStyle ? 'packup' : 'slideClose_down'
                            }.png)`,
                        }"
                        @click="hideSideMenu = !hideSideMenu"
                        @mouseenter="selectStyle = !selectStyle"
                        @mouseleave="selectStyle = !selectStyle"
                    ></div>
                    <ul>
                        <li
                            @mouseover="showsetTool(item.menu, item.multiply)"
                            @mouseleave="hidesetTool(item.multiply)"
                            @click="showCoverage(item)"
                            v-show="item.active"
                            class="tool0"
                            :class="{
                                tool1: item.menu === 1,
                                tool2: item.menu === 2,
                                tool3: item.menu === 3,
                                tool4: item.menu === 4,
                                tool5: item.menu === 1 && item.activited === true,
                                tool6: item.menu === 2 && item.activited === true,
                                tool7: item.menu === 3 && item.activited === true,
                                tool8: item.menu === 4 && item.activited === true,
                            }"
                            :style="{ marginTop: item.multiply === 0 ? '0px' : '16px' }"
                            v-for="(item, i) in toolList"
                            :key="i"
                        ></li>
                    </ul>
                    <div
                        v-show="setTools === 1"
                        :style="{ top: multiply * 52 + 19.5 + 'px', marginTop: multiply === 0 ? '0px' : '16px', pointerEvents: 'auto' }"
                        @mouseleave="hidesetTool()"
                        class="tools"
                    >
                        <div @click="rangEv(0)">
                            <span class="icons iconDis"></span>
                            <span class="Ceju" :class="{ active: selectedCeju }">测距</span>
                        </div>
                        <span class="cl" :style="screenType == 'bigScreen' ? 'color: #033560' : ''">|</span>
                        <div @click="rangEv(1)">
                            <span class="icons iconArea"></span>
                            <span class="Ceface" :class="{ active: selectedCeFace }">测面</span>
                        </div>
                    </div>
                      <template v-if="!['gpxjkjyj', 'gpckqsdxljcdz'].includes($store.state.SecName)">
                        <div class="tools tools1" v-show="setTools === 2" :style="{ top: multiply * 52 + 19.5 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconDisaster"></span>
                            <span class="dzfx">地灾风险等级预报</span>
                        </div>
                        <div class="tools tools2" v-show="setTools === 3" :style="{ top: multiply * 52 + 19.5 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconRain"></span>
                            <span class="jiangyu">降水量</span>
                        </div>
                        <div class="tools tools3" v-show="setTools === 4" :style="{ top: multiply * 52 + 19.5 + 'px' }" @mouseleave="hidesetTool()">
                            <span class="icons iconTaifeng"></span>
                            <span class="tfgj">台风轨迹</span>
                        </div>
                    </template>
                </div>
                <!--线路说明-->
                <div
                    class="lineInfo weather-right-bottom"
                    :class="{
                        lineInfo1: hideToolist,
                        lineInfo2: hideSideMenu && screenType === 'bigScreen' /*, 'bigScreenRightFix': screenType === 'bigScreen'*/,
                    }"
                    v-if="showRain"
                >
                    <p class="weather-tit">{{ $t('disasterHomePage.Precipitation') }}</p>
                    <!-- <img :src="imgUrl+'/cloud-src-assets-image-disasterHome/rainInfo.png" alt=""> -->
                    <div class="weather-line1">
                        <div class="weather-x"></div>
                        <span class="weather-text">{{ $t('disasterHomePage.PreCenterVal') }}</span>
                    </div>
                    <div>
                        <div class="weather-bg"></div>
                        <div class="weather-right">
                            <div class="weather-text weather-bottom" style="line-height: 1">50-100{{ $t('disasterHomePage.mm') }}</div>
                            <div class="weather-text weather-bottom">25-50{{ $t('disasterHomePage.mm') }}</div>
                            <div class="weather-text weather-bottom">10-25{{ $t('disasterHomePage.mm') }}</div>
                            <div class="weather-text" style="line-height: 1">0-10{{ $t('disasterHomePage.mm') }}</div>
                        </div>
                    </div>
                </div>

            <!-- <TopView></TopView> -->
            <LeftMenu
                v-if="screenType === 'smScreen'"
                :stationList="stationList"
                :concernStations="concernStations"
                :treeStations="treeStations"
                @addConcern="addConcern"
                @changecity="changeCity"
                @clickstation="clickStation"
                :show-pro="showPro"
            ></LeftMenu>
           <LeftMenuBigScreen
               :style="{ position: !isBig ? 'fixed' : 'absolute' }"
               v-if="screenType === 'bigScreen' && $store.state.SecName !== TENANT_SXJNDY"
               :stationList="stationList"
               :concernStations="concernStations"
               :treeStations="treeStations"
               :hideSideMenu="hideSideMenu"
               @addConcern="addConcern"
               @changecity="changeCity"
               @clickstation="clickStation"
               :show-pro="showPro"
            ></LeftMenuBigScreen> 
            <GpjndyLeftMenu
                v-if="screenType === 'bigScreen' && $store.state.SecName === TENANT_SXJNDY"
                :poleList="poleList"
                :stationList="stationList"
                :concernStations="concernStations"
                :treeStations="treeStations"
                :hideSideMenu="hideSideMenu"
                @addConcern="addConcern"
                @changecity="changeCity"
                @clickstation="clickStation"
                :show-pro="showPro"></GpjndyLeftMenu>
            <RightMenu
                v-if="screenType === 'smScreen'"
                :componentList="componentList"
                :stationType="stationType"
                :stationWarn="stationWarn"
                :cityName="cityName"
                :equipList="equipList"
                :equipTypes="equipTypes"
                :currentName="currentName"
                :hideALlFlag="hideALlFlag"
                @hideMethods="
                    (data) => {
                        hideToolist = data
                    }
                "
                @changeMonitor="changeMonitor"
            ></RightMenu>
            <RightMenuBigScreen
                :style="{ position: !isBig ? 'fixed' : 'absolute' }"
                v-if="screenType === 'bigScreen' && $store.state.SecName !== TENANT_SXJNDY"
                :componentList="componentList"
                :stationType="stationType"
                :stationWarn="stationWarn"
                :cityName="cityName"
                :equipList="equipList"
                :equipTypes="equipTypesBigScreen"
                :currentName="currentName"
                :hideALlFlag="hideALlFlag"
                :hideSideMenu="hideSideMenu"
                @hideMethods="
                    (data) => {
                        hideToolist = data
                    }
                "
                @changeMonitor="changeMonitor"
            ></RightMenuBigScreen>
                <GpjndyRightMenu
                    :style="{ position: !isBig ? 'fixed' : 'absolute' }"
                    v-if="screenType === 'bigScreen' && $store.state.SecName === TENANT_SXJNDY"
                    :componentList="componentList"
                    :stationType="stationType"
                    :stationWarn="stationWarn"
                    :cityName="cityName"
                    :equipList="equipList"
                    :equipTypes="equipTypesBigScreen"
                    :currentName="currentName"
                    :hideALlFlag="hideALlFlag"
                    :hideSideMenu="hideSideMenu"
                    @hideMethods="
                    (data) => {
                        hideToolist = data
                    }
                "
                    @changeMonitor="changeMonitor"
                ></GpjndyRightMenu>
          </template>
        </template>
    </div>
</template>

<script>
import LeftMenu from '@/components/EnshiProject/enshiHomePage/LeftMenu'
import RightMenu from '@/components/EnshiProject/enshiHomePage/RightMenu'
import LeftMenuBigScreen from '@/components/EnshiProject/enshiBigScreen/LeftMenu'
import RightMenuBigScreen from '@/components/EnshiProject/enshiBigScreen/RIghtMenu'
import GpjndyLeftMenu from './gpjndy/GpjndyLeftMenu.vue'
import GpjndyRightMenu from './gpjndy/GpjndyRightMenu.vue'
// import disasteData from '@/assets/js/disasterData.js'
import $ from 'jquery'
import axios from 'axios'
import jsonp from 'jsonp'
import GpahtlPage from './GpahtlPage.vue'
import GpxjkjyjPage from './GpxjkjyjPage.vue'
import { TENANT_SXJNDY } from '@/utils/constants'
let map, vm, district, polygons, content, satellite, taiFengInfoWindow
let markers = []
let markersMore = []
let pointSimplifierIns //多站点
let imgUrl = 'https://web-static-pub.oss-cn-beijing.aliyuncs.com'
let changeNameArr = {
    professionalType: '专业监测点',
    universalType: '普适型监测点',
    rainType: '雨量监测点',
}
// 恩施需求：变更站点类型，所有站点默认地质灾害隐患点
let changeNameArrES = {
    disasterRisk: '地质灾害隐患点',
    riskSecondLevl: '二级专业监测点',
    riskThirdLevl: '三级专业监测点',
}
let stationTypeArr = {
    11: '滑坡',
    12: '泥石流',
    13: '崩塌',
    14: '地面塌陷',
    15: '不稳定斜坡',
    16: '文旅古建',
    17: '基坑',
    18: '其他',
}
export default {
    name: 'OnePageBuild',
    props: [],
    components: {
        LeftMenu,
        RightMenu,
        LeftMenuBigScreen,
        RightMenuBigScreen,
        GpjndyLeftMenu,
        GpjndyRightMenu,
        GpahtlPage,
        GpxjkjyjPage,
    },
    data() {
        return {
            infoObjectData: null, // 鼠标move上去的对象数据
            infoObject: null, // 需要打开的弹窗对象
            ESflag: '',
            imgUrl: 'https://web-static-pub.oss-cn-beijing.aliyuncs.com',
            stationList: [], // 站点列表
            poleList: [], // 线路列表
            concernStations: [], // 关注的站点
            treeStations: {}, // 级联数组件的内容
            componentList: [], // 拖拽组件样式
            mapTypeId: 'satellite',
            cityName: '',
            cityName1: '', //用于划线
            selectedCeju: false,
            selectedCeFace: false,
            taifengline: null,
            taiMarker: null,
            showRain: false,
            mapDataList: [],
            orgData: [],
            toolList: [
                {
                    multiply: 0,
                    menu: 1,
                    name: '工具',
                    active: true,
                    activited: false,
                },
                {
                    multiply: 1,
                    menu: 2,
                    name: '地灾风险等级预报',
                    active: true,
                    activited: false,
                },
                {
                    multiply: 2,
                    menu: 3,
                    name: '降水量',
                    active: true,
                    activited: false,
                },
                {
                    multiply: 3,
                    menu: 4,
                    name: '台风轨迹',
                    active: true,
                    activited: false,
                },
            ],
            defaultImg: imgUrl + '/cloud-src-assets-image-gisMap/P_gis_default_blue.png',
            lookStationId: '', // 点击相对应的站点
            stationStatus: {}, // 设备状态
            stationNum: null,
            equipNum: null,
            warningStation: null,
            setTools: null, // 显示工具栏
            hideToolist: false,
            areaName: '',
            areaCode: 'provice', // 分为省，市，区标志
            code: null, // 对应的区域编码
            stationType: {
                collapse: 0, //崩塌

                downhill: 0, //滑坡
                mudSlides: 0, //泥石流
                professionalType: 0, //专业监测点
                rainType: 0, //雨量监测点
                surfaceCollapse: 0, //地面塌陷
                universalType: 0, //普适型监测点
                unstableSlope: 0, //不稳定斜坡
                ancient_build: 0, // 文旅古建
                foundation_pit: 0, // 基坑
                others: 0, // 其他
                disasterRisk: 0, //'地质灾害隐患点',
                riskSecondLevl: 0, //'二级专业监测点',
                riskThirdLevl: 0, //'三级专业监测点'
            },
            stationWarn: {}, // 站点预警
            equipList: [], // 设备状态
            equipTypes: [], //设备类型
            equipTypesBigScreen: [], // 设备类型大屏
            currentName: '', //页面中的对应的name
            // 地图
            showProvince: null, // 展示省地图以及地图下的点
            cityList: [], //省下面的市
            areaList: [], // 市下面的区域
            imgArr: {
                professionalType:
                    imgUrl + (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_pro.png' : '/dz6.0/homepage/zhuanye_down.png'),
                universalType:
                    imgUrl + (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_nor.png' : '/dz6.0/homepage/pushi.png'),
                rainType:
                    imgUrl + (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_rain.png' : '/dz6.0/homepage/raining.png'),
            }, // 图片对象
            clickedImgedArr: {
                professionalType:
                    imgUrl + (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_pro_down.png' : '/dz6.0/homepage/zhuanye.png'),
                universalType:
                    imgUrl +
                    (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_nor_down.png' : '/dz6.0/homepage/pushi_down.png'),
                rainType:
                    imgUrl +
                    (this.$store.state.screenType === 'bigScreen' ? '/dz6.0/homepage/station_rain_down.png' : '/dz6.0/homepage/rain_down.png'),
            },
            warningPicture: {},
            riskinfo: [], // 地址灾害后台返回数据
            riskinfoarr: [], // 用来记录adcode画区域的
            multiply: 0, // 计算高度
            mapGOrg: [], // 存储所有关于台风的数据
            showPro: false, // 展示省级地图，false为市级
            zoom: 10,
            TextArr: [],
            hideALlFlag: false,
            hideSideMenu: false, // 大屏侧边菜单隐藏
            selectStyle: false,
            isBig: true,
        }
    },
    computed: {
        screenType() {
            return this.$store.state.screenType
        },
        proAlertLevels() {
            return this.$store.state.alertLevel
        },
    },
    created() {
        vm = this
        this.loadSiteEv()
        this.getAllSetting()
        this.ESflag = this.$store.state.SecName === 'gpestb'
        this.$store.commit('getAlertLevel')
    },
    mounted() {
        this.isBig = localStorage.getItem('isSmall') === 'big'
        if (['gpxjkjyj', 'gpckqsdxljcdz'].includes(this.$store.state.SecName)) {
            this.toolList = [
                {
                    multiply: 0,
                    menu: 1,
                    name: '工具',
                    active: true,
                    activited: false,
                },
            ]
        }
        this.warningPicture = {
            1:
                imgUrl +
                (this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 4
                    ? '/dz6.0/homepage/station_blue.png'
                    : this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 3
                    ? '/dz6.0/homepage/station_yellow.png'
                    : '/cloud-static-screenPic/point_yellow.png'),
            2:
                imgUrl +
                (this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 4
                    ? '/dz6.0/homepage/station_yellow.png'
                    : this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 3
                    ? '/dz6.0/homepage/station_orange.png'
                    : '/cloud-static-screenPic/point_orange.png'),
            3:
                imgUrl +
                (this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 4
                    ? '/dz6.0/homepage/station_orange.png'
                    : this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 3
                    ? '/dz6.0/homepage/station_red.png'
                    : '/cloud-static-screenPic/point_red.png'),
            4:
                imgUrl +
                (this.$store.state.screenType === 'bigScreen' && this.proAlertLevels === 4
                    ? '/dz6.0/homepage/station_red.png'
                    : '/cloud-static-screenPic/point_red.png'),
        }
        this.initCity()
    },
    watch: {
        screenType(val) {
            // 大屏切到小屏时刷新图标
            if (val === 'smScreen') {
                this.initMap()
                this.getTreeStations()
            }
        },
        proAlertLevels(val) {
            this.$store.commit('getAlertLevel')
        },
    },
    methods: {
        // 获取全部塔杆（站点）列表
        async getPoleList() {
            const { data: res } = await axios.get(`/disaster/poleScreen/pole/list`)
            if (res.status !== 'success') {
                this.$Message.error('暂无获取到所有线路')
                return false
            }
            this.poleList = res.data
        },
        // 模糊搜索，获取所有站点列表
        async getAllStationList() {
            // 大屏下调用特殊接口
            if (this.$store.state.SecName === TENANT_SXJNDY && this.screenType === 'bigScreen') {
                this.getPoleList()
                return
            }
            const { data: res } = await axios.get(`/disaster/common/stationNames?searchKey=`)
            if (res.status !== 'success') {
                this.$Message.error('暂无获取到所有站点')
                return false
            }
            this.stationList = res.data
        },
        // 获取关注的站点
        async getConcernStations() {
            const { data: res } = await axios.post(`disaster/singleStationManage/getCarefulStationList`)
            if (res.status !== 'success') {
                return false
            }
            this.concernStations = res.data
        },

        // 获取经纬度度划线区间
        async initCity() {
            const { data: res } = await axios.get(`disaster/common/getDisasterMapArea`)
            // 获取对应树组件
            if (res.status !== 'success') {
                this.$Message.error('暂无获取区县经纬度')
                return false
            }
            let obj = res.data.citys[0]
            this.cityName1 = obj.label
            if(this.$store.state.SecName ===  'gpcqsx'){
              this.cityName1 = '重庆市'
              this.areaCode = 'provice'
            }
            // 下面这个cityName用于画地图线
            if (obj.areaCode === 'provice') {
                this.zoom = 7
                this.showPro = true
            } else if (obj.areaCode === 'city') {
                this.zoom = 9
                this.showPro = false
            } else {
                this.zoom = 9
                this.showPro = false
            }
            this.initMap()
        },
        // 获取右边侧边栏拖拽配置页面
        getAllSetting() {
            axios.get(`/disaster/singleStationManage/menu/get`).then((res) => {
                if (!res.data || !res.data.data) {
                    return false
                }
                let i = 0
                res.data.data.mapToolsList.forEach((item) => {
                    item.activited = false
                    if (item.active) {
                        item.multiply = i
                        i++
                    } else {
                        item.multiply = 0
                    }
                })
                let abc = 0
                res.data.data.componentList.forEach((item) => {
                    item.activited = false
                    if (item.active) {
                        abc++
                    }
                })
                // 如果组件为全空，没有设置
                if (abc === 0) {
                    this.hideALlFlag = true
                    this.hideToolist = true
                } else {
                    this.hideToolist = false
                    this.hideALlFlag = false
                }
                this.toolList = res.data.data.mapToolsList
                this.componentList = res.data.data.componentList
            })
        },

        // 获取tree树组件
        async getTreeStations() {
            const { data: res } = await axios.get(`/disaster/common/provice/nodes`)
            if (res.status !== 'success') {
                this.$Message.error('获取站点出错')
                return false
            }
            if (res.data && res.data.citys && res.data.citys.length === 1) {
                this.treeStations = res.data.citys[0]
                this.code = this.treeStations.value
                this.areaCode = this.treeStations.areaCode
                this.cityName = this.treeStations.areaCode
                this.getStatioType()
                this.getSationWarn()
                this.getEquipStatus()
                this.getEquipTypes()
                setTimeout(() => {
                    this.drawBounds()
                }, 100)
            }
        },
        // 获取首页站点类型
        async getStatioType() {
            let url
            // 这里后端的参数写错了，所以这边也只能写错
            if (this.areaCode === 'provice') {
                url = `disaster/common/getStationType`
            } else {
                url = `disaster/common/getStationType?areaCode=${this.areaCode}&code=${this.code}`
            }
            const { data: res } = await axios.post(url)
            if (res.status !== 'success') {
                return false
            }
            this.stationType = res.data
        },
        // 获取站点预警
        async getSationWarn() {
            const { data: res } = await axios.get(`/disaster/homepage/station?areaCode=${this.areaCode}&code=${this.code}`)
            if (res.status !== 'success') {
                this.$Message.err('暂无获取到所有站点')
                return false
            }
            if (res.data.length > 0) {
                // this.stationWarn = res.data[0].status   07数据返回修改,所有类型累加
                let blue = 0
                let orange = 0
                let red = 0
                let yellow = 0
                let four = 0
                res.data.forEach((item) => {
                    if (item.status) {
                        blue = blue + item.status.blue
                        four = four + item.status.four
                        orange = orange + item.status.orange
                        red = red + item.status.red
                        yellow = yellow + item.status.yellow
                    }
                })
                this.stationWarn = { blue, orange, red, yellow, four }
            }
        },

        // 获取设备状态
        async getEquipStatus() {
            let url
            if (this.areaCode === 'provice') {
                url = `disaster/getAllNodesByArea`
            } else {
                url = `disaster/getAllNodesByArea?areaCode=${this.areaCode}&code=${this.code}`
            }
            const { data: res } = await axios.post(url)
            if (res.status !== 'success') {
                this.$Message.error('error')
                return false
            }
            if (res.data && res.data.length > 0) this.equipList = this.transArr(res.data, 3)
            // ('this.equip',this.equipList);
        },

        // 获取设备类型
        async getEquipTypes() {
            let url
            if (this.areaCode === 'provice') {
                url = `disaster/getAllNodeInfoTypeByArea`
            } else {
                url = `disaster/getAllNodeInfoTypeByArea?areaCode=${this.areaCode}&code=${this.code}`
            }
            const { data: res } = await axios.post(url)
            if (res.status !== 'success') {
                this.$Message.error('服务器错误')
                return false
            }
            this.currentName = res.data[0] && res.data[0].areaName
            if (res.data && res.data[0] && res.data[0].typeVoList && res.data[0].typeVoList.length > 0){
              this.equipTypes = this.transArr(res.data[0].typeVoList, 3)
            this.equipTypesBigScreen = this.transArr(res.data[0].typeVoList, 4)
            }

        },

        // 获取地图上所有站点及信息
        async loadAllStationMap() {
            // 大屏下调用特殊接口
            if (this.$store.state.SecName === TENANT_SXJNDY && this.screenType === 'bigScreen') {
                // 获取全部塔杆（站点）列表
                const { data: res } = await axios.get(`/disaster/poleScreen/pole/list`)
                if (res.status !== 'success') {
                    this.$Message.error('暂无获取到所有塔杆')
                    return false
                }
                this.poleList = res.data
                this.mapDataList = this.poleList.map(item => {
                    return {
                        station: {
                            id: item.id,
                            name: item.name,
                            longitude: item.longitude,
                            latitude: item.latitude,
                            stationType: 'professionalType',
                            stationWholeType: 1,
                            type: 14,
                            flag3d: false,
                            "superiorType": 10,
                        },
                        alertLevel: 0,
                    }
                });
                if (this.mapDataList.length > 0) this.addMarker()
                return
            }
            const { data: res } = await axios.get('/disaster/homepage/stationsWithArea')
            if (res.status !== 'success') {
                this.$Message.error('暂无获取到所有站点')
                return false
            }
            res.data.length > 0 ? (this.mapDataList = res.data) : (this.mapDataList = [])
            if (this.mapDataList.length > 0) this.addMarker()
        },
        // 关注收藏功能
        async addConcern(obj) {
            const { data: res } = await axios.post(
                `disaster/singleStationManage/assignStationCareful?stationId=${obj.stationId}&isCareful=${obj.isCareful}`
            )
            if (res.status !== 'success') {
                this.$Message.error('服务器错误')
                return false
            } else {
                this.getConcernStations()
                this.changeTreeStar(obj)
                obj.isCareful ? this.$Message.success('关注站点成功') : this.$Message.success('取消关注成功')
            }
        },

        // 点击左侧列表中的站点
        clickStation(data) {
            // 点击跳转智慧巡检页面
          console.log(data, 'station')
          if(['gpsdgtxbjc'].includes(this.$store.state.SecName)){
            this.$router.push({
              path: '/Home/StationDevice',
              query: {
                stationId: data.value,
              },
            })
            return
          }
          // 跳转至设备图表数据大屏
          if([TENANT_SXJNDY].includes(this.$store.state.SecName) && this.screenType === 'bigScreen'){
            this.$router.push({
              path: '/Home/LineDevice',
              query: {
                stationId: data.value, // 线路id
              },
            })
            return
          }
            if (markersMore.length > 0) {
                // 海量点处理
                markersMore.map((item) => {
                    let obj = item.extData
                    if (obj.id === data.value) {
                        vm.openInfoMore(item)
                        map && map.setZoom(14)
                        map.panTo(obj.position)
                    }
                })
            } else {
                markers.map((item) => {
                    let obj = item.getExtData()
                    if (!obj.level) {
                        if (obj.id === data.value) {
                            // 该变图片颜色
                            let icon = this.changeIcon(
                                {
                                    alertLevel: 0,
                                    station: {
                                        stationType: obj.type,
                                    },
                                },
                                true
                            )
                            item.setIcon(icon)
                            map.setFitView(item, null, null, 15)
                            map && map.setZoom(14)
                        } else {
                            let icon = this.changeIcon({
                                alertLevel: 0,
                                station: {
                                    stationType: obj.type,
                                },
                            })
                            item.setIcon(icon)
                        }
                    } else {
                        if (obj.id === data.value) {
                            map.setFitView(item, null, null, 15)
                            map && map.setZoom(14)
                        }
                    }
                })
            }
        },
        // 点击树状图，进入对应的城市
        changeCity(data) {
            this.areaCode = data.areaCode
            this.code = data.code
            if (data.areaCode === 'city') {
                // map && map.setZoom(10)
            } else {
                map && map.setZoom(11)
            }
            map && map.setCity(data.code)
            // 更新视图
            this.getStatioType()
            this.getSationWarn()
            this.getEquipStatus()
            this.getEquipTypes()
        },

        // 改变树状图中的关注的星星
        changeTreeStar(obj) {
            if (this.showPro) {
                this.treeStations.children.forEach((item) => {
                    item.children.forEach((bitem) => {
                        bitem.children.forEach((citem) => {
                            if (citem.value === obj.stationId) {
                                citem.isCareful = obj.isCareful ? true : false
                            }
                        })
                    })
                })
            } else {
                this.treeStations.children.forEach((item) => {
                    item.children.forEach((bitem) => {
                        if (bitem.value === obj.stationId) {
                            bitem.isCareful = obj.isCareful ? true : false
                        }
                    })
                })
            }
        },

        // 转换成二维数组
        transArr(arr, num) {
            let arr1 = []
            let arrAll = []
            for (let i = 0, len = arr.length; i < len; i++) {
                if (i % num === 0) {
                    arr1.push(arr[i])
                } else if (i % num !== num - 1) {
                    arr1.push(arr[i])
                } else if (i % num === num - 1) {
                    arr1.push(arr[i])
                    arrAll.push(arr1)
                    arr1 = []
                }
                if (i % num !== num - 1 && i === arr.length - 1) {
                    arrAll.push(arr1)
                }
            }
            return arrAll
        },

        // 改变专业监测点
        changeMonitor(num, flagAry) {
            let types
            // 恩施：海量点接入方法 及 非海量点处理方法
            if (this.ESflag) {
                // 地质灾害隐患点（所有都是），二级专业监测点，三级专业监测点
                let Levl2 = markersMore.filter((item) => {
                    return item.extData.type === 'riskSecondLevl'
                })
                let Levl2no = markersMore.filter((item) => {
                    return item.extData.type !== 'riskSecondLevl'
                })
                let Levl3 = markersMore.filter((item) => {
                    return item.extData.type === 'riskThirdLevl'
                })
                let Levl3no = markersMore.filter((item) => {
                    return item.extData.type !== 'riskThirdLevl'
                })
                let Levl23 = markersMore.filter((item) => {
                    return item.extData.type === 'riskThirdLevl' || item.extData.type === 'riskSecondLevl'
                })
                let Levl23no = markersMore.filter((item) => {
                    return item.extData.type === 'disasterRisk'
                })
                types = ['disasterRisk', 'riskSecondLevl', 'riskThirdLevl']
                // 2^3次方，8种可能性判断
                if (num === 0) {
                    flagAry[0] ? pointSimplifierIns.setData(markersMore) : pointSimplifierIns.setData([])
                } else {
                    pointSimplifierIns.setData([])
                    if (flagAry[0]) {
                        if (flagAry[1]) {
                            flagAry[2] ? pointSimplifierIns.setData(markersMore) : pointSimplifierIns.setData(Levl3no)
                        } else {
                            flagAry[2] ? pointSimplifierIns.setData(Levl2no) : pointSimplifierIns.setData(Levl23no)
                        }
                    } else {
                        if (flagAry[1]) {
                            flagAry[2] ? pointSimplifierIns.setData(Levl23) : pointSimplifierIns.setData(Levl2)
                            //  默认[3,20]
                        } else {
                            flagAry[2] ? pointSimplifierIns.setData(Levl3) : pointSimplifierIns.setData([])
                        }
                    }
                }
            } else {
                let flag = flagAry[num]
                types = ['professionalType', 'universalType', 'rainType']
                markers.forEach((item) => {
                    // if (item.Ce.type === types[num]) {
                    if (item.getExtData().type === types[num]) {
                        flag ? item.setMap(map) : item.setMap(null)
                    }
                })
            }
        },

        initMap() {
            if (!$('#mapgd')[0]) {
                const s = document.createElement('script')
                s.id = 'mapgd'
                s.type = 'text/javascript'
                s.src =
                    'https://webapi.amap.com/maps?v=1.4.14&key=75174e258134df0be3eea20af5fd33d1&plugin=AMap.DistrictSearch,AMap.ControlBar,AMap.RangingTool,AMap.MouseTool,AMap.DistrictLayer,AMap.DistrictLayer,AMap.Geocoder,Map3D&callback=onLoaded'
                document.body.appendChild(s)
                window.onLoaded = function () {
                    vm.initUI()
                }
            } else {
                // this.spinShow = false
                vm.initUI()
            }
        },
        initUI() {
            if (!$('#mapgd2')[0]) {
                const s = document.createElement('script')
                s.id = 'mapgd2'
                s.type = 'text/javascript'
                s.src = 'https://webapi.amap.com/ui/1.1/main.js?v=1.1.1'
                document.body.appendChild(s)
                s.onload = s.onreadystatechange = function () {
                    vm.initialize()
                }
            } else {
                vm.initialize()
            }
        },
        // 鼠标经过时
        showsetTool(id, index) {
            this.setTools = id
            this.multiply = index
        },
        hidesetTool(index) {
            if (index === 0) {
                return
            }
            this.setTools = 0
        },
        showCoverage(item) {
            if (item.menu === 1) {
                item.activited = !item.activited
                return
            } else {
                item.activited = !item.activited
                switch (item.menu) {
                    case 2:
                        if (item.activited) {
                            this.showDisaster()
                        } else {
                            if (this.showProvince) {
                                this.showProvince.setMap(null)
                            }
                        }
                        break
                    case 3:
                        if (item.activited) {
                            this.showRain = true
                            this.showRaining()
                        } else {
                            this.showRain = false
                            this.hideRainDisaster('rainId')
                        }
                        break
                    case 4:
                        if (item.activited) {
                            this.showTaiFeng()
                        } else {
                            this.hideTaiFeng()
                        }
                        break

                    default:
                        break
                }
            }
        },

        // 展示风险预报
        async showDisaster() {
            const { data: res } = await axios.get('/disaster/singleStationManage/risk/get')
            if (!res.status === 'success') {
                this.$Message.error('暂无获取到对应风险等级')
            }
            this.riskinfo = res.data
            this.riskinfoarr = []
            this.getadcode()
        },
        // 展示雨量
        showRaining() {
            jsonp('http://typhoon.zjwater.gov.cn/Api/LeastRain/' + 24, null, (err, data) => {
                if (err) {
                    console.error(err.message)
                } else {
                    let dd = JSON.parse(data.contours)
                    for (let i in dd) {
                        dd[i].rangecode = 'M0 0L0 0z'
                    }
                    vm.orgData = dd
                    if (map !== null) {
                        vm.mapORg = []
                        for (let i in vm.orgData) {
                            let coordRange = vm.orgData[i].latAndLong
                            let path = []
                            for (let j in coordRange) {
                                let latingg = [coordRange[j][1], coordRange[j][0]]
                                path.push(latingg)
                            }
                            let rain = new AMap.Polygon({
                                path: path,
                                strokeColor: 'rgba(' + vm.orgData[i].color + ')',
                                strokeWeight: 1,
                                strokeOpacity: 0.4,
                                fillOpacity: 0.3,
                                fillColor: 'rgba(' + vm.orgData[i].color + ')',
                                zIndex: 50,
                                rainId: true,
                            })
                            map.add(rain)
                            vm.mapORg.push(rain)
                        }
                    }
                }
            })
        },
        // 隐藏封信啊预报图层或者雨量图层
        hideRainDisaster(id) {
            let allpolygon = map.getAllOverlays('polygon')
            allpolygon.map((item) => {
                if (item.Ce[id] || item.De[id] || item.B[id]) {
                    item.hide()
                }
            })
        },
        // 台风
        showTaiFeng() {
            let that = this
            jsonp('http://typhoon.zjwater.gov.cn/Api/TyhoonActivity', null, (err, data) => {
                if (err) {
                    console.error(err.message)
                    this.$Message.error(err.message)
                } else {
                    that.taiData = data
                    that.fengInfo = []
                    that.mapGOrg = []
                    that.loadtayphoonData(data, 0)
                }
            })
        },
        hideTaiFeng() {
            if (this.mapGOrg.length === 0) return false
            this.mapGOrg.forEach((item) => {
                item.setMap(null)
            })
        },
        loadtayphoonData(data, index) {
            let that = this
            if (data.length === 0) return
            // jsonp('http://typhoon.zjwater.gov.cn/Api/TyphoonInfo/' + data[index].tfid, null, (err, data2) => {
            jsonp(`http://typhoon.zjwater.gov.cn/Api/TyphoonInfo/${data[index].tfid}`, null, (err, data2) => {
                if (err) {
                    console.error(err.message)
                } else {
                    index++
                    for (let i in data2) {
                        // 先创建一个二维数组
                        let lineArr = []
                        let arr1 = []
                        data2[i].points.forEach((item, index) => {
                            let arr = []
                            if (index === data2[i].points.length - 1) {
                                arr1.push(item.lng)
                                arr1.push(item.lat)
                            }
                            arr.push(item.lng)
                            arr.push(item.lat)
                            lineArr.push(arr)
                        })
                        vm.fengInfo.push(data2[i])
                        // 利用坐标点画出完整的线路
                        // 1。绘制移动的台风图标
                        let taiMarker = new AMap.Marker({
                            map: map,
                            position: arr1,
                            icon: imgUrl + '/cloud-src-assets-image-weatherwarn/tayphoon.gif',
                            offset: new AMap.Pixel(-30, -30),
                            zIndex: 18,
                        })
                        vm.mapGOrg.push(taiMarker)
                        // 2.画一下台风大图片
                        this.drawCircle(data2[i].points[data2[i].points.length - 1])
                        // 3.给台风图片添加鼠标经过事件
                        taiMarker.on('mouseover', function (e) {
                            that.showTaiFengInfoWindow(e, data2[i].points[data2[i].points.length - 1], data2[i].name, 2)
                        })
                        taiMarker.on('mouseout', function (e) {
                            taiFengInfoWindow.close()
                        })
                        // 地图移到台风位置
                        map.setFitView(taiMarker, null, null, 15)
                        map && map.setZoom(5)
                    }
                    if (index === data.length) {
                        that.loadTayphoonInfo()
                    } else {
                        // 3.画台风路径的台风点
                        that.loadtayphoonData(data, index)
                    }
                }
            })
        },

        // 绘画台风中心点圆
        drawCircle(item) {
            let seven
            let ss
            let cityCircle
            function circle(num, radius) {
                let strokeColor, fillColor
                if (num === 7) {
                    strokeColor = '#fff'
                    fillColor: '#fff'
                } else if (num === 10) {
                    strokeColor = '#a6f4c8'
                    fillColor = '#a6f4c8'
                } else {
                    strokeColor = '#74d9d5'
                    fillColor = '#74d9d5'
                }
                return new AMap.CircleMarker({
                    strokeColor: strokeColor,
                    strokeOpacity: 0.8,
                    strokeWeight: 1.5,
                    fillColor: fillColor,
                    fillOpacity: 0.3,
                    map: map,
                    center: [item.lng, item.lat],
                    zIndex: 10,
                    radius: radius,
                })
            }
            function tool(radius) {
                seven = radius.split('|')
                return seven.sort(function (a, b) {
                    return a - b
                })
            }
            if (item.radius7 && item.radius7 !== '') {
                // ss = tool(item.radius7)
                // let circle1 = circle(7,parseInt(ss[ss.length - 1]))
                // this.mapGOrg.push(circle1)
            }
            if (item.radius10 && item.radius10 !== '') {
                ss = tool(item.radius10)
                let circle2 = circle(10, parseInt(ss[ss.length - 1]))
                vm.mapGOrg.push(circle2)
            }
            if (item.radius12 && item.radius12 !== '') {
                ss = tool(item.radius12)
                let circle3 = circle(12, parseInt(ss[ss.length - 1]))
                vm.mapGOrg.push(circle3)
            }
        },

        // 获取台风点
        loadTayphoonInfo() {
            let self = this
            for (let i in self.fengInfo) {
                let info = self.fengInfo[i]
                let tayphoon = []
                let mapTayphoon = []
                let effArray = []
                for (let j in info.points) {
                    let latingg = [parseFloat(info.points[j].lng), parseFloat(info.points[j].lat)]
                    mapTayphoon.push(latingg)
                    let marker = vm.getTaiFengMarkers(info.points[j])
                    marker.on('mouseover', function (e) {
                        vm.showTaiFengInfoWindow(e, info.points[j], info.name, 1)
                    })
                    marker.on('mouseout', function (e) {
                        taiFengInfoWindow.close()
                    })
                    vm.mapGOrg.push(marker)
                }
                let rain = new AMap.Polyline({
                    map: map,
                    path: mapTayphoon,
                    strokeColor: '#fbad4b', //线颜色
                    strokeWeight: 2, //线宽
                    strokeStyle: 'solid', //线样式
                    zIndex: 3,
                })
                vm.mapGOrg.push(rain)
                //台风预测路径多条
                if (info.points[info.points.length - 1].forecast.length > 0) {
                    let forecast = info.points[info.points.length - 1].forecast
                    let effect2Array = []
                    for (let j in forecast) {
                        let tayphoonfor = []
                        let gtayphoonfor = []
                        for (let h in forecast[j].forecastpoints) {
                            let points = forecast[j].forecastpoints[h]
                            let latingg = [parseFloat(points.lng), parseFloat(points.lat)]
                            gtayphoonfor.push(latingg)
                            let marker2 = vm.getTaiFengMarkers(points)
                            marker2.on('mouseover', function (e) {
                                vm.showTaiFengInfoWindow(e, points, forecast[j].tm, 3)
                            })
                            marker2.on('mouseout', function (e) {
                                taiFengInfoWindow.close()
                            })
                            vm.mapGOrg.push(marker2)
                        }
                        let rain = new AMap.Polyline({
                            map: map,
                            path: gtayphoonfor,
                            strokeColor: '#fbad4b', //线颜色
                            strokeWeight: 2, //线宽
                            strokeStyle: 'dashed', //线样式
                            zIndex: 4,
                        })
                        vm.mapGOrg.push(rain)
                    }
                }
            }
        },

        // 站点统计
        async loadSiteEv() {
            const { data: res } = await axios.get('/u/warning/stationStatistics')
            if (res.status === 'success') {
                let num = 0
                let warningNum = 0
                let obj = {}
                res.data.map((item) => {
                    num += item.count
                    if (item.level !== 0) {
                        warningNum += item.count
                        if (item.level === 1) {
                            obj.yellow = item.count
                        } else if (item.level === 2) {
                            obj.orange = item.count
                        } else if (item.level === 3) {
                            obj.red = item.count
                        }
                    } else {
                        obj.normal = item.count
                    }
                })
                this.stationStatus = obj
                this.stationNum = num
                this.warningStation = warningNum
            }
        },

        // 获取台风小点
        getTaiFengMarkers(item) {
            let colorIndex = parseInt(item.power)
            let color = '#588AF6'
            if (colorIndex > 9 && colorIndex < 12) {
                color = '#F8F92A'
            } else if (colorIndex > 11 && colorIndex < 13) {
                color = '#FAAB2A'
            } else if (colorIndex > 12 && colorIndex < 16) {
                color = '#FA83F6'
            } else if (colorIndex > 15) {
                color = '#FF0000'
            }
            let markers = new AMap.CircleMarker({
                center: [item.lng, item.lat],
                radius: 3, //3D视图下，CircleMarker半径不要超过64px
                strokeColor: 'white',
                strokeWeight: 1,
                strokeOpacity: 0.1,
                fillColor: color,
                fillOpacity: 1, // 默认0.9
                zIndex: 15,
                bubble: true, // 是否冒泡到地图层
                cursor: 'pointer',
                clickable: true,
                map: map,
            })
            return markers
        },

        getTaifengContent(item, name, flag) {
            let res = ''
            if (item.radius7 && item.radius7 !== '') {
                let seven = item.radius7.split('|')
                seven.sort(function (a, b) {
                    return a - b
                })
                if (seven[0] === seven[seven.length - 1]) {
                    res = res + '7级半径：' + seven[0] + '公里<br/>'
                } else {
                    res = res + '7级半径：' + seven[0] + '~' + seven[seven.length - 1] + '公里<br/>'
                }
            }
            if (item.radius10 && item.radius10 !== '') {
                let seven = item.radius10.split('|')
                seven.sort(function (a, b) {
                    return a - b
                })
                if (seven[0] === seven[seven.length - 1]) {
                    res = res + '10级半径：' + seven[0] + '公里<br/>'
                } else {
                    res = res + '10级半径：' + seven[0] + '~' + seven[seven.length - 1] + '公里<br/>'
                }
            }
            if (item.radius12 && item.radius12 !== '') {
                let seven = item.radius12.split('|')
                seven.sort(function (a, b) {
                    return a - b
                })
                if (seven[0] === seven[seven.length - 1]) {
                    res = res + '12级半径：' + seven[0] + '公里<br/>'
                } else {
                    res = res + '12级半径：' + seven[0] + '~' + seven[seven.length - 1] + '公里<br/>'
                }
            }
            let content
            if (flag === 1) {
                content = `
                    <div>
                    <span style='font-size:16px'>${name}</span><span style='margin-left:20px'>${item.time}</span><br/>
                    <span>中心位置：${item.lng}°/${item.lat}°</span><br/>
                    <span>风速风力：${item.speed}米/秒${item.power}级${item.strong}</span><br/>
                    <span>中心气压：${item.pressure}百帕</span><br/>
                    <span>移速移项：${item.movespeed}公里/小时${item.movedirection}</span><br/>
                    ${res}
                    </div>
                `
            } else if (flag === 2) {
                content = `
                    <div>
                    <span style='font-size:16px'>${name}</span><span style='margin-left:20px'>${item.time} 预测</span><br/>
                    <span>中心位置：${item.lng}°/${item.lat}°</span><br/>
                    <span>风速风力：${item.speed}米/秒${item.power}级${item.strong}</span><br/>
                    <span>中心气压：${item.pressure}百帕</span><br/>
                    <span>移速移项：${item.movespeed}公里/小时${item.movedirection}</span><br/>
                    <span>未来趋势：${item.jl}<br/>
                    <span>参考位置：${item.ckposition}</span><br/>
                    ${res}
                    </div>
                `
            } else if (flag === 3) {
                content = `
                    <div>
                    <span style='font-size:16px'>${name}</span><span style='margin-left:20px'>${item.time} 预测</span><br/>
                    <span>中心位置：${item.lng}°/${item.lat}°</span><br/>
                    <span>风速风力：${item.speed}米/秒${item.power}级${item.strong}</span><br/>
                    </div>
                `
            }
            let info = document.createElement('div')
            info.className = this.$store.state.screenType === 'smScreen' ? 'taifeng' : 'taifengBig'
            info.innerHTML = content
            return info
        },
        // 展示台风窗口
        showTaiFengInfoWindow(e, item, name, flag) {
            let content = this.getTaifengContent(item, name, flag)
            taiFengInfoWindow = new AMap.InfoWindow({
                isCustom: true, //使用自定义窗体
                content: content,
                offset: new AMap.Pixel(0, -20),
            })
            taiFengInfoWindow.open(map, [item.lng, item.lat])
        },

        // 修改地图
        changeMap(content) {
            this.mapTypeId = content
            if (content === 'satellite') {
                satellite.show()
                this.TextArr.length > 0 &&
                    this.TextArr.forEach((item) => {
                        item.setStyle({
                            color: '#fff',
                        })
                    })
            } else {
                this.TextArr.length > 0 &&
                    this.TextArr.forEach((item) => {
                        item.setStyle({
                            color: '#666',
                        })
                    })
                satellite.hide()
            }
        },

        //加载3D模式
        add3DMap() {
            let opts = {
                subdistrict: 1,
                extensions: 'all',
                level: 'city',
            }
            let District = new AMap.DistrictSearch(opts)
            District.search('恩施土家族苗族自治州', function (status, result) {
                let center = [result.districtList[0].center.lng - 0.04, result.districtList[0].center.lat - 0.03]
                let bounds = result.districtList[0].boundaries
                let mask = []
                for (let i = 0; i < bounds.length; i += 1) {
                    mask.push([bounds[i]])
                }
                map = new AMap.Map('housemap', {
                    mask: mask,
                    center: center,
                    disableSocket: true,
                    viewMode: '3D',
                    showLabel: false,
                    labelzIndex: 130,
                    pitch: 40,
                    zoom: 12.5,
                    layers: [
                        new AMap.TileLayer.RoadNet({
                            //rejectMapMask:true
                        }),
                        new AMap.TileLayer.Satellite({
                            zIndex: 0,
                            opacity: 1,
                        }),
                    ],
                })

                // 添加高度面
                let object3Dlayer = new AMap.Object3DLayer({ zIndex: 1 })
                map.add(object3Dlayer)
                let height = -4000
                let color = '#0088ffcc' //rgba
                let wall = new AMap.Object3D.Wall({
                    path: bounds,
                    height: height,
                    color: color,
                })
                wall.transparent = true
                object3Dlayer.add(wall)
                // 添加描边
                for (let i = 0; i < bounds.length; i += 1) {
                    new AMap.Polyline({
                        path: bounds[i],
                        strokeColor: '#99ffff',
                        strokeWeight: 4,
                        map: map,
                    })
                }
                let cityObject = new AMap.DistrictLayer.Country({
                    zIndex: 12,
                    adcode: [result.districtList[0].adCode],
                    depth: 1,
                    styles: {
                        fill: function (properties) {
                            return 'rgba(7,119,255,0.6)'
                        },
                        'city-stroke': '#99ffff', //中国地级市边界
                        'county-stroke': '#99ffff', //中国区县边界
                    },
                })
                cityObject.setMap(map)
                map.on('zoomchange', function () {
                    let zoom = map.getZoom()
                    if (zoom > 15) {
                        map && map.setZoom(15)
                    }
                })

                // 获取所有地图上的站点
                vm.loadAllStationMap()

                // 工具
                mouseTool = new AMap.MouseTool(map)

                mouseArea = new MeasureAreaTool(map)
                // 这是在工具使用完一次之后关闭工具的使用
                map.on('rightclick', function () {
                    if (vm.selectedCeju) {
                        setTimeout(() => {
                            mouseTool.close()
                            vm.selectedCeju = false
                        }, 100)
                    }
                })
                map.on('dblclick', function () {
                    if (vm.selectedCeju) {
                        setTimeout(() => {
                            mouseTool.close()
                            vm.selectedCeju = false
                        }, 100)
                    }
                })
            })
        },
        // 加载地图
        async initialize() {
            let _this = this
            // if(_this.$store.state.SecName === 'gpqzxy' && _this.$store.state.screenType === 'bigScreen') {
            if (_this.$store.state.screenType === 'bigScreen') {
                // 实例化DistrictSearch
                let opts = {
                    subdistrict: 1, // 获取边界不需要返回下级行政区
                    extensions: 'all', // 返回行政区边界坐标组等具体信息
                    level: 'province', // 查询行政级别为 市
                }
                district = new AMap.DistrictSearch(opts)
                // 行政区查询
                district.search(vm.cityName1, function (status, result) {
                    if (_this.isBig) {
                        polygons = []
                        console.log('result', result)
                        _this.cityList = result.districtList[0].districtList
                        // let center = [result.districtList[0].center.lng-2, (result.districtList[0].center.lat - 1)]
                        let bounds = result.districtList[0].boundaries
                        let mask = []
                        for (let i = 0; i < bounds.length; i += 1) {
                            mask.push([bounds[i]])
                        }
                        // var imageLayer = new AMap.ImageLayer({
                        //     url: 'https://web-static-pub.oss-cn-beijing.aliyuncs.com/dz6.0-BigSreen/HomePage/qzdp.png',
                        //     bounds: new AMap.Bounds(
                        //         [117.121326,28.150045],
                        //         [120.289246,29.702171]
                        //     ),
                        //     zooms: [8, 15]
                        // });
                        console.log(_this.$store.state.SecName == 'gpxjkjyj')
                        map = new AMap.Map('housemap', {
                            mask: mask,
                            // center: center,
                            disableSocket: true,
                            viewMode: '3D',
                            showLabel: true,
                            labelzIndex: 130,
                            pitch: 40,
                            zoom: 8,
                            // dragEnable: false, // 是否可以拖拽
                            // zoomEnable:false, // 是否可以缩放
                            layers: [
                                new AMap.TileLayer.Satellite(),
                                // imageLayer
                            ],
                        })

                        //添加高度面
                        let object3Dlayer = new AMap.Object3DLayer({ zIndex: 1 })
                        map.add(object3Dlayer)
                        let height = -40000
                        let color = 'rgba(0, 113, 167, 0.5)' //rgba
                        // let color = '#0088ffff';//rgba
                        let wall = new AMap.Object3D.Wall({
                            path: bounds,
                            height,
                            color,
                        })
                        wall.transparent = true
                        object3Dlayer.add(wall)
                        for (let i = 0; i < bounds.length; i += 1) {
                            new AMap.Polyline({
                                path: bounds[i],
                                strokeColor: '#99ffff',
                                strokeWeight: 5,
                                map: map,
                            })
                        }
                        let cityObject = new AMap.DistrictLayer.Province({
                            zIndex: 12,
                            adcode: [result.districtList[0].adcode],
                            depth: 1,
                            styles: {
                                fill() {
                                    return 'rgba(7,119,255,0.4)'
                                },
                                // 'city-stroke': '#02b5ff',   //中国地级市边界
                                // 'city-stroke': '#99ffff',   //中国地级市边界
                                'county-stroke': '#02b5ff', //中国区县边界
                            },
                        })
                        cityObject.setMap(map)
                        map.on('zoomchange', function () {
                            let zoom = map.getZoom()
                            console.log('map.getZoom(),', map.getZoom())

                            if (zoom > 15) {
                                map && map.setZoom(15)
                            }
                        })

                        // 工具
                        mouseTool = new AMap.MouseTool(map)
                        mouseArea = new MeasureAreaTool(map)
                        // 这是在工具使用完一次之后关闭工具的使用
                        map.on('rightclick', function () {
                            if (vm.selectedCeju) {
                                setTimeout(() => {
                                    mouseTool.close()
                                    vm.selectedCeju = false
                                }, 100)
                            }
                        })
                        map.on('dblclick', function () {
                            if (vm.selectedCeju) {
                                setTimeout(() => {
                                    mouseTool.close()
                                    vm.selectedCeju = false
                                }, 100)
                            }
                        })
                    }
                    // 获取所有地图上的站点
                    _this.loadAllStationMap()
                    // 确保map获取到之后
                    _this.getAllStationList()
                    _this.getConcernStations()
                    _this.getTreeStations()
                })
            } else {
                // 卫星视图
                if (vm.mapTypeId === 'satellite') {
                    map = new AMap.Map('housemap', {
                        resizeEnable: true,
                        // expandZoomRange:true,
                        zoom: 7, // 地图显示的缩放级别
                        zomms: [7, 10],
                        showLabel: this.$store.state.SecName === 'gpzhgx', // 是否展示地图上的信息，比如街道，名字
                        layers: [],
                        viewMode: '2D',
                    })
                    satellite = new AMap.TileLayer.Satellite({
                        map: map,
                    })
                } else {
                    // 普通视图
                    map = new AMap.Map('housemap', {
                        resizeEnable: true,
                        // expandZoomRange:true,
                        zoom: 7, // 地图显示的缩放级别
                        zomms: [7, 10],
                        showLabel: this.$store.state.SecName === 'gpzhgx',
                        viewMode: '2D',
                    })
                    satellite = new AMap.TileLayer.Satellite({
                        map: map,
                    })
                    satellite.hide()
                }
                map.on('zoomchange', function () {
                    let zoom = map.getZoom()
                    if (zoom > 15) {
                        map && map.setZoom(15)
                    }
                })
                // 获取所有地图上的站点
                _this.loadAllStationMap()
                // 工具
                mouseTool = new AMap.MouseTool(map)

                // 珠海项目特殊化：加入路名,需同时开启showLabel = true
                this.$store.state.SecName === 'gpzhgx' && map.setFeatures(['road', 'building'])

                mouseArea = new MeasureAreaTool(map)
                // 这是在工具使用完一次之后关闭工具的使用
                map.on('rightclick', function () {
                    if (vm.selectedCeju) {
                        setTimeout(() => {
                            mouseTool.close()
                            vm.selectedCeju = false
                            vm.selectedCeFace = false
                        }, 100)
                    }
                })
                map.on('dblclick', function () {
                    if (vm.selectedCeju) {
                        setTimeout(() => {
                            mouseTool.close()
                            vm.selectedCeju = false
                            vm.selectedCeFace = false
                        }, 100)
                    }
                })
                // 确保map获取到之后
                _this.getAllStationList()
                _this.getConcernStations()
                _this.getTreeStations()
            }
        },
        // 画区域心啊
        drawBounds() {
            let _this = this
            // 实例化DistrictSearch
            let opts = {
                subdistrict: 1, // 获取边界不需要返回下级行政区
                extensions: 'all', // 返回行政区边界坐标组等具体信息
                level: 'province', // 查询行政级别为 市
            }
            district = new AMap.DistrictSearch(opts)
            // 行政区查询
            let provincePolyg = null
            district.search(vm.cityName1, function (status, result) {
                polygons = []
                _this.cityList = result.districtList[0].districtList
                let bounds = result.districtList[0].boundaries
                if (bounds) {
                    //添加省描边
                    for (let i = 0; i < bounds.length; i += 1) {
                        provincePolyg = new AMap.Polyline({
                            zIndex: 3,
                            path: bounds[i],
                            strokeColor: '#5594f6',
                            strokeWeight: 5,
                            map: map,
                        })
                    }
                }
                if (['gpxjkjyj', 'gpqzxy'].includes(_this.$store.state.SecName) && _this.$store.state.screenType === 'bigScreen') {
                    _this.zoom = 10.5
                }
                // 测试看效果
                // map.panTo([result.districtList[0].center.lng, result.districtList[0].center.lat-2])
                map && map.setZoom(_this.zoom)

                let text
                let district1 = new AMap.DistrictSearch(opts)
                _this.areaList = []
                _this.cityList.forEach((item) => {
                    // 创建纯文本标记
                    text = _this.getText(item)
                    text.setMap(map)
                    _this.TextArr.push(text)
                    district1.search(item.name, function (status, result) {
                        let cityList = result.districtList[0].districtList
                        _this.areaList.push(cityList)
                        let bounds = result.districtList[0].boundaries
                        if (bounds) {
                            //添加描边
                            for (let i = 0; i < bounds.length; i += 1) {
                                new AMap.Polyline({
                                    zIndex: 1,
                                    path: bounds[i],
                                    strokeColor: '#02b5ff',
                                    strokeWeight: 2,
                                    map: map,
                                })
                            }
                        }
                    })
                })
                if (_this.$store.state.SecName === 'gpqzxy' && _this.$store.state.screenType === 'bigScreen') {
                    map && map.setCenter([result.districtList[0].center.lng - 0.1, result.districtList[0].center.lat - 0.2])
                } else if (_this.$store.state.SecName === 'gpdcdz') {
                    map && map.setZoom(_this.zoom - 1)
                    map && map.setCenter([result.districtList[0].center.lng - 1.4, result.districtList[0].center.lat + 0.1])
                }else {
                    map && map.setCenter([result.districtList[0].center.lng, result.districtList[0].center.lat])
                }

                // map.setFitView() // 视口自适应
            })
        },
        // 拿到市区名字
        getText(item) {
            let Text = new AMap.Text({
                text: item.name,
                anchor: 'center', // 设置文本标记锚点
                draggable: false,
                style: {
                    'background-color': 'transparent',
                    'border-width': 0,
                    'box-shadow': 'none',
                    'text-align': 'center',
                    'font-size': '16px',
                    color: '#fff',
                    cursor: 'default',
                    //'-webkit-text-stroke': '1px yellow'
                },
                position: [item.center.lng, item.center.lat],
            })
            return Text
        },
        // 绘画地质风险灾害图层
        drawLine() {
            let adcodearr = this.riskinfoarr.map((item) => {
                return Number(item.district)
            })
            this.showProvince = new AMap.DistrictLayer.Province({
                zIndex: 12,
                adcode: adcodearr,
                depth: 2,
                styles: {
                    fill: function (properties) {
                        return vm.getColor(properties)
                    },
                    'province-stroke': '#55f6',
                    'city-stroke': '#eeae6e', // 中国地级市边界
                    'county-stroke': 'rgba(255, 255, 255,0.9)', // 中国区县边界
                },
            })

            this.showProvince.setMap(map)
        },
        // 根据参数返回对应颜色
        getColor(properties) {
            let adcode = properties.adcode
            let level = 0
            this.riskinfoarr.forEach((item) => {
                if (item.district == adcode) {
                    level = item.riskLevel
                }
            })
            let colorarr = ['rgba(7,119,255,0.5)', 'rgba(255,255,104,0.5)', 'rgba(255,162,0,0.5)', 'rgba(230,0,18,0.5)']
            return colorarr[level]
        },
        addMarker() {
            markers.length = 0
            let marker
            let icon
            let offset

            if (vm.mapDataList.length > 200) {
                AMapUI.loadUI(['misc/PointSimplifier'], (PointSimplifier) => {
                    this.initLarge(PointSimplifier)
                })
            } else {
                vm.mapDataList.map((item) => {
                    icon = this.changeIcon(item)
                    if (item.station.longitude && item.station.latitude) {
                        if (!item.alertLevel) {
                            offset = new AMap.Pixel(-10, -12.5)
                        } else {
                            offset = new AMap.Pixel(-27.5, -27.5)
                        }
                        marker = new AMap.Marker({
                            icon: icon,
                            position: [item.station.longitude, item.station.latitude],
                            type: item.station.stationType,
                            id: item.station.id,
                            name: item.station.name,
                            level: item.alertLevel,
                            offset: offset,
                            zIndex: 999,
                            map: map,
                            autoRotation: true,
                            extData: { id: item.station.id, type: item.station.stationType, name: item.station.name, level: item.alertLevel },
                        })
                    }
                    marker.on('mouseover', vm.openInfo)
                    marker.on('mouseout', vm.closeInfo)
                    marker.on('click', vm.clickInfo)
                    // map.add(marker)
                    markers.push(marker)
                })
            }

            // map.setFitView(markers[0]) //视口自适应
        },
        //  海量点模型
        initLarge(PointSimplifier) {
            let _this = this
            let data = []
            let offset
            vm.mapDataList.map((item) => {
                let dic = {}
                dic.position = [item.station.longitude, item.station.latitude]
                dic.extData = {
                    id: item.station.id,
                    type: item.station.stationType,
                    name: item.station.name,
                    level: item.alertLevel,
                    position: [item.station.longitude, item.station.latitude],
                    alertLevel: item.alertLevel,
                }
                data.push(dic)
            })
            markersMore = data
            //创建组件实例
            pointSimplifierIns = new PointSimplifier({
                map: map, //关联的map
                zIndex: 119,
                compareDataItem: function (a, b, aIndex, bIndex) {
                    //数据源中靠后的元素优先，index大的排到前面去
                    return aIndex > bIndex ? -1 : 1
                },
                getPosition: function (dataItem) {
                    //返回数据项的经纬度，AMap.LngLat实例或者经纬度数组
                    return dataItem.position
                },
                getHoverTitle: function (dataItem, idx) {
                    //返回数据项的Title信息，鼠标hover时显示
                    return null
                },
                //使用GroupStyleRender，分组渲染图标
                renderConstructor: PointSimplifier.Render.Canvas.GroupStyleRender,
                // 初始图标样式，分别先调用getGroupId，groupSt yleOptions，重新渲染样式
                renderOptions: {
                    //点的样式
                    pointStyle: {
                        //宽度
                        width: 20,
                        //高度
                        height: 25,
                        fillStyle: null,
                        strokeStyle: null,
                    },
                    getGroupId: function (item, idx) {
                        return item.extData.type
                    },
                    groupStyleOptions: function (gid) {
                        return groupStyleMap['disasterRisk']
                    },
                },
            })
            //  恩施海量点分组图标
            let groupStyleMap = {
                disasterRisk: {
                    pointStyle: {
                        content: PointSimplifier.Render.Canvas.getImageContent(
                            _this.screenType === 'bigScreen'
                                ? imgUrl + '/dz6.0/homepage/station_one.png'
                                : imgUrl + '/dz6.0/homepage/disasterRisk.png',
                            function onload() {
                                pointSimplifierIns.renderLater()
                            },
                            function onerror(e) {}
                        ),
                    },
                },
                riskSecondLevl: {
                    pointStyle: {
                        content: PointSimplifier.Render.Canvas.getImageContent(
                            _this.screenType === 'bigScreen'
                                ? imgUrl + '/dz6.0/homepage/station_two.png'
                                : imgUrl + '/dz6.0/homepage/riskSecondLevl.png',
                            function onload() {
                                pointSimplifierIns.renderLater()
                            },
                            function onerror(e) {}
                        ),
                    },
                },
                riskThirdLevl: {
                    pointStyle: {
                        content: PointSimplifier.Render.Canvas.getImageContent(
                            _this.screenType === 'bigScreen'
                                ? imgUrl + '/dz6.0/homepage/station_three.png'
                                : imgUrl + '/dz6.0/homepage/riskThirdLevl.png',
                            function onload() {
                                pointSimplifierIns.renderLater()
                            },
                            function onerror(e) {}
                        ),
                    },
                },
            } // 海量点图标
            pointSimplifierIns.setData(data)
            pointSimplifierIns.on('pointClick pointMouseover pointMouseout', function (e, record) {
                if (e.type === 'pointMouseover') {
                    vm.openInfoMore(record.data)
                } else if (e.type === 'pointMouseout') {
                    map.clearInfoWindow()
                } else {
                    vm.clickInfo(record.data, true)
                }
            })
        },
        changeIconMore(data, PointSimplifier) {
            let alertLevel = data[1]
            let type = data[0]
            let icon
            if (alertLevel === 0) {
                icon = this.imgArr[type] ? this.imgArr[type] : this.imgUrl + '/dz6.0/homepage/zhuanye_down.png'
                return {
                    pointStyle: {
                        // offset:new AMap.Pixel(-10, -12.5),
                        content: PointSimplifier.Render.Canvas.getImageContent(
                            this.imgUrl + '/dz6.0/homepage/zhuanye_down.png',
                            function onload() {
                                pointSimplifierIns.renderLater()
                            },
                            function onerror(e) {}
                        ),
                        //宽度
                        width: 20,
                        //高度
                        height: 25,
                        fillStyle: null,
                        strokeStyle: null,
                    },
                }
            } else {
                icon = this.warningPicture[alertLevel]
                return {
                    pointStyle: {
                        // offset:new AMap.Pixel(-10, -12.5),
                        content: PointSimplifier.Render.Canvas.getImageContent(
                            icon,
                            function onload() {
                                pointSimplifierIns.renderLater()
                            },
                            function onerror(e) {}
                        ),
                        //宽度
                        width: 55,
                        //高度
                        height: 55,
                        fillStyle: null,
                        strokeStyle: null,
                    },
                }
            }
        },
        changeIcon(item, flag) {
            let icon, realIcon
            if (item.alertLevel === 0) {
                if (flag) {
                    const findImg = this.clickedImgedArr[item.station.stationType]
                    icon = findImg ? findImg : this.imgUrl + '/dz6.0/homepage/zhuanye.png'
                } else {
                    const findImg = this.imgArr[item.station.stationType]
                    icon = findImg ? findImg : this.imgUrl + '/dz6.0/homepage/zhuanye_down.png'
                }
                realIcon = new AMap.Icon({
                    image: icon,
                    size: new AMap.Size(20, 25), // 图标大小
                    // offset: new AMap.Pixel(-10, -12.5), // 想对于基点的偏移
                    imageSize: new AMap.Size(20, 25),
                })
            } else {
                icon = this.warningPicture[item.alertLevel]
                realIcon = new AMap.Icon({
                    image: icon,
                    size: new AMap.Size(55, 55), // 图标大小
                    // offset: new AMap.Pixel(-27.5, -27.5), // 想对于基点的偏移
                    imageSize: new AMap.Size(55, 55),
                })
            }
            return realIcon
        },
        //  获取对应的adcode
        getadcode() {
            let arr = []
            this.riskinfo.forEach((item) => {
                if (item.district.length > 6) {
                    item.district = Number(item.district.substr(0, 6))
                }
                arr.push(item)
            })
            var obj = {}
            let arr2 = []
            // 数组去重
            arr2 = arr.reduce(function (item, next) {
                obj[next.district] ? '' : (obj[next.district] = true && item.push(next))
                return item
            }, [])
            // let temp = 0
            arr2.forEach((item) => {
                arr.forEach((citem) => {
                    if (item.district === citem.district) {
                        if (item.riskLevel > citem.riskLevel) item.riskLevel = citem.riskLevel
                    }
                })
            })
            this.riskinfoarr = arr2
            this.drawLine()
        },
        // 地图信息弹窗点击关注事件
        async starConcern(e, isMore) {
            let id = 0
            let { isCareful } = this.infoObjectData
            let flag = isCareful ? 0 : 1
            if (isMore) {
                id = e
            } else {
                id = e.target.getExtData().id
            }

            const { data: res } = await axios.post(`disaster/singleStationManage/assignStationCareful?stationId=${id}&isCareful=${flag}`)
            if (res.status === 'success') {
                if (flag) {
                    $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
                    $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')
                    this.$Message.success('关注成功')
                } else {
                    $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')
                    $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
                    this.$Message.success('取消关注成功')
                }
                this.openInfo(this.infoObject) //重新打开
                this.getConcernStations()
                this.changeTreeStar({
                    stationId: id,
                    isCareful: !isCareful,
                })
            } else {
                if (flag) {
                    this.$Message.success('关注失败')
                } else {
                    this.$Message.success('取消关注失败')
                }
            }

            // 老方法有bug
            // if ($('.custom-info .addConcern').hasClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')) {
            //     const { data: res } = await axios.post(`disaster/singleStationManage/assignStationCareful?stationId=${id}&isCareful=${flag}`)
            //     if (res.status === 'success') {
            //         // 操作dom发现出现问题
            //         // $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
            //         // $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')

            //         let time = setInterval(() => {
            //             if ($('.custom-info .addConcern').hasClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')) {
            //                 $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
            //                 $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')
            //             } else {
            //                 clearInterval(time)
            //                 this.getConcernStations()
            //                 this.$Message.success('取消关注成功')
            //                 this.changeTreeStar({
            //                     stationId: id,
            //                     isCareful: false
            //                 })
            //             }
            //         }, 100)
            //     } else {
            //         this.$Message.warning('取消关注失败')
            //     }
            // } else {
            //     const { data: res } = await axios.post(`disaster/singleStationManage/assignStationCareful?stationId=${id}&isCareful=${flag}`)
            //     if (res.status === 'success') {
            //         $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')
            //         $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
            //         if ($('.custom-info .addConcern').hasClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')) {
            //             $('.addConcern').removeClass(this.$store.state.screenType === 'bigScreen' ? 'concernfalse1' : 'concernfalse')
            //             $('.addConcern').addClass(this.$store.state.screenType === 'bigScreen' ? 'concerntrue1' : 'concerntrue')
            //         }
            //         this.getConcernStations()
            //         this.$Message.success('关注成功')
            //         this.changeTreeStar({
            //             stationId: id,
            //             isCareful: true
            //         })
            //     } else {
            //         this.$Message.warning('关注失败')
            //     }
            // }
        },
        // 获取信息弹窗内容
        getContent(obj, e) {
            this.infoObjectData = obj
            this.infoObject = e
            if (vm.ESflag) {
                changeNameArr = JSON.parse(JSON.stringify(changeNameArrES))
            }
            // 缙云县精瑞工模具公司工业物联网演示特殊化
            let alertLevel = null
            if (this.proAlertLevels === 4) {
                alertLevel = obj.status - 1
            } else {
                alertLevel = obj.status
            }
            let content =
                this.$store.state.SecName === 'gpgywlw'
                    ? `
                <div class="colorhead color${alertLevel}"></div>
                <div class="header">
                    <div class="warn warn${alertLevel}"></div>
                    <div class="monitoring">${
                        changeNameArr[obj.stationType] && changeNameArr[obj.stationType] === '专业监测点' ? '监测点' : changeNameArr[obj.stationType]
                    }</div>
                    <div onclick="starConcern()" class="addConcern concern${obj.isCareful}"></div>
                </div>
                <div class="body">
                    <div><span>站点名称：</span><span style="color:#666;">${obj.stationName}</span></div>
                    <div><span>影响（户/人）：</span><span style="color:#666;">${obj.influenceFamily ? obj.influenceFamily : 0}/${
                          obj.influencePeople ? obj.influencePeople : 0
                      }</span></div>
                    <div><span>威胁财产：</span><span style="color:#666;">${obj.menaceProperty ? obj.menaceProperty : '- -'}万元</span></div>
                </div>
                <div class="bottom">
                    <div class="people_info">
                        <div>
                            <span>负责人：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[0].contactName ? obj.contactDtoList[0].contactName : '- -'
                            }</span>
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[0].contactPhone ? obj.contactDtoList[0].contactPhone : '- -'
                        }</div>
                    </div>
                    <div class="line"></div>
                     <div class="people_info">
                        <div>
                            <span>巡查员：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[1].contactName ? obj.contactDtoList[1].contactName : '- -'
                            }</span>
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[1].contactPhone ? obj.contactDtoList[1].contactPhone : '- -'
                        }</div>
                    </div>
                </div>
                    `
                    : `
                <div class="colorhead color${alertLevel}"></div>
                <div class="header">
                    <div class="warn warn${alertLevel}"></div>
                    <div class="monitoring">${changeNameArr[obj.stationType] ? changeNameArr[obj.stationType] : '专业监测点'}${
                          this.$store.state.SecName === 'gpyhlhsd' ? '' : '_' + stationTypeArr[obj.disasterType]
                      }</div>
                    <div onclick="starConcern()" class="addConcern concern${obj.isCareful}"></div>
                </div>
                <div class="body">
                    <div><span>站点名称：</span><span style="color:#666;">${obj.stationName}</span></div>
                    <div><span>影响（户/人）：</span><span style="color:#666;">${obj.influenceFamily ? obj.influenceFamily : 0}/${
                          obj.influencePeople ? obj.influencePeople : 0
                      }</span></div>
                    <div><span>威胁财产：</span><span style="color:#666;">${obj.menaceProperty ? obj.menaceProperty : '- -'}万元</span></div>
                </div>
                <div class="bottom">
                    <div class="people_info">
                        <div>
                            <span>负责人：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[0].contactName ? obj.contactDtoList[0].contactName : '- -'
                            }</span>
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[0].contactPhone ? obj.contactDtoList[0].contactPhone : '- -'
                        }</div>
                    </div>
                    <div class="line"></div>
                     <div class="people_info">
                        <div>
                            <span>巡查员：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[1].contactName ? obj.contactDtoList[1].contactName : '- -'
                            }</span>
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[1].contactPhone ? obj.contactDtoList[1].contactPhone : '- -'
                        }</div>
                    </div>
                </div>
                    `
            let bigScreenContent = `
                <img class="headTag" src="${imgUrl}/dz6.0-BigSreen/HomePage/popup${alertLevel}.png" />
                <div class="colorhead color${alertLevel}"></div>
                <div class="header">
                    <div class="warn warn${alertLevel}"></div>
                    <div class="monitoring">${changeNameArr[obj.stationType] ? changeNameArr[obj.stationType] : '专业监测点'}_${
                stationTypeArr[obj.disasterType]
            }</div>
                    <div onclick="starConcern()" class="addConcern concern${obj.isCareful}1"></div>
                </div>
                <div class="body">
                    <div><span style="color:#D0E4EB">站点名称：</span><span style="color:#fff;">${obj.stationName}</span></div>
                    <div><span style="color:#D0E4EB">影响（户/人）：</span><span style="color:#fff;">${
                        obj.influenceFamily ? obj.influenceFamily : 0
                    }/${obj.influencePeople ? obj.influencePeople : 0}</span></div>
                    <div><span style="color:#D0E4EB">威胁财产：</span><span style="color:#fff;">${
                        obj.menaceProperty ? obj.menaceProperty : '- -'
                    }万元</span></div>
                </div>
                <div class="bottom">
                    <div class="people_info">
                        <div>
                            <span style="color:#D0E4EB">负责人：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[0].contactName ? obj.contactDtoList[0].contactName : '- -'
                            }</span>
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[0].contactPhone ? obj.contactDtoList[0].contactPhone : '- -'
                        }</div>
                    </div>
                    <div class="line" style="background-color: #5b7ea4"></div>
                     <div class="people_info">
                        <div>
                            <span style="color:#D0E4EB">巡查员：</span>
                            <span class="people_name">${
                                obj.contactDtoList && obj.contactDtoList[1].contactName ? obj.contactDtoList[1].contactName : '- -'
                            }</span>
                            <img src="${imgUrl}/dz6.0-BigSreen/HomePage/bs_icon.png" style="position: absolute;right: 15px" />
                        </div>
                        <div class="phone">${
                            obj.contactDtoList && obj.contactDtoList[1].contactPhone ? obj.contactDtoList[1].contactPhone : '- -'
                        }</div>
                    </div>
                </div>
                    `
            if (this.$store.state.SecName == 'gpxjkjyj') {
                bigScreenContent = `
                <img class="headTag" src="${imgUrl}/dz6.0-BigSreen/HomePage/popup${alertLevel}.png" />
                <div class="colorhead color${alertLevel}"></div>
                <div class="header">
                    <div class="warn warn${alertLevel}"></div>
                    <div class="monitoring">${changeNameArr[obj.stationType] ? changeNameArr[obj.stationType] : '专业监测点'}_${
                    stationTypeArr[obj.disasterType]
                }</div>
                    <div onclick="starConcern()" class="addConcern concern${obj.isCareful}1"></div>
                </div>
                <div class="body">
                    <div><span style="color:#D0E4EB">站点名称：</span><span style="color:#fff;">${obj.stationName}</span></div>
                    <div><span style="color:#D0E4EB">站点描述：</span><span style="color:#fff;">${obj.description}</span></div>
                </div>
                    `
            }
            // 晋能电业
            if (this.$store.state.SecName == TENANT_SXJNDY) {
                bigScreenContent = `
                <img class="headTag" src="${imgUrl}/dz6.0-BigSreen/HomePage/popup${alertLevel}.png" />
                <div class="colorhead color${alertLevel}"></div>
                <div class="header">
                    <div class="warn warn${alertLevel}"></div>
                    <div class="monitoring">${changeNameArr[obj.stationType] ? changeNameArr[obj.stationType] : '专业监测点'}_${
                    stationTypeArr[obj.disasterType]
                }</div>
                </div>
                <div class="body">
                    <div><span style="color:#D0E4EB">名称：</span><span style="color:#fff;">${obj.stationName}</span></div>
                    <div><span style="color:#D0E4EB">监测设备数：</span><span style="color:#fff;">${obj.nodeNum || 0}</span></div>
                    <div><span style="color:#D0E4EB">负责人：</span><span style="color:#fff;">${obj.responsiblePerson || ''}</span></div>
                    <div><span style="color:#D0E4EB">负责人电话：</span><span style="color:#fff;">${obj.responsiblePhone || ''}</span></div>
                </div>
                `
            }
            return this.screenType === 'smScreen' ? content : bigScreenContent
        },
        // 构建自定义信息窗体
        createInfoWindow(e, content, isMore) {
            let _this = this
            var info = document.createElement('div')
            info.className = this.screenType === 'smScreen' ? 'custom-info' : 'custom-info custom-info-big'
            info.innerHTML = content
            window.starConcern = function () {
                _this.starConcern(e, isMore)
            }
            return info
        },
        async openInfoMore(ex) {
            let _this = this
            let id = ex.extData.id
            const { data: res } = await axios.post(`disaster/singleStationManage/getStationInfo?stationId=${id}`)
            let datas = res.data
            let content = vm.getContent(datas)
            let infoWindow
            if (datas.status === 0) {
                infoWindow = new AMap.InfoWindow({
                    isCustom: true, // 使用自定义窗体
                    content: _this.createInfoWindow(id, content, true),
                    offset: new AMap.Pixel(0, -6),
                })
            } else {
                infoWindow = new AMap.InfoWindow({
                    isCustom: true, // 使用自定义窗体
                    content: _this.createInfoWindow(id, content, true),
                    offset: new AMap.Pixel(0, -17),
                })
            }
            infoWindow.open(map, ex.extData.position)
        },
        //  1打开站点信息窗体
        async openInfo(e) {
            let _this = this
            let allMarker = map.getAllOverlays('marker') // 获取所有的marker
            let allText = map.getAllOverlays('text')
            let obj = {}
            let id = e.target.getExtData().id
            const { data: res } = await axios.post(`disaster/singleStationManage/getStationInfo?stationId=${id}`)
            let data = res.data
            let content = vm.getContent(data, e)

            let infoWindow
            if (data.status === 0) {
                infoWindow = new AMap.InfoWindow({
                    isCustom: true, // 使用自定义窗体
                    content: _this.createInfoWindow(e, content),
                    offset: new AMap.Pixel(0, -6),
                })
            } else {
                infoWindow = new AMap.InfoWindow({
                    isCustom: true, // 使用自定义窗体
                    content: _this.createInfoWindow(e, content),
                    offset: new AMap.Pixel(0, -17),
                })
            }

            infoWindow.open(map, e.target.getPosition())
            // 请求站点信息接口
        },
        // 2关闭站点信息弹窗
        closeInfo(e) {
            map.clearInfoWindow()
        },
        // 3点击marker进入相应单站点页面
        clickInfo(e, isMore) {
            let id = 0
            if (isMore) {
                id = e.extData.id
            } else {
                id = e.target.getExtData().id
            }
            // 晋能电业点击地图点位跳转智慧巡检页面
            if([TENANT_SXJNDY].includes(this.$store.state.SecName) && this.screenType === 'bigScreen'){
                this.$router.push({
                    path: '/Home/LineDevice',
                    query: {
                        stationId: id,
                    }
                })
                return
            }
            this.lookStationId = id
            this.$store.commit('saveStationId', this.lookStationId)
            this.$emit('intoStation', { flag: true, lookStationId: this.lookStationId })
        },
        //  测面测距
        rangEv(type) {
            mouseTool.close()
            if (type === 0) {
                this.selectedCeju = true
                this.selectedCeFace = false
                // if(!mouseTool){
                mouseTool.rule({
                    startMarkerOptions: {
                        //可缺省
                        icon: new AMap.Icon({
                            size: new AMap.Size(19, 31), //图标大小
                            imageSize: new AMap.Size(19, 31),
                            image: 'https://webapi.amap.com/theme/v1.3/markers/b/start.png',
                        }),
                    },
                    endMarkerOptions: {
                        //可缺省
                        icon: new AMap.Icon({
                            size: new AMap.Size(19, 31), //图标大小
                            imageSize: new AMap.Size(19, 31),
                            image: 'https://webapi.amap.com/theme/v1.3/markers/b/end.png',
                        }),
                        offset: new AMap.Pixel(-9, -31),
                    },
                    midMarkerOptions: {
                        //可缺省
                        icon: new AMap.Icon({
                            size: new AMap.Size(19, 31), //图标大小
                            imageSize: new AMap.Size(19, 31),
                            image: 'https://webapi.amap.com/theme/v1.3/markers/b/mid.png',
                        }),
                        offset: new AMap.Pixel(-9, -31),
                    },
                    lineOptions: {
                        //可缺省
                        strokeStyle: 'dashed',
                        strokeColor: '#fc1313',
                        strokeOpacity: 1,
                        strokeWeight: 2,
                    },

                    //同 RangingTool 的 自定义 设置，缺省为默认样式
                })
            } else if (type === 1) {
                this.selectedCeju = false
                this.selectedCeFace = true
                MeasureAreaTool(map)
                mouseArea.measureArea()
            } else {
                this.selectedCeFace = false
                this.selectedCeFace = false
            }
        },
    },
}

// -------------function
// 测量距离相关的
let mouseTool
let mouseArea
let BJMath = {
    //四舍五入保留2位小数（若第二位小数为0，则保留一位小数）
    keepTwoDecimal: function (num) {
        let result = parseFloat(num)
        if (isNaN(result)) {
            alert('传递参数错误，请检查！')
            return false
        }
        result = Math.round(num * 100) / 100
        return result
    },
}

function MeasureAreaTool(map) {
    let obj = {}
    obj.map = map
    obj.areaOptions = {
        polygonOptions: {
            strokeStyle: 'dashed',
            strokeColor: '#fc1313',
            fillColor: '#fc1313',
            fillOpacity: 0.3,
            zIndex: 120,
        },
        textOptions: {
            offset: new AMap.Pixel(50, 15),
            zIndex: 120,
        },
        markerOptions: {
            icon:
                vm.$store.state.screenType === 'smScreen'
                    ? imgUrl + '/cloud-src-assets-image-disasterHome/delete.png'
                    : imgUrl + '/cloud-src-assets-image-disasterHome/deleteBig.png',
            zIndex: 120,
            title: '',
            offset: new AMap.Pixel(10, 28),
        },
    }
    obj.mouseTool = new AMap.MouseTool(obj.map)
    obj.mouseTool.measureAreaTool = obj
    obj.mouseTool.on('draw', function (e) {
        this.close(true) //关闭，并清除覆盖物
        let polygonPath = e.obj.getPath()
        if (polygonPath != undefined && polygonPath.length > 0) {
            let area = AMap.GeometryUtil.ringArea(polygonPath)
            area = BJMath.keepTwoDecimal(area / 1000000)
            let tip = area + (vm.$store.state.lang === 'zh-CN' ? '平方公里' : 'km')
            let polygon = new AMap.Polygon(this.measureAreaTool.areaOptions.polygonOptions)
            polygon.setPath(polygonPath)
            polygon.setMap(this.measureAreaTool.map)
            let point = polygonPath[0]
            //添加关闭按钮
            let markerOne = new AMap.Marker(this.measureAreaTool.areaOptions.markerOptions)
            markerOne.setPosition(point)
            markerOne.setMap(this.measureAreaTool.map)
            //添加文字标注
            let textObj = new AMap.Text(this.measureAreaTool.areaOptions.textOptions)
            textObj.setText(tip)
            textObj.setPosition(point)
            textObj.setStyle({ 'font-size': '12px' })
            textObj.setMap(this.measureAreaTool.map)
            markerOne.polygon = polygon
            markerOne.textObj = textObj
            markerOne.on('click', function (e) {
                let p = e.target.polygon
                let t = e.target.textObj
                markerOne.getMap().remove([p, t, e.target])
            })
        }
    })

    obj.measureArea = function () {
        this.mouseTool.measureArea(this.areaOptions.polygonOptions)
    }

    return obj
}
</script>

<style scoped lang="less">
@imgUrl: 'https://web-static-pub.oss-cn-beijing.aliyuncs.com';
.h-mainContain {
    // background-color: #eee;
    position: relative;
    height: 100%;
    #housemap {
        position: absolute;
        width: 100%;
        height: 100%;
    }
    .isBig {
        background: url('@{imgUrl}/dz6.0-BigSreen/HomePage/qzdp2.png') no-repeat center !important;
        // background: url('@{imgUrl}/trafficAll/bj.png') no-repeat center !important;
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
        right: 370px;
        z-index: 1;
        p {
            display: inline-block;
            position: relative;
            cursor: pointer;
            span {
                position: absolute;
                right: 0;
                bottom: 6px;
                padding: 3px 4px 0;
                color: #ffffff;
            }
            img {
                border: 2px solid #ffffff;
            }
            .blueBorder {
                border-color: #45aefd;
            }
        }
    }
    .changeMapType1 {
        right: 20px;
    }
    .changeMapType2 {
        right: 5px !important;
    }
}

.toolList {
    position: absolute;
    padding: 20px 0;
    right: 380px;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    // height: 230px;
    // min-height: 180px;
    border-radius: 20px;
    background-color: rgba(37, 48, 76, 0.7);
    z-index: 1;
    ul {
        li {
            // flex: 1;
            margin-top: 16px;
        }
        .tool0 {
            width: 32px;
            height: 32px;
            background-repeat: no-repeat;
            background-size: 100% 100%;
            position: relative;
            z-index: 8;
        }
        .tool1 {
            background-image: url('@{imgUrl}/dz6.0/homepage/set.png');
        }
        .tool5,
        .tool1:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1149-2.png');
        }
        .tool2 {
            background-image: url('@{imgUrl}/dz6.0/homepage/shandian.png');
        }
        .tool6,
        .tool2:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1150-2.png');
        }
        .tool3 {
            background-image: url('@{imgUrl}/dz6.0/homepage/rain.png');
        }
        .tool7,
        .tool3:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1151-2.png');
        }
        .tool4 {
            background-image: url('@{imgUrl}/dz6.0/homepage/wind.png');
        }
        .tool8,
        .tool4:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1152-2.png');
        }
    }

    .tools {
        position: absolute;
        pointer-events: none;
        right: -3px;
        width: 212px;
        height: 36px;
        border-radius: 20px;
        background-color: rgba(255, 255, 255, 0.6);
        border: 1px solid rgba(255, 255, 255, 0.4);
        display: flex;
        align-items: center;
        padding-left: 18px;
        z-index: 2;
        span {
            margin-right: 5px;
        }
        div {
            cursor: pointer;
            display: flex;
            align-items: center;
        }
        .cl {
            margin: 0 10px;
            color: #02b5ff;
            font-size: 18px !important;
            height: 18px;
            line-height: 18px;
        }
        .icons {
            width: 24px;
            height: 24px;
            background-repeat: no-repeat;
            background-size: 100% 100%;
        }
        .iconDis {
            background-image: url('@{imgUrl}/dz6.0/homepage/dis.png');
            margin-right: 8px;
        }
        .iconArea {
            background-image: url('@{imgUrl}/dz6.0/homepage/area.png');
            margin-right: 8px;
        }
        .iconDisaster {
            background-image: url('@{imgUrl}/dz6.0/homepage/dzfx.png');
            margin-right: 8px;
        }
        .iconRain {
            background-image: url('@{imgUrl}/dz6.0/homepage/jiangyu.png');
            margin-right: 6px;
        }
        .iconTaifeng {
            background-image: url('@{imgUrl}/dz6.0/homepage/taifeng.png');
            margin-right: 6px;
        }
        .Ceju {
            font-size: 14px;
            color: #333333;
            margin-right: 4px;
            height: 14px;
            line-height: 14px;
        }
        .Ceface {
            font-size: 14px;
            color: #333333;
            margin-right: 2px;
            height: 14px;
            line-height: 14px;
        }
        .dzfx {
            font-size: 14px;
            color: #333333;
            height: 14px;
            line-height: 14px;
        }
        .jiangyu {
            font-size: 14px;
            color: #333333;
            letter-spacing: 4px;
            height: 14px;
            line-height: 14px;
        }
        .tfgj {
            font-size: 14px;
            color: #333333;
            height: 14px;
            line-height: 14px;
        }
    }
    .tools2 {
        width: 152px;
        // top: 115px;
        padding-left: 16px;
    }
    .tools3 {
        width: 152px;
        // top: 162px;
        padding-left: 16px;
    }
}

.toolList1 {
    right: 20px;
}

.lineInfo {
    position: absolute;
    left: 420px;
    bottom: 10px;
    padding: 10px 15px;
    width: 141px;
    height: 173px;
    color: #fff;
    /*  color: #505050;*/
    border-radius: 5px;
    /* background: rgba(255, 255, 255, 0.5);*/
    .weather-tit {
        margin-bottom: 7px;
        font-size: 15px;
    }

    .weather-line1 {
        margin-bottom: 7px;
    }

    .weather-right {
        display: inline-block;
        height: 93px;
        vertical-align: top;
    }

    .weather-bottom {
        margin-bottom: 10px;
    }

    .weather-x {
        display: inline-block;
        width: 11px;
        height: 11px;
        background: url('@{imgUrl}/cloud-src-assets-image-disasterHome/weather-x.png') center/cover no-repeat;
    }

    .weather-bg {
        display: inline-block;
        width: 11px;
        height: 93px;
        background: url('@{imgUrl}/cloud-src-assets-image-disasterHome/weather-bg.png') center/cover no-repeat;
    }

    .weather-text {
        margin-left: 12px;
        font-size: 13px;
    }
}
.lineInfo1 {
    right: 20px;
}
.lineInfo2 {
    left: 0px;
}
.fade-enter-active {
    animation: bounce-in 0.9s linear;
}
.fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
    animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
    0% {
        transform: translateX(212px);
        opacity: 0;
    }
    50% {
        transform: translateX(150px);
        opacity: 0.4;
    }
    100% {
        transform: translateX(0);
        opacity: 1;
    }
}
.active {
    color: #4693fe !important;
}
// 台风信息窗体
/deep/ .taifeng {
    position: relative;
    z-index: 10;
    padding: 15px;
    // width: 200px;
    // height: 160px;
    color: #333;
    opacity: 0.9;
    background-color: #eee;
}
/deep/ .taifengBig {
    position: relative;
    z-index: 10;
    padding: 15px;
    // width: 200px;
    // height: 160px;
    color: #ffffff;
    // opacity: 0.9;
    background-color: rgba(20, 56, 100, 0.95);
    border: 1px solid #01b6ff;
}
/deep/.taifeng::after {
    content: '';
    width: 0;
    height: 0;
    display: inline-block;
    position: absolute;
    // background-color: #eee;
    border-width: 20px;
    border-style: solid;
    border-color: #eee transparent transparent transparent;
    bottom: -40px;
    left: 50%;
    transform: translateX(-50%);
}
/deep/.taifengBig::after {
    content: '';
    width: 0;
    height: 0;
    display: inline-block;
    position: absolute;
    // background-color: #eee;
    border-width: 20px;
    border-style: solid;
    border-color: rgba(20, 56, 100, 0.95) transparent transparent transparent;
    bottom: -39px;
    left: 50%;
    transform: translateX(-50%);
}
// 窗口
/deep/.custom-info {
    // border: 1px solid transparent;
    border-radius: 5px;
    width: 358px;
    height: 222px;
    position: relative;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    margin-bottom: 10px;
    color: #333;
    background: #fff;
}
/deep/.custom-info::before {
    content: '';
    position: absolute;
    bottom: -18px;
    left: 50%;
    /* Center the tip horizontally. */
    transform: translate(-50%, 0);
    /* The tip is a https://css-tricks.com/snippets/css/css-triangle/ */
    width: 0;
    height: 0;
    /* The tip is 18px high, and 15px wide. */
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-top: /* TIP_HEIGHT= */ 18px solid #fff;
}
/deep/.custom-info {
    .colorhead {
        border-radius: 5px 5px 0 0;
        height: 8px;
        background-color: #5faef7;
    }
    .color1 {
        background-color: #deda60;
    }
    .color2 {
        background-color: #fbad4b;
    }
    .color3 {
        background-color: #fe706f;
    }
    .header {
        margin: 18px 0 17px;
        display: flex;
        align-items: center;
        font-size: 19px;
        .warn {
            margin-left: 20px;
            margin-right: 14px;
            vertical-align: bottom;
            width: 19px;
            height: 19px;
            background-image: url('@{imgUrl}/weifang/yujing-blue.png');
            background-repeat: no-repeat;
            background-size: 100% 100%;
        }
        .warn1 {
            background-image: url('@{imgUrl}/weifang/yujing-yellow.png');
        }
        .warn2 {
            background-image: url('@{imgUrl}/weifang/yujing-orange.png');
        }
        .warn3 {
            background-image: url('@{imgUrl}/weifang/yujing-red.png');
        }
        .monitoring {
            flex-basis: 260px;
        }
        .concernfalse {
            background-image: url('@{imgUrl}/trafficAll/followIcon1.png');
        }
        .concerntrue {
            background-image: url('@{imgUrl}/trafficAll/followIcon2.png');
        }
        .concernfalse1 {
            background-image: url('@{imgUrl}/trafficAll/followIcon3.png');
        }
        .concerntrue1 {
            background-image: url('@{imgUrl}/trafficAll/followIcon4.png');
        }
        .addConcern {
            vertical-align: bottom;
            cursor: pointer;
            width: 20px;
            height: 20px;
            background-repeat: no-repeat;
            background-size: 100% 100%;
        }
    }
    .body {
        display: flex;
        flex-direction: column;
        margin-left: 53px;
        font-size: 14px;
        > div {
            margin-bottom: 2px;
        }
    }
    .bottom {
        margin-top: 18px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        margin-left: 53px;
        font-size: 14px;
        width: 300px;
        .line {
            width: 2px;
            height: 35px;
            background: #ececec;
        }
        .people_info {
            // width: 118px;
            .people_name {
                color: #666;
                margin-right: 20px;
            }
            .phone {
                color: #666;
            }
            &:nth-child(2) {
                // margin-left: 30px;
            }
        }
    }
}
// 地灾6.0大屏UI
.toolListBig {
    right: 402px;
    width: 36px;
    border-radius: 10px;
    // background: #02203F;
    background-color: rgba(2, 32, 63, 0.8);
    z-index: 99;
    .expandWrap {
        position: absolute;
        top: -48px;
        right: 0;
        width: 36px;
        height: 36px;
        margin-bottom: 12px;
        border-radius: 10px;
        background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/packup.png');
        background-repeat: no-repeat;
        background-size: 100% 100%;
        z-index: 999;
        cursor: pointer;
    }
    ul {
        .tool0 {
            width: 36px;
            height: 36px;
        }
        .tool1 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/toolbox.png');
        }
        .tool5 {
            background-image: url('@{imgUrl}/dz6.0/homepage/1149-3.png');
        }
        .tool1:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1149-2.png');
        }
        .tool2 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/disaster1.png');
        }
        .tool6 {
            background-image: url('@{imgUrl}/dz6.0/homepage/1150-3.png');
        }
        .tool2:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1150-2.png');
        }
        .tool3 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/rain1.png');
        }
        .tool7 {
            background-image: url('@{imgUrl}/dz6.0/homepage/1151-3.png');
        }
        .tool3:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1151-2.png');
        }
        .tool4 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/taifeng1.png');
        }
        .tool8 {
            background-image: url('@{imgUrl}/dz6.0/homepage/1152-3.png');
        }
        .tool4:hover {
            background-image: url('@{imgUrl}/dz6.0/homepage/1152-2.png');
        }
    }
    .tools {
        right: 0;
        border: 1px solid #01b6ff;
        background-color: #062549;
        /*background-color: rgba(2, 32, 63, 0.8);*/
        color: #fff;
        .Ceju,
        .Ceface,
        .dzfx,
        .jiangyu,
        .tfgj {
            font-size: 14px;
            color: #fff;
        }
        .iconDis {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/ceju.png');
            margin-right: 8px;
        }
        .iconArea {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/cemian.png');
            margin-right: 8px;
        }
        .iconDisaster {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/disaster2.png');
            margin-right: 8px;
        }
        .iconRain {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/rain2.png');
            margin-right: 6px;
        }
        .iconTaifeng {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/toolList/taifeng2.png');
            margin-right: 6px;
        }
    }
}
.bigScreenRightFix {
    right: 402px !important;
    z-index: 99;
}
/deep/ .custom-info-big {
    position: relative;
    border-radius: 0;
    background-color: #20426c;
    color: #fff;
    height: auto;
    padding-bottom: 20px;
    border: 1px solid #069af8;
    .headTag {
        position: absolute;
        top: -11px;
        left: 0;
        width: 153px;
        height: 7px;
    }
    .colorhead {
        border-radius: 0;
        height: 13px;
        background-color: #069af8;
    }
    .color1 {
        background-color: #fce97e;
    }
    .color2 {
        background-color: #ffa200;
    }
    .color3 {
        background-color: #f93342;
    }
    .header {
        .warn {
            margin-left: 17px;
            margin-right: 14px;
            vertical-align: bottom;
            width: 19px;
            height: 19px;
            background-image: url('@{imgUrl}/dz6.0-BigSreen/HomePage/bellBlue.png');
            background-repeat: no-repeat;
            background-size: 100% 100%;
        }
        .warn1 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/HomePage/bellYellow.png');
        }
        .warn2 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/HomePage/bellOrage.png');
        }
        .warn3 {
            background-image: url('@{imgUrl}/dz6.0-BigSreen/HomePage/bellRed.png');
        }
        .monitoring {
            font-size: 16px;
        }
    }
    .body {
        margin-left: 49px;
        margin-right: 10px;
    }
    .bottom {
        justify-content: flex-start;
        margin-left: 49px;
        .people_info {
            &:first-child {
                padding-right: 25px;
            }
            &:last-child {
                padding-left: 25px;
            }
            .people_name {
                margin-right: 0;
                color: #fff;
            }
            .phone {
                color: #fff;
            }
        }
    }
}
/deep/.custom-info-big.custom-info::before {
    content: '';
    position: absolute;
    bottom: -18px;
    left: 50%;
    /* Center the tip horizontally. */
    transform: translate(-50%, 0);
    /* The tip is a https://css-tricks.com/snippets/css/css-triangle/ */
    width: 0;
    height: 0;
    /* The tip is 18px high, and 15px wide. */
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-top: /* TIP_HEIGHT= */ 18px solid #20426c;
}
</style>
