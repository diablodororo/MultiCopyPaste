# MultiCopyPaste 開發與交付規則

本文件是 MultiCopyPaste 的開發、建置、驗證與交付契約。適用於人工開發者與自動化代理；若其他文件與目前程式碼或本文件衝突，先停止交付並釐清，不得自行選擇較方便的版本。

## 1. 狀態與資料規則

### 1.1 單一可信狀態

- Rust `AppState` 是序列佇列、history、`current_index`、`current_loop` 與設定的唯一可信來源。
- 主視窗與快速面板只能保存顯示快照，必須透過 `sequence-updated` 與 `get_sequence_state` 與 Rust 狀態同步。
- 所有改變佇列的路徑都必須重設或維護索引與輪次不變量；不得只更新其中一個視窗。
- 非同步狀態讀取不得覆蓋較新的事件結果。

### 1.2 剪貼內容保真

- 複製、編輯、排序與貼上必須保留原始前後空白、縮排、換行與多行內容。
- 除非產品需求明確要求，不得使用 `trim()`、自動換行正規化或其他內容清理。
- 去重只排除與上一筆完全相同的內容，不得以格式化後的文字判斷。

## 2. macOS 貼上與權限規則

- 全域快捷鍵觸發與合成 `Cmd+V` 是兩個獨立階段。診斷時先觀察 NEXT 索引是否前進：
  - 索引未前進：檢查快捷鍵註冊或快捷鍵衝突。
  - 索引已前進但沒有文字：檢查 Accessibility 授權與 `CGEventPost` 注入。
- Accessibility 授權與 App 簽章綁定。使用新的 ad-hoc 簽章覆蓋 App，可能讓按鍵注入被 macOS 靜默丟棄。
- 本機開發安裝固定使用 `MultiCopyPaste Local Development 2026` 憑證；不得共用 sideBot 或其他 App 的簽章身分。
- 憑證只存在本機鑰匙圈。憑證、私鑰、密碼、匯出檔與鑰匙圈內容不得加入 Git。
- 固定憑證遺失、過期或 `codesign` 找不到身分時，停止安裝並回報；不得自動退回 ad-hoc 簽章後繼續覆蓋 live App。

## 3. 建置、安裝與啟動規則

### 3.1 開發檢查

一般程式碼檢查可使用：

```bash
npm run build
cd src-tauri && cargo test
```

`npx tauri dev` 可用於一般 UI 開發，但不得用來證明權限相關的跨 App 貼上正常。

### 3.2 macOS live App

- `/Applications/MultiCopyPaste.app` 是唯一標準 live 安裝位置。
- 需要建置、安裝或重啟可供使用者測試的 macOS App 時，只能執行：

```bash
./scripts/macos-dev-install.sh
```

- 不得以普通 `npx tauri build` 產生的 ad-hoc `.app` 直接覆蓋 `/Applications`。
- 不得同時保留多個正在執行的 MultiCopyPaste App，避免快捷鍵由舊程序攔截。
- 編譯完成不代表交付完成；至少還要確認：

```bash
codesign --verify --deep --strict /Applications/MultiCopyPaste.app
codesign -dv --verbose=4 /Applications/MultiCopyPaste.app
ps -axo pid,command
```

- 正確結果必須包含：
  - `Authority=MultiCopyPaste Local Development 2026`
  - App 不再顯示 `Signature=adhoc`
  - 實際程序路徑是 `/Applications/MultiCopyPaste.app/Contents/MacOS/app`

## 4. 版本與文件規則

### 4.1 版本單一變更集

版本號是建置輸入，不是建置後補寫的紀錄。任何 App、安裝包或 Release 建置都必須依照以下順序：

1. 決定本次版本。
2. 同步所有版本來源與里程碑文件。
3. 執行 `npm run check:version`，不一致時停止。
4. 執行建置、簽章與安裝。
5. 從實際 `.app`／安裝包重新讀取版本並核對。

不得先建置舊版本，再於建置完成後補改版本號。

升版時必須在同一個變更集同步：

- `package.json`
- `package-lock.json`（根版本與 `packages[""]`）
- `src-tauri/Cargo.toml`
- `src-tauri/Cargo.lock` 的 `app` package
- `src-tauri/tauri.conf.json`
- `.github/workflows/build-and-release.yml` 的手動發布範例與預設版本

使用者可見的功能、修正或重要維運行為變更至少升 patch 版。只改說明文字且不改產品／建置契約時，可不升版，但交付說明必須明確交代。

### 4.2 文件同步

每次 tracked file 變更都要檢查：

- `README.md` 與 `README.en.md`：使用方式、安裝與開發入口。
- `docs/PRODUCT_SPEC.md`：產品行為、架構與發布契約。
- `docs/TASKS.md`：已完成里程碑與待辦真實狀態。
- `docs/DEVELOPMENT_RULES.md` 與根目錄 `AGENTS.md`：開發及代理規則。

未受影響的文件不必為了製造 diff 而修改，但交付時應說明檢查結果。

## 5. 驗證規則

### 5.1 自動驗證

提交前至少執行：

```bash
npm run build
cd src-tauri && cargo test
git diff --check
```

涉及 Rust 狀態、剪貼資料、history、索引、輪次或排序時，相關單元測試是必要條件，不得只執行 `cargo check`。

### 5.2 使用者 live 測試

代理不代替使用者執行跨 App 真實貼上。交付時至少列出：

1. 連續複製兩筆不同文字，快速面板與主視窗內容一致。
2. 在其他 App 連按兩次 `Ctrl + Option + V`，確認按順序貼上且 NEXT 同步前進。
3. 清空主視窗後快速面板立即顯示空；反向從快速面板清空亦同。
4. 完成設定輪次後，兩個視窗同時顯示自動清空。
5. 隱藏並重新開啟快速面板，不得恢復舊佇列。
6. 若涉及 Popover，驗證未釘選失焦收起、釘選常駐與多螢幕定位。

## 6. Git 與發布規則

- 修改前先確認 worktree；不得覆蓋或捲入不屬於目前任務的使用者變更。
- commit 應只包含本次交付內容，訊息需描述實際產品或維運目標。
- 推送前確認 branch、remote 與 `git diff --check`。
- 未經使用者明確要求，不得建立或推送 tag、建立 GitHub Release，或把 prerelease 改為正式發布。
- 建置產物、憑證與本機權限狀態不得提交。

## 7. 問題診斷順序

遇到「快捷鍵無法貼上」時依序判斷：

1. 佇列是否有內容。
2. 按快捷鍵後 NEXT 是否前進。
3. 系統剪貼簿是否已被換成預期內容。
4. `/Applications` 正在執行的是否為唯一程序。
5. App 是否由固定憑證簽署。
6. Accessibility 是否授權給目前簽章的 `/Applications/MultiCopyPaste.app`。

不得只因看到 TCC 或 WebView 權限紀錄，就把無關的 Input Monitoring 請求直接判定為一般字母快捷鍵失效的根因。
