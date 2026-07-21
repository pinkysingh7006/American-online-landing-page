"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const images = [
    "/Images/12.webp",
    "/Images/13.webp",
    "/Images/14.webp",
    "/Images/15.webp",
    "/Images/16.webp",

  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px]">
      <Image
        src={images[currentImage]}
        alt="Hero Image"
        fill
        priority
        className="object-cover transition-all duration-700"
      />
    </div>
  );
}