
export default function CompareTable() {
  const compareRows = [
    ["Curriculum", "100% International curriculum", "Old traditional methods"],
    ["Teachers", "600+ Certified International Teachers", "Limited and unverified"],
    ["Learning approach", "Personalized For Every Child", "One-size-fits-all"],
    ["Class format", "Live and Interactive In Real Time", "Pre-recorded videos only"],
    ["Assessments", "Continuous and Ongoing", "No structured assessments"],
    ["Environment", "Safe and Comfortable From Home", "Unmonitored online spaces"],
    ["Skills", "Future-ready: AI, Global, Digital", "Outdated skill sets"],
    ["Schedule", "Fully Flexible, Learn Anytime", "Fixed rigid timings"],
    ["Personal Counseling", "Career Counseling", "No personalized guidance"],
    [
      "On-Demand PTMs",
      "Regular Parent-Teacher Meetings",
      "PTMs restricted to term ends",
    ],
    [
      "Transfer Without Academic Gap",
      "Seamless Credit Transfer",
      "No credit transfer, academic gap",
    ],
    [
      "Students Clubs & Activities",
      "Student engagement interactions and global peer networking",
      "Limited or no extracurricular interactions",
    ],
    [
      "Students Athletes Support",
      "Flexible Schedule Balancing Academic and Training",
      "Rigid Academic Structure",
    ],
    [
      "Adult Learning",
      "Flexible learning pathways for skill development",
      "Limited adult learning support",
    ],
    [
      "Flexible Fee Structure",
      "Multiple Payment Plans & Links",
      "Fixed or less adaptable fee structure",
    ],
    [
      "Sibling Discounts",
      "Special Fee Benefits for families enrolling multiple children",
      "Fewer family-oriented fee benefits",
    ],
    ["Community", "Global Student Network", "No community support"],
  ];

  return (
    <section className="bg-[#f4f8fd] px-4 py-8 md:py-10">

      <h2 className="text-center text-[#0878f9] text-2xl md:text-3xl font-bold mb-8">
        Why 15,000+ Families Trusted International Schooling
      </h2>

      <div className="max-w-5xl mx-auto overflow-x-auto">
        <div className="rounded-[22px] overflow-hidden border border-[#cfe0f5]">
          <table className="w-full border-collapse min-w-[850px]">

            <thead>
              <tr>
                <th className="w-[33%] bg-[#effff8] text-left px-5 py-4 text-sm font-bold text-[#071b2d] border-b border-[#cfe0f5]">
                  What your child needs
                </th>

                <th className="relative w-[33%] bg-[#204be8] text-white px-5 py-4 text-sm font-bold border-b border-[#cfe0f5]">

                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#008c4a] text-white text-[10px] font-bold px-3 py-0.5 rounded-full">
                    ★ BEST CHOICE
                  </span>

                  International Schooling
                </th>

                <th className="w-[33%] bg-white text-[#243b5a] px-5 py-4 text-sm font-bold border-b border-[#cfe0f5]">
                  Other Online Schools
                </th>
              </tr>
            </thead>

            <tbody>
              {compareRows.map(([title, ours, others]) => (
                <tr key={title}>

                  <td className="bg-[#effff8] px-5 py-3.5 text-left text-sm font-semibold text-[#071b2d] border-b border-[#cfe0f5]">
                    {title}
                  </td>

                  <td className="bg-[#f0f6ff] px-5 py-3.5 text-center text-sm font-medium text-[#123f9c] border-b border-[#cfe0f5]">
                    {ours}
                  </td>

                  <td className="bg-white px-5 py-3.5 text-center text-sm text-[#243b5a] border-b border-[#cfe0f5]">
                    {others}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </section>
  );
}