# MCP-011 Spec：多視窗序列狀態一致性

## 目標

快速設定面板與主視窗對同一個 Rust `AppState` 呈現一致的序列狀態；快速面板不得在後端已清空時持續顯示可貼上內容。

## 成功定義

- 快速設定面板首次載入、重新顯示、持續顯示時，都能收斂到最新後端快照。
- `sequence-updated` 正常送達時維持即時更新。
- 快速面板曾漏接事件時，不需重啟應用即可自動恢復。
- 較舊的非同步快照不得覆寫較新的事件結果。

## In Scope

- 快速設定面板狀態訂閱與 reconciliation。
- 快速設定面板 empty／success 狀態同步。
- 產品規格與任務紀錄更新。
- 前端建置、lint、Rust 核心測試與呼叫點回歸。

## Out of Scope

- 改變 Rust `SequenceState` schema。
- 新增資料庫或跨啟動持久化。
- 改變剪貼擷取、貼上順序、重複輪次或自動清空語意。
- 改變 NSPanel 定位、釘選、焦點或多螢幕行為。
- 版本號與發布產物。

## 不可變契約

- Rust `AppState` 是唯一可信狀態來源。
- 剪貼文字內容必須逐字保真。
- 快速面板的設定 slider 與跳轉操作仍透過既有 IPC command。
- 事件更新優先於更早開始的 reconciliation 請求。

## 驗收條件

1. 後端 `items=[]` 時，快速面板在一次同步週期內顯示 empty，不得顯示舊項目或 NEXT。
2. 後端有項目時，快速面板顯示的 `items`、`current_index`、`target_length`、`repeat_count` 與同一份快照一致。
3. 正常 `sequence-updated` 事件會立即更新快速面板。
4. 模擬漏接事件後，快速面板仍會藉由 reconciliation 自動更新。
5. reconciliation 進行中若收到較新事件，較舊請求完成時不得覆寫新事件。
6. reconciliation 失敗時記錄錯誤、保留最後可用畫面，後續同步可恢復。
7. `npm run build`、`npm run lint`、`cargo test`、`cargo check` 全部通過；既存第三方 warning 可記錄但不可誤報為新失敗。

## 依賴與風險

- 依賴既有 `get_sequence_state` IPC 與 `sequence-updated` event。
- medium risk：多視窗非同步事件與快照可能發生競態；需以請求序號及事件世代防止倒退。

## 人工核准與 Rollback

- 不涉及高風險 shared/global 契約，不需額外人工核准。
- 若 reconciliation 造成 CPU／IPC 異常或狀態倒退，回退 `QuickPanel.tsx` 的同步控制邏輯與文件更新即可；Rust 狀態不受影響。

## recommendations

[]

## nextActions

[
  {
    "id": "NEXT-MCP-011-SPEC-1",
    "title": "依規格實作並驗證多視窗同步",
    "status": "pending"
  }
]
