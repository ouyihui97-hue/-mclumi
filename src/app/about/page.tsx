"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const teamMembers = [
    {
      name: "Alex Chen",
      role: "基礎設施總工程師",
      description: "我們閃電般快速伺服器架構的幕後主腦！10+ 年純粹的託管熱情！",
      avatar: "👨‍💻",
    },
    {
      name: "Maya Rodriguez",
      role: "AI 優化專家",
      description: "創造最瘋狂的 AI 演算法來優化伺服器！每一行程式碼都經過精確打造！",
      avatar: "👩‍🎨",
    },
    {
      name: "Jake Thompson",
      role: "安全專家",
      description: "將咖啡轉化為防彈級安全系統！託管領域最快速的安全專家！",
      avatar: "👨‍💻",
    },
    {
      name: "Luna Park",
      role: "客戶成功經理",
      description: "讓每個客戶體驗都成為史詩級！您會在遊戲過程中感受到支援！",
      avatar: "👩‍🎵",
    },
  ];

  const achievements = [
    { title: "託管伺服器", value: "10K+", icon: "🖥️" },
    { title: "滿意客戶", value: "50K+", icon: "😊" },
    { title: "正常運行時間", value: "99.9%", icon: "⚡" },
    { title: "卓越年資", value: "8+", icon: "⭐" },
  ];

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
                關於我們
              </span>
              <span className="block text-text-secondary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono mt-4">
                託管傳奇！
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              我們是最可靠遊戲伺服器託管背後充滿熱情的團隊！
              認識讓無延遲遊戲成為可能的技術專家！🚀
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
            👾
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
            🐉
          </motion.div>
        </div>
      </section>

      {/* 夜光國度 簡介 */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text tracking-wide">伺服器簡介：夜光國度</span>
            </motion.h2>
            <div className="space-y-6 text-text-secondary leading-relaxed">
              <motion.p variants={itemVariants}>
                <strong>Minecraft伺服器「夜光國度」</strong>
                是一個以「溫暖、自由與創造」為核心理念所打造的高品質Minecraft多人伺服器。它不僅是一個遊戲世界，更像是一個充滿故事與溫度的社群王國。無論你是剛踏入Minecraft的新手冒險者，還是已在方塊世界中歷練多年的老玩家，夜光國度都致力於提供最舒適、最穩定、最具互動性的遊玩體驗。
              </motion.p>

              <motion.p variants={itemVariants}>
                伺服器的名稱「夜光國度」象徵著在黑暗中仍閃耀著希望與光明的世界。正如這個名字所傳達的精神，伺服器希望成為每位玩家的「避風港」，讓大家在這裡放鬆、創造、交流，並從遊戲中找到屬於自己的光。這裡沒有過度競爭與壓力，而是以友善、合作、共榮為核心，讓每位玩家都能在遊戲中快樂成長。
              </motion.p>

              <motion.p variants={itemVariants}>
                在玩法設計上，夜光國度提供了<strong>多元且平衡的遊戲內容</strong>。主要以「生存模式」為核心，玩家可以在開放的世界中採集資源、建造家園、挑戰怪物與探索地下城。伺服器擁有完善的「土地保護系統」，能有效防止惡意破壞與偷竊，確保每位玩家的努力成果都能被保存與尊重。除此之外，伺服器還擁有<strong>經濟系統</strong>與<strong>商店機制</strong>，玩家可以透過交易、經營商店或完成任務來獲取金幣，形成活絡的遊戲內市場。
              </motion.p>

              <motion.p variants={itemVariants}>
                夜光國度同時也注重「玩家互動」的深度。伺服器設有<strong>公會系統</strong>與<strong>社群任務</strong>，讓志同道合的玩家能夠組隊合作，一起挑戰更大型的目標。每當伺服器舉辦節慶活動或特別任務時，整個社群都會熱鬧非凡，大家共同努力、分享成果，凝聚成強烈的歸屬感。無論是萬聖節的冒險副本、聖誕節的限時活動，還是年度建築比賽，夜光國度總是能帶給玩家新鮮的驚喜與歡笑。
              </motion.p>

              <motion.p variants={itemVariants}>
                在<strong>技術與管理</strong>方面，夜光國度由一支經驗豐富且熱愛Minecraft的管理團隊負責維護。他們持續優化伺服器性能、更新插件、修正漏洞，確保遊戲運行流暢穩定。伺服器也擁有強大的防外掛與防破壞系統，保障公平的遊玩環境。此外，管理員們始終保持開放態度，樂於傾聽玩家意見，並定期舉辦問卷與討論，讓玩家能共同參與伺服器的發展方向。
              </motion.p>

              <motion.p variants={itemVariants}>
                <strong>社群文化</strong>是夜光國度最令人驕傲的部分。這裡的玩家普遍友善、樂於助人，新手一進入伺服器，就能感受到溫暖的歡迎氛圍。伺服器設有「新手教學區」，詳細介紹基本操作、規則與資源取得方式，幫助新玩家快速融入。對於喜歡交流與合作的玩家，也可以加入夜光國度的<strong>Discord伺服器</strong>，隨時與其他玩家聊天、分享作品、參與投票或即時活動。社群的凝聚力讓夜光國度不僅是一個遊戲伺服器，更是一個充滿創造力與友情的虛擬家園。
              </motion.p>

              <motion.p variants={itemVariants}>
                此外，夜光國度的<strong>活動設計</strong>相當豐富，定期舉辦建築比賽、尋寶活動、冒險副本挑戰、拍賣會等特色玩法。每一場活動都有豐富獎勵與榮譽稱號，鼓勵玩家展現創意與實力。伺服器同時也重視「玩家作品展示」，許多令人驚豔的建築、像素畫與紅石機關作品都會被永久保存，成為夜光國度的一部分歷史與文化象徵。
              </motion.p>

              <motion.p variants={itemVariants}>
                從技術面到社群面，夜光國度都展現了極高的品質與熱情。這裡不僅是Minecraft世界中的一個伺服器，更像是一個充滿夢想與創造力的國度。當夜晚降臨、星光閃爍時，伺服器中的每一盞燈、每一棟建築、每一位玩家的笑聲，都是「夜光」的一部分。
              </motion.p>

              <motion.p variants={itemVariants}>
                總而言之，<strong>夜光國度伺服器</strong>是一個集冒險、生存、建築、社交與創造於一體的Minecraft樂園。它以穩定的技術、活躍的社群與用心的管理，讓每位玩家都能在方塊世界中找到自己的舞台。無論你想建造夢想中的城堡、挑戰危險的地牢，或只是想與朋友聊天、放鬆心情，夜光國度都歡迎你的到來。這裡，是屬於每一個玩家的光之國度，一個在無限夜空中閃耀著希望與創造的世界。🌙✨
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8">
                <span className="gradient-text tracking-wide">我們的故事</span>
              </h2>
              
              <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                <p>
                  一切始於一次挫折！我們只是一群找不到
                  可靠、快速遊戲伺服器的遊戲狂熱者。我們想：「為什麼不打造我們自己想要使用的託管基礎設施？」
                </p>
                
                <p>
                  所以我們做了！我們辭去工作，投入我們擁有的一切，開始瘋狂建造！
                  我們幾個月來靠能量飲料和咖啡過活，但我們不在乎——我們正在建造未來！
                </p>
                
                <p>
                  快轉到今天，我們正在為 50,000+ 名滿意客戶託管超過 10,000 台伺服器！
                  我們仍然是那個充滿熱情的團隊，只是擁有更好的基礎設施和更多 AI！🤖
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass-card p-6 text-center"
                  >
                    <div className="text-4xl mb-4">{achievement.icon}</div>
                    <div className="text-3xl font-bold gradient-text mb-2">
                      {achievement.value}
                    </div>
                    <div className="text-text-secondary font-medium">
                      {achievement.title}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            >
              <span className="gradient-text tracking-wide">認識團隊</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-text-secondary max-w-3xl mx-auto"
            >
              這些瘋狂熱情的玩家讓魔法成真！
              這些傳奇人物 24/7 工作，為您帶來最史詩級的遊戲體驗！
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
                className="glass-card p-8 text-center group cursor-pointer"
              >
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-2xl font-bold text-text mb-2 group-hover:text-primary transition-colors duration-300">
                  {member.name}
                </h3>
                <div className="text-primary font-semibold mb-4">
                  {member.role}
                </div>
                <p className="text-text-secondary leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;
