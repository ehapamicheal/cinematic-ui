"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const SplashScreen = ({ onFinish }) => {
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                clearInterval(interval);
                setTimeout(() => setDone(true), 300);
                return 100;
                }
                return prev + 2;
                
              });
        }, 50);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (done) {
            const timeout = setTimeout(() => {
                onFinish();
            }, 1000);
           return () => clearTimeout(timeout);
        }
    }, [done, onFinish]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white overflow-hidden"
        >
          <Image
            src="/images/img4.jpg"
            alt="Background"
            fill
            className="object-cover opacity-30"
          />

          <div className="z-10 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-8 tracking-wide font-cinzel">
              Cinematic UI
            </h1>

            <div className="w-64 h-1 bg-gray-700 rounded-full overflow-hidden mx-auto mb-4">
              <motion.div
                className="h-full bg-green-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut", duration: 0.2 }}
              />
            </div>

            <p className="text-gray-300 font-normal font-inter text-sm md:text-base">{progress}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;