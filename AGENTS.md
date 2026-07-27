# MultiCopyPaste 專案執行規則

所有開發、建置、驗證與文件更新都必須遵守 [開發與交付規則](docs/DEVELOPMENT_RULES.md)。

## 強制規則

1. Rust `AppState` 是主視窗與快速面板唯一可信的序列狀態來源；不得在前端建立第二份獨立佇列。
2. 剪貼內容必須完整保留前後空白、縮排與換行；未經需求允許不得 `trim` 或正規化。
3. macOS 權限相關的 live App 只能使用 `./scripts/macos-dev-install.sh` 建置與安裝；不得以 ad-hoc 簽章產物覆蓋 `/Applications/MultiCopyPaste.app`。
4. `/Applications/MultiCopyPaste.app` 是 macOS live 測試的唯一標準安裝位置；建置成功不等於啟動或貼上成功。
5. 建置前必須先決定版本、同步 `package.json`、`package-lock.json`、`src-tauri/Cargo.toml`、`src-tauri/Cargo.lock` 與 `src-tauri/tauri.conf.json`，並通過 `npm run check:version`；不得建置後才補版本號。
6. 功能或行為變更後必須檢查並同步 `README.md`、`README.en.md`、`docs/PRODUCT_SPEC.md`、`docs/TASKS.md` 與本規則文件。
7. 自動驗證至少包含 `npm run build`、`cargo test` 與 `git diff --check`；macOS 安裝還需驗證簽章與實際執行路徑。
8. 快捷鍵跨 App 貼上、焦點、多螢幕及權限行為由使用者執行 live 測試；代理需提供明確測試項目，不得把編譯成功宣稱為 live 測試通過。
9. 本機憑證、私鑰、密碼與鑰匙圈內容不得加入 Git。
10. 未經明確要求，不建立版本標籤、GitHub Release 或變更正式發布狀態。
