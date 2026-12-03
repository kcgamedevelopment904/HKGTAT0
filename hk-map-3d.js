import * as THREE from 'three';
import { HK_ISLAND_DATA, HK_ISLAND_ROAD_SEGMENTS, sampleTerrain } from './hk-island-compiled.js';

// ============================================================================
// 1. 香港島地標座標資料庫（中環半山莊園及港島公共運輸交匯處）
//    座標系：+X = 東, +Y = 海拔高度 (m), -Z = 北 (維多利亞港方向) / +Z = 南
// ============================================================================
export const HK_LANDMARKS = {
  // FLYLE 的新家：中環半山頂級莊園 (干德道／羅便臣道半山高地，海拔 80.25m)
  mid_levels: {
    id: 'mid_levels',
    name: '中環半山頂級莊園（FLYLE 府邸）',
    enName: 'Mid-Levels Luxury Estate',
    district: '中西區（半山）',
    routes: ['私人府邸', '12', '12M', '13'],
    pos: new THREE.Vector3(-4380.0, 80.25, 885.0),
    color: 0xffd54f
  },
  central_gov: {
    id: 'central_gov',
    name: '中環政府總部（開明特首）',
    enName: 'Central Government Complex',
    district: '中西區（金鐘／中環）',
    routes: ['特首辦', '2X', '8', '8P'],
    pos: new THREE.Vector3(-4580.0, 0.5, -260.0),
    color: 0x00e5ff
  },
  wanchai_north: {
    id: 'wanchai_north',
    name: '灣仔北公共運輸交匯處 (A站台)',
    enName: 'Wan Chai North Temporary PTI',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-4370.7, 0.35, -272.8),
    color: 0x38bdf8
  },
  wanchai_north_b: {
    id: 'wanchai_north_b',
    name: '灣仔北公共運輸交匯處 (B站台)',
    enName: 'Wan Chai North PTI (Bay B)',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-4360.8, 0.5, -256.8),
    color: 0x0ea5e9
  },
  causeway_bay: {
    id: 'causeway_bay',
    name: '銅鑼灣（摩頓台）巴士總站',
    enName: 'Causeway Bay (Moreton Terrace)',
    district: '灣仔區',
    routes: ['96', '592', '592S'],
    pos: new THREE.Vector3(-3464.4, 0.35, 72.3),
    color: 0xff006e
  },
  tin_hau: {
    id: 'tin_hau',
    name: '天后站公共運輸交匯處',
    enName: 'Tin Hau Station PTI',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-2994.5, 0.35, -259.7),
    color: 0xff9100
  },
  north_point: {
    id: 'north_point',
    name: '北角碼頭公共運輸交匯處',
    enName: 'North Point Ferry Pier PTI',
    district: '東區',
    routes: ['82', '85'],
    pos: new THREE.Vector3(-1727.8, 0.35, -1348.6),
    color: 0x00f5d4
  },
  sai_wan_ho: {
    id: 'sai_wan_ho',
    name: '西灣河（嘉亨灣）公共運輸總站',
    enName: 'Sai Wan Ho (Grand Promenade)',
    district: '東區',
    routes: ['2X', '82', '85'],
    pos: new THREE.Vector3(456.8, 0.35, -467.8),
    color: 0xfde047
  },
  shau_kei_wan: {
    id: 'shau_kei_wan',
    name: '筲箕灣巴士總站',
    enName: 'Shau Kei Wan Bus Terminus',
    district: '東區',
    routes: ['2X', '82', '85'],
    pos: new THREE.Vector3(832.7, 0.35, 275.1),
    color: 0xfbbf24
  },
  heng_fa_chuen: {
    id: 'heng_fa_chuen',
    name: '杏花邨公共運輸交匯處',
    enName: 'Heng Fa Chuen PTI',
    district: '東區',
    routes: ['8', '85'],
    pos: new THREE.Vector3(2118.4, 0.35, 493.5),
    color: 0x34d399
  },
  chai_wan_stn: {
    id: 'chai_wan_stn',
    name: '柴灣站公共運輸交匯處',
    enName: 'Chai Wan Station PTI',
    district: '東區',
    routes: ['8P', '82', '82M', '85'],
    pos: new THREE.Vector3(1768.0, 0.35, 1811.4),
    color: 0x60a5fa
  },
  chai_wan_east: {
    id: 'chai_wan_east',
    name: '柴灣（東）巴士總站',
    enName: 'Chai Wan (East) Bus Terminus',
    district: '東區',
    routes: ['8P', '82', '85'],
    pos: new THREE.Vector3(2471.8, 0.5, 1694.4),
    color: 0x818cf8
  },
  siu_sai_wan_est: {
    id: 'siu_sai_wan_est',
    name: '小西灣邨巴士總站',
    enName: 'Siu Sai Wan Estate Bus Terminus',
    district: '東區',
    routes: ['8P', '82', '82M', '82X', '85'],
    pos: new THREE.Vector3(3009.9, 0.5, 2049.0),
    color: 0xa78bfa
  },
  siu_sai_wan: {
    id: 'siu_sai_wan',
    name: '小西灣（藍灣半島）公共運輸交匯處',
    enName: 'Siu Sai Wan (Island Resort) PTI',
    district: '東區',
    routes: ['8P', '82', '82M', '82X', '85'],
    pos: new THREE.Vector3(3250.5, 0.35, 1725.1),
    color: 0xf472b6
  },
  wong_chuk_hang: {
    id: 'wong_chuk_hang',
    name: '黃竹坑車廠',
    enName: 'Wong Chuk Hang Depot',
    district: '南區',
    routes: ['96', '592', '592S'],
    pos: new THREE.Vector3(-5999.0, 0.35, 4041.4),
    color: 0xfb923c
  },
  shum_wan: {
    id: 'shum_wan',
    name: '深灣巴士總站',
    enName: 'Shum Wan Bus Terminus',
    district: '南區',
    routes: ['48', '71', '72A'],
    pos: new THREE.Vector3(-5742.4, 0.35, 4567.4),
    color: 0x2dd4bf
  },
  aberdeen: {
    id: 'aberdeen',
    name: '香港仔巴士總站',
    enName: 'Aberdeen Bus Terminus',
    district: '南區',
    routes: ['48', '70', '98'],
    pos: new THREE.Vector3(-6811.0, 0.35, 4022.4),
    color: 0xfacc15
  },
  ap_lei_chau_est: {
    id: 'ap_lei_chau_est',
    name: '鴨脷洲邨巴士總站',
    enName: 'Ap Lei Chau Estate Bus Terminus',
    district: '南區',
    routes: ['90', '95', '592'],
    pos: new THREE.Vector3(-7066.1, 0.35, 4384.1),
    color: 0x4ade80
  },
  lei_tung: {
    id: 'lei_tung',
    name: '利東邨巴士總站（半山高地）',
    enName: 'Lei Tung Estate Bus Terminus',
    district: '南區',
    routes: ['96', '97', '98'],
    pos: new THREE.Vector3(-6616.1, 0.35, 4727.9),
    color: 0x76ff03
  },
  south_horizons: {
    id: 'south_horizons',
    name: '海怡半島公共運輸交匯處',
    enName: 'South Horizons PTI',
    district: '南區',
    routes: ['592', '592S', '90B'],
    pos: new THREE.Vector3(-7213.4, 0.35, 4575.5),
    color: 0xffd54f
  },

  hkcec: { id: 'hkcec', name: '灣仔／中環廣場 & 會展中心（HKCEC）', enName: 'Hong Kong Convention and Exhibition Centre', district: '灣仔區', routes: ['2X','8','8P'], pos: new THREE.Vector3(-4784.2, 0.35, 51.1), color: 0x38bdf8 },
  taikoo_place: { id: 'taikoo_place', name: '鰂魚涌太古坊（港島東中心）', enName: 'Taikoo Place / One Island East', district: '東區', routes: ['82','85'], pos: new THREE.Vector3(-723.6, 0.35, -580.0), color: 0x00e5ff },
  aberdeen_tunnel_south: { id: 'aberdeen_tunnel_south', name: '香港仔隧道（南區出口收費廣場）', enName: 'Aberdeen Tunnel South Portal', district: '南區', routes: ['96','592'], pos: new THREE.Vector3(-4209.1, 0.45, 3402.7), color: 0xff9100 },
};

// 兼容別名
HK_LANDMARKS.home = HK_LANDMARKS.mid_levels;
HK_LANDMARKS.saikung = HK_LANDMARKS.mid_levels;
HK_LANDMARKS.mountain = HK_LANDMARKS.lei_tung;
HK_LANDMARKS.kaitak = HK_LANDMARKS.causeway_bay;
HK_LANDMARKS.central = HK_LANDMARKS.central_gov;

// 將總站地標的 Y 軸貼合已轉換的 OMSI 地形高程；莊園保留指定 80.25m 平台。
for (const landmark of Object.values(HK_LANDMARKS)) {
  if (landmark.id === 'mid_levels') continue;
  const terrain = sampleTerrain(landmark.pos.x, landmark.pos.z);
  if (terrain.land) landmark.pos.y = terrain.height + 0.35;
}

// ============================================================================
// 2. 程序化高畫質貼圖工廠
// ============================================================================
function createBuildingTexture(style = 'office', seed = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  let rng = seed * 9301 + 49297;
  const rand = () => {
    rng = (rng * 1664525 + 1013904223) % 4294967296;
    return rng / 4294967296;
  };

  if (style === 'glass') {
    const grad = ctx.createLinearGradient(0, 0, 256, 512);
    grad.addColorStop(0, '#0f2942');
    grad.addColorStop(0.5, '#1b4965');
    grad.addColorStop(1, '#0b1d30');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    const cols = 8, rows = 24;
    const cw = 256 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      const floorLit = rand() > 0.35;
      for (let c = 0; c < cols; c++) {
        const lit = floorLit && rand() > 0.25;
        ctx.fillStyle = lit
          ? (rand() > 0.3 ? 'rgba(255, 240, 190, 0.85)' : 'rgba(140, 230, 255, 0.85)')
          : 'rgba(12, 32, 54, 0.9)';
        ctx.fillRect(c * cw + 3, r * rh + 3, cw - 6, rh - 5);
      }
    }
    ctx.strokeStyle = 'rgba(160, 210, 240, 0.28)';
    ctx.lineWidth = 2;
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, 512); ctx.stroke();
    }
  } else {
    const baseColors = ['#3d405b', '#4a4e69', '#5c5470', '#354f52', '#495057', '#6c584c'];
    ctx.fillStyle = baseColors[seed % baseColors.length];
    ctx.fillRect(0, 0, 256, 512);

    const cols = 6, rows = 18;
    const cw = 256 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = rand();
        ctx.fillStyle = v > 0.58 ? (v > 0.82 ? '#ffe8a3' : '#a8dadc') : '#1d222b';
        ctx.fillRect(c * cw + 5, r * rh + 5, cw - 10, rh - 9);
        ctx.strokeStyle = '#22262e';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(c * cw + 5, r * rh + 5, cw - 10, rh - 9);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNeonSignTexture(text, bgColor, glowColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 96);

  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 246, 86);

  ctx.font = '900 32px "PingFang TC", "Microsoft JhengHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, 128, 50);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHelipadTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1e2430';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#ffd54f';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 130px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// 3. OMSI 原始道路網格與遊戲導引路徑
// ============================================================================
// 幹線 0：中環半山頂級莊園 (80.25m) -> 干德道／羅便臣道／花園道盤山路 -> 灣仔北／中環海濱 (0.5m)
const MID_LEVELS_WAYPOINTS = [
  new THREE.Vector3(-4380.0, 80.1, 885.0),   // 中環半山頂級莊園迴車處 (海拔 80.25m)
  new THREE.Vector3(-4380.0, 80.1, 88.0),   // 莊園大門牌樓出口 (干德道半山段)
  new THREE.Vector3(-4860.0, 46.0, 460.0),   // 羅便臣道／己連拿利髮夾彎
  new THREE.Vector3(-4560.0, 32.0, 310.0),   // 花園道／堅尼地道半山腰下坡
  new THREE.Vector3(-4240.0, 18.0, 140.0),   // 紅棉路／金鐘天橋段
  new THREE.Vector3(-4394.2,  0.5, -244.3)   // 匯入灣仔北／中環海濱走廊 (0.5m)
];

// 幹線 A：港島北岸海濱走廊 (中環政總 -> 灣仔北 -> 銅鑼灣 -> 天后 -> 北角 -> 西灣河 -> 筲箕灣 -> 杏花邨 -> 柴灣 -> 小西灣藍灣半島)
const NORTH_SHORE_WAYPOINTS = [
  new THREE.Vector3(-4580.0, 0.5, -260.0),  // 中環政府總部
  new THREE.Vector3(-4394.2, 0.5, -244.3),  // 灣仔北公共運輸交匯處
  new THREE.Vector3(-3750.0, 0.5, -180.0),  // 告士打道／維園海濱
  new THREE.Vector3(-3055.0, 0.5, 194.6),   // 銅鑼灣（摩頓台）
  new THREE.Vector3(-2930.5, 0.5, -247.7),  // 天后站 PTI
  new THREE.Vector3(-2420.0, 6.5, -820.0),  // 東區走廊（砲台山高架段）
  new THREE.Vector3(-1834.9, 0.5, -1392.1), // 北角碼頭 PTI
  new THREE.Vector3(-920.0, 8.5, -1120.0),  // 東區走廊（鰂魚涌／太古高架段）
  new THREE.Vector3(443.4, 0.5, -421.8),    // 西灣河（嘉亨灣）
  new THREE.Vector3(802.5, 0.5, 367.5),     // 筲箕灣巴士總站
  new THREE.Vector3(1480.0, 4.0, 520.0),    // 盛泰道走廊
  new THREE.Vector3(2162.5, 0.5, 711.0),    // 杏花邨 PTI
  new THREE.Vector3(1752.4, 0.5, 1786.2),   // 柴灣站 PTI
  new THREE.Vector3(2471.8, 0.5, 1694.4),   // 柴灣（東）巴士總站
  new THREE.Vector3(3009.9, 0.5, 2049.0),   // 小西灣邨
  new THREE.Vector3(3109.6, 0.5, 1666.0)    // 小西灣（藍灣半島）
];

// 幹線 B：銅鑼灣 -> 香港仔隧道 -> 黃竹坑 -> 深灣 -> 香港仔 -> 鴨脷洲大橋 -> 利東邨(+50m) -> 海怡半島(+7m)
const SOUTH_ISLAND_WAYPOINTS = [
  new THREE.Vector3(-3055.0, 0.5, 194.6),   // 銅鑼灣（摩頓台）
  new THREE.Vector3(-3320.0, 12.0, 1150.0), // 黃泥涌峽天橋南行
  new THREE.Vector3(-4050.0, 18.0, 2550.0), // 香港仔隧道貫穿山體段
  new THREE.Vector3(-4758.1, 0.5, 3869.3),  // 黃竹坑車廠
  new THREE.Vector3(-5742.4, 0.5, 4567.4),  // 深灣巴士總站
  new THREE.Vector3(-6250.0, 2.0, 4120.0),  // 黃竹坑道西段
  new THREE.Vector3(-6688.9, 0.5, 4079.4),  // 香港仔巴士總站
  new THREE.Vector3(-6860.0, 12.5, 4240.0), // 鴨脷洲大橋跨海段
  new THREE.Vector3(-7136.1, 15.2, 4401.3), // 鴨脷洲邨 (+15m)
  new THREE.Vector3(-6551.0, 50.2, 4791.4), // 利東邨半山總站 (+50m 真實高程)
  new THREE.Vector3(-7256.4, 7.2, 4571.7)   // 海怡半島 PTI (+7m)
];

const midLevelsCurve = new THREE.CatmullRomCurve3(MID_LEVELS_WAYPOINTS, false, 'catmullrom', 0.3);
const northShoreCurve = new THREE.CatmullRomCurve3(NORTH_SHORE_WAYPOINTS, false, 'catmullrom', 0.3);
const southIslandCurve = new THREE.CatmullRomCurve3(SOUTH_ISLAND_WAYPOINTS, false, 'catmullrom', 0.3);

export const SAMPLED_MIDLEVELS_ROAD = midLevelsCurve.getSpacedPoints(260);
export const SAMPLED_NORTH_ROAD = northShoreCurve.getSpacedPoints(800);
export const SAMPLED_SOUTH_ROAD = southIslandCurve.getSpacedPoints(700);
export const SAMPLED_ROAD_POINTS = [...SAMPLED_MIDLEVELS_ROAD, ...SAMPLED_NORTH_ROAD, ...SAMPLED_SOUTH_ROAD];

// ============================================================================
// 4. 香港島 3D 城市與天氣引擎 (HKMapEngine)
// ============================================================================
export class HKMapEngine {
  constructor(scene, camera, renderer) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;

    this.colliders = [];
    this.spatialGrid = new Map();
    this.gridCellSize = 60;

    this.trafficCars = [];
    this.neonMaterials = [];
    this.weatherMode = 'sunset';
    this.lightningTimer = 0;
    this.rainSystem = null;

    this.officeTex1 = createBuildingTexture('glass', 11);
    this.officeTex2 = createBuildingTexture('glass', 27);
    this.resTex1 = createBuildingTexture('res', 3);
    this.resTex2 = createBuildingTexture('res', 8);
    this.resTex3 = createBuildingTexture('res', 19);

    this.buildingMaterials = [
      new THREE.MeshStandardMaterial({ map: this.officeTex1, roughness: 0.22, metalness: 0.65, emissive: 0xffffff, emissiveMap: this.officeTex1, emissiveIntensity: 0.35 }),
      new THREE.MeshStandardMaterial({ map: this.officeTex2, roughness: 0.25, metalness: 0.6, emissive: 0xffffff, emissiveMap: this.officeTex2, emissiveIntensity: 0.35 }),
      new THREE.MeshStandardMaterial({ map: this.resTex1, roughness: 0.65, metalness: 0.15, emissive: 0xffffff, emissiveMap: this.resTex1, emissiveIntensity: 0.28 }),
      new THREE.MeshStandardMaterial({ map: this.resTex2, roughness: 0.65, metalness: 0.15, emissive: 0xffffff, emissiveMap: this.resTex2, emissiveIntensity: 0.28 }),
      new THREE.MeshStandardMaterial({ map: this.resTex3, roughness: 0.65, metalness: 0.15, emissive: 0xffffff, emissiveMap: this.resTex3, emissiveIntensity: 0.28 })
    ];

    this.roadMaterial = new THREE.MeshStandardMaterial({
      color: 0x262a33,
      roughness: 0.65,
      metalness: 0.18
    });

    this.waterMaterial = new THREE.MeshStandardMaterial({
      color: 0x062846,
      roughness: 0.18,
      metalness: 0.82
    });

    this._setupLightingAndWeather();
    this._buildHKIslandTerrainAndHarbour();
    this._buildRealRoadNetwork();
    this._buildMidLevelsLuxuryEstate();
    this._buildAllTerminusesAndDistricts();
    this._spawnHKBusAndTaxiTraffic();

    this.navBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(9, 9, 750, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
    );
    this.navBeacon.visible = false;
    this.scene.add(this.navBeacon);

    this.setWeather('sunset');
  }

  // --------------------------------------------------------------------------
  // 空間雜湊 AABB 碰撞系統
  // --------------------------------------------------------------------------
  registerBoxCollider(centerX, centerZ, widthX, depthZ, heightY = 120, tag = 'building') {
    const halfW = widthX * 0.5;
    const halfD = depthZ * 0.5;
    const box = {
      minX: centerX - halfW,
      maxX: centerX + halfW,
      minZ: centerZ - halfD,
      maxZ: centerZ + halfD,
      maxY: heightY,
      tag
    };
    this.colliders.push(box);

    const minCellX = Math.floor(box.minX / this.gridCellSize);
    const maxCellX = Math.floor(box.maxX / this.gridCellSize);
    const minCellZ = Math.floor(box.minZ / this.gridCellSize);
    const maxCellZ = Math.floor(box.maxZ / this.gridCellSize);

    for (let cx = minCellX; cx <= maxCellX; cx++) {
      for (let cz = minCellZ; cz <= maxCellZ; cz++) {
        const key = `${cx},${cz}`;
        if (!this.spatialGrid.has(key)) this.spatialGrid.set(key, []);
        this.spatialGrid.get(key).push(box);
      }
    }
  }

  resolveCarCollision(carPos, carHeading, carRadius = 1.55) {
    const forwardX = -Math.sin(carHeading);
    const forwardZ = -Math.cos(carHeading);
    const checkPoints = [
      { x: carPos.x + forwardX * 1.2, z: carPos.z + forwardZ * 1.2 },
      { x: carPos.x - forwardX * 1.2, z: carPos.z - forwardZ * 1.2 }
    ];

    let collided = false;
    for (const pt of checkPoints) {
      const cx = Math.floor(pt.x / this.gridCellSize);
      const cz = Math.floor(pt.z / this.gridCellSize);

      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const list = this.spatialGrid.get(`${cx + dx},${cz + dz}`);
          if (!list) continue;

          for (const box of list) {
            if (carPos.y > box.maxY) continue;
            const closestX = Math.max(box.minX, Math.min(pt.x, box.maxX));
            const closestZ = Math.max(box.minZ, Math.min(pt.z, box.maxZ));
            const distX = pt.x - closestX;
            const distZ = pt.z - closestZ;
            const distSq = distX * distX + distZ * distZ;

            if (distSq < carRadius * carRadius) {
              collided = true;
              const dist = Math.sqrt(distSq);
              if (dist > 0.0001) {
                const push = carRadius - dist;
                carPos.x += (distX / dist) * push;
                carPos.z += (distZ / dist) * push;
              }
            }
          }
        }
      }
    }
    return collided;
  }

  createSolidBuilding(w, h, d, x, yBase, z, matIndex = null, addRoofDetail = true) {
    const mat = matIndex !== null
      ? this.buildingMaterials[matIndex % this.buildingMaterials.length]
      : this.buildingMaterials[Math.floor(Math.abs(x * 7 + z * 13)) % this.buildingMaterials.length];

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, yBase + h * 0.5, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    this.registerBoxCollider(x, z, w, d, yBase + h, 'building');

    if (addRoofDetail && h > 18) {
      const penthouse = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.45, 3.2, d * 0.45),
        new THREE.MeshStandardMaterial({ color: 0x2b303a, roughness: 0.7 })
      );
      penthouse.position.set(x, yBase + h + 1.6, z);
      this.scene.add(penthouse);
    }
    return mesh;
  }

  addNeonSign(text, x, y, z, rotY = 0, bg = '#800020', glow = '#ff2a85') {
    const tex = createNeonSignTexture(text, bg, glow);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(glow),
      emissiveIntensity: 1.4,
      roughness: 0.3
    });
    this.neonMaterials.push(mat);

    const sign = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.0, 0.4), mat);
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    this.scene.add(sign);
  }

  // --------------------------------------------------------------------------
  // 1. FLYLE 的新家：中環半山頂級莊園 (干德道半山高地，海拔 80.25m，俯瞰維多利亞港)
  // --------------------------------------------------------------------------
  _buildMidLevelsLuxuryEstate() {
    const cx = -4380.0;
    const cz = 885.0;
    const baseY = 80.25;

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xeae4d7, roughness: 0.45, metalness: 0.1 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x1f242d, roughness: 0.3, metalness: 0.7 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8ecae6,
      transparent: true,
      opacity: 0.52,
      roughness: 0.08,
      metalness: 0.2,
      emissive: 0xffd166,
      emissiveIntensity: 0.38
    });
    const warmInteriorMat = new THREE.MeshBasicMaterial({ color: 0xffe599 });
    const woodDeckMat = new THREE.MeshStandardMaterial({ color: 0x8d5b4c, roughness: 0.7 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.8 });

    // 半山懸崖地基平台（從海平面抬升至指定平台高程 80.25m）
    const cliffBase = new THREE.Mesh(
      new THREE.BoxGeometry(175, baseY + 1.0, 185),
      new THREE.MeshStandardMaterial({ color: 0x2b593f, roughness: 0.88 })
    );
    cliffBase.position.set(cx, (baseY - 1.0) * 0.5, cz);
    cliffBase.receiveShadow = true;
    this.scene.add(cliffBase);

    // 豪華大理石地面鋪裝與迴車道
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(125, 0.3, 140),
      new THREE.MeshStandardMaterial({ color: 0xd8d3c8, roughness: 0.6 })
    );
    plaza.position.set(cx, baseY + 0.05, cz);
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    // --- 三層現代主義半山玻璃主別墅 (位於莊園西側，正面朝北俯瞰維多利亞港) ---
    const vx = cx - 34;
    const vz = cz + 14;
    this.createSolidBuilding(36, 6.5, 24, vx, baseY + 0.1, vz, 0, false);

    const groundLobby = new THREE.Mesh(new THREE.BoxGeometry(38, 6.4, 26), glassMat);
    groundLobby.position.set(vx, baseY + 3.3, vz);
    this.scene.add(groundLobby);

    const lobbyGlow = new THREE.Mesh(new THREE.BoxGeometry(32, 5.2, 20), warmInteriorMat);
    lobbyGlow.position.set(vx, baseY + 3.0, vz);
    this.scene.add(lobbyGlow);

    // 二樓懸挑式白石＋全景落地玻璃主臥
    const floor2Slab = new THREE.Mesh(new THREE.BoxGeometry(44, 0.9, 30), stoneMat);
    floor2Slab.position.set(vx + 2, baseY + 6.8, vz);
    this.scene.add(floor2Slab);

    const floor2Glass = new THREE.Mesh(new THREE.BoxGeometry(34, 5.5, 22), glassMat);
    floor2Glass.position.set(vx, baseY + 9.9, vz);
    this.scene.add(floor2Glass);

    const floor2Core = new THREE.Mesh(new THREE.BoxGeometry(28, 4.8, 18), warmInteriorMat);
    floor2Core.position.set(vx, baseY + 9.7, vz);
    this.scene.add(floor2Core);

    // 三樓空中觀景露台與遮陽格柵
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(40, 0.9, 26), stoneMat);
    roofSlab.position.set(vx + 1, baseY + 13.0, vz);
    this.scene.add(roofSlab);

    for (let i = -16; i <= 16; i += 4) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 22), darkTrimMat);
      beam.position.set(vx + 1 + i, baseY + 16.1, vz);
      this.scene.add(beam);
    }

    // --- 俯瞰維多利亞港的無邊際懸挑泳池 (北側觀景露台) ---
    const deck = new THREE.Mesh(new THREE.BoxGeometry(34, 0.4, 20), woodDeckMat);
    deck.position.set(vx + 2, baseY + 0.2, vz - 26);
    this.scene.add(deck);

    const poolWater = new THREE.Mesh(
      new THREE.BoxGeometry(26, 0.5, 12),
      new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x0077b6, emissiveIntensity: 0.65, roughness: 0.1 })
    );
    poolWater.position.set(vx + 2, baseY + 0.35, vz - 26);
    this.scene.add(poolWater);

    // --- 莊園私人停機坪 (東側平台，帶 H 標誌與導航地燈) ---
    const hx = cx + 36;
    const hz = cz + 18;
    const helipadTex = createHelipadTexture();
    const helipad = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 14.8, 0.8, 32),
      new THREE.MeshStandardMaterial({ map: helipadTex, roughness: 0.5 })
    );
    helipad.position.set(hx, baseY + 0.4, hz);
    this.scene.add(helipad);

    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      const padLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffb703 })
      );
      padLight.position.set(hx + Math.cos(a) * 13.4, baseY + 0.9, hz + Math.sin(a) * 13.4);
      this.scene.add(padLight);
    }

    // --- 莊園北側大門牌樓 (FLYLE 半山莊園) 與圍牆碰撞體 (保留中央 18 米寬車道出口) ---
    const gateZ = cz - 58;
    this.addNeonSign('FLYLE 半山莊園', cx, baseY + 6.2, gateZ, Math.PI, '#14213d', '#ffd54f');
    [[-11, gateZ], [11, gateZ]].forEach(([gx, gz]) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.5, 2.6), stoneMat);
      pillar.position.set(cx + gx, baseY + 4.2, gz);
      this.scene.add(pillar);
      this.registerBoxCollider(cx + gx, gz, 2.8, 2.8, baseY + 10, 'gate');
    });

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(58, 4.2, 1.6), stoneMat);
    wallLeft.position.set(cx - 41, baseY + 2.1, gateZ);
    this.scene.add(wallLeft);
    this.registerBoxCollider(cx - 41, gateZ, 58, 1.8, baseY + 6, 'wall');

    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(58, 4.2, 1.6), stoneMat);
    wallRight.position.set(cx + 41, baseY + 2.1, gateZ);
    this.scene.add(wallRight);
    this.registerBoxCollider(cx + 41, gateZ, 58, 1.8, baseY + 6, 'wall');

    // 庭園棕櫚樹群
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6f4e37 });
    [[-50, -35], [-16, -40], [18, -40], [48, -28], [-52, 42], [16, 48]].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 7.5, 8), trunkMat);
      trunk.position.set(cx + tx, baseY + 3.8, cz + tz);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.5, 7), foliageMat);
      crown.position.set(cx + tx, baseY + 7.8, cz + tz);
      this.scene.add(trunk, crown);
      this.registerBoxCollider(cx + tx, cz + tz, 1.2, 1.2, baseY + 10, 'tree');
    });
  }

  // --------------------------------------------------------------------------
  // 2. 香港島地形：優先使用 OMSI 原始區塊，缺區以舊版近似地形補位
  // --------------------------------------------------------------------------
  _buildHKIslandTerrainAndHarbour() {
    const data = HK_ISLAND_DATA;
    const { minX, maxX, minZ, maxZ } = data.bounds;
    const width = data.width;
    const height = data.height;
    const vertexCount = width * height;
    const positions = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);

    // 原圖地形每 10 米一個頂點；高程以 0.1 米整數保存，還原成米。
    for (let row = 0; row < height; row++) {
      const z = minZ + row * data.spacing;
      for (let col = 0; col < width; col++) {
        const index = row * width + col;
        const x = minX + col * data.spacing;
        positions[index * 3] = x;
        positions[index * 3 + 1] = data.heights[index] / 10;
        positions[index * 3 + 2] = z;
        uvs[index * 2] = col / (width - 1);
        // 圖集由北向南排列；Three.js 貼圖的 V 軸由下向上。
        uvs[index * 2 + 1] = 1 - row / (height - 1);
      }
    }

    // 只為原圖標示為陸地的格網建立三角形，海面不會被平面地形遮住。
    let landCellCount = 0;
    for (let row = 0; row < height - 1; row++) {
      const rowBase = row * width;
      for (let col = 0; col < width - 1; col++) {
        const a = rowBase + col;
        if (data.mask[a] && data.mask[a + 1] && data.mask[a + width] && data.mask[a + width + 1]) landCellCount++;
      }
    }
    const indices = new Uint32Array(landCellCount * 6);
    let indexOffset = 0;
    for (let row = 0; row < height - 1; row++) {
      const rowBase = row * width;
      for (let col = 0; col < width - 1; col++) {
        const a = rowBase + col;
        const b = a + 1;
        const c = a + width;
        const d = c + 1;
        if (data.mask[a] && data.mask[b] && data.mask[c] && data.mask[d]) {
          // 順序令三角形法線朝上。
          indices[indexOffset++] = a;
          indices[indexOffset++] = c;
          indices[indexOffset++] = b;
          indices[indexOffset++] = b;
          indices[indexOffset++] = c;
          indices[indexOffset++] = d;
        }
      }
    }

    const terrainGeometry = new THREE.BufferGeometry();
    terrainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    terrainGeometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    terrainGeometry.setIndex(new THREE.BufferAttribute(indices.subarray(0, indexOffset), 1));
    terrainGeometry.computeVertexNormals();
    terrainGeometry.computeBoundingSphere();

    const terrainTexture = new THREE.TextureLoader().load(
      new URL('./hk-island-roadmap.png', import.meta.url).href,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
        texture.needsUpdate = true;
      }
    );
    const terrainMaterial = new THREE.MeshStandardMaterial({
      map: terrainTexture,
      color: 0xffffff,
      roughness: 0.96,
      metalness: 0.02,
      side: THREE.DoubleSide
    });
    this.terrainMesh = new THREE.Mesh(terrainGeometry, terrainMaterial);
    this.terrainMesh.receiveShadow = true;
    this.terrainMesh.frustumCulled = true;
    this.scene.add(this.terrainMesh);

    // OMSI .water 檔案的水面高程為 -5m。
    const seaWidth = (maxX - minX) + 9000;
    const seaDepth = (maxZ - minZ) + 9000;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(seaWidth, seaDepth), this.waterMaterial);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set((minX + maxX) * 0.5, -5, (minZ + maxZ) * 0.5);
    sea.receiveShadow = true;
    this.scene.add(sea);
  }

  // --------------------------------------------------------------------------
  // 3. 建構中環半山盤山公路、港島北岸走廊與南區幹線道路網
  // --------------------------------------------------------------------------
  _buildRoadRibbon(pts, roadWidth = 22) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const prev = pts[Math.max(0, i - 1)];
      const tangent = new THREE.Vector3().subVectors(next, prev).normalize();
      const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const leftEdge = p.clone().addScaledVector(right, -roadWidth * 0.5);
      const rightEdge = p.clone().addScaledVector(right, roadWidth * 0.5);

      positions.push(leftEdge.x, leftEdge.y, leftEdge.z);
      positions.push(rightEdge.x, rightEdge.y, rightEdge.z);
      normals.push(0, 1, 0, 0, 1, 0);
      uvs.push(0, i * 0.25, 1, i * 0.25);

      if (i < pts.length - 1) {
        const base = i * 2;
        indices.push(base, base + 1, base + 2);
        indices.push(base + 1, base + 3, base + 2);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    roadGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    roadGeo.setIndex(indices);

    const roadMesh = new THREE.Mesh(roadGeo, this.roadMaterial);
    roadMesh.receiveShadow = true;
    this.scene.add(roadMesh);

    const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.3 });
    const pierMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });

    for (let i = 4; i < pts.length - 4; i += 6) {
      const p = pts[i];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const tangent = new THREE.Vector3().subVectors(next, p).normalize();
      const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      const yaw = Math.atan2(tangent.x, tangent.z);

      if (p.y > 2.2) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(roadWidth + 1.5, p.y + 1, 12), pierMat);
        pier.position.set(p.x, p.y * 0.5, p.z);
        pier.rotation.y = yaw;
        this.scene.add(pier);
      }

      [-1, 1].forEach((side) => {
        const edgePos = p.clone().addScaledVector(right, side * (roadWidth * 0.5 + 0.4));
        const guardrail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.1, 14), railMat);
        guardrail.position.set(edgePos.x, p.y + 0.55, edgePos.z);
        guardrail.rotation.y = yaw;
        this.scene.add(guardrail);
      });
    }
  }

  _buildRealRoadNetwork() {
    const segments = HK_ISLAND_ROAD_SEGMENTS;
    const count = Math.floor(segments.length / 7);
    if (!count) return;

    const positions = new Float32Array(count * 12);
    const indices = new Uint32Array(count * 6);
    let vertexOffset = 0;
    let indexOffset = 0;

    for (let i = 0; i < segments.length; i += 7) {
      const x1 = segments[i], y1 = segments[i + 1], z1 = segments[i + 2];
      const x2 = segments[i + 3], y2 = segments[i + 4], z2 = segments[i + 5];
      const halfWidth = Math.max(2.2, segments[i + 6] * 0.5);
      const dx = x2 - x1, dz = z2 - z1;
      const length = Math.hypot(dx, dz);
      if (length < 0.5) continue;
      const px = -dz / length * halfWidth;
      const pz = dx / length * halfWidth;
      const yOffset = 0.20;
      const base = vertexOffset / 3;

      positions[vertexOffset++] = x1 + px;
      positions[vertexOffset++] = y1 + yOffset;
      positions[vertexOffset++] = z1 + pz;
      positions[vertexOffset++] = x1 - px;
      positions[vertexOffset++] = y1 + yOffset;
      positions[vertexOffset++] = z1 - pz;
      positions[vertexOffset++] = x2 + px;
      positions[vertexOffset++] = y2 + yOffset;
      positions[vertexOffset++] = z2 + pz;
      positions[vertexOffset++] = x2 - px;
      positions[vertexOffset++] = y2 + yOffset;
      positions[vertexOffset++] = z2 - pz;

      indices[indexOffset++] = base;
      indices[indexOffset++] = base + 2;
      indices[indexOffset++] = base + 1;
      indices[indexOffset++] = base + 1;
      indices[indexOffset++] = base + 2;
      indices[indexOffset++] = base + 3;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions.subarray(0, vertexOffset), 3));
    geometry.setIndex(new THREE.BufferAttribute(indices.subarray(0, indexOffset), 1));
    geometry.computeVertexNormals();
    const roadMesh = new THREE.Mesh(geometry, this.roadMaterial);
    roadMesh.receiveShadow = true;
    roadMesh.castShadow = false;
    roadMesh.frustumCulled = true;
    this.scene.add(roadMesh);
    this.roadNetworkMesh = roadMesh;
  }

  // --------------------------------------------------------------------------
  // 4. 在中環政總與全港島 18 個真實總站周圍生成摩天商廈、屋苑與霓虹招牌
  // --------------------------------------------------------------------------
  _buildAllTerminusesAndDistricts() {
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.5 });
    const entries = Object.values(HK_LANDMARKS).filter(
      (v, i, arr) => v.id !== 'mid_levels' && arr.findIndex(x => x.id === v.id) === i
    );

    // 中環政府總部「門常開」雙塔拱門地標
    const cg = HK_LANDMARKS.central_gov.pos;
    this.createSolidBuilding(24, 48, 28, cg.x - 45, 0.5, cg.z - 55, 0, false);
    this.createSolidBuilding(24, 48, 28, cg.x + 5, 0.5, cg.z - 55, 0, false);
    const govBridge = new THREE.Mesh(new THREE.BoxGeometry(76, 12, 28), this.buildingMaterials[0]);
    govBridge.position.set(cg.x - 20, 42, cg.z - 55);
    this.scene.add(govBridge);
    this.addNeonSign('香港特別行政區政府總部', cg.x - 20, 26, cg.z - 39, 0, '#023e8a', '#00e5ff');

    entries.forEach((lm, idx) => {
      const { x, y, z } = lm.pos;

      const canopy = new THREE.Mesh(new THREE.BoxGeometry(28, 0.8, 12), canopyMat);
      canopy.position.set(x + 22, y + 4.8, z);
      this.scene.add(canopy);

      this.addNeonSign(lm.name.split('（')[0].split('公共')[0], x + 22, y + 7.2, z + 6.2, 0, '#0f172a', '#ffd54f');

      for (let b = 0; b < 8; b++) {
        const angle = (b / 8) * Math.PI * 2 + idx * 0.35;
        const dist = 68 + (b % 3) * 42;
        const bx = x + Math.cos(angle) * dist;
        const bz = z + Math.sin(angle) * dist;
        if (this._isNearRoad(bx, bz, 30)) continue;
        // 避開中環半山莊園範圍
        if (bx > -4780 && bx < -4580 && bz > 620 && bz < 820) continue;

        const w = 28 + ((idx + b) % 3) * 8;
        const d = 28 + ((idx * 2 + b) % 3) * 8;
        const isCore = lm.district.includes('中西區') || lm.district.includes('灣仔區');
        const h = (isCore ? 85 : 48) + ((idx * 13 + b * 19) % 75);
        const matIdx = isCore ? (b % 2) : (2 + (b % 3));
        this.createSolidBuilding(w, h, d, bx, Math.max(0, y - 0.5), bz, matIdx, true);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. 香港島動態城巴／新巴雙層巴士與紅色的士車流
  // --------------------------------------------------------------------------
  _spawnHKBusAndTaxiTraffic() {
    const specs = [
      { w: 2.55, h: 4.3, l: 11.8, color: 0xfacc15 }, // 城巴雙層巴士
      { w: 2.55, h: 4.3, l: 11.8, color: 0xf97316 }, // 新巴雙層巴士
      { w: 2.1, h: 1.5, l: 4.5, color: 0xd90429 }    // 香港紅色的士
    ];

    for (let i = 0; i < 36; i++) {
      const spec = specs[i % specs.length];
      const curve = i % 2 === 0 ? northShoreCurve : southIslandCurve;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w, spec.h, spec.l),
        new THREE.MeshStandardMaterial({ color: spec.color, metalness: 0.35, roughness: 0.35 })
      );
      this.scene.add(mesh);
      this.trafficCars.push({
        mesh,
        curve,
        u: (i / 36),
        speed: 0.0022 + (i % 4) * 0.0006,
        laneOffset: (i % 2 === 0 ? 5.2 : -5.2),
        dir: (i % 3 === 0 ? -1 : 1),
        halfH: spec.h * 0.5
      });
    }
  }

  _isNearRoad(x, z, threshold) {
    for (let i = 0; i < SAMPLED_ROAD_POINTS.length; i += 4) {
      const rp = SAMPLED_ROAD_POINTS[i];
      if (Math.hypot(x - rp.x, z - rp.z) < threshold) return true;
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // 6. 查詢港島任意 (X, Z) 位置的精準地面／半山莊園／山路／高架橋高程
  // --------------------------------------------------------------------------
  getGroundHeight(x, z) {
    // FLYLE 府邸平台保留使用者指定的 80.25m 高程。
    if (x > -4470 && x < -4290 && z > 795 && z < 975) return 80.25;

    const sampled = sampleTerrain(x, z);
    if (sampled.land) return sampled.height + 0.12;
    // OMSI 原圖的海面高程為 -5m；資料缺區以混合遮罩判斷陸地／海面。
    return -4.85;
  }

  // --------------------------------------------------------------------------
  // 7. 香港天文台動態天氣與光影系統
  // --------------------------------------------------------------------------
  _setupLightingAndWeather() {
    this.hemiLight = new THREE.HemisphereLight(0xa8dadc, 0x1d3557, 1.2);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffd166, 2.3);
    this.sunLight.position.set(350, 750, 280);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 2500;
    const d = 450;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.scene.add(this.sunLight);

    this.lightningLight = new THREE.PointLight(0xdbeafe, 0, 3500);
    this.scene.add(this.lightningLight);

    const rainCount = 6000;
    const rainGeo = new THREE.BufferGeometry();
    const rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 260;
      rainPositions[i * 3 + 1] = Math.random() * 140;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 260;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));

    const rainMat = new THREE.PointsMaterial({ color: 0xbde0fe, size: 0.65, transparent: true, opacity: 0.72 });
    this.rainSystem = new THREE.Points(rainGeo, rainMat);
    this.rainSystem.visible = false;
    this.scene.add(this.rainSystem);
  }

  setWeather(mode) {
    this.weatherMode = mode;
    const presets = {
      sunny: { bg: 0x4ea8de, fog: 0x8ecae6, fogDensity: 0.00025, sunColor: 0xfff8e7, sunInt: 2.8, hemiInt: 1.45, winGlow: 0.08, neonGlow: 0.6, roadRough: 0.72, rain: false },
      sunset: { bg: 0x1d1e3a, fog: 0x3d2c4e, fogDensity: 0.00038, sunColor: 0xff9e44, sunInt: 2.4, hemiInt: 1.15, winGlow: 0.42, neonGlow: 1.45, roadRough: 0.62, rain: false },
      night: { bg: 0x050811, fog: 0x090f20, fogDensity: 0.00045, sunColor: 0x4361ee, sunInt: 0.55, hemiInt: 0.65, winGlow: 0.75, neonGlow: 2.1, roadRough: 0.55, rain: false },
      rain: { bg: 0x16212e, fog: 0x22303f, fogDensity: 0.0011, sunColor: 0x90a4ae, sunInt: 0.95, hemiInt: 0.85, winGlow: 0.65, neonGlow: 1.9, roadRough: 0.14, rain: true },
      storm: { bg: 0x080c12, fog: 0x101722, fogDensity: 0.00175, sunColor: 0x64748b, sunInt: 0.45, hemiInt: 0.55, winGlow: 0.82, neonGlow: 2.35, roadRough: 0.08, rain: true }
    };

    const cfg = presets[mode] || presets.sunset;
    this.baseBgColor = new THREE.Color(cfg.bg);
    this.scene.background = this.baseBgColor.clone();
    this.scene.fog.color.setHex(cfg.fog);
    this.scene.fog.density = cfg.fogDensity;
    this.sunLight.color.setHex(cfg.sunColor);
    this.sunLight.intensity = cfg.sunInt;
    this.hemiLight.intensity = cfg.hemiInt;
    this.roadMaterial.roughness = cfg.roadRough;
    this.buildingMaterials.forEach((m) => { m.emissiveIntensity = cfg.winGlow; });
    this.neonMaterials.forEach((m) => { m.emissiveIntensity = cfg.neonGlow; });
    this.rainSystem.visible = cfg.rain;
  }

  getRoadGripMultiplier() {
    if (this.weatherMode === 'storm') return 0.68;
    if (this.weatherMode === 'rain') return 0.82;
    return 1.0;
  }

  setNavBeacon(targetPos, color = 0xffd54f) {
    this.navBeacon.position.set(targetPos.x, 375, targetPos.z);
    this.navBeacon.material.color.setHex(color);
    this.navBeacon.visible = true;
  }

  clearNavBeacon() {
    this.navBeacon.visible = false;
  }

  update(dt, playerPos) {
    if (this.navBeacon.visible) {
      this.navBeacon.rotation.y += 1.4 * dt;
    }

    if (playerPos) {
      this.sunLight.position.set(playerPos.x + 260, playerPos.y + 420, playerPos.z + 200);
      this.sunLight.target.position.copy(playerPos);
      this.sunLight.target.updateMatrixWorld();
    }

    for (const tc of this.trafficCars) {
      tc.u = (tc.u + tc.speed * tc.dir * dt + 1) % 1;
      const pt = tc.curve.getPointAt(tc.u);
      const tan = tc.curve.getTangentAt(tc.u);
      const right = new THREE.Vector3(-tan.z, 0, tan.x).normalize();

      tc.mesh.position.set(
        pt.x + right.x * tc.laneOffset,
        pt.y + tc.halfH,
        pt.z + right.z * tc.laneOffset
      );
      tc.mesh.rotation.y = Math.atan2(tan.x * tc.dir, tan.z * tc.dir);
    }

    if (this.rainSystem.visible && playerPos) {
      this.rainSystem.position.set(playerPos.x, playerPos.y, playerPos.z);
      const posAttr = this.rainSystem.geometry.attributes.position;
      const fallSpeed = this.weatherMode === 'storm' ? 98 : 68;
      for (let i = 0; i < posAttr.count; i++) {
        let y = posAttr.getY(i) - fallSpeed * dt;
        let x = posAttr.getX(i) - 9 * dt;
        if (y < -15) y = 125;
        if (x < -130) x = 130;
        posAttr.setY(i, y);
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;

      if (this.weatherMode === 'storm') {
        this.lightningTimer -= dt;
        if (this.lightningTimer <= 0) {
          this.lightningTimer = 3.5 + Math.random() * 6.0;
          this.lightningLight.position.set(playerPos.x + (Math.random() - 0.5) * 400, 260, playerPos.z - 200);
          this.lightningLight.intensity = 12;
          this.scene.background.setHex(0x60a5fa);
        } else if (this.lightningLight.intensity > 0) {
          this.lightningLight.intensity = Math.max(0, this.lightningLight.intensity - 48 * dt);
          this.scene.background.lerp(this.baseBgColor, 12 * dt);
        }
      }
    }
  }
}
