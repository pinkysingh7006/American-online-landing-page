export default function GradStrip() {
  return (
    <div className="bg-navy text-white px-6 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
        
        {/* Left Content */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold leading-tight">
            Next Graduation Ceremony 2026{" "}
            <span className="bg-white text-navy rounded-full px-4 py-2 text-sm md:text-base ml-2 inline-block">
              25th July 2026
            </span>
          </h2>

          <div className="mt-1 text-base md:text-lg font-semibold">
            Dubai <span className="text-yellow-400">|</span>{" "}
            <span className="text-yellow-400">Spain</span>{" "}
            <span className="text-yellow-400">|</span>{" "}
            <span className="text-yellow-400">Colombia</span>
          </div>
        </div>

        {/* Registration Button */}
        <button className="border border-white/40 text-white px-8 py-3 rounded-full font-semibold text-sm md:text-base whitespace-nowrap">
          Registration Closed
        </button>

      </div>
    </div>
  );
}