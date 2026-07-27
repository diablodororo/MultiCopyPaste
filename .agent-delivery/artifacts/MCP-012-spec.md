# MCP-012 Spec：快速面板清空功能

## 目標與成功定義

使用者可從快速設定面板清空完整序列狀態，清空結果與主視窗既有功能完全一致。

## In Scope

- 快速面板佇列區新增清空按鈕。
- 空佇列停用、成功套用、失敗保留及無障礙標籤。
- 產品規格與任務紀錄。

## Out of Scope

- 新增確認對話框、復原功能或持久化。
- 修改 Rust state、IPC schema、主視窗清空流程。
- 改變其他快速面板操作。

## 驗收條件

1. 有項目時清空按鈕可操作，呼叫既有 `clear_sequence`。
2. 成功後快速面板顯示空佇列，主視窗亦收到空狀態。
3. 空佇列時按鈕 disabled。
4. command 失敗時保留畫面並輸出錯誤。
5. 按鈕具有中英文文案、title、aria-label 與可辨識的垃圾桶圖示。
6. 320px 面板寬度下標題、數量與按鈕不重疊。
7. build、lint、Rust tests 與 diff check 通過。

## 風險、依賴與 Rollback

- 依賴既有 `clear_sequence` 與 `clearAll` i18n。
- 無人工核准需求。
- Rollback 僅回退 QuickPanel、CSS 與文件新增內容。

## recommendations

[]

## nextActions

[]
