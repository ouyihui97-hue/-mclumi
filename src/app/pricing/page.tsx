"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import { useInView } from "framer-motion";
import { useRef } from "react";

const PricingPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const plans = [
    {
      name: "入門方案",
      price: "$9.99",
      period: "/月",
      description: "完美適合小型社群和休閒玩家",
      features: [
        "最多 10 位玩家",
        "1GB RAM",
        "20GB SSD 儲存空間",
        "基本 DDoS 防護",
        "電子郵件支援",
        "一鍵模組安裝"
      ],
      color: "from-primary to-secondary",
      popular: false,
    },
    {
      name: "專業方案",
      price: "$24.99",
      period: "/月",
      description: "適合成長中的社群和競技遊戲",
      features: [
        "最多 50 位玩家",
        "4GB RAM",
        "100GB SSD 儲存空間",
        "進階 DDoS 防護",
        "優先支援",
        "自動擴展",
        "自訂模組與外掛",
        "備份系統"
      ],
      color: "from-secondary to-accent",
      popular: true,
    },
    {
      name: "企業方案",
      price: "$49.99",
      period: "/月",
      description: "適合大型社群和電競組織",
      features: [
        "無限玩家",
        "8GB+ RAM",
        "500GB+ SSD 儲存空間",
        "軍用級安全防護",
        "24/7 電話支援",
        "AI 驅動優化",
        "自訂伺服器位置",
        "專屬支援經理",
        "白標解決方案"
      ],
      color: "from-accent to-primary",
      popular: false,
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
                價格方案
              </span>
              <span className="block text-text-secondary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono mt-4">
                選擇您的方案！
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              為您的遊戲需求選擇完美的伺服器！從休閒社群到
              大型電競錦標賽，我們擁有讓您夢想成真的基礎設施！🚀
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
            💎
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

      {/* Pricing Cards */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
                className={`glass-card p-8 group cursor-pointer relative ${
                  plan.popular ? 'ring-2 ring-primary/50' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-secondary text-background px-4 py-2 rounded-full text-sm font-bold">
                      最受歡迎
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-text mb-4 group-hover:text-primary transition-colors duration-300">
                    {plan.name}
                  </h3>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-text-secondary text-lg">
                      {plan.period}
                    </span>
                  </div>
                  
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    {plan.description}
                  </p>

                  <ul className="space-y-4 mb-8 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full px-6 py-3 bg-gradient-to-r ${plan.color} text-background font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(8,253,216,0.5)] transition-all duration-300`}
                  >
                    立即開始！🚀
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            >
              <span className="gradient-text tracking-wide">準備開始了嗎？</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-xl text-text-secondary max-w-3xl mx-auto mb-12"
            >
              加入數千名信任 Illuminous 遊戲伺服器託管服務的滿意客戶！
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(8, 253, 216, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-semibold text-lg rounded-xl neon-glow hover:shadow-[0_0_40px_rgba(8,253,216,0.6)] transition-all duration-300"
              >
                免費試用開始！🚀
              </motion.button>
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(255, 0, 255, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass-card text-text font-semibold text-lg rounded-xl border-2 border-secondary/50 hover:border-secondary neon-glow-secondary hover:shadow-[0_0_40px_rgba(255,0,255,0.6)] transition-all duration-300"
              >
                聯繫業務！💎
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PricingPage;
