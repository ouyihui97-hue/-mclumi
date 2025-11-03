"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const features = [
    {
      icon: "⚡",
      title: "閃電般快速的伺服器",
      description: "體驗我們的尖端基礎設施帶來的零延遲！透過我們的全球 CDN 網路和 AI 優化路由，全球延遲低於 5 毫秒！",
      color: "from-primary to-secondary",
    },
    {
      icon: "🔒",
      title: "軍用級安全防護",
      description: "您的伺服器受到企業級安全防護！DDoS 防護、資料加密和 24/7 監控確保您的遊戲順暢運行！",
      color: "from-secondary to-accent",
    },
    {
      icon: "🤖",
      title: "AI 驅動自動化",
      description: "我們的 AI 會自動擴展您的伺服器、預測流量高峰並優化效能！設定一次即可，純粹的遊戲魔法！",
      color: "from-accent to-primary",
    },
    {
      icon: "🌐",
      title: "全球基礎設施",
      description: "在全球 50+ 地點設有伺服器！無論您的玩家身處地球何處，都能獲得最快的連線速度！",
      color: "from-primary to-accent",
    },
    {
      icon: "⚙️",
      title: "一鍵部署",
      description: "幾秒內部署任何遊戲伺服器！我們直觀的控制面板讓伺服器管理就像點擊按鈕一樣簡單！",
      color: "from-secondary to-primary",
    },
    {
      icon: "💎",
      title: "頂級支援服務",
      description: "我們遊戲專家的 24/7 專業支援！我們了解您的語言並理解您的需求！",
      color: "from-accent to-secondary",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="gradient-text tracking-wide">伺服器功能特色</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-text-secondary max-w-3xl mx-auto"
          >
            體驗遊戲伺服器託管的未來！我們尖端的基礎設施提供
            閃電般快速的效能、軍用級安全防護和 AI 驅動自動化，
            讓您輕鬆管理伺服器！這就是最頂級的託管服務！🚀⚡
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              className="glass-card p-8 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 text-2xl`}
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
