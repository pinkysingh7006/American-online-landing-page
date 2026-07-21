"use client";

import Image from "next/image";

const videos = [
  {
    title: "Parent From Dominican Republic",
    link: "https://www.youtube.com/watch?v=IaEK1p6USwM",
  },
  {
    title: "Parent From Colombia",
    link: "https://www.youtube.com/watch?v=e24B9UCo7Ho",
  },
  {
    title: "Parent From Japan",
    link: "https://www.youtube.com/watch?v=O4qULm-iQzg",
  },
  {
    title: "Parent From Romania",
    link: "https://www.youtube.com/watch?v=tZEQL9fKXnA",
  },
  {
    title: "Parent From Saudi Arabia",
    link: "https://www.youtube.com/watch?v=41LbMm2KO9w",
  },
  {
    title: "Parent From Indonesia",
    link: "https://www.youtube.com/watch?v=64JeXEWNo3M",
  },
  {
    title: "Parent From Thailand",
    link: "https://www.youtube.com/watch?v=EWl-O4hEEVc",
  },
  {
    title: "Parent From USA",
    link: "https://www.youtube.com/watch?v=-ws3uQIKTIQ",
  },
  {
    title: "Parent From UAE",
    link: "https://www.youtube.com/watch?v=18-naphPkkY",
  },
  {
    title: "Parent From Canada",
    link: "https://www.youtube.com/watch?v=6-e1Nv9qLPc",
  },

  {
    title: "Parent From Portugal",
    link: "https://www.youtube.com/watch?v=LnmRGMGtWrA",
  },
  {
    title: "Parent From USA",
    link: "https://www.youtube.com/watch?v=-ws3uQIKTIQ",
  },
];
const getYoutubeId = (url) => {
  const regExp =
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/;
  const match = url.match(regExp);
  return match ? match[1] : "";
};

export default function ParentReviews() {
  return (
    <section className="bg-[#eef5ff] py-16">
      <div className="max-w-6xl mx-auto px-4">

        <div className="text-center mb-7">
          <span className="inline-block border border-blue-300 rounded-full px-4 py-1 text-xs font-semibold text-[#1554d1] bg-white">
            Trusted Online School Since 2014
          </span>

          <h2 className="mt-3 text-2xl md:text-3xl font-bold leading-tight">
            <span className="text-[#087cff]">
              Reviews & Recommendations
            </span>{" "}
            <span className="text-[#172b4d]">
              From Parents
            </span>
          </h2>

          <p className="mt-2 text-xs md:text-sm">
            <span className="font-semibold text-[#00845a]">
              15,000+ Families
            </span>{" "}
            <span className="text-[#1554d1] font-medium">
              from 190+ Countries.
            </span>{" "}
            <span className="text-[#4b5563]">
              Trust us for their child's education
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => {
            const id = getYoutubeId(video.link);

            return (
              <a
                key={index}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl border border-gray-200 shadow">
                  <Image
                    src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                    alt={video.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full h-[180px] object-cover transition duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-8 h-8 text-red-600 fill-current ml-1"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mt-3">
                  <span className="bg-[#007a5c] text-white text-xs px-4 py-1 rounded-md font-medium">
                    {video.title}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}