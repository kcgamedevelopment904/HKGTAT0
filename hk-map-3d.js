import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { TilesRenderer } from '3d-tiles-renderer';
import { GoogleCloudAuthPlugin } from '3d-tiles-renderer/plugins';

// ============================================================================
// 1. WGS84 地球座標 (ECEF) <-> 香港西貢本地遊戲座標 (ENU: +X東, +Y上, -Z北)
// ============================================================================
const WGS84_A = 6378137.0;
const WGS84_E2 = 0.00669437999014;

// 遊戲世界原點 (0, 0, 0) 錨定於西貢海景豪宅區
export const ORIGIN_COORDS = {
  lat: 22.3818,
  lon: 114.2725,
  alt: 15.0
};

export function latLonAltToECEF(latDeg, lonDeg, alt = 0) {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const sinLat = Math.sin(lat), cosLat = Math.cos(lat);
  const sinLon = Math.sin(lon), cosLon = Math.cos(lon);
  const N = WGS84_A / Math.sqrt(1 - WGS84_E2 * sinLat * sinLat);
  return new THREE.Vector3(
    (N + alt) * cosLat * cosLon,
    (N + alt) * cosLat * sinLon,
    (N * (1 - WGS84_E2) + alt) * sinLat
  );
}

export function buildEcefToLocalMatrix(latDeg, lonDeg, alt = 0) {
  const originECEF = latLonAltToECEF(latDeg, lonDeg, alt);
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);

  const east  = new THREE.Vector3(-Math.sin(lon), Math.cos(lon), 0);
  const north = new THREE.Vector3(-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat));
  const up    = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat));
  const south = north.clone().negate(); // Three.js +Z 朝南 (-Z 朝北)

  const rotMat = new THREE.Matrix4().makeBasis(east, up, south).transpose();
  const transMat = new THREE.Matrix4().makeTranslation(-originECEF.x, -originECEF.y, -originECEF.z);
  return rotMat.multiply(transMat);
}

const ecefToLocalMatrix = buildEcefToLocalMatrix(ORIGIN_COORDS.lat, ORIGIN_COORDS.lon, ORIGIN_COORDS.alt);

export function gpsToLocalXZ(lat, lon) {
  const p = latLonAltToECEF(lat, lon, ORIGIN_COORDS.alt).applyMatrix4(ecefToLocalMatrix);
  return new THREE.Vector3(p.x, 0, p.z);
}

// ============================================================================
// 2. 香港 1:1 真實核心地標 GPS 資料庫
// ============================================================================
export const HK_LANDMARKS = {
  saikung: { id: 'saikung', name: '西貢海景豪宅莊園', lat: 22.3818, lon: 114.2725, color: 0xffd54f },
  kaitak:  { id: 'kaitak',  name: '啟德主場館（演唱會）', lat: 22.3085, lon: 114.2130, color: 0xff006e },
  central: { id: 'central', name: '中環政府總部（政務）', lat: 22.2815, lon: 114.1655, color: 0x00e5ff },
  tst:     { id: 'tst',     name: '尖沙咀星光大道海濱', lat: 22.2930, lon: 114.1742, color: 0xff9100 },
  peak:    { id: 'peak',    name: '太平山頂凌霄閣', lat: 22.2711, lon: 114.1498, color: 0x76ff03 }
};

Object.values(HK_LANDMARKS).forEach((lm) => {
  lm.pos = gpsToLocalXZ(lm.lat, lm.lon);
});

// ============================================================================
// 3. 獨立 3D 香港地圖引擎類別 (HKMapEngine)
// ============================================================================
export class HKMapEngine {
  constructor(scene, camera, renderer) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.tilesRenderer = null;

    // 預載 Draco 幾何解壓器（支援 Google 3D Tiles 與政府 Open3Dhk）
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('https://unpkg.com/three@0.170.0/examples/jsm/libs/draco/gltf/');

    // 射線檢測器（讓超跑與角色精準貼合真實地形起伏）
    this.raycaster = new THREE.Raycaster();
    this.downDir = new THREE.Vector3(0, -1, 0);

    // 內建 1:1 預設概念地標群組（在未載入外部 3D Tiles 時顯示）
    this.fallbackGroup = new THREE.Group();
    this.scene.add(this.fallbackGroup);
    this._buildFallbackWorld();

    // 任務導航光柱
    this.navBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 10, 800, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    this.navBeacon.visible = false;
    this.scene.add(this.navBeacon);
  }

  // 建立未載入外部圖磚時的 1:1 比例西貢豪宅與香港地標基底
  _buildFallbackWorld() {
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(50000, 50000),
      new THREE.MeshStandardMaterial({ color: 0x072540, roughness: 0.22, metalness: 0.72 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -0.5;
    this.fallbackGroup.add(sea);

    const addBox = (w, h, d, color, x, y, z, emissive = 0x000000) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.25, emissive })
      );
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      this.fallbackGroup.add(m);
      return m;
    };

    // 西貢海景莊園基地 (原點 0,0,0)
    addBox(120, 2, 120, 0x2d6a4f, 0, 0, 0);
    addBox(34, 12, 22, 0xf8f9fa, -26, 7, -22);      // 現代豪宅主體
    addBox(28, 5, 18, 0xe9ecef, -24, 15.5, -22);     // 海景露台
    addBox(18, 0.4, 10, 0x00b4d8, -26, 1.2, 2, 0x0077b6); // 無邊際泳池

    // 豪宅私人停機坪
    const helipad = new THREE.Mesh(
      new THREE.CylinderGeometry(13, 13, 0.6, 32),
      new THREE.MeshStandardMaterial({ color: 0x2b2d42 })
    );
    helipad.position.set(26, 1.1, -20);
    this.fallbackGroup.add(helipad);

    // 1:1 啟德主場館（距離西貢約 10.24 km）
    const kt = HK_LANDMARKS.kaitak.pos;
    addBox(160, 2, 160, 0x1d3557, kt.x, 0, kt.z);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(48, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xff006e, emissive: 0x590d22, roughness: 0.25 })
    );
    dome.position.set(kt.x, 1, kt.z);
    this.fallbackGroup.add(dome);

    // 1:1 中環政府總部與摩天大樓（距離西貢約 15.65 km）
    const ct = HK_LANDMARKS.central.pos;
    addBox(220, 2, 220, 0x2b2d42, ct.x, 0, ct.z);
    addBox(55, 32, 36, 0x4cc9f0, ct.x, 17, ct.z - 25, 0x023e8a);
    addBox(24, 140, 24, 0x1e293b, ct.x - 45, 71, ct.z + 20, 0x0f172a);
    addBox(26, 115, 26, 0x334155, ct.x + 45, 58, ct.z + 15, 0x1e293b);
  }

  // 載入真實 3D Tiles（Google Photorealistic 3D Tiles 或政府 Open3Dhk tileset.json）
  loadTileset(sourceType, inputValue, onStatus = () => {}) {
    const cleanVal = (inputValue || '').trim();
    if (!cleanVal) {
      onStatus('請先輸入 Google API Key 或 tileset.json 網址！', true);
      return false;
    }

    this.unloadTileset(false);

    let url = cleanVal;
    if (sourceType === 'google') {
      url = `https://tile.googleapis.com/v1/3dtiles/root.json?key=${encodeURIComponent(cleanVal)}`;
    }

    const tiles = new TilesRenderer(url);
    tiles.fetchOptions.mode = 'cors';
    tiles.errorTarget = 8;

    if (sourceType === 'google') {
      tiles.registerPlugin(new GoogleCloudAuthPlugin({ apiToken: cleanVal }));
    }

    const gltfLoader = new GLTFLoader(tiles.manager);
    gltfLoader.setDRACOLoader(this.dracoLoader);
    tiles.manager.addHandler(/\.gltf$/i, gltfLoader);
    tiles.manager.addHandler(/\.glb$/i, gltfLoader);

    // 將地球座標系無縫對齊西貢本地原點
    tiles.group.matrixAutoUpdate = false;
    tiles.group.matrix.copy(ecefToLocalMatrix);

    tiles.setCamera(this.camera);
    tiles.setResolutionFromRenderer(this.camera, this.renderer);
    this.scene.add(tiles.group);

    this.tilesRenderer = tiles;
    this.fallbackGroup.visible = false;
    onStatus('🌍 正在串流載入真實香港 3D Tiles 建築與地形...', false);
    return true;
  }

  // 卸載外部 3D Tiles 並切回內建 1:1 基地場景
  unloadTileset(restoreFallback = true) {
    if (this.tilesRenderer) {
      this.scene.remove(this.tilesRenderer.group);
      this.tilesRenderer.dispose();
      this.tilesRenderer = null;
    }
    if (restoreFallback) {
      this.fallbackGroup.visible = true;
    }
  }

  // 取得指定 (X, Z) 位置的真實地表高度 Y
  getGroundHeight(x, z, referenceY = 50) {
    if (!this.tilesRenderer) {
      return 1.1; // 內建基底平面高度
    }
    const origin = new THREE.Vector3(x, referenceY + 180, z);
    this.raycaster.set(origin, this.downDir);
    this.raycaster.firstHitOnly = true;
    const hits = this.raycaster.intersectObjects(this.tilesRenderer.group.children, true);
    return hits.length > 0 ? hits[0].point.y : null;
  }

  // 設定目標導航光柱
  setNavBeacon(targetPos, color = 0xffd54f) {
    this.navBeacon.position.set(targetPos.x, 400, targetPos.z);
    this.navBeacon.material.color.setHex(color);
    this.navBeacon.visible = true;
  }

  clearNavBeacon() {
    this.navBeacon.visible = false;
  }

  onResize() {
    if (this.tilesRenderer) {
      this.tilesRenderer.setResolutionFromRenderer(this.camera, this.renderer);
    }
  }

  update(dt) {
    if (this.navBeacon.visible) {
      this.navBeacon.rotation.y += 1.2 * dt;
    }
    if (this.tilesRenderer) {
      this.camera.updateMatrixWorld();
      this.tilesRenderer.update();
    }
  }
}
