import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { LanguageSelector } from "./LanguageSelector";
import { Language as LanguageType } from "./type";

export default function WelcomePage({ onContinue }: { onContinue: () => void }) {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>("en");

  const t: Record<LanguageType, { welcome: string; subtitle: string; continue: string }> = {
    en: { welcome: "Welcome to AyurSutra", subtitle: "Your Panchakarma Management Platform", continue: "Continue" },
    hi: { welcome: "आयुर्सूत्र में आपका स्वागत है", subtitle: "आपका पंचकर्म प्रबंधन प्लेटफ़ॉर्म", continue: "जारी रखें" },
    te: { welcome: "ఆయుర్సూత్రాకు స్వాగతం", subtitle: "మీ పంచకర్మ్ మేనేజ్‌మెంట్ ప్లాట్‌ఫారం", continue: "కొనసాగించండి" },
    ta: { welcome: "", subtitle: "", continue: "" },
    kn: { welcome: "", subtitle: "", continue: "" },
    ml: { welcome: "", subtitle: "", continue: "" },
    bn: { welcome: "", subtitle: "", continue: "" },
    gu: { welcome: "", subtitle: "", continue: "" },
    mr: { welcome: "", subtitle: "", continue: "" },
    or: { welcome: "", subtitle: "", continue: "" }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/ayurveda.jpg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered welcome box */}
      <motion.div
        className="relative z-20 flex items-center justify-center w-full h-full px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 md:p-12 max-w-md w-full text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-800 mb-4">
            {t[selectedLanguage].welcome}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-800 mb-6">
            {t[selectedLanguage].subtitle}
          </p>

          <div className="mb-6">
            <LanguageSelector
              language={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
            />
          </div>

          <Button
            onClick={onContinue}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg rounded-xl shadow-lg transition transform hover:scale-105"
          >
            {t[selectedLanguage].continue}
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
