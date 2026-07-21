export default function HeaderBanner() {
  return (
    <section className="bg-[#2143bd] text-white text-center px-5 py-3">
      {/* Top Stats */}
      <div className="text-[22px] md:text-[20px] font-normal leading-tight mb-6">
        <span className="font-bold">15,000+</span> Students{" "}
        <span>|</span>{" "}
        From <span className="font-bold">190+</span> Countries{" "}
        <span>|</span>{" "}
        <span className="font-bold">600+</span> Teachers
      </div>

      <div className="text-[16px] md:text-[18px] font-bold mb-2">
        The Most Trusted & Recommended
      </div>

      <h1 className="font-serif text-[40px] md:text-[52px] lg:text-[58px] leading-tight font-normal mb-3">
        American Online School
      </h1>

      <div className="inline-block bg-[#43b649] text-white text-[15px] md:text-[16px] font-bold px-4 py-1.5 rounded-lg mb-2">
        Fully Accredited by NEASC, WASC & Cognia, USA | College Board Approved |
        NCAA Recognized
      </div>

      <div className="text-[17px] md:text-[18px] font-normal">
        Globally Recognized | KG-Grade 12 American Curriculum
      </div>
    </section>
  );
}