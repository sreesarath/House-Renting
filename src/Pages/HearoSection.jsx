import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/hero-image.webp";

const HearoSection = () => {
  return (
    <div className="h-[90vh] relative overflow-hidden">

      {/* Background animation */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

        {/* Text animation */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-black/40 px-10 py-6 rounded-xl text-center backdrop-blur-sm"
        >
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-orange-400"
          >
            Welcome Home! Anywhere you roam
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-white mt-3"
          >
            Stay in the moment. Make your memories.
          </motion.p>
        </motion.div>

      </div>
    </div>
  );
};

export default HearoSection;