import Image from "next/image";
import { Calendar } from "lucide-react";

const plans = [
  {
    tag: "1 Teacher | 10–15 Students",
    title: "Group Learning",
    image: "/images/gl.webp",
    desc: "Live classes, fixed schedule, and collaborative learning. Build confidence through peer interaction and discussions. Learn alongside students from different cultures and countries.",
    features: [
      "Group Live Classes",
      "Fixed Timings",
      "Each Class is 60 minutes",
      "Fixed Dates for Assessments and Assignments",
      "Compulsory Collaborative Assignments",
      "3 Student Counseling Sessions",
      "3 Career Counseling Sessions",
      "3 Parent Teacher Meetings",
      "Fixed Start Date for Enrollment",
      "Academic Year Duration is 42–45 Weeks",
      "Fixed Schedule for Holidays",
    ],
  },
  {
    tag: "1 Teacher | 1 Student",
    title: "One-to-One Learning",
    image: "/images/one.webp",
    desc: "Live classes personalized to your learning needs. Flexible schedule and individual attention in every session. Learn at your own pace with customized academic support.",
    features: [
      "One-To-One Live Classes",
      "Flexible Timings",
      "Each Class is 50 Minutes Long",
      "Flexible Dates for Assessments and Assignments",
      "Exemption from Collaborative Assignments",
      "6 Student Counseling Sessions",
      "6 Career Counseling Sessions",
      "6 Parent Teacher Meetings",
      "Flexible Start Date for Enrollment",
      "Academic Year Duration is 42 Weeks",
      "Flexible Schedule of Holidays",
    ],
  },
  {
    tag: "500+ Courses Available",
    title: "Self-Learning",
    image: "/images/sl.webp",
    desc: "Study anytime, anywhere at your own pace. Learn independently with complete flexibility and freedom. Receive personalized feedback from qualified teachers.",
    features: [
      "Self-paced Study",
      "Flexible Timings",
      "No Live Classes",
      "Flexible Dates for Assessments and Assignments",
      "Personalized Learning Material",
      "No Deadlines for Assignments",
      "24/7 Support",
      "500+ Courses",
      "Flexible Start Date for Enrollment",
      "42-week Academic Year",
      "Make Your Own Plans for Holidays",
    ],
  },
];

export default function Plans() {
  return (
    <section className="bg-[#f5f8fc] px-4 pt-16 pb-8">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-center text-2xl md:text-3xl font-bold text-[#027FFF] mb-16">
          Choose the Learning Plan That Fits Your Child
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className="relative bg-white rounded-xl border border-blue-200 overflow-visible"
            >
              <div
                className="
                  absolute
                  left-1/2
                  -translate-x-1/2
                  -top-7
                  bg-[#1d4ed8]
                  text-white
                  px-4
                  py-1.5
                  rounded-t-xl
                  text-[11px]
                  font-medium
                  whitespace-nowrap
                  z-10
                "
              >
                {plan.tag}
              </div>

              {/* Image */}
              <div className="h-24 md:h-28 relative rounded-t-xl overflow-hidden">
                <Image
                  src={plan.image}
                  alt={plan.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="px-4 py-3">

                <h3 className="text-xl md:text-2xl font-bold text-center mb-2 text-black">
                  {plan.title}
                </h3>

                <p className="text-[11px] leading-[1.45] text-gray-700 text-justify mb-4 min-h-[85px]">
                  {plan.desc}
                </p>

                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[10px] leading-[1.35] text-gray-800"
                    >
                      <Calendar
                        size={14}
                        strokeWidth={1.8}
                        className="shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-center mt-6 mb-2">
                  <button className="border border-gray-500 rounded-full px-5 py-1.5 text-[11px] font-medium text-blue-700 hover:bg-blue-600 hover:text-white transition">
                    ENROLL
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-7">
          <h3 className="text-xl md:text-2xl font-bold text-gray-700 mb-2">
            Not sure which one to choose?
          </h3>

          <button className="border border-cyan-400 text-cyan-500 px-5 py-1.5 rounded-full text-[11px] font-semibold hover:bg-cyan-400 hover:text-white transition">
            Book Free Demo
          </button>
        </div>

      </div>
    </section>
  );
}