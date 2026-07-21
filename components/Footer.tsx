const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/theinternationalschooling/",
    icon: "f",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/international_schooling/",
    icon: "◎",
  },
  {
    name: "X",
    href: "https://x.com/intschooling#/",
    icon: "𝕏",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/internationalschooling/?originalSubdomain=sg",
    icon: "in",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCpKdrEEtos91k757BqHU6yA?view_as=subscriber",
    icon: "▶",
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/inhomeschooling/",
    icon: "P",
  },
];

const countries = [
  "UAE", "USA", "Mexico", "Brazil", "Colombia",
  "Saudi", "China", "Panama", "Spain", "Morocco",
  "Gulf Students", "South Africa", "Japan", "France", "Germany",
];

const quickLinks = [
  "Mobile App", "Partnerships", "Blog", "Careers",
  "Press Release", "Scholarship Program", "Free Consultation",
  "FAQs", "Fee Refund Policy", "Change a Life",
];

const bottomLinks = [
  "Contact Us",
  "Privacy Policy",
  "Terms of Use",
  "Guardian Policy",
  "Parent Advisory Enrollment",
  "Parent Advisory Communication",
];

export default function Footer() {
  return (
    <footer className="bg-[#063b6d] text-white text-center">

      {/* Main Footer */}
      <div className="px-5 py-7">

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="bg-white rounded-lg px-2.5 py-1.5">
            <div className="flex items-center gap-1.5">

              <div className="w-6 h-6 rounded-full bg-[#00a8ff] flex items-center justify-center">
                <span className="text-white text-xs">♥</span>
              </div>

              <div className="text-left leading-none">
                <div className="text-[#0785ed] text-lg font-bold">
                  International Schooling
                  <sup className="text-[7px] ml-0.5">®</sup>
                </div>

                <div className="text-[#6dbb32] text-[8px] font-semibold tracking-wide">
                  Your Location. Your School. Your Time.
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center items-center gap-4 mb-5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-white hover:text-blue-300 transition-colors font-bold text-base"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Countries */}
        <div className="mb-4">
          <h3 className="text-xs font-bold mb-1.5">
            COUNTRIES:
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-x-1.5 gap-y-1 text-xs font-medium">
            {countries.map((country, index) => (
              <span key={country}>
                <a
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  {country}
                </a>

                {index < countries.length - 1 && (
                  <span className="ml-1.5">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-bold mb-1.5">
            QUICK LINKS:
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-x-1.5 gap-y-1 text-xs font-medium">
            {quickLinks.map((link, index) => (
              <span key={link}>
                <a
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  {link}
                </a>

                {index < quickLinks.length - 1 && (
                  <span className="ml-1.5">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

      </div>

      <div className="border-t border-white/60">
        <div className="px-5 py-2">

          {/* Bottom Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-1.5 gap-y-1 text-xs font-semibold">
            {bottomLinks.map((link, index) => (
              <span key={link}>
                <a
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  {link}
                </a>

                {index < bottomLinks.length - 1 && (
                  <span className="ml-1.5">|</span>
                )}
              </span>
            ))}
          </div>

          <p className="text-xs font-semibold mt-1.5">
            Copyright © 2026 - International Schooling - All Rights Reserved.
          </p>

        </div>
      </div>

    </footer>
  );
}