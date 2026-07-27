# MCP-011 Plan：快速設定面板狀態同步

## 實作順序

### 1. 快速設定面板 reconciliation

- 目標檔：`src/QuickPanel.tsx`
- 非目標檔：`src/App.tsx`、`src-tauri/src/state.rs`、`src-tauri/src/clipboard.rs`
- 輸入：`get_sequence_state` 快照、`sequence-updated` 事件、頁面顯示／focus 時機。
- 輸出：同一個 `applyState` 套用完整快速面板狀態。
- 實作：
  - 先完成事件訂閱，再取得初始快照。
  - 可見期間定期向後端 reconciliation，彌補隱藏 WebView 漏接事件。
  - 以 request id 防止多個快照倒序套用。
  - 以 event generation 防止事件後返回的舊快照覆寫新結果。
  - focus／visibility 恢復時立即同步。
- 錯誤路徑：IPC 失敗記錄 console error，下次週期重試，不清空現有畫面。
- 保留契約：設定操作、跳轉、語言、釘選、Esc、開主視窗與離開行為不變。

### 2. 產品契約與更新紀錄

- 目標檔：`docs/PRODUCT_SPEC.md`、`docs/TASKS.md`
- 輸出：明確記錄 Rust 單一狀態來源、事件即時同步、顯示時 reconciliation、empty state 一致性。
- 非目標：不調整版本號或發布里程碑。

### 3. 驗證與回歸

- 前端：`npm run build`、`npm run lint`
- 後端：於 `src-tauri` 執行 `cargo test`、`cargo check`
- 呼叫點：
  - `QuickPanel.tsx` 初始載入、事件、focus、visibility、reconciliation、cleanup
  - `App.tsx` clear command 回傳值與事件來源
  - `lib.rs` 所有 mutation 的 `sequence-updated`
  - `clipboard.rs` copy／paste 的 `sequence-updated`
- UI 四態：loading 不阻塞、empty 清除舊項目、error 可重試、success 完整套用。
- Rollback：只回退本卡 diff，不變更 Rust state 或使用者資料。

## dependency

- 無外部依賴。
- 實作前需通過 Ready gate 並切換至 `fix/quick-panel-state-sync`。

## recommendations

[]

## nextActions

[
  {
    "id": "NEXT-MCP-011-PLAN-1",
    "title": "通過 Ready gate 並進入 Implementing",
    "status": "pending",
    "command": "pm-board gate MCP-011 ready"
  }
]
