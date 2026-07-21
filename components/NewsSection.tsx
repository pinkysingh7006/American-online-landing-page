const newsOutlets = [
  {
    title: "USA News",
    image: "/Images/usa.webp",
    link: "#",
  },
  {
    title: "Yahoo Finance",
    image: "/Images/Yahoo.webp",
    link: "#",
  },
  {
    title: "KTLA 5 News",
    image: "/Images/ktla.webp",
    link: "#",
  },
];

export default function NewsSection() {
  return (
    <section className="bg-[#1f57ea] py-10 px-5">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h2 className="text-center text-white text-3xl md:text-4xl font-bold mb-6">
          NEASC Accreditation in the News
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {newsOutlets.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-[#edf5ff] rounded-xl overflow-hidden shadow-md hover:-translate-y-1 transition">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[175px] object-cover"
                />

                <div className="py-4 px-4 text-center">

                  <h3 className="text-[#2144b6] text-2xl font-semibold mb-3">
                    {item.title}
                  </h3>

                  <button className="bg-[#2144d8] hover:bg-[#1737b8] text-white rounded-full px-5 py-2 text-xs font-semibold transition">
                    Read More
                  </button>

                </div>
              </div>
            </a>
          ))}

        </div>

      </div>
    </section>
  );
}