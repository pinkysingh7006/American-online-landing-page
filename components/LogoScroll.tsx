"use client";

import Image from "next/image";



export default function LogoScroll() {
  const countriesLogo = [
  "/images/brown.webp",
  "/images/caltech.webp",
  "/images/Kentucky_State_University.webp",
  "/images/Bangor_Logo.webp",
  "/images/michigan.webp",
  "/images/nortedame.webp",
  "/images/princeton.webp",
  "/images/Seal_of_Colegio_de_San_Juan_de_Letran.webp",
  "/images/stanford.webp",
  "/images/University_of_Pretoria_Coat_of_Arms.webp",
  "/images/University-of-Michigan.webp",
  "/images/UPenn_shield_with_banner.webp",
];
  return (
    <div className="overflow-hidden bg-white py-8">
      <div className="flex animate-scroll gap-16 w-max">
        {[...countriesLogo, ...countriesLogo].map((logo, index) => (
          <div key={index} className="flex-shrink-0">
            <Image
              src={logo}
              alt="University Logo"
              width={140}
              height={80}
              className="object-contain h-20 w-auto"
            />
          </div>
        ))}
      </div>
    </div>
  );
}