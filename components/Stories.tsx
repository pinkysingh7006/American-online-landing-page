"use client";

import { useState } from "react";

const stories = [
  {
    image: "/Images/img1.webp",

    title: "“He Almost Quit Football—Here's What Stopped Him”",
    text: "What happens when your child is trying to build a future in sport... but school doesn't support it?",
  },
  {
    image: "/Images/one.webp",
    title: "“She didn't Think Twice before choosing International Schooling”",
    text: "When Emily said this to her mother, her doubts slowly turned into confidence.",

  },
  {
    image: "/Images/img2.webp",

    title: "“I Don't Feel Like Skipping School Anymore. I Feel Excited to Learn.”",
    text: "Every child deserves a safe learning environment. Right?",
  },
  {
    image: "/Images/img3.webp",
    title: "“As a Teacher, I Saw the Truth… As a Parent, I Made the Change”",
    text: "A parent who has spent years in education… guiding students, understanding systems, and seeing what truly works. But when it came to his own child, he chose something different.",
  },
];

export default function Stories() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleReadMore = (title: string) => {
    setExpanded((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <section className="bg-[#eef5ff] py-8 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-7">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1d4ed8]">
            Hear Real Success Stories From Our Students & Parents
          </h2>

          <p className="text-gray-600 text-sm mt-2 max-w-3xl mx-auto leading-6">
            Discover how students from around the world are learning,
            growing, and succeeding with International Schooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.slice(0, 3).map((story) => {
            const isExpanded = expanded[story.title];

            return (
              <div
                key={story.title}
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-[150px] object-cover"
                />

                <div className="p-4">

                  <h3 className="text-base md:text-lg font-semibold text-[#1f2d3d] leading-6">
                    {story.title}
                  </h3>

                  <p className="text-gray-600 mt-3 text-sm leading-6">
                    {isExpanded
                      ? story.text
                      : story.text.length > 100
                        ? `${story.text.slice(0, 100)}...`
                        : story.text}
                  </p>

                  {/* Read More */}
                  {story.text.length > 100 && (
                    <button
                      onClick={() => toggleReadMore(story.title)}
                      className="mt-2 text-[#1d4ed8] text-xs font-semibold hover:underline"
                    >
                      {isExpanded ? "Read Less" : "Read More"}
                    </button>
                  )}

                  <div>
                    <button className="mt-4 border border-gray-500 rounded-full px-4 py-1.5 text-xs hover:bg-gray-100 transition">
                      Read Story
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* View More */}
        <div className="text-center mt-8">
          <button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-7 py-2.5 rounded-full text-sm font-semibold transition">
            View More
          </button>
        </div>

      </div>
    </section>
  );
}