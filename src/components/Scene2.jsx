"use client";

import { motion } from "framer-motion";
import { RiArrowLeftDoubleFill } from "react-icons/ri";
import ParallaxLayer from "./ParallaxLayer";

const Scene2 = ({ onPrev }) => {

  return (
    <motion.section
      className="relative h-screen w-full px-4 md:px-0 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
        {/*========== BACKGROUND VIDEO ==========*/}
        <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/videos/video2.mp4"
            poster="/images/img3.jpg"
            autoPlay
            loop
            muted
            playsInline
        />

        {/*========== OVERLAY ==========*/}
        <div className="absolute inset-0 bg-black/50"></div>

        {/*========== PARALLAX LAYER ==========*/}
        <ParallaxLayer image="/images/img-3.jpg" speed={0.3} />

        {/*========== TEXTS CONTENTS ==========*/}
        <div className="relative z-30 flex flex-col justify-center items-center">
                <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-2xl md:text-5xl text-center font-bold font-cinzel tracking-tight text-white"
                >
                The Journey Begins
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-base md:text-lg text-center text-gray-400 max-w-2xl font-inter mt-6">
                    This cinematic experience explores the intersection of technology and art
                    where interaction becomes emotion, and motion becomes story.
                </motion.p>

            
        </div>

        {/*========== BACK BUTTON ==========*/}
        <div className="absolute bottom-8 left-5 md:left-8">
            <motion.button type="button"
                onClick={onPrev}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="mt-10 px-8 py-3 border flex items-center gap-2 group border-white text-white font-semibold font-inter cursor-pointer rounded-full hover:bg-white hover:text-black transition-colors duration-300"
            >
                <RiArrowLeftDoubleFill className="text-white group-hover:text-black text-base md:text-lg"  />
                Back
            </motion.button>
        </div>
    </motion.section>
  );
};

export default Scene2;