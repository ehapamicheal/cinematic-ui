"use client";

import Image from "next/image";


const ParallaxLayer = ({ image, speed = 0.3 }) => {

  return (
    <div className="absolute inset-0 w-full h-full">
        <div className="overflow-hidden h-full relative">
            <Image
                src={image}
                alt="cover image"
                fill
                priority
                className="object-cover opacity-40 mix-blend-screen"
            />
        </div>
    </div>
  );
};

export default ParallaxLayer;