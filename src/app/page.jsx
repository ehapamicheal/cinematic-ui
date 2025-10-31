"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SplashScreen from "@/components/SplashScreen";
import Scene2 from "@/components/Scene2";


export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scene, setScene] = useState("hero");

  return (
    <main className="overflow-hidden bg-black relative min-h-screen">
      <div className="absolute inset-0 bg-black z-0" />
      {/*========== SPLASH SCREEN ==========*/}
      {!isLoaded && <SplashScreen onFinish={() => setIsLoaded(true)} />}

      <div className={`transition-opacity duration-700 ease-in-out ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}>

        {/*========== HERO ==========*/}
        {isLoaded && scene === "hero" && (
          <Hero onNext={() => setScene("scene2")} />
        )}

        {/*========== SCENE 2 ==========*/}
        {isLoaded && scene === "scene2" && (
          <Scene2 onPrev={() => setScene("hero")} />
        )}

      </div>
     
    </main>
  );
}