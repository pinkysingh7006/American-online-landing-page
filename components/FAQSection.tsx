"use client";

import { useState } from "react";

export default function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
    {
      question: "What is International Schooling?",
      answer:
        "International Schooling, fully accredited by NEASC, WASC & Cognia, USA, approved by College Board, USA and National Collegiate Athletics Association (NCAA, USA) offers the American curriculum for Grades KG-12, supported by 600+ internationally trained and certified teachers and a proud member of United Nations. Trusted Online School Since 2014",
    },
    {
      question: "Is International Schooling an 'ACCREDITED' school?",
      answer:
        "Fully Accredited by NEASC, WASC & Cognia, USA",
    },
    {
      question:
        "Does my child need advanced technology skills to study with you?",
      answer:
        "No, you don’t need any special technology skills. Basic knowledge of how to use a computer and the internet is enough. Our learning management system is very strong, simple, and self-guiding, built to provide ease and friendliness to students.",
    },
    {
      question: "What is SAT?",
      answer:
        "The Scholastic Aptitude Test (SAT) is a standardized test widely used for college admissions across the globe. It is administered by the College Board, USA. The SAT measures students' readiness for colleges and universities by assessing their skills in critical reading, writing, and mathematics.",
    },
    {
      question: "What is AP?",
      answer:
        "Advanced Placement (AP) courses are college-level courses offered in high school. These courses are designed to challenge students academically and prepare them for college-level work. AP courses cover a wide range of subjects, including but not limited to mathematics, sciences, languages, history, and the arts.",
    },
    {
      question: "How will my child choose a course?",
      answer:
        "You can visit our website to explore all the courses and find out what suits you best. You can then choose a course based on your career plan and eligibility. You can always contact us for information on courses, and we’ll help you choose your grade or course.",
    },
    {
      question:
        "What programs and courses can my child choose from International Schooling's offerings?",
      answer:
        "You can choose from three learning programs at International Schooling: One-to-One, Group Learning, and Self-Learning. One-to-One offers flexible, personalized instruction at your pace. Group Learning provides a multicultural classroom with fixed schedules. Self-Learning lets you study independently with 500+ self-paced courses.",
    },
    {
      question: "Can my child change subjects/courses after enrollment?",
      answer:
        "You may not change your subject/course, as you’re required to complete the entire course to be promoted to another course. However, in most cases, you will have to pay the tuition fee applicable for the new course that you opt for.",
    },
    {
      question: "How will the classes be conducted?",
      answer:
        "When you register with us, you have the option and freedom to choose your grade and subjects based on your eligibility and preference. Upon successful completion of your enrollment, you gain access to our Learning Management System, where all your classes, lectures, assignments, and other academic work and milestones are mentioned.",
    },
    {
      question: "How will my child be monitored?",
      answer:
        "At International Schooling, your child will continuously be monitored and guided by its academic and support teams. All your ‘Log-in’ hours and your coursework are thoroughly monitored.",
    },
    {
      question: "What is 'Meet Your Classmates'? Also, when is it held?",
      answer:
        "'Meet Your Classmates' is a vibrant weekly session crafted for your child to gather in an interactive environment, featuring engaging activities and enjoyable games with their peers.",
    },
    {
      question: "Is attendance mandatory?",
      answer:
        "You can study at your own time and location, but International Schooling expects you to complete the required hours for your course to earn credits. Thus, attendance is necessary.",
    },
    {
      question: "Do I need to purchase any books for my child?",
      answer:
        "All essential course material is provided by the school, including the digital curriculum and external reference material; you aren’t required to purchase anything.",
    },
    {
      question: "How will my child get study materials and resources?",
      answer:
        "All study materials and resources are provided online. Your child will be able to access them through their preferred devices (or as prescribed by International Schooling), at their preferred locations, and at convenient times during their course.",
    },
    {
      question: "Can the credits be transferred?",
      answer:
        "Yes, there are options for transferring your previous credits, coursework, and academic accomplishments. You are guided through such options when you enroll with us.",
    },
    {
      question:
        "Will the students get to interact with teachers for support and guidance?",
      answer:
        "Yes, at International Schooling you are offered live, face-to-face online classes with the teachers. We also organize social interaction activities and competitions for the students to meet their teachers and peers outside academic hours to facilitate global exposure.",
    },
    {
      question: "Will there be constant guidance from the counselor/teacher?",
      answer:
        "Yes, your child will be provided with continuous guidance and support whenever they need us during their entire duration of association with us.",
    },
    {
      question: "Can my child choose their exam schedule?",
      answer:
        "Yes, they can choose to take their examinations or tests based on the completion of certain milestones in their course. You will get all such information during the process of enrollment and pursuance of your coursework.",
    },
    {
      question: "How are exams conducted?",
      answer:
        "All the tests and quizzes will be provided online. Your child will have to progress through them sequentially and is not allowed to skip through the areas unless it is allowed by International Schooling.",
    },
    {
      question: "How can credits be recovered?",
      answer:
        "Your child can earn credits by selecting and completing courses. Additional courses are also available, provided you can invest the necessary time and effort to excel in them.",
    },
    {
      question: "Will my child receive a certificate/diploma?",
      answer:
        "Yes, your child will receive the applicable certificate or diploma upon the successful completion of their coursework or level.",
    },
    {
      question:
        "Can my child get into a college/university after getting a certificate/diploma from International Schooling?",
      answer:
        "Upon successful completion of their course or level with International Schooling, they will be issued an American certificate or high school diploma. You may provide this certificate or diploma to their academic counselor or guide at the college or university to which you are applying.",
    },
    {
      question: "What is the fee structure?",
      answer:
        "Each course has a different fee based on the grade, level, and subjects. Once you register with us, you will be guided through our fee structure before making the final payment applicable to you.",
    },
    {
      question: "What are the enrollment dates and deadlines?",
      answer:
        "There is a fixed deadline to complete enrollment for group learning. However, for one-to-one learning, enrollments at International Schooling are open throughout the year.",
    },
    {
      question: "What are the eligibility requirements to enroll?",
      answer:
        "The eligibility requirements for enrollment at International Schooling vary based on the desired grade level. Consideration is given to factors such as age and previous educational qualifications/academic levels attained. The minimum age for enrollment is 5, 11, and 13, respectively, for elementary, middle, and high school.",
    },
    {
      question: "What is 'Connect to Impact'?",
      answer:
        "If you lack access to last year’s transcript, you may opt to take the 'Connect to Impact' test for a fee of 250 USD to apply for the next grade. This option is available for students in Grades 1 to 9.",
    },
    {
      question: "How can I enroll my child?",
      answer:
        "You’ll find the 'Register Now' option on the home page of our website, where you can fill out the form with all the accurate details to begin your journey with us. In case you need any support or guidance, you are always free to write to us at info@internationalschooling.org.",
    },
    {
      question: "What happens if I forget my username or password?",
      answer:
        "If you forget your username, you can click on the 'Forgot Username/Password' link, and you will be guided through a smooth process of recovering it or creating a new one, as the case may be. Additionally, you may write to us at support@internationalschooling.org for further guidance.",
    },
  ];
  return (
    <section className="bg-[#eef5ff] py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-8">
          <h3 className="text-[#007bff] text-base md:text-lg font-bold">
            You Got Questions?
          </h3>

          <h2 className="text-[#007bff] text-2xl md:text-3xl font-bold mt-1">
            We Got Answers!
          </h2>
        </div>

        {/* FAQ List */}
        <div className="border-t border-gray-300">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={index}
                className="border-b border-gray-300"
              >
                <button
                  onClick={() =>
                    setOpenFaq(isOpen ? null : index)
                  }
                  className="w-full flex items-start justify-between text-left py-4 px-2 md:px-3"
                >
                  <div className="flex gap-4 md:gap-5 flex-1">

                    {/* Number */}
                    <span className="text-[#007bff] font-bold text-sm md:text-base min-w-[18px]">
                      {index + 1}.
                    </span>

                    {/* Question + Answer */}
                    <div className="flex-1">

                      <h3 className="text-sm md:text-[14px] font-bold text-[#111827]">
                        {faq.question}
                      </h3>

                      {isOpen && (
                        <p className="mt-3 text-xs md:text-[12px] leading-5 text-[#1f2937] max-w-6xl">
                          {faq.answer}
                        </p>
                      )}

                    </div>
                  </div>

                  <span className="text-[#111827] text-sm ml-4">
                    {isOpen ? "⌃" : "⌄"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}