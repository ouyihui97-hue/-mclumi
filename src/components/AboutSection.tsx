"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8">
              <span className="gradient-text tracking-wide">託管公司</span>
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
              <p>
                我們對效能絕對著迷！在 Illuminous Hosting，我們不僅僅是託管伺服器——
                我們打造傳奇級的基礎設施，讓您的遊戲完美運行！我們充滿熱情的工程師團隊、
                頂尖的 AI 專家和安全專家 24/7 工作，為您帶來最可靠的託管體驗！
              </p>
              
              <p>
                我們由純粹的熱情和技術驅動！我們專注於打造超高速、安全的伺服器，
                讓您的遊戲體驗如魔法般流暢，配備令人驚嘆的 AI 優化技術，絕對會讓您印象深刻！
                這就是最頂級的託管進化！
              </p>
              
              <p>
                我們的使命？用最史詩級的伺服器效能、零延遲體驗和難忘的託管服務點亮遊戲世界，
                讓您興奮尖叫！我們不僅在推動界限——我們正在打破它們！🔥⚡
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mt-8 inline-block"
            >
              <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-semibold text-lg rounded-xl neon-glow hover:shadow-[0_0_40px_rgba(8,253,216,0.6)] transition-all duration-300">
                開始託管！🚀
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual Elements */}
          <motion.div variants={rightItemVariants} className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* Tech Stack */}
              {[
                { name: "伺服器正常運行時間", percentage: 99, color: "from-primary to-secondary" },
                { name: "全球覆蓋率", percentage: 95, color: "from-secondary to-accent" },
                { name: "AI 優化", percentage: 98, color: "from-accent to-primary" },
                { name: "客戶滿意度", percentage: 97, color: "from-primary to-accent" },
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card p-6 text-center"
                >
                  <div className="text-2xl font-bold gradient-text mb-2">
                    {tech.percentage}%
                  </div>
                  <div className="text-text-secondary font-medium mb-4">
                    {tech.name}
                  </div>
                  <div className="w-full bg-background/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${tech.percentage}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${tech.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-10 -right-10 w-20 h-20 glass-card rounded-full flex items-center justify-center"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"></div>
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-10 -left-10 w-16 h-16 glass-card rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-gradient-to-r from-secondary to-accent rounded-full animate-pulse"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
