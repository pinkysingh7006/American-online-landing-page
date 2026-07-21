"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Tolgonai Duishonalieva",
    country: "Japan",
    text: "Recommend Hello everyone! My son in this school 2 years, bcuz it's so convenient no matter in which country you are & the teachers are very professional, classes are very interesting, admin of the school 24/7 online. I'm so glad that I found this school. I can just say, RECOMMENDED",
  },
  {
    name: "Susan Goodma",
    country: "USA",
    text: "My 8th grader has been attending class for 5 months. He enjoys the interactions of ideas and the discussions with his one-on-one learning. The availability of the instructors and staff is wonderful and a refreshing difference from brick-and-mortar schools. The flexibility of class scheduling is great.",
  },
  {
    name: "Rami Bahloul",
    country: "Egypt",
    text: "Great school with supportive teachers, a friendly environment, and lots of opportunities to learn and grow.",
  },
  {
    name: "Naina Aqeel",
    country: "China",
    text: "My son is learning in online school and it's been a great experience. All the teachers are very responsible and teach kids in a proper manner. Best decision to enroll my child in this school.",
  },
  {
    name: "Sonia",
    country: "Guinea",
    text: "Good school teachers are very supportive and passionate. The admin are always there when you need help or advise.",
  },
  {
    name: "Hadeel Alsheikh",
    country: "Saudi Arabia",
    text: "We've had a wonderful experience with the international schooling. The teachers are supportive and genuinely care about the students. The school system is well-structured, and the management is professional and responsive.",
  },
  {
    name: "Noemi Luz Rivas Penaranda",
    country: "Bolivia",
    text: "We are so happy for my son to be in this school because it helps him improve his English. Miss Alexandra is awesome for 3rd graders. My son enjoys his classes.",
  },
  {
    name: "Michelle Madden",
    country: "Spain",
    text: "Our children love your school. We had a few technical issues in the beginning but are happy that everything is working well now and the 1-1 sessions are great. My son has gained so much more confidence.",
  },
  {
    name: "Oum M",
    country: "Saudi Arabia",
    text: "My children are happy with distance learning, and the administration is very cooperative. I wish them success and I will continue with them. We are very happy to have an online school of this level.",
  },
  {
    name: "Mili Segura",
    country: "Panama",
    text: "My son has exceeded our expectations at International Schooling and is very happy. His level and command of English have improved phenomenally. The school's administration always responds quickly to our needs.",
  },
  {
    name: "Stephanie Plata",
    country: "Philippines",
    text: "This is the first time I enrolled my daughter in an online school. She is currently on 11th Grade group learning class. I have to say that it's worth it. Management is very helpful, and faculty members are very supportive.",
  },
  {
    name: "Zarina Dauletyarova",
    country: "UAE",
    text: "My children, grades 2 and 5, one-on-one, had a wonderful experience with the school, so I absolutely recommend it. The teachers and administration are helpful and always respond via chat service.",
  },
];

export default function Reviews() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleReadMore = (name: string) => {
    setExpanded((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <section className=" py-8 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-7">
          <h2 className="text-2xl md:text-3xl font-bold text-[#143d6d]">
            Highly Rated & Most Recommended by Parents
          </h2>

          <div className="inline-flex items-center gap-2 mt-3 bg-white border border-gray-200 shadow-sm rounded-sm px-3 py-2">
            <span className="text-xl font-bold text-[#4285F4]">G</span>

            <div className="text-left leading-none">
              <div className="text-[9px] text-gray-700">
                Google Rating
              </div>

              <div className="mt-1">
                <span className="text-[11px] text-gray-500">4.8</span>
                <span className="text-yellow-500 text-[12px] ml-1">
                  ★★★★★
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {reviews.map((review) => {
            const isExpanded = expanded[review.name];

            return (
              <div
                key={review.name}
                className="bg-[#f5fbff] border border-[#cbd5e1] rounded-lg px-3.5 py-3 min-h-[218px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1d4ed8] text-white flex items-center justify-center font-semibold text-xs shrink-0">
                    {review.name.trim().charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {review.name}
                    </h3>

                    <div className="text-yellow-500 text-base leading-none mt-0.5">
                      ★★★★★
                    </div>
                  </div>
                </div>

                <hr className="border-gray-500 mt-2 mb-2" />

                <p className="text-[11px] text-gray-800 leading-[1.45] text-justify">
                  {isExpanded
                    ? review.text
                    : review.text.length > 150
                    ? review.text.slice(0, 150) + "..."
                    : review.text}
                </p>

                {review.text.length > 150 && (
                  <button
                    onClick={() => toggleReadMore(review.name)}
                    className="text-[#0047d9] font-semibold text-[11px] hover:underline mt-1"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                )}

                <div className="flex justify-center mt-4">
                  <span className="inline-flex items-center gap-1 bg-[#1d4ed8] text-white text-[10px] px-2.5 py-1 rounded">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3 h-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"
                      />
                      <circle cx="12" cy="11" r="2" />
                    </svg>

                    {review.country}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}