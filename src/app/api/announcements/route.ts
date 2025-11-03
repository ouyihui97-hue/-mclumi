import { NextRequest, NextResponse } from "next/server";

interface Announcement {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  priority: "high" | "medium" | "low";
  author?: string;
  discordId?: string;
}

// Discord Webhook URL - 從環境變數讀取
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

// 快取公告數據（實際應用中應該使用數據庫）
let cachedAnnouncements: Announcement[] = [];

// 從 Discord 獲取訊息
async function fetchDiscordMessages(): Promise<Announcement[]> {
  if (!DISCORD_WEBHOOK_URL) {
    // 如果沒有設置 Discord webhook，返回示例數據
    return [
      {
        id: "1",
        title: "歡迎來到 Illuminous！",
        message: "感謝您選擇我們的遊戲伺服器託管服務。我們提供 24/7 不間斷支援，讓您的遊戲體驗更加流暢！",
        timestamp: new Date().toISOString(),
        priority: "high",
        author: "系統管理員",
      },
      {
        id: "2",
        title: "新功能上線",
        message: "我們剛剛推出了 AI 驅動的自動擴展功能！您的伺服器現在可以根據玩家數量自動調整資源。",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        priority: "medium",
        author: "技術團隊",
      },
    ];
  }

  try {
    // 這裡您需要根據 Discord API 或 webhook 來獲取訊息
    // 這是一個簡化版本，實際實現需要根據您的 Discord 設定調整
    
    // 如果您使用 Discord Bot API，可以這樣獲取頻道訊息：
    // const response = await fetch(`https://discord.com/api/v10/channels/${CHANNEL_ID}/messages`, {
    //   headers: {
    //     'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
    //   },
    // });

    // 如果您使用 Discord Webhook，可以接收 webhook 推送的訊息
    // 這個例子返回緩存的數據
    return cachedAnnouncements;
  } catch (error) {
    console.error("Error fetching Discord messages:", error);
    return [];
  }
}

// 將 Discord 訊息轉換為公告格式
function convertDiscordMessageToAnnouncement(discordMessage: any): Announcement {
  return {
    id: discordMessage.id,
    title: discordMessage.embeds?.[0]?.title || discordMessage.content?.substring(0, 50) || "新公告",
    message: discordMessage.embeds?.[0]?.description || discordMessage.content || "",
    timestamp: discordMessage.timestamp || new Date().toISOString(),
    priority: discordMessage.embeds?.[0]?.color === 16711680 ? "high" : 
              discordMessage.embeds?.[0]?.color === 16776960 ? "medium" : "low",
    author: discordMessage.author?.username || "Discord",
    discordId: discordMessage.channel_id || discordMessage.id,
  };
}

// GET - 獲取所有公告
export async function GET(request: NextRequest) {
  try {
    const announcements = await fetchDiscordMessages();
    
    // 按時間排序（最新的在前）
    const sortedAnnouncements = announcements.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return NextResponse.json(sortedAnnouncements);
  } catch (error) {
    console.error("Error in GET /api/announcements:", error);
    return NextResponse.json(
      { error: "Failed to fetch announcements" },
      { status: 500 }
    );
  }
}

// POST - 接收 Discord Webhook 推送（當 Discord 有新訊息時）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // 驗證 webhook（應該驗證 Discord webhook 簽名）
    // const signature = request.headers.get("x-signature-ed25519");
    // const timestamp = request.headers.get("x-signature-timestamp");
    
    // 如果是 Discord 訊息，轉換並儲存
    if (body.type === 1) {
      // Discord PING 回應
      return NextResponse.json({ type: 1 });
    }

    if (body.data) {
      const announcement = convertDiscordMessageToAnnouncement(body.data);
      
      // 添加到緩存（實際應用中應該儲存到數據庫）
      cachedAnnouncements = [
        announcement,
        ...cachedAnnouncements.filter(a => a.id !== announcement.id),
      ].slice(0, 50); // 只保留最新的 50 條

      return NextResponse.json({ success: true, announcement });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("Error in POST /api/announcements:", error);
    return NextResponse.json(
      { error: "Failed to process announcement" },
      { status: 500 }
    );
  }
}

