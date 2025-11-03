"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Announcement {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  priority: "high" | "medium" | "low";
  author?: string;
  discordId?: string;
}

const AnnouncementBoard = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [filterPriority, setFilterPriority] = useState<"all" | "high" | "medium" | "low">("all");

  useEffect(() => {
    fetchAnnouncements();
    // 每 30 秒刷新一次訊息
    const interval = setInterval(fetchAnnouncements, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch("/api/announcements");
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(data);
      }
    } catch (error) {
      console.error("Failed to fetch announcements:", error);
      // 使用示例數據作為後備
      setAnnouncements([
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
        {
          id: "3",
          title: "系統維護通知",
          message: "為了提供更好的服務品質，我們將於本週末進行系統維護。維護期間服務將短暫中斷，預計持續 2 小時。",
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          priority: "high",
          author: "運維團隊",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("zh-TW", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "緊急";
      case "medium":
        return "重要";
      default:
        return "一般";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500 bg-red-500/10";
      case "medium":
        return "border-yellow-500 bg-yellow-500/10";
      default:
        return "border-primary bg-primary/10";
    }
  };

  const filteredAnnouncements = filterPriority === "all" 
    ? announcements 
    : announcements.filter(a => a.priority === filterPriority);

  return (
    <section className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-16 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Header - School Bulletin Board Style */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <div className="bg-background/90 backdrop-blur-sm border-4 border-primary/30 rounded-2xl p-4 sm:p-6 md:p-8 shadow-[0_0_40px_rgba(8,253,216,0.2)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 pb-4 sm:pb-6 border-b-4 border-primary/30">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-0">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl sm:text-3xl">📌</span>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold gradient-text tracking-wide">
                    公告欄
                  </h1>
                  <p className="text-text-secondary mt-1 sm:mt-2 text-sm sm:text-base">即時訊息與重要通知</p>
                </div>
              </div>
              <div className="flex sm:hidden md:flex items-center space-x-2 bg-background/50 px-3 sm:px-4 py-2 rounded-lg border border-primary/20 text-sm">
                <span className="text-primary">🔄</span>
                <span className="text-text-secondary">自動更新</span>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-0 sm:mb-0">
              {(["all", "high", "medium", "low"] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() => setFilterPriority(priority)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${
                    filterPriority === priority
                      ? "bg-gradient-to-r from-primary to-secondary text-background shadow-[0_0_20px_rgba(8,253,216,0.5)]"
                      : "glass-card text-text-secondary hover:text-primary border border-primary/20"
                  }`}
                >
                  {priority === "all" ? "全部" : getPriorityLabel(priority)}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Spacing Divider for Mobile Devices */}
        <div className="h-6 sm:h-0 mb-4 sm:mb-0"></div>

        {/* Bulletin Board Content */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
            />
          </div>
        ) : (
          <div className="bg-background/90 backdrop-blur-sm border-4 border-primary/30 rounded-2xl p-4 sm:p-6 md:p-8 shadow-[0_0_40px_rgba(8,253,216,0.2)] min-h-[400px] sm:min-h-[500px]">
            {/* School Bulletin Board Grid */}
            <div className="space-y-3 sm:space-y-4">
              <AnimatePresence>
                {filteredAnnouncements.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 sm:py-20"
                  >
                    <div className="text-4xl sm:text-6xl mb-4">📋</div>
                    <p className="text-text-secondary text-lg sm:text-xl">目前沒有公告</p>
                  </motion.div>
                ) : (
                  filteredAnnouncements.map((announcement, index) => (
                    <motion.div
                      key={announcement.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => setSelectedAnnouncement(announcement)}
                      className={`glass-card p-4 sm:p-6 cursor-pointer group border-l-4 ${getPriorityColor(announcement.priority)} hover:shadow-[0_0_30px_rgba(8,253,216,0.3)] transition-all duration-300 relative`}
                    >
                      {/* Pin Icon */}
                      <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white text-xs sm:text-sm">📌</span>
                      </div>

                      {/* Announcement Content */}
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                        {/* Priority Badge */}
                        <div className={`w-full sm:w-auto sm:min-w-[60px] text-center py-1.5 sm:py-1 px-3 rounded-lg border-2 flex-shrink-0 ${
                          announcement.priority === "high" ? "border-red-500 text-red-400 bg-red-500/20" :
                          announcement.priority === "medium" ? "border-yellow-500 text-yellow-400 bg-yellow-500/20" :
                          "border-primary text-primary bg-primary/20"
                        }`}>
                          <div className="text-xs font-bold">{getPriorityLabel(announcement.priority)}</div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1 sm:gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-text group-hover:text-primary transition-colors break-words">
                              {announcement.title}
                            </h3>
                            <span className="text-text-secondary text-xs sm:text-sm whitespace-nowrap sm:ml-4 flex-shrink-0">
                              {formatTime(announcement.timestamp)}
                            </span>
                          </div>

                          <p className="text-text-secondary leading-relaxed mb-3 line-clamp-2 text-sm sm:text-base">
                            {announcement.message}
                          </p>

                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                              {announcement.author && (
                                <span className="text-primary font-medium whitespace-nowrap">
                                  👤 {announcement.author}
                                </span>
                              )}
                              {announcement.discordId && (
                                <a
                                  href={`https://discord.com/channels/${announcement.discordId}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="text-secondary hover:text-primary transition-colors flex items-center space-x-1 whitespace-nowrap"
                                >
                                  <span>🔗</span>
                                  <span>Discord</span>
                                </a>
                              )}
                            </div>
                            <span className="text-primary text-xs sm:text-sm font-medium group-hover:text-secondary transition-colors sm:block hidden">
                              點擊查看詳情 →
                            </span>
                            <span className="text-primary text-xs sm:text-sm font-medium group-hover:text-secondary transition-colors sm:hidden">
                              點擊查看 →
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal - School Notice Style */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAnnouncement(null)}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background/95 backdrop-blur-md border-4 border-primary/30 rounded-2xl p-4 sm:p-6 md:p-8 max-w-3xl w-full mx-2 sm:mx-4 relative shadow-[0_0_60px_rgba(8,253,216,0.4)] max-h-[90vh] overflow-y-auto"
            >

              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="absolute top-3 right-3 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/20 hover:bg-primary/30 text-primary transition-colors flex items-center justify-center text-lg sm:text-xl z-10"
              >
                ✕
              </button>

              {/* Header */}
              <div className={`border-l-4 mb-4 sm:mb-6 ${getPriorityColor(selectedAnnouncement.priority)} pl-4 sm:pl-6 pt-4 sm:pt-6 pb-3 sm:pb-4`}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border-2 w-fit ${
                    selectedAnnouncement.priority === "high" ? "border-red-500 text-red-400 bg-red-500/20" :
                    selectedAnnouncement.priority === "medium" ? "border-yellow-500 text-yellow-400 bg-yellow-500/20" :
                    "border-primary text-primary bg-primary/20"
                  }`}>
                    <span className="font-bold text-sm sm:text-base">{getPriorityLabel(selectedAnnouncement.priority)}公告</span>
                  </div>
                  <span className="text-text-secondary text-xs sm:text-sm">
                    {formatTime(selectedAnnouncement.timestamp)}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text break-words">
                  {selectedAnnouncement.title}
                </h2>
              </div>

              {/* Content */}
              <div className="mb-4 sm:mb-6">
                <div className="bg-background/50 rounded-lg p-4 sm:p-6 border border-primary/20">
                  <p className="text-text-secondary text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-wrap break-words">
                    {selectedAnnouncement.message}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 pt-4 sm:pt-6 border-t-2 border-primary/20">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  {selectedAnnouncement.author && (
                    <span className="text-primary font-medium flex items-center space-x-2 text-sm sm:text-base">
                      <span>👤</span>
                      <span>{selectedAnnouncement.author}</span>
                    </span>
                  )}
                  {selectedAnnouncement.discordId && (
                    <a
                      href={`https://discord.com/channels/${selectedAnnouncement.discordId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 sm:px-4 py-2 glass-card text-text hover:text-primary border border-primary/30 hover:border-primary transition-all rounded-lg flex items-center space-x-2 text-sm sm:text-base w-fit"
                    >
                      <span>🔗</span>
                      <span className="hidden sm:inline">在 Discord 中查看</span>
                      <span className="sm:hidden">Discord</span>
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-primary to-secondary text-background font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(8,253,216,0.5)] transition-all text-sm sm:text-base w-full sm:w-auto"
                >
                  關閉
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AnnouncementBoard;
