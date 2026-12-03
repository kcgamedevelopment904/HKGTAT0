FLYLE：巨星特首 — HK Island 街景整合版

安裝／部署
1. 解壓整個 ZIP，保留 index.html、hk-map-3d.js、hk-island-compiled.js、hk-island-street-scene.js、hk-island-roadmap.png 及 audio 資料夾的相對位置。
2. 將解壓後的所有檔案直接放入 GitHub Pages 的 HKGTAT0 儲存庫根目錄。
3. 在 GitHub Pages 啟用該儲存庫後，以 Pages 網址開啟 index.html。
4. 不需要 Node.js、npm 或後端服務；Three.js 仍由 index.html 中的 import map 從 esm.sh 載入，因此遊玩時需要網絡連線。

地圖資料轉換
- 來源：使用者提供的 OMSI「HK Island V2.6」資料包。
- 轉換了 239 個 tile 地圖區塊的地形／地圖點陣資料，以及 map 檔內的道路 spline 連線；約 26.4% 的遊戲格網節點有原始 tile 覆蓋。
- 原始地形為每 300m tile、61x61（5m）高程網格；轉為遊戲使用的 10m 格網。
- 道路匯出為 7,811 段線段，遊戲啟動時由 Three.js 建立路面網格。
- 從 239 個 .map tile 解析出 10,804 個物件位置，包括 248 個建築物、2,118 棵樹木、1,139 個街燈、496 個巴士站棚、588 個巴士站標記、258 個行人、1,772 個車輛、729 組交通燈、183 個橋墩、420 個路樁、1,292 個交通標誌／路面標記、1,108 支燈柱及 453 個其他街道物件。
- 新增 hk-island-street-scene.js，將 OMSI 物件的原始位置及朝向提供給 Three.js，按類別建立批次 3D 街景替代模型；建築物放在來源物件位置，樹木、街燈、巴士站棚、路牌、道路標記、交通設施、行人及車輛亦按來源位置呈現。
- 座標轉換：X = tileX*300 + localX；Z = -tileY*300 - localZ。
- 海面高度取自來源 .water 檔案的 -5m 設定。

重要限制
- 原始壓縮檔沒有附上 map 檔引用的外部 Sceneryobjects、Vehicles、Splines 資產（例如 .sco、.o3d、.sli 及其模型材質）。因此本版本使用來源 .map 的原始物件座標與朝向，重新建立 Three.js 替代外形，並非原版 OMSI 3D 模型的逐件移植；建築外觀、招牌、交通設施細節屬近似呈現。
- 原始壓縮檔只提供部分 OMSI tile 區域，並沒有覆蓋遊戲目前整個地圖範圍。原始資料存在的位置優先使用來源地形、道路及 roadmap 紋理；沒有來源 tile 的位置，以原專案舊版程序生成地形補位。因此此版本是「OMSI 原始資料 + 舊版近似地形補位」的混合地圖，不應當成全港島測量級 DEM。
- 車流目前仍沿用原專案的導引曲線，地面道路網格則已換成 OMSI 道路資料；動態車流路徑未逐條綁定至所有原始 spline。
- 已作 JavaScript 語法檢查及地圖物件資料載入檢查；仍需在實際 Chrome／Edge 及已發布的 GitHub Pages 網址測試畫面、碰撞和效能。

所有遊戲資產均使用相對路徑，適用於 GitHub Pages 專案子路徑部署。
