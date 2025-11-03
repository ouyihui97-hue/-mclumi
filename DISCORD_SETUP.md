# Discord 即時訊息整合設定指南

## 概述

這個功能允許網站自動同步 Discord 頻道的訊息，並在「即時訊息」公告板上顯示。

## 設定步驟

### 方法一：使用 Discord Webhook（推薦）

1. **在 Discord 中創建 Webhook**
   - 進入您的 Discord 伺服器
   - 前往「伺服器設定」>「整合」>「Webhook」
   - 點擊「新 Webhook」或「建立 Webhook」
   - 選擇要同步的頻道
   - 複製 Webhook URL（格式：`https://discord.com/api/webhooks/...`）

2. **設定環境變數**
   - 在專案根目錄創建 `.env.local` 檔案
   - 添加以下內容：
   ```
   DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN
   ```

3. **設定 Discord Bot（可選，用於主動獲取訊息）**
   - 前往 [Discord Developer Portal](https://discord.com/developers/applications)
   - 創建新的應用程式
   - 前往「Bot」分頁，創建 Bot 並複製 Token
   - 在「OAuth2」>「URL Generator」中，選擇 `bot` 和 `read messages` 權限
   - 將 Bot 邀請到您的伺服器
   - 在 `.env.local` 中添加：
   ```
   DISCORD_BOT_TOKEN=your_bot_token_here
   DISCORD_CHANNEL_ID=your_channel_id_here
   ```

### 方法二：使用 Discord Bot API（進階）

如果您想要主動從 Discord 頻道獲取訊息：

1. 創建 Discord Bot（如上所述）
2. 確保 Bot 有讀取訊息權限
3. 設定環境變數

## 使用方式

### 在 Discord 中發布公告

當您在設定的 Discord 頻道中發布訊息時，可以：

1. **簡單訊息**：直接發送文字，會自動轉換為公告
2. **使用 Embed**（推薦）：
   ```
   /webhook 或使用 Bot 指令
   標題：公告標題
   描述：公告內容
   ```
3. **優先級標記**：
   - 使用紅色 Embed = 高優先級（🔴）
   - 使用黃色 Embed = 中優先級（🟡）
   - 其他 = 低優先級（🔵）

### Webhook 格式

當使用 Webhook 發送訊息時，可以包含以下結構：

```json
{
  "embeds": [{
    "title": "公告標題",
    "description": "公告詳細內容",
    "color": 16711680,  // 紅色 = 高優先級
    "timestamp": "2024-01-01T00:00:00.000Z"
  }],
  "username": "系統管理員"
}
```

## API 端點

### GET `/api/announcements`
獲取所有公告列表

### POST `/api/announcements`
接收 Discord Webhook 推送（當 Discord 有新訊息時自動調用）

## 測試

1. 在您的 Discord 頻道中發送一條測試訊息
2. 刷新網站，檢查「即時訊息」區塊是否顯示新訊息
3. 訊息會每 30 秒自動刷新一次

## 故障排除

- **訊息沒有顯示**：檢查 `.env.local` 檔案是否正確設定
- **Webhook 無效**：確認 Webhook URL 是否正確且未被撤銷
- **權限問題**：確認 Bot 有讀取頻道訊息的權限

## 注意事項

- Webhook URL 是機密資訊，不要提交到 Git
- 建議使用 `.env.local`（已加入 `.gitignore`）
- 訊息會每 30 秒自動更新
- 最多顯示最新的 50 條公告

