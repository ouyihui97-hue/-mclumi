"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import AnnouncementBoard from "@/components/AnnouncementBoard";

export default function AnnouncementsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <Navigation />
      <AnnouncementBoard />
      <Footer />
    </main>
  );
}

