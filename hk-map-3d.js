import * as THREE from 'three';

// ============================================================================
// 1. 香港 1:1 比例核心地標座標資料庫 (原點 0,0,0 = 西貢海景莊園)
// ============================================================================
export const HK_LANDMARKS = {
  saikung: {
    id: 'saikung',
    name: '西貢海景頂級莊園',
    pos: new THREE.Vector3(0, 2.0, 28),
    color: 0xffd54f
  },
  mountain: {
    id: 'mountain',
    name: '飛鵝山觀景台（山路彎道）',
    pos: new THREE.Vector3(-420, 68.0, -560),
    color: 0x76ff03
  },
  kaitak: {
    id: 'kaitak',
    name: '啟德主場館（巨星演唱會）',
    pos: new THREE.Vector3(-1250, 2.0, -1450),
    color: 0xff006e
  },
  central: {
    id: 'central',
    name: '中環政府總部（開明特首）',
    pos: new THREE.Vector3(-2550, 2.0, -2350),
    color: 0x00e5ff
  },
  tst: {
    id: 'tst',
    name: '尖沙咀星光大道海濱',
    pos: new THREE.Vector3(-1950, 2.0, -1720),
    color: 0xff9100
  }
};

// ============================================================================
// 2. 程序化高畫質貼圖工廠 (Canvas PBR Textures：大樓玻璃幕牆、唐樓、港式霓虹燈)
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
    // 現代金融中心玻璃幕牆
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
    // 金屬結構線
    ctx.strokeStyle = 'rgba(160, 210, 240, 0.28)';
    ctx.lineWidth = 2;
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, 512); ctx.stroke();
    }
  } else {
    // 香港經典住宅大廈／商業大廈立面
    const baseColors = ['#3d405b', '#4a4e69', '#5c5470', '#354f52', '#495057', '#6c584c'];
    ctx.fillStyle = baseColors[seed % baseColors.length];
    ctx.fillRect(0, 0, 256, 512);

    const cols = 6, rows = 18;
    const cw = 256 / cols, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = rand();
        if (v > 0.58) {
          ctx.fillStyle = v > 0.82 ? '#ffe8a3' : '#a8dadc';
        } else {
          ctx.fillStyle = '#1d222b';
        }
        ctx.fillRect(c * cw + 5, r * rh + 5, cw - 10, rh - 9);
        // 窗框與冷氣機細節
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

  ctx.font = '900 38px "PingFang TC", "Microsoft JhengHei", sans-serif';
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
// 3. 道路幾何與高程運算 (西貢莊園 -> 飛鵝山盤山路 -> 啟德 -> 跨海大橋 -> 中環)
// ============================================================================
const ROAD_WAYPOINTS = [
  new THREE.Vector3(0, 1.5, 42),          // 西貢莊園大門迴車處
  new THREE.Vector3(0, 1.5, -140),        // 西貢海濱公路北段
  new THREE.Vector3(-160, 18.0, -320),    // 進入飛鵝山山腳爬坡
  new THREE.Vector3(-420, 68.0, -560),    // 飛鵝山觀景台山脊最高點
  new THREE.Vector3(-720, 42.0, -820),    // 清水灣道髮夾彎下坡
  new THREE.Vector3(-960, 10.0, -1120),   // 進入九龍東高架快速道路
  new THREE.Vector3(-1250, 1.5, -1450),   // 啟德主場館大道
  new THREE.Vector3(-1650, 1.5, -1650),   // 土瓜灣／尖沙咀海濱走廊
  new THREE.Vector3(-1950, 1.5, -1720),   // 尖沙咀星光大道口
  new THREE.Vector3(-2250, 16.0, -2020),  // 維多利亞港跨海大橋主塔段
  new THREE.Vector3(-2550, 1.5, -2350)    // 中環政府總部與金融中心
];

const mainHighwayCurve = new THREE.CatmullRomCurve3(ROAD_WAYPOINTS, false, 'catmullrom', 0.35);

// 預先採樣 600 個道路中心點，用於精準高度查詢與小地圖繪製
export const SAMPLED_ROAD_POINTS = mainHighwayCurve.getSpacedPoints(600);

// ============================================================================
// 4. 獨立 3D 香港城市與天氣引擎類別 (HKMapEngine)
// ============================================================================
export class HKMapEngine {
  constructor(scene, camera, renderer) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;

    // 空間雜湊碰撞器 (保證車輛絕對無法穿過建築物與山壁)
    this.colliders = [];
    this.spatialGrid = new Map();
    this.gridCellSize = 60;

    // 動態車流與霓虹招牌列表
    this.trafficCars = [];
    this.neonMaterials = [];
    this.windowMaterials = [];
    this.streetLights = [];

    // 天氣系統狀態 ('sunny' | 'sunset' | 'night' | 'rain' | 'storm')
    this.weatherMode = 'sunset';
    this.lightningTimer = 0;
    this.rainSystem = null;

    // 建立共享程序化材質庫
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

    // 建立光照與天氣粒子
    this._setupLightingAndWeather();

    // 建構完整香港世界
    this._buildSeaAndLandmasses();
    this._buildHighwayAndMountainRoad();
    this._buildSaiKungLuxuryEstate();
    this._buildKaiTakDistrict();
    this._buildKowloonAndCentralCity();
    this._buildHarbourBridge();
    this._spawnCityTraffic();

    // 任務金色導航光柱
    this.navBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(8, 8, 650, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.36, side: THREE.DoubleSide })
    );
    this.navBeacon.visible = false;
    this.scene.add(this.navBeacon);

    // 套用初始天氣
    this.setWeather('sunset');
  }

  // --------------------------------------------------------------------------
  // 註冊實心碰撞體 (AABB) 並寫入空間雜湊表
  // --------------------------------------------------------------------------
  registerBoxCollider(centerX, centerZ, widthX, depthZ, heightY = 100, tag = 'building') {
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

  // --------------------------------------------------------------------------
  // 車輛與建築物實心碰撞解算（保證車絕對不會穿牆，撞牆會沿牆壁滑行減速）
  // --------------------------------------------------------------------------
  resolveCarCollision(carPos, carHeading, carRadius = 1.55) {
    // 檢測車頭與車尾兩個碰撞圓，完美包覆跑車車身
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
              } else {
                // 極端情況：圓心在盒子內部時推出最近邊界
                const penLeft = Math.abs(pt.x - box.minX);
                const penRight = Math.abs(box.maxX - pt.x);
                const penTop = Math.abs(pt.z - box.minZ);
                const penBottom = Math.abs(box.maxZ - pt.z);
                const minPen = Math.min(penLeft, penRight, penTop, penBottom);
                if (minPen === penLeft) carPos.x -= penLeft + carRadius;
                else if (minPen === penRight) carPos.x += penRight + carRadius;
                else if (minPen === penTop) carPos.z -= penTop + carRadius;
                else carPos.z += penBottom + carRadius;
              }
            }
          }
        }
      }
    }

    return collided;
  }

  // --------------------------------------------------------------------------
  // 建立實心建築物輔助函式 (視覺網格 + 自動註冊碰撞體)
  // --------------------------------------------------------------------------
  createSolidBuilding(w, h, d, x, yBase, z, matIndex = null, addRoofDetail = true) {
    const mat = matIndex !== null
      ? this.buildingMaterials[matIndex % this.buildingMaterials.length]
      : this.buildingMaterials[Math.floor(Math.abs(x * 7 + z * 13)) % this.buildingMaterials.length];

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, yBase + h * 0.5, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    // 註冊實心碰撞體
    this.registerBoxCollider(x, z, w, d, yBase + h, 'building');

    // 屋頂冷氣機房／水塔／避雷針細節（告別單調方塊）
    if (addRoofDetail && h > 16) {
      const penthouse = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.45, 3.2, d * 0.45),
        new THREE.MeshStandardMaterial({ color: 0x2b303a, roughness: 0.7 })
      );
      penthouse.position.set(x, yBase + h + 1.6, z);
      this.scene.add(penthouse);

      if (h > 55) {
        const spire = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.45, 14, 8),
          new THREE.MeshBasicMaterial({ color: 0xff3b30 })
        );
        spire.position.set(x, yBase + h + 9, z);
        this.scene.add(spire);
      }
    }

    return mesh;
  }

  // 掛載發光港式霓虹招牌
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

    const sign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.5, 0.35), mat);
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    this.scene.add(sign);
  }

  // --------------------------------------------------------------------------
  // 1. 西貢海景頂級莊園 (建築級細節：三層玻璃別墅、迴廊、無邊際泳池、停機坪、游艇、棕櫚庭園)
  // --------------------------------------------------------------------------
  _buildSaiKungLuxuryEstate() {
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

    // 莊園海景半島地基平台
    const base = new THREE.Mesh(new THREE.BoxGeometry(165, 3, 175), new THREE.MeshStandardMaterial({ color: 0x2b593f, roughness: 0.85 }));
    base.position.set(-10, 0, 10);
    base.receiveShadow = true;
    this.scene.add(base);

    // 豪華石材地面鋪裝與迴車道
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(115, 0.3, 130), new THREE.MeshStandardMaterial({ color: 0xd8d3c8, roughness: 0.6 }));
    plaza.position.set(-8, 1.55, 12);
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    // --- 主別墅建築群 (位於 X = -34, Z = -10) ---
    // 一樓：挑高大理石基座 ＋ 落地玻璃大廳 ＋ 內部暖光大廳核心
    this.createSolidBuilding(36, 6.5, 24, -34, 1.6, -10, 0, false); // 實心核心碰撞體
    const groundLobby = new THREE.Mesh(new THREE.BoxGeometry(38, 6.4, 26), glassMat);
    groundLobby.position.set(-34, 4.8, -10);
    this.scene.add(groundLobby);

    const lobbyGlow = new THREE.Mesh(new THREE.BoxGeometry(32, 5.2, 20), warmInteriorMat);
    lobbyGlow.position.set(-34, 4.5, -10);
    this.scene.add(lobbyGlow);

    // 二樓：懸挑式現代主義白石＋全景玻璃主臥套房翼
    const floor2Slab = new THREE.Mesh(new THREE.BoxGeometry(44, 0.9, 30), stoneMat);
    floor2Slab.position.set(-32, 8.3, -10);
    floor2Slab.castShadow = true;
    this.scene.add(floor2Slab);

    const floor2Glass = new THREE.Mesh(new THREE.BoxGeometry(34, 5.5, 22), glassMat);
    floor2Glass.position.set(-34, 11.4, -10);
    this.scene.add(floor2Glass);

    const floor2Core = new THREE.Mesh(new THREE.BoxGeometry(28, 4.8, 18), warmInteriorMat);
    floor2Core.position.set(-34, 11.2, -10);
    this.scene.add(floor2Core);

    // 二樓玻璃陽台護欄
    const rail = new THREE.Mesh(new THREE.BoxGeometry(43.5, 1.2, 29.5), glassMat);
    rail.position.set(-32, 9.3, -10);
    this.scene.add(rail);

    // 三樓：頂層空中花園露台與建築遮陽棚架
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(40, 0.9, 26), stoneMat);
    roofSlab.position.set(-33, 14.5, -10);
    this.scene.add(roofSlab);

    for (let i = -16; i <= 16; i += 4) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 22), darkTrimMat);
      beam.position.set(-33 + i, 17.6, -10);
      this.scene.add(beam);
    }

    // 門廊支柱與豪車車棚 (Porte-cochère)
    const carportRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.8, 18), stoneMat);
    carportRoof.position.set(-10, 6.2, -10);
    this.scene.add(carportRoof);

    [[-3, -18], [-3, -2], [-16, -18], [-16, -2]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 4.8, 16), stoneMat);
      col.position.set(px, 3.9, pz);
      this.scene.add(col);
      this.registerBoxCollider(px, pz, 1.1, 1.1, 8, 'pillar');
    });

    // --- 無邊際海景泳池與柚木日光浴甲板 ---
    const deck = new THREE.Mesh(new THREE.BoxGeometry(34, 0.4, 22), woodDeckMat);
    deck.position.set(-32, 1.7, 22);
    this.scene.add(deck);

    const poolWater = new THREE.Mesh(
      new THREE.BoxGeometry(26, 0.5, 13),
      new THREE.MeshStandardMaterial({ color: 0x00d4ff, emissive: 0x0077b6, emissiveIntensity: 0.65, roughness: 0.1 })
    );
    poolWater.position.set(-32, 1.85, 22);
    this.scene.add(poolWater);

    // --- 莊園私人停機坪 (帶 H 標誌與導航地燈) ---
    const helipadTex = createHelipadTexture();
    const helipad = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 14.8, 0.8, 32),
      new THREE.MeshStandardMaterial({ map: helipadTex, roughness: 0.5 })
    );
    helipad.position.set(34, 1.9, -24);
    this.scene.add(helipad);

    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      const padLight = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffb703 })
      );
      padLight.position.set(34 + Math.cos(a) * 13.4, 2.4, -24 + Math.sin(a) * 13.4);
      this.scene.add(padLight);
    }

    // --- 莊園大門牌樓 (FLYLE ESTATE) 與圍牆碰撞體 ---
    const gateSign = this.addNeonSign('FLYLE 私人莊園', 0, 7.2, 68, 0, '#14213d', '#ffd54f');
    [[-11, 68], [11, 68]].forEach(([gx, gz]) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.5, 2.6), stoneMat);
      pillar.position.set(gx, 4.5, gz);
      this.scene.add(pillar);
      this.registerBoxCollider(gx, gz, 2.8, 2.8, 10, 'gate');
    });

    // 左右圍牆 (保留中央 18 米寬車道出口)
    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(62, 4.2, 1.6), stoneMat);
    wallLeft.position.set(-43, 3.2, 68);
    this.scene.add(wallLeft);
    this.registerBoxCollider(-43, 68, 62, 1.8, 6, 'wall');

    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(52, 4.2, 1.6), stoneMat);
    wallRight.position.set(38, 3.2, 68);
    this.scene.add(wallRight);
    this.registerBoxCollider(38, 68, 52, 1.8, 6, 'wall');

    // 庭園棕櫚樹群
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6f4e37 });
    const treeCoords = [[-52, 45], [-16, 48], [18, 48], [46, 35], [-55, -35], [14, -45]];
    treeCoords.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 7.5, 8), trunkMat);
      trunk.position.set(tx, 5.2, tz);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.5, 7), foliageMat);
      crown.position.set(tx, 9.2, tz);
      this.scene.add(trunk, crown);
      this.registerBoxCollider(tx, tz, 1.2, 1.2, 10, 'tree');
    });

    // 私人碼頭與超級遊艇
    const pier = new THREE.Mesh(new THREE.BoxGeometry(8, 0.6, 36), woodDeckMat);
    pier.position.set(58, 1.2, 40);
    this.scene.add(pier);

    const yachtHull = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 24), stoneMat);
    yachtHull.position.set(70, 1.2, 46);
    const yachtCabin = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.5, 13), glassMat);
    yachtCabin.position.set(70, 3.8, 45);
    this.scene.add(yachtHull, yachtCabin);
  }

  // --------------------------------------------------------------------------
  // 2. 海洋與陸地地塊基底
  // --------------------------------------------------------------------------
  _buildSeaAndLandmasses() {
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000), this.waterMaterial);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-1300, -0.5, -1200);
    this.scene.add(sea);

    // 九龍半島陸地
    const kowloonGround = new THREE.Mesh(
      new THREE.BoxGeometry(1900, 2.2, 1800),
      new THREE.MeshStandardMaterial({ color: 0x1f242d, roughness: 0.85 })
    );
    kowloonGround.position.set(-1450, 0.1, -1350);
    kowloonGround.receiveShadow = true;
    this.scene.add(kowloonGround);

    // 香港島陸地（中環／灣仔）
    const hkIslandGround = new THREE.Mesh(
      new THREE.BoxGeometry(1700, 2.2, 1400),
      new THREE.MeshStandardMaterial({ color: 0x1e232c, roughness: 0.85 })
    );
    hkIslandGround.position.set(-2650, 0.1, -2650);
    hkIslandGround.receiveShadow = true;
    this.scene.add(hkIslandGround);
  }

  // --------------------------------------------------------------------------
  // 3. 西貢盤山公路、飛鵝山隧道護欄與山腰豪宅別墅群
  // --------------------------------------------------------------------------
  _buildHighwayAndMountainRoad() {
    const pts = SAMPLED_ROAD_POINTS;
    const roadWidth = 22;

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

    // 沿山路鋪設山體支撐柱、防撞護欄、路燈、山腰別墅與綠樹
    const mountainMat = new THREE.MeshStandardMaterial({ color: 0x244c36, roughness: 0.9 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.3 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 });
    const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xffe082 });

    for (let i = 8; i < pts.length - 5; i += 4) {
      const p = pts[i];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const tangent = new THREE.Vector3().subVectors(next, p).normalize();
      const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      const yaw = Math.atan2(tangent.x, tangent.z);

      // 高架橋／山路路基支撐墩
      if (p.y > 2.2) {
        const pier = new THREE.Mesh(
          new THREE.BoxGeometry(roadWidth + 1.5, p.y + 2, 14),
          new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
        );
        pier.position.set(p.x, (p.y - 2) * 0.5, p.z);
        pier.rotation.y = yaw;
        this.scene.add(pier);
      }

      // 左右雙側防撞護欄（山路段防止衝出懸崖）
      [-1, 1].forEach((side) => {
        const edgePos = p.clone().addScaledVector(right, side * (roadWidth * 0.5 + 0.4));
        const guardrail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.1, 15), railMat);
        guardrail.position.set(edgePos.x, p.y + 0.55, edgePos.z);
        guardrail.rotation.y = yaw;
        this.scene.add(guardrail);

        if (p.y > 6) {
          this.registerBoxCollider(edgePos.x, edgePos.z, 1.2, 1.2, p.y + 3, 'guardrail');
        }
      });

      // 每隔一段設置香港標準路燈
      if (i % 12 === 0) {
        const lampPos = p.clone().addScaledVector(right, roadWidth * 0.48);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 8.5, 6), poleMat);
        pole.position.set(lampPos.x, p.y + 4.2, lampPos.z);
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 0.4), lampBulbMat);
        bulb.position.set(lampPos.x - right.x * 0.8, p.y + 8.3, lampPos.z - right.z * 0.8);
        bulb.rotation.y = yaw;
        this.scene.add(pole, bulb);
      }

      // 山路段（Z 在 -220 到 -1050 之間）：生成真實起伏的山峰與飛鵝山半山豪宅
      if (p.z < -220 && p.z > -1050 && i % 16 === 0) {
        const hillPos = p.clone().addScaledVector(right, -55);
        const hillHeight = 45 + (i % 5) * 18;
        const hill = new THREE.Mesh(new THREE.ConeGeometry(75, hillHeight, 7), mountainMat);
        hill.position.set(hillPos.x, hillHeight * 0.45, hillPos.z);
        this.scene.add(hill);
        this.registerBoxCollider(hillPos.x, hillPos.z, 65, 65, hillHeight, 'mountain');

        // 山路旁建造幾座半山獨立別墅與茶座
        const villaPos = p.clone().addScaledVector(right, 26);
        this.createSolidBuilding(16, 9, 14, villaPos.x, p.y - 0.5, villaPos.z, 2, true);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 4. 啟德主場館區 (紫色巨蛋 ＋ 演唱會鐳射舞台光束)
  // --------------------------------------------------------------------------
  _buildKaiTakDistrict() {
    const kt = HK_LANDMARKS.kaitak.pos;
    // 主場館基座與實心碰撞
    this.createSolidBuilding(110, 14, 110, kt.x + 85, 1.0, kt.z - 65, 0, false);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(54, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.52),
      new THREE.MeshStandardMaterial({
        color: 0x7209b7,
        emissive: 0x3a0ca3,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.75
      })
    );
    dome.position.set(kt.x + 85, 14, kt.z - 65);
    this.scene.add(dome);

    this.addNeonSign('啟德主場館 FLYLE 演唱會', kt.x + 30, 18, kt.z - 25, Math.PI * 0.25, '#240046', '#ff007f');
  }

  // --------------------------------------------------------------------------
  // 5. 九龍密集霓虹街區 ＆ 中環開明特首政總＋金融摩天樓群
  // --------------------------------------------------------------------------
  _buildKowloonAndCentralCity() {
    const neonCatalog = [
      ['龍鳳茶餐廳', '#7f1d1d', '#ff4d4d'],
      ['九龍冰室', '#0f4c5c', '#00f5d4'],
      ['廟街大押', '#4a0404', '#ffb703'],
      ['旺角雲吞麵', '#1d3557', '#4cc9f0'],
      ['維港海鮮酒家', '#590d22', '#ff758f'],
      ['KTV 歌王爭霸', '#240046', '#c77dff'],
      ['中環金融中心', '#0b2545', '#38bdf8']
    ];

    // 九龍東／土瓜灣／尖沙咀高密度真實感街區建築（避開主幹道中心線）
    let idx = 0;
    for (let x = -2150; x <= -1020; x += 68) {
      for (let z = -1950; z <= -1180; z += 68) {
        if (this._isNearRoad(x, z, 34)) continue;
        // 避開啟德主場館廣場
        if (Math.hypot(x - (HK_LANDMARKS.kaitak.pos.x + 85), z - (HK_LANDMARKS.kaitak.pos.z - 65)) < 95) continue;

        idx++;
        const w = 32 + (idx % 3) * 8;
        const d = 32 + ((idx + 1) % 3) * 8;
        const h = 28 + ((idx * 17) % 68);
        const matIdx = (idx % 3) + 2; // 住宅與商住大廈材質

        this.createSolidBuilding(w, h, d, x, 1.0, z, matIdx, true);

        // 臨街建築自動掛出港式霓虹燈牌
        if (idx % 2 === 0) {
          const [txt, bg, glow] = neonCatalog[idx % neonCatalog.length];
          this.addNeonSign(txt, x + w * 0.5 + 3.4, 9 + (idx % 3) * 4, z, 0, bg, glow);
        }
      }
    }

    // 中環政府總部（經典「門常開」雙塔拱門造型）
    const ct = HK_LANDMARKS.central.pos;
    this.createSolidBuilding(24, 46, 28, ct.x - 65, 1.0, ct.z - 55, 0, false);
    this.createSolidBuilding(24, 46, 28, ct.x - 15, 1.0, ct.z - 55, 0, false);
    const govBridge = new THREE.Mesh(
      new THREE.BoxGeometry(76, 12, 28),
      this.buildingMaterials[0]
    );
    govBridge.position.set(ct.x - 40, 41, ct.z - 55);
    this.scene.add(govBridge);
    this.addNeonSign('香港特別行政區政府總部', ct.x - 40, 26, ct.z - 39, 0, '#023e8a', '#00e5ff');

    // 中環超摩天金融大廈群 (IFC / 中銀風格高塔)
    for (let x = -2950; x <= -2250; x += 82) {
      for (let z = -2950; z <= -2200; z += 82) {
        if (this._isNearRoad(x, z, 38)) continue;
        if (Math.hypot(x - (ct.x - 40), z - (ct.z - 55)) < 75) continue;

        idx++;
        const w = 38 + (idx % 2) * 10;
        const d = 38 + ((idx + 1) % 2) * 10;
        const h = 85 + ((idx * 29) % 145);
        this.createSolidBuilding(w, h, d, x, 1.0, z, idx % 2, true);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 6. 維多利亞港斜拉跨海大橋
  // --------------------------------------------------------------------------
  _buildHarbourBridge() {
    const towerMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.3 });
    const cableMat = new THREE.LineBasicMaterial({ color: 0xffd54f });

    [0.84, 0.91].forEach((t) => {
      const p = mainHighwayCurve.getPoint(t);
      const tangent = mainHighwayCurve.getTangent(t);
      const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      [-12.5, 12.5].forEach((offset) => {
        const tx = p.x + right.x * offset;
        const tz = p.z + right.z * offset;
        const tower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 85, 3.2), towerMat);
        tower.position.set(tx, 42, tz);
        this.scene.add(tower);
        this.registerBoxCollider(tx, tz, 3.6, 3.6, 85, 'bridge_tower');

        // 橋塔斜拉鋼索
        for (let s = -45; s <= 45; s += 15) {
          if (s === 0) continue;
          const deckPt = new THREE.Vector3(tx + tangent.x * s, p.y + 0.5, tz + tangent.z * s);
          const topPt = new THREE.Vector3(tx, 78, tz);
          const lineGeo = new THREE.BufferGeometry().setFromPoints([topPt, deckPt]);
          this.scene.add(new THREE.Line(lineGeo, cableMat));
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 7. 香港動態交通車流（紅色的士、雙層巴士、狗仔採訪車）
  // --------------------------------------------------------------------------
  _spawnCityTraffic() {
    const vehicleSpecs = [
      { w: 2.1, h: 1.5, l: 4.5, color: 0xd90429 }, // 香港紅色的士
      { w: 2.6, h: 4.1, l: 10.5, color: 0xf77f00 }, // 雙層巴士
      { w: 2.2, h: 1.9, l: 4.9, color: 0xf8f9fa }  // 狗仔採訪休旅車
    ];

    for (let i = 0; i < 24; i++) {
      const spec = vehicleSpecs[i % vehicleSpecs.length];
      const car = new THREE.Mesh(
        new THREE.BoxGeometry(spec.w, spec.h, spec.l),
        new THREE.MeshStandardMaterial({ color: spec.color, metalness: 0.4, roughness: 0.35 })
      );
      this.scene.add(car);
      this.trafficCars.push({
        mesh: car,
        u: (i / 24),
        speed: 0.0045 + (i % 3) * 0.0012,
        laneOffset: (i % 2 === 0 ? 4.8 : -4.8),
        dir: (i % 2 === 0 ? 1 : -1),
        halfH: spec.h * 0.5
      });
    }
  }

  _isNearRoad(x, z, threshold) {
    for (let i = 0; i < SAMPLED_ROAD_POINTS.length; i += 3) {
      const rp = SAMPLED_ROAD_POINTS[i];
      if (Math.hypot(x - rp.x, z - rp.z) < threshold) return true;
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // 8. 取得任意 (X, Z) 位置的精準地面／山路高程
  // --------------------------------------------------------------------------
  getGroundHeight(x, z) {
    // 1. 西貢莊園平台範圍
    if (x > -95 && x < 85 && z > -78 && z < 98) {
      return 1.65;
    }

    // 2. 搜尋最近的道路採樣點，讓車順著西貢山路平滑爬坡與下坡
    let minDistSq = Infinity;
    let nearestY = 1.15;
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

    // 若在道路或路肩 26 公尺內，回傳道路高度
    if (minDistSq < 26 * 26) {
      return nearestY + 0.08;
    }

    return 1.15;
  }

  // --------------------------------------------------------------------------
  // 9. 完整香港動態天氣與光影系統 (晴天 / 黃昏 / 夜景 / 紅雨 / 黑雨雷暴)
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

    // 閃電瞬時光源
    this.lightningLight = new THREE.PointLight(0xdbeafe, 0, 3500);
    this.scene.add(this.lightningLight);

    // 3D 雨絲粒子系統 (6,000 道高速雨滴跟隨玩家視野)
    const rainCount = 6000;
    const rainGeo = new THREE.BufferGeometry();
    const rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 260;
      rainPositions[i * 3 + 1] = Math.random() * 140;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 260;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));

    const rainMat = new THREE.PointsMaterial({
      color: 0xbde0fe,
      size: 0.65,
      transparent: true,
      opacity: 0.72
    });
    this.rainSystem = new THREE.Points(rainGeo, rainMat);
    this.rainSystem.visible = false;
    this.scene.add(this.rainSystem);
  }

  setWeather(mode) {
    this.weatherMode = mode;
    const presets = {
      sunny: {
        bg: 0x4ea8de, fog: 0x8ecae6, fogDensity: 0.00028,
        sunColor: 0xfff8e7, sunInt: 2.8, hemiInt: 1.45,
        winGlow: 0.08, neonGlow: 0.6, roadRough: 0.72, rain: false
      },
      sunset: {
        bg: 0x1d1e3a, fog: 0x3d2c4e, fogDensity: 0.00042,
        sunColor: 0xff9e44, sunInt: 2.4, hemiInt: 1.15,
        winGlow: 0.42, neonGlow: 1.45, roadRough: 0.62, rain: false
      },
      night: {
        bg: 0x050811, fog: 0x090f20, fogDensity: 0.00048,
        sunColor: 0x4361ee, sunInt: 0.55, hemiInt: 0.65,
        winGlow: 0.75, neonGlow: 2.1, roadRough: 0.55, rain: false
      },
      rain: {
        bg: 0x16212e, fog: 0x22303f, fogDensity: 0.0011,
        sunColor: 0x90a4ae, sunInt: 0.95, hemiInt: 0.85,
        winGlow: 0.65, neonGlow: 1.9, roadRough: 0.14, rain: true
      },
      storm: {
        bg: 0x080c12, fog: 0x101722, fogDensity: 0.00175,
        sunColor: 0x64748b, sunInt: 0.45, hemiInt: 0.55,
        winGlow: 0.82, neonGlow: 2.35, roadRough: 0.08, rain: true
      }
    };

    const cfg = presets[mode] || presets.sunset;
    this.baseBgColor = new THREE.Color(cfg.bg);
    this.scene.background = this.baseBgColor.clone();
    this.scene.fog.color.setHex(cfg.fog);
    this.scene.fog.density = cfg.fogDensity;

    this.sunLight.color.setHex(cfg.sunColor);
    this.sunLight.intensity = cfg.sunInt;
    this.hemiLight.intensity = cfg.hemiInt;

    // 濕滑路面鏡面反射（下雨時路面變濕亮，倒映霓虹燈）
    this.roadMaterial.roughness = cfg.roadRough;

    // 調整摩天樓窗戶與霓虹燈發光強度
    this.buildingMaterials.forEach((m) => { m.emissiveIntensity = cfg.winGlow; });
    this.neonMaterials.forEach((m) => { m.emissiveIntensity = cfg.neonGlow; });

    this.rainSystem.visible = cfg.rain;
  }

  getRoadGripMultiplier() {
    if (this.weatherMode === 'storm') return 0.68; // 黑雨路滑，煞車與過彎更具挑戰
    if (this.weatherMode === 'rain') return 0.82;
    return 1.0;
  }

  setNavBeacon(targetPos, color = 0xffd54f) {
    this.navBeacon.position.set(targetPos.x, 325, targetPos.z);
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

    // 更新太陽陰影跟隨主角位置（確保 15 公里地圖全程有即時高精度陰影）
    if (playerPos) {
      this.sunLight.position.set(playerPos.x + 260, playerPos.y + 420, playerPos.z + 200);
      this.sunLight.target.position.copy(playerPos);
      this.sunLight.target.updateMatrixWorld();
    }

    // 更新香港動態車流
    for (const tc of this.trafficCars) {
      tc.u = (tc.u + tc.speed * tc.dir * dt + 1) % 1;
      const pt = mainHighwayCurve.getPointAt(tc.u);
      const tan = mainHighwayCurve.getTangentAt(tc.u);
      const right = new THREE.Vector3(-tan.z, 0, tan.x).normalize();

      tc.mesh.position.set(
        pt.x + right.x * tc.laneOffset,
        pt.y + tc.halfH,
        pt.z + right.z * tc.laneOffset
      );
      tc.mesh.rotation.y = Math.atan2(tan.x * tc.dir, tan.z * tc.dir);
    }

    // 更新暴雨粒子與黑雨閃電特效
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
