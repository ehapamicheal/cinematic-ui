"use client";

import { motion } from "framer-motion";
import ParallaxLayer from "./ParallaxLayer";
import { RiArrowRightDoubleFill } from "react-icons/ri";

const Hero = ({onNext}) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
     className="relative w-full overflow-hidden h-screen flex items-center justify-center">

      {/*========== BACKGROUND VIDEO ==========*/}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/video2.mp4"
        poster="/images/img1.jpg"
        autoPlay
        loop
        muted
        playsInline
      />

      {/*========== OVERLAY ==========*/}
      <div className="absolute inset-0 bg-black/60"></div>

      {/*========== PARALLAX LAYER ==========*/}
      <ParallaxLayer image="/images/img1.jpg" speed={0.3} />
    
        {/*========== CONTENT ==========*/}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-screen text-center px-6">
            <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-2xl md:text-5xl font-bold font-cinzel tracking-tight text-white"
            >
            The Future is Cinematic
            </motion.h1>

            <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 text-lg md:text-xl text-gray-300 font-normal font-inter"
            >
            A cinematic experience reimagined
            </motion.p>

            {/*========== ENTER BUTTON ==========*/}
            <motion.button
            onClick={onNext}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 px-8 py-3 border flex items-center gap-2 group border-white text-white font-semibold font-inter cursor-pointer rounded-full hover:bg-white hover:text-black transition-colors duration-300"
            >
            Enter
            <RiArrowRightDoubleFill className="text-white group-hover:text-black text-base md:text-lg" />
            </motion.button>
        </div>
    </motion.section>
  );
};

export default Hero;