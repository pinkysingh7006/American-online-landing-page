const stats = [
  ["3.8", "Average GPA"],
  ["100%", "Universities Acceptance"],
  ["3%", "Acceptance in Ivy League Colleges"],
  ["75%", "International Scholarships"],
];

export default function PathStats() {
  return (
    <section className=" text-center px-5 py-4 md:py-5">
      <h2 className="text-[#0878f9] text-xl md:text-2xl font-bold mb-6">
        Your Path to Top College &amp; Universities Starts Here
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
        {stats.map(([num, label]) => (
          <div key={label} className="text-center">
            <div className="text-[#193f9c] text-3xl md:text-4xl font-bold leading-none mb-2">
              {num}
            </div>

            <div className="text-[#193f9c] text-sm md:text-base font-normal">
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}