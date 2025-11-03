"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import { useInView } from "framer-motion";
import { useRef } from "react";

const FeaturesPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const features = [
    {
      icon: "👾",
      title: "史詩級像素怪物",
      description: "對抗傳奇級像素怪物，讓您尖叫！這些不只是遊戲——它們是會讓您驚艷的史詩級冒險！",
      details: "對抗 50+ 種獨特像素怪物，每隻都有自己的特殊攻擊和弱點。掌握戰鬥藝術，成為終極怪物獵人！",
      color: "from-primary to-secondary",
    },
    {
      icon: "⚡",
      title: "閃電般快速的戰鬥",
      description: "感受我們瘋狂快速戰鬥系統帶來的腎上腺素激增！每一拳、每一腳、每一步都是純粹的遊戲魔法！",
      details: "體驗 60fps 戰鬥，完美時機掌握。連擊組合技，執行特殊動作，用我們先進的物理引擎感受每次衝擊！",
      color: "from-secondary to-accent",
    },
    {
      icon: "🏆",
      title: "傳奇級成就",
      description: "解鎖有史以來最稀有和史詩級的成就！展示您的技能，成為真正的遊戲傳奇！",
      details: "解鎖超過 200 個獨特成就！從速通到完美分數，每個成就都訴說著您的遊戲旅程故事！",
      color: "from-accent to-primary",
    },
    {
      icon: "🌐",
      title: "全球多人遊戲",
      description: "與全球最優秀的玩家競爭！這就是冠軍誕生的地方！您準備好統治排行榜了嗎？",
      details: "加入數百萬玩家進行即時戰鬥！攀登全球排行榜，組建公會，證明您是終極遊戲冠軍！",
      color: "from-primary to-accent",
    },
    {
      icon: "🎮",
      title: "復古街機狂熱",
      description: "用令人驚艷的圖形重新構想的經典街機遊戲！這是懷舊的極致！純粹的遊戲完美！",
      details: "體驗 20+ 款帶有現代特色的經典街機遊戲！從小精靈到太空侵略者，我們都給了它們賽博龐克改造！",
      color: "from-secondary to-primary",
    },
    {
      icon: "💎",
      title: "魔法能量道具",
      description: "收集最瘋狂的能量道具和特殊能力！轉化為遊戲之神，摧毀您路上的一切！",
      details: "發現 100+ 種獨特能量道具！從速度提升到無敵盾牌，每個能量道具都能完全改變遊戲！",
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
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-32">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              <span className="block gradient-text tracking-wide">
                功能特色
              </span>
              <span className="block text-text-secondary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono mt-4">
                遊戲完美體驗！
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              準備好讓您大開眼界！我們談論的是最史詩級的像素怪物戰鬥、
              瘋狂的龍族任務，以及絕對傳奇級的復古街機遊戲，會讓您
              興奮到失去理智！這就是最頂級的遊戲體驗！🔥⚡
            </motion.p>
          </motion.div>
        </div>

        {/* Background Gaming Icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-20 text-8xl opacity-10"
          >
            🎮
          </motion.div>

          <motion.div
            animate={{ 
              y: [0, 25, 0],
              rotate: [0, -8, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-32 left-20 text-7xl opacity-10"
          >
            ⚡
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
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
                <div className="text-center">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 text-4xl mx-auto`}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-text-secondary leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FeaturesPage;
