"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import { useInView } from "framer-motion";
import { useRef } from "react";

const GamesPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
                Luminous 光影材質包
              </span>
              <span className="block text-text-secondary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono mt-4">
                Minecraft 高質感光輝紋理 · 靈感源自 CurseForge 頁面
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Luminous 是一款強調光源表現與未來感設計的 Minecraft 紋理包，
              以霓虹色調、玻璃擬態與細膩質感打造沉浸式的賽博美學。
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.curseforge.com/minecraft/texture-packs/luminous"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-lg bg-primary text-background font-semibold hover:shadow-[0_0_30px_rgba(8,253,216,0.5)] transition-all duration-300"
              >
                前往 CurseForge 頁面
              </a>
              <a
                href="#install"
                className="px-8 py-3 rounded-lg border border-primary/40 text-primary hover:bg-primary/10 transition-colors"
              >
                安裝教學
              </a>
            </motion.div>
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
            className="absolute top-20 right-20 text-8xl opacity-20"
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
            className="absolute bottom-32 left-20 text-7xl opacity-20"
          >
            👾
          </motion.div>

          <motion.div
            animate={{ 
              x: [0, 40, 0],
              y: [0, -20, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-10 text-6xl opacity-20"
          >
            🐉
          </motion.div>

          <motion.div
            animate={{ 
              x: [0, -35, 0],
              y: [0, 15, 0]
            }}
            transition={{ 
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/3 right-10 text-6xl opacity-20"
          >
            🦄
          </motion.div>
        </div>
      </section>

      {/* Overview + Feature Highlights */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="glass-card p-8 lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">概覽</h2>
              <p className="text-text-secondary leading-relaxed">
                Luminous 著重於發光材質與未來感 UI，保留 Minecraft 原始風格的同時，
                為光影、粒子、金屬與玻璃賦予更鮮明的對比與質地，適合喜歡賽博龐克與霓虹主題的玩家。
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {[
                  { k: "版本", v: "1.20.x – 1.21.x" },
                  { k: "解析度", v: "16x / 32x" },
                  { k: "相容性", v: "原版 / OptiFine / Iris" },
                  { k: "主題", v: "霓虹、玻璃擬態、未來感" },
                ].map((it, i) => (
                  <div key={i} className="glass-card p-4">
                    <div className="text-sm text-text-secondary">{it.k}</div>
                    <div className="font-semibold">{it.v}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="glass-card p-8">
              <h3 className="text-xl font-bold mb-4">下載</h3>
              <p className="text-text-secondary mb-4">從官方來源取得最新版本：</p>
              <a
                href="https://www.curseforge.com/minecraft/texture-packs/luminous"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-semibold hover:shadow-[0_0_30px_rgba(8,253,216,0.5)] transition-all"
              >
                前往 CurseForge 下載
              </a>
              <div className="text-xs text-text-secondary mt-3">請遵循原作者授權與分發規範。</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.h2
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8"
          >
            核心特點
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {[
              { icon: "🌌", title: "霓虹光源", desc: "加強夜間光暈與發光方塊的視覺層次，打造科幻氛圍" },
              { icon: "🧊", title: "玻璃擬態", desc: "介面與裝飾以玻璃擬態風格呈現，更通透、更精緻" },
              { icon: "🧪", title: "光影相容", desc: "可搭配常見光影模組，獲得更華麗的光影效果" },
              { icon: "⚙️", title: "原版友善", desc: "維持原版辨識度，易上手、不影響生存體驗" },
              { icon: "🎛️", title: "模組兼容", desc: "針對常見 UI/性能模組做視覺調整，整體更一致" },
              { icon: "🚀", title: "輕量順暢", desc: "提供 16x/32x 版本，低配也能享受未來感美術" },
            ].map((f, i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card p-6">
                <div className="text-3xl mb-3">{f.icon}</div>
                <div className="text-xl font-semibold mb-1">{f.title}</div>
                <div className="text-text-secondary">{f.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.h2
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8"
          >
            截圖預覽
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[1,2,3,4,5,6].map((i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card aspect-video flex items-center justify-center text-text-secondary">
                圖片預設位（可替換為遊戲截圖）
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Installation Guide */}
      <section id="install" className="py-16 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.h2
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8"
          >
            安裝教學（Java 版）
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.ol variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card p-6 space-y-4 list-decimal list-inside">
              {[
                "下載 Luminous 紋理包（zip）",
                "啟動 Minecraft > 選項 > 資源包",
                "點擊『開啟資源包資料夾』，將 zip 檔放入",
                "回到遊戲，於左側清單選取 Luminous 並啟用",
                "如欲最佳效果，建議搭配 OptiFine/Iris 與光影",
              ].map((step, i) => (
                <motion.li key={i} variants={itemVariants} className="leading-relaxed">{step}</motion.li>
              ))}
            </motion.ol>
            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="text-lg font-semibold mb-2">注意事項</div>
              <ul className="space-y-2 text-text-secondary list-disc list-inside">
                <li>下載來源請以官方/可信平台為主，避免盜版與惡意檔案。</li>
                <li>不同 Minecraft 版本請對應下載相容的材質包版本。</li>
                <li>若遇到顯示異常，請嘗試關閉衝突的 UI/性能模組。</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <motion.h2
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8"
          >
            常見問題
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { q: "是否必須安裝 OptiFine/Iris？", a: "非必須，但建議搭配以獲得更佳的光影與發光效果。" },
              { q: "效能需求如何？", a: "提供 16x 與 32x 解析度，低配電腦可選擇 16x 版本以提升流暢度。" },
              { q: "可以與其他材質包共用嗎？", a: "可以，建議將 Luminous 放在較上層以確保其 UI 與發光材質生效。" },
              { q: "支援基岩版嗎？", a: "目前以 Java 版為主，基岩版相容性請依作者發布為準。" },
            ].map((f, i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card p-6">
                <div className="font-semibold mb-1">{f.q}</div>
                <div className="text-text-secondary">{f.a}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default GamesPage;
