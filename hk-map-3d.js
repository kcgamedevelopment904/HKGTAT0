import * as THREE from 'three';

// ============================================================================
// 1. 香港島 1:1 比例真實地標座標資料庫 (編譯自 HK Island V 2.6 global.cfg)
//    座標系：+X = 東, +Y = 海拔高度 (m), -Z = 北 / +Z = 南
// ============================================================================
export const HK_LANDMARKS = {
  wanchai_north: {
    id: 'wanchai_north',
    name: '灣仔北公共運輸交匯處 (A站台)',
    enName: 'Wan Chai North Temporary PTI',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-4394.2, 0.5, -244.3),
    color: 0x00e5ff
  },
  wanchai_north_b: {
    id: 'wanchai_north_b',
    name: '灣仔北公共運輸交匯處 (B站台)',
    enName: 'Wan Chai North PTI (Bay B)',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-4360.8, 0.5, -256.8),
    color: 0x38bdf8
  },
  causeway_bay: {
    id: 'causeway_bay',
    name: '銅鑼灣（摩頓台）巴士總站',
    enName: 'Causeway Bay (Moreton Terrace)',
    district: '灣仔區',
    routes: ['96', '592', '592S'],
    pos: new THREE.Vector3(-3055.0, 0.5, 194.6),
    color: 0xff006e
  },
  tin_hau: {
    id: 'tin_hau',
    name: '天后站公共運輸交匯處',
    enName: 'Tin Hau Station PTI',
    district: '灣仔區',
    routes: ['2X', '8', '8P'],
    pos: new THREE.Vector3(-2930.5, 0.5, -247.7),
    color: 0xff9100
  },
  north_point: {
    id: 'north_point',
    name: '北角碼頭公共運輸交匯處',
    enName: 'North Point Ferry Pier PTI',
    district: '東區',
    routes: ['82', '85'],
    pos: new THREE.Vector3(-1834.9, 0.5, -1392.1),
    color: 0x00f5d4
  },
  sai_wan_ho: {
    id: 'sai_wan_ho',
    name: '西灣河（嘉亨灣）公共運輸總站',
    enName: 'Sai Wan Ho (Grand Promenade)',
    district: '東區',
    routes: ['2X', '82', '85'],
    pos: new THREE.Vector3(443.4, 0.5, -421.8),
    color: 0xffd54f
  },
  shau_kei_wan: {
    id: 'shau_kei_wan',
    name: '筲箕灣巴士總站',
    enName: 'Shau Kei Wan Bus Terminus',
    district: '東區',
    routes: ['2X', '82', '85'],
    pos: new THREE.Vector3(802.5, 0.5, 367.5),
    color: 0xfbbf24
  },
  heng_fa_chuen: {
    id: 'heng_fa_chuen',
    name: '杏花邨公共運輸交匯處',
    enName: 'Heng Fa Chuen PTI',
    district: '東區',
    routes: ['8', '85'],
    pos: new THREE.Vector3(2162.5, 0.5, 711.0),
    color: 0x34d399
  },
  chai_wan_stn: {
    id: 'chai_wan_stn',
    name: '柴灣站公共運輸交匯處',
    enName: 'Chai Wan Station PTI',
    district: '東區',
    routes: ['8P', '82', '82M', '85'],
    pos: new THREE.Vector3(1752.4, 0.5, 1786.2),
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
    pos: new THREE.Vector3(3109.6, 0.5, 1666.0),
    color: 0xf472b6
  },
  wong_chuk_hang: {
    id: 'wong_chuk_hang',
    name: '黃竹坑車廠',
    enName: 'Wong Chuk Hang Depot',
    district: '南區',
    routes: ['96', '592', '592S'],
    pos: new THREE.Vector3(-4758.1, 0.5, 3869.3),
    color: 0xfb923c
  },
  shum_wan: {
    id: 'shum_wan',
    name: '深灣巴士總站',
    enName: 'Shum Wan Bus Terminus',
    district: '南區',
    routes: ['48', '71', '72A'],
    pos: new THREE.Vector3(-5742.4, 0.5, 4567.4),
    color: 0x2dd4bf
  },
  aberdeen: {
    id: 'aberdeen',
    name: '香港仔巴士總站',
    enName: 'Aberdeen Bus Terminus',
    district: '南區',
    routes: ['48', '70', '98'],
    pos: new THREE.Vector3(-6688.9, 0.5, 4079.4),
    color: 0xfacc15
  },
  ap_lei_chau_est: {
    id: 'ap_lei_chau_est',
    name: '鴨脷洲邨巴士總站',
    enName: 'Ap Lei Chau Estate Bus Terminus',
    district: '南區',
    routes: ['90', '95', '592'],
    pos: new THREE.Vector3(-7136.1, 15.2, 4401.3),
    color: 0x4ade80
  },
  lei_tung: {
    id: 'lei_tung',
    name: '利東邨巴士總站（半山高地）',
    enName: 'Lei Tung Estate Bus Terminus',
    district: '南區',
    routes: ['96', '97', '98'],
    pos: new THREE.Vector3(-6551.0, 50.2, 4791.4),
    color: 0x76ff03
  },
  south_horizons: {
    id: 'south_horizons',
    name: '海怡半島公共運輸交匯處',
    enName: 'South Horizons PTI',
    district: '南區',
    routes: ['592', '592S', '90B'],
    pos: new THREE.Vector3(-7256.4, 7.2, 4571.7),
    color: 0xffd54f
  }
};

// 兼容舊版別名（防止舊 UI 參照鍵名時發生 undefined）
HK_LANDMARKS.saikung = HK_LANDMARKS.sai_wan_ho;
HK_LANDMARKS.mountain = HK_LANDMARKS.lei_tung;
HK_LANDMARKS.kaitak = HK_LANDMARKS.causeway_bay;
HK_LANDMARKS.central = HK_LANDMARKS.wanchai_north;
HK_LANDMARKS.tst = HK_LANDMARKS.north_point;

// ============================================================================
// 2. 程序化高畫質貼圖工廠 (玻璃幕牆、港式公屋／唐樓、霓虹招牌、停機坪)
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
    // 港島經典住宅大廈（藍灣半島、杏花邨、太古城、利東邨、海怡半島立面）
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

// ============================================================================
// 3. 香港島真實主幹道路網樣條 (編譯自 HK Island.zip 239 區塊真實路網)
// ============================================================================
// 主幹線 A：港島北岸海濱走廊 (灣仔北 -> 銅鑼灣 -> 天后 -> 北角 -> 西灣河 -> 筲箕灣 -> 杏花邨 -> 柴灣 -> 小西灣藍灣半島)
const NORTH_SHORE_WAYPOINTS = [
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

// 主幹線 B：銅鑼灣 -> 香港仔隧道 -> 黃竹坑 -> 深灣 -> 香港仔 -> 鴨脷洲大橋 -> 利東邨(+50m) -> 海怡半島(+7m)
const SOUTH_ISLAND_WAYPOINTS = [
  new THREE.Vector3(-3055.0, 0.5, 194.6),   // 銅鑼灣（摩頓台）出發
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

const northShoreCurve = new THREE.CatmullRomCurve3(NORTH_SHORE_WAYPOINTS, false, 'catmullrom', 0.3);
const southIslandCurve = new THREE.CatmullRomCurve3(SOUTH_ISLAND_WAYPOINTS, false, 'catmullrom', 0.3);

export const SAMPLED_NORTH_ROAD = northShoreCurve.getSpacedPoints(800);
export const SAMPLED_SOUTH_ROAD = southIslandCurve.getSpacedPoints(700);
export const SAMPLED_ROAD_POINTS = [...SAMPLED_NORTH_ROAD, ...SAMPLED_SOUTH_ROAD];

// ============================================================================
// 4. 香港島 1:1 3D 城市與天氣引擎 (HKMapEngine)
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
    this._buildAll18TerminusesAndDistricts();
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
  // 1. 香港島真實海岸地形與維多利亞港／香港仔海峽水域 (TX ∈ [-26, 11], TY ∈ [-18, 5])
  // --------------------------------------------------------------------------
  _buildHKIslandTerrainAndHarbour() {
    // 維多利亞港、鯉魚門與香港仔海峽海面
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000), this.waterMaterial);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-2200, -0.5, 1800);
    this.scene.add(sea);

    const landMat = new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.85 });
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x234733, roughness: 0.92 });

    // 港島主體陸地（灣仔北—銅鑼灣—北角—西灣河—筲箕灣—柴灣—小西灣）
    const northEastLand = new THREE.Mesh(new THREE.BoxGeometry(8600, 1.0, 3800), landMat);
    northEastLand.position.set(-650, -0.1, 350);
    northEastLand.receiveShadow = true;
    this.scene.add(northEastLand);

    // 港島南區陸地（黃竹坑—深灣—香港仔）
    const southLand = new THREE.Mesh(new THREE.BoxGeometry(3600, 1.0, 2200), landMat);
    southLand.position.set(-5500, -0.1, 3850);
    southLand.receiveShadow = true;
    this.scene.add(southLand);

    // 鴨脷洲島嶼地形（海怡半島 +7m、鴨脷洲邨 +15m、利東邨玉桂山脊 +50m）
    const apLeiChauBase = new THREE.Mesh(new THREE.BoxGeometry(1650, 14.4, 1350), landMat);
    apLeiChauBase.position.set(-6950, 0.0, 4550);
    apLeiChauBase.receiveShadow = true;
    this.scene.add(apLeiChauBase);

    const leiTungRidge = new THREE.Mesh(new THREE.ConeGeometry(420, 52, 12), hillMat);
    leiTungRidge.position.set(-6551, 25.0, 4791);
    this.scene.add(leiTungRidge);

    // 港島中央山脈（聶高信山、渣甸山、畢拿山、柏架山、哥連臣山）
    const peaks = [
      [-3650, 180, 1650, 950],
      [-2100, 240, 1450, 1100],
      [-550, 280, 1650, 1200],
      [1150, 210, 1850, 950],
      [-5200, 195, 2550, 900]
    ];
    for (const [px, ph, pz, pr] of peaks) {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(pr, ph, 10), hillMat);
      peak.position.set(px, ph * 0.45, pz);
      this.scene.add(peak);
    }
  }

  // --------------------------------------------------------------------------
  // 2. 建構港島北岸走廊與南區幹線道路網（雙線／三線單程、高架橋墩與護欄）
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
    this._buildRoadRibbon(SAMPLED_NORTH_ROAD, 24);
    this._buildRoadRibbon(SAMPLED_SOUTH_ROAD, 20);
  }

  // --------------------------------------------------------------------------
  // 3. 在 18 個真實港島總站周圍生成屋苑、商廈、巴士站亭與霓虹招牌
  // --------------------------------------------------------------------------
  _buildAll18TerminusesAndDistricts() {
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.5 });
    const entries = Object.values(HK_LANDMARKS).filter((v, i, arr) => arr.findIndex(x => x.id === v.id) === i);

    entries.forEach((lm, idx) => {
      const { x, y, z } = lm.pos;

      // 巴士總站候車亭頂蓋與路線牌
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(28, 0.8, 12), canopyMat);
      canopy.position.set(x + 22, y + 4.8, z);
      this.scene.add(canopy);

      this.addNeonSign(lm.name.split('（')[0].split('公共')[0], x + 22, y + 7.2, z + 6.2, 0, '#0f172a', '#ffd54f');

      // 圍繞每個總站生成 8 棟真實密度港島屋苑／商業大廈（自動避開道路中心線）
      for (let b = 0; b < 8; b++) {
        const angle = (b / 8) * Math.PI * 2 + idx * 0.35;
        const dist = 68 + (b % 3) * 42;
        const bx = x + Math.cos(angle) * dist;
        const bz = z + Math.sin(angle) * dist;
        if (this._isNearRoad(bx, bz, 30)) continue;

        const w = 28 + ((idx + b) % 3) * 8;
        const d = 28 + ((idx * 2 + b) % 3) * 8;
        const h = (lm.district === '灣仔區' ? 75 : 48) + ((idx * 13 + b * 19) % 65);
        const matIdx = lm.district === '灣仔區' ? (b % 2) : (2 + (b % 3));
        this.createSolidBuilding(w, h, d, bx, Math.max(0, y - 0.5), bz, matIdx, true);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. 香港島動態城巴／新巴雙層巴士與紅色的士車流
  // --------------------------------------------------------------------------
  _spawnHKBusAndTaxiTraffic() {
    const specs = [
      { w: 2.55, h: 4.3, l: 11.8, color: 0xfacc15 }, // 城巴黃紅雙層巴士 (2X/8P/592)
      { w: 2.55, h: 4.3, l: 11.8, color: 0xf97316 }, // 新巴波浪雙層巴士 (8/82/85)
      { w: 2.1, h: 1.5, l: 4.5, color: 0xd90429 }    // 香港市區紅色的士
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
  // 5. 查詢港島任意 (X, Z) 位置的精準地面／山坡／高架橋高程
  // --------------------------------------------------------------------------
  getGroundHeight(x, z) {
    let minDistSq = Infinity;
    let nearestY = 0.5;
    for (let i = 0; i < SAMPLED_ROAD_POINTS.length; i++) {
      const rp = SAMPLED_ROAD_POINTS[i];
      const dx = x - rp.x;
      const dz = z - rp.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < minDistSq) {
        minDistSq = d2;
        nearestY = rp.y;
      }
    }
    if (minDistSq < 28 * 28) return nearestY + 0.08;

    // 鴨脷洲高地回傳真實海拔
    if (x > -7600 && x < -6200 && z > 4100 && z < 5200) {
      const distLeiTung = Math.hypot(x - (-6551.0), z - 4791.4);
      if (distLeiTung < 260) return 50.0;
      if (x < -6900) return 15.0;
      return 7.0;
    }
    return 0.5;
  }

  // --------------------------------------------------------------------------
  // 6. 香港天文台動態天氣與光影系統 (晴天 / 黃昏 / 夜景 / 紅雨 / 黑雨雷暴)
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
