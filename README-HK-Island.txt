FLYLE：巨星特首 — HK Island 地圖整合版

安裝／部署
1. 解壓整個 ZIP，保留 index.html、hk-map-3d.js、hk-island-compiled.js、hk-island-roadmap.png 及 audio 資料夾的相對位置。
2. 將解壓後的所有檔案直接放入 GitHub Pages 的 HKGTAT0 儲存庫根目錄。
3. 在 GitHub Pages 啟用該儲存庫後，以 Pages 網址開啟 index.html。
4. 不需要 Node.js、npm 或後端服務；Three.js 仍由 index.html 中的 import map 從 esm.sh 載入，因此遊玩時需要網絡連線。

地圖資料轉換
- 來源：使用者提供的 OMSI「HK Island V2.6」資料包。
- 轉換了 239 個 tile 地圖區塊的地形／地圖點陣資料，以及 map 檔內的道路 spline 連線；約 26.4% 的遊戲格網節點有原始 tile 覆蓋。
- 原始地形為每 300m tile、61x61（5m）高程網格；轉為遊戲使用的 10m 格網。
- 道路匯出為 7,811 段線段，遊戲啟動時由 Three.js 建立路面網格。
- 座標轉換：X = tileX*300 + localX；Z = -tileY*300 - localZ。
- 海面高度取自來源 .water 檔案的 -5m 設定。

重要限制
- 原始壓縮檔只提供部分 OMSI tile 區域，並沒有覆蓋遊戲目前整個地圖範圍。原始資料存在的位置優先使用來源地形、道路及 roadmap 紋理；沒有來源 tile 的位置，以原專案舊版程序生成地形補位。因此此版本是「OMSI 原始資料 + 舊版近似地形補位」的混合地圖，不應當成全港島測量級 DEM。
- 遊戲仍使用現有的程序化城市建築；未把 OMSI 外部 O3D／SCO 場景模型完整轉換成 Three.js 模型。
- 車流目前仍沿用原專案的導引曲線，地面道路網格則已換成 OMSI 道路資料；車流路徑未逐條綁定至所有原始 spline。
- 本次已作 JavaScript 語法檢查及資料載入測試；沒有在真實瀏覽器及已發布的 GitHub Pages 網址上完成端到端測試。

所有遊戲資產均使用相對路徑，適用於 GitHub Pages 專案子路徑部署。
