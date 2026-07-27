# MCP-012 Plan：快速面板清空功能

1. 在 `QuickPanel.tsx` 匯入垃圾桶圖示，新增呼叫 `clear_sequence` 並套用回傳狀態的 handler。
2. 在佇列標題列加入清空按鈕；`items.length === 0` 時 disabled。
3. 在 `index.css` 建立 320px 面板適用的 flex 標題列、hover、focus-visible 與 disabled 樣式。
4. 更新 `PRODUCT_SPEC.md` 與 `TASKS.md`，不調整版本號。
5. 執行 `npm run build`、`npm run lint`、`cargo test`、`cargo check`、`git diff --check`，檢查 `clear_sequence` 的主視窗與快速面板呼叫點。

## Guardrails

- 目標檔：`src/QuickPanel.tsx`、`src/index.css`、`docs/PRODUCT_SPEC.md`、`docs/TASKS.md`。
- 非目標檔：所有 Rust state／command、`src/App.tsx`、設定與發布檔。
- branch：`fix/quick-panel-state-sync`。

## recommendations

[]

## nextActions

[]
