import Image from "next/image";

export default function TopBar() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-[900px] mx-auto px-4 py-2">
        <div className="flex items-center justify-between gap-5">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/Images/logo-new.webp"
              alt="International Schooling"
              width={180}
              height={60}
              className="w-[180px] h-auto"
              priority
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm text-gray-700">
            <button className="flex items-center gap-1 hover:text-blue-600 transition">
              About
              <span className="text-xs">⌄</span>
            </button>

            <button className="flex items-center gap-1 hover:text-blue-600 transition">
              Program
              <span className="text-xs">⌄</span>
            </button>

            <button className="flex items-center gap-1 hover:text-blue-600 transition">
              Resources
              <span className="text-xs">⌄</span>
            </button>
          </nav>

          {/* Right Buttons */}
<div className="flex items-center gap-2">
  <button className="px-3 py-1 rounded-full  bg-[#1d4ed8] text-white text-[11px] font-medium hover:bg-[#003d70] transition">
    BOOK DEMO
  </button>

  <button className="px-3 py-1 rounded-full bg-[#1d4ed8] text-white text-[11px] font-medium hover:bg-[#003d70] transition">
    CALLBACK
  </button>

  <button className="px-3 py-1 rounded-full border border-gray-400 text-gray-700 text-[11px] font-medium hover:bg-gray-100 transition">
    LOG IN
  </button>

  <button className="px-3 py-1 rounded-full border border-gray-400 text-gray-700 text-[11px] font-medium hover:bg-gray-100 transition">
    ENROLL NOW
  </button>
</div>

        </div>
      </div>
    </header>
  );
}