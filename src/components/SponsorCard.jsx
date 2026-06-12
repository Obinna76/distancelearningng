import React, { useState, useEffect } from "react";

export default function Sections() {
  const [activeSection, setActiveSection] = useState("section1");

  // track which section is visible
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["section1", "section2", "section3"];
      let current = "section1";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      {/* Sticky buttons under Navbar */}
      <div className="sticky top-20 z-40 mb-8 px-3">
  <div
    className="
      mx-auto
      max-w-4xl
      rounded-2xl
      border border-green-100
      bg-white/90
      backdrop-blur-xl
      shadow-xl
      p-2
    "
  >
    <div className="flex items-center justify-center gap-2 overflow-x-auto">
      <a
        href="#section1"
        className={`
          flex-shrink-0
          rounded-xl
          px-5
          py-3
          text-sm
          md:text-base
          font-semibold
          transition-all
          duration-300
          ${
            activeSection === "section1"
              ? "bg-green-700 text-white shadow-lg shadow-green-700/20"
              : "text-slate-700 hover:bg-green-50 hover:text-green-700"
          }
        `}
      >
        TVET
      </a>

      <a
        href="#section2"
        className={`
          flex-shrink-0
          rounded-xl
          px-5
          py-3
          text-sm
          md:text-base
          font-semibold
          transition-all
          duration-300
          ${
            activeSection === "section2"
              ? "bg-green-700 text-white shadow-lg shadow-green-700/20"
              : "text-slate-700 hover:bg-green-50 hover:text-green-700"
          }
        `}
      >
        Polytechnics
      </a>

      <a
        href="#section3"
        className={`
          flex-shrink-0
          rounded-xl
          px-5
          py-3
          text-sm
          md:text-base
          font-semibold
          transition-all
          duration-300
          ${
            activeSection === "section3"
              ? "bg-green-700 text-white shadow-lg shadow-green-700/20"
              : "text-slate-700 hover:bg-green-50 hover:text-green-700"
          }
        `}
      >
        ODL
      </a>
    </div>
  </div>
</div>


      <div id="section1" className="bg-white shadow-2xl rounded-lg p-6 flex flex-col gap-4 scroll-mt-44">
        <h3 className="text-lg font-semibold">SECTION 1: Technical and Vocational Education and Training (TVET):</h3>      
        <p className="text-justify leading-relaxed">TVET stands for education or training, which is technical in nature and aimed to provide skills for a person related to a profession, in order for that person to get a job and provide a livelihood.
        TVET in Nigeria comprises formal education (organized programs as part of the school system) and non-formal education (organized classes outside the school system) in areas such as: 
        </p>
        <div className="flex flex-col gap-2 font-semibold">
          <nl>
            <li>Agriculture and Bioresources Education</li>
          </nl>
          <nl>
            <li>Business Education</li>
          </nl>
          <nl>
            <li>Computer and Robotics Education</li>
          </nl>
          <nl>
            <li>Home Economics and Hospitality Management</li>
          </nl>
          <nl>
            <li>Industrial Technical Education</li>
          </nl>
          <nl>
            <li>Vocational and Entrepreneurship Education</li>
          </nl>
        </div>
        <div>
          <p className="text-justify leading-relaxed">
            Technical and Vocational Education and Training (TVET) in Nigeria plays a pivotal role in preparing individuals for the workforce, equipping them with the necessary skills to meet the demands of the economy. The main purpose of TVET is to help people find jobs to address unemployment and economic instability, to keep up with technological changes, to develop a skilled workforce and to promote national economic development. TVET programs are offered in polytechnics, monotechnics and other institutions in Nigeria. In Nigeria, TVET system is coordinated by the Federal Ministry of Education and the National Board for Technical Education (NBTE). The Federal Government has made efforts to develop and improve TVET through curriculum development and revisions, partnerships with industries and infrastructure development.
          </p>     
          <p className="text-justify leading-relaxed">
          In Nigeria TVET education and training are offered through the following institutions:
          </p><br />
          <div className="flex flex-col gap-2 font-semibold">
            <nl>
              <li>Federal Polytechnics</li>
            </nl>
            <nl>
              <li>State Polytechnics</li>
            </nl>
            <nl>
              <li>Private Polytechnics</li>
            </nl> 
            <nl>
              <li>Colleges of Agriculture</li>
            </nl>
            <nl>
              <li>Colleges of Health Sciences and Technology</li>
            </nl>
            <nl>
              <li>Colleges of Nursing and Midwifery</li>
            </nl>
            <nl>
              <li>Specialized Institutions (Monotechnics)</li>
            </nl>
            <nl>
              <li> Innovation Enterprise Institutions (IEIs)</li>
            </nl>
            <nl>
              <li>Other Technical colleges.</li>
            </nl>
          </div>
        </div>    
      </div>


      
      <div id="section2" className="bg-white shadow-2xl rounded-lg p-6 flex flex-col scroll-mt-44">
        <h3 className="text-lg font-semibold">SECTION 2: Polytechnics and Monotechnics :</h3>
        <p className="text-justify leading-relaxed">Polytechnics in Nigeria are technical institutions that offer post-secondary programs that lead to diplomas and certificates. They are responsible for training the technical workforce needed to achieve the country’s development goals. Monotechnics in Nigeria are specialized technical institutions that offer technical education programs in a single scientific or technical subject. They are similar to polytechnics, but focus on a specific discipline or related group of disciplines.</p>
      </div>
      <div id="section3" className="bg-white shadow-2xl rounded-lg p-6 flex flex-col gap-4 scroll-mt-44">
        <h3 className="text-lg font-semibold">SECTION 3 - Open Distance Learning (ODL):</h3>
        <p className="text-justify leading-relaxed">In realization of the fact that Technical and Vocational Education and Training
        (TVET) hold the key to Nigeria becoming technologically relevant and
        internationally competitive in the world market, the National Board for
        Technological Education (NBTE) took the initiative to introduce Open Distance
        Learning in 2016 to widen access to tertiary education in view of the limited
        carrying capacity of tertiary institutions compared to demand and also in order to
        create a flexible academic system that enables people access education from
        different institutions located at different locations without the requirement to be
        physically present at the institution of learning.
        </p>

        <h3 className="text-lg font-semibold">What is Open Distance Learning?</h3>
        <p className="text-justify leading-relaxed">Open Distance learning refers to the way of learning that does not require you to be
        present physically at an institution of learning. Learning materials and lectures are
        available online. Learners can stay at their homes or at any location within and
        outside Nigeria while taking a course from an online authorized institution. They
        will usually also have the opportunity to attend in-person class-based lectures,
        workshops, residencies, or other learning components, but the materials are
        primarily taught through online courses. 
        </p>

        <h2 className="text-lg font-bold">Two types of distance learning</h2>
        <p className="text-justify leading-relaxed">There are two major categories of distance learning: synchronous and asynchronous.</p>

        <h3 className="text-md font-semibold">Synchronous</h3>
        <p className="text-justify leading-relaxed">Synchronous distance learning refers to the real-time delivery of lectures. You will
        have live communications with your teachers. This learning model needs
        teleconferencing and other similar technologies.</p>
        <p className="text-justify leading-relaxed">Synchronous distance learning allows for face-to-face contact with instructors and
        classmates. As such, however, it is not as flexible as some learners may desire
        since you have to encounter your teachers and classmates at the scheduled time.</p>
        

        <h3 className="text-md font-semibold">Asynchronous</h3>
        <p className="text-justify leading-relaxed">With asynchronous distance learning, learners advance through the curriculum at
        their own pace. You will receive weekly deadlines, and therefore, you can work at
        your desired speed and schedule. There is no scheduled time for accessing the
        course content. However, you may interact through video comments, quizzes, and
        conversations.</p>

        <h2 className="text-lg font-bold">Different modes involved in distance learning</h2>
        <p className="text-justify leading-relaxed">Regardless of the type of distance education program you enroll in, you are likely
        to encounter different ways of learning. These include video conferencing, hybrid
        learning, open-schedule courses, and fixed-time courses.</p>

        <h3 className="text-md font-semibold">Video conferencing</h3>
        <p className="text-justify leading-relaxed">Traditionally, video conferencing refers to the interactions between multiple
        participants via the internet. You may compare it to synchronous communication.
        Both students and teachers have to use tools like Blackboard Collaborate, Zoom, or
        Adobe Connect. Participants can continue their interactions anytime, anywhere.</p>
        <p className="text-justify leading-relaxed">Video conferencing is advantageous as it promotes learner-instructor interactions.
        It also helps in providing the lesson in a proper structure. It is one of the main
        components of every successful distance education program.</p>

        <h3 className="text-md font-semibold">Hybrid distance education</h3>
        <p className="text-justify leading-relaxed">When you combine asynchronous and synchronous methods, it creates a hybrid
        version. Learners have to stick to deadlines to do their assignments and appear for
        tests. But one major advantage is that they can study at a convenient pace.</p>
        <p className="text-justify leading-relaxed">This learning approach involves online forums to submit assignments. As a learner,
        you need to maintain contact with your teacher. With the progress of your study,
        you will find new modules of your course. Learners who desire independence often
        prefer hybrid distance learning.</p>

        <h3 className="text-md font-semibold">Online open-schedule courses</h3>
        <p className="text-justify leading-relaxed">The open-schedule instructions belong to the asynchronous category. Learners get
        freedom while undergoing the course. During the educational program, you will
        receive:
        </p>
        <div className="font-semibold">
          <nl>
            <li>Bulletin boards</li>
          </nl>
          <nl>
            <li>Online books</li>
          </nl>
          <nl>
            <li>Emails</li>
          </nl> 
        </div>
        <p className="text-justify leading-relaxed">You have to follow the deadlines while undergoing the academic course. Still, you
        can maintain a comfortable pace to study the course. You may feel no stress due to
        this approach. But, to find the best outcome and achieve a high grade, you must
        have motivation and self-discipline.</p>
        <h3 className="text-md font-semibold">Fixed-time virtual course</h3>
        <p className="text-justify leading-relaxed">A fixed-time course is the most commonly chosen format for distance education.
        Learners access the learning website at the desired times. They have to accomplish
        pre-scheduled tasks to achieve success and get the certificate.</p>
        <h2 className="text-lg font-bold">Benefits of Open distance education</h2>
        <p className="text-justify leading-relaxed">Distance education provides you with a range of benefits. Consider these
        advantages as you decide whether to enroll in distance learning courses or degree
        programs.
        </p> 
        <div className="flex flex-col gap-4">
          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">Greater flexibility:</span> with open distance learning programs, students can pursue and
          complete their desired courses from anywhere with the use of computer and
          internet connection. Distance education allows student to find convenient time to
          study without interfering with their already busy schedule. One can study in the
          middle of the night or during the weekends. Learning materials and instructions
          can actually be obtained online at any time.</p>

          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">No commuting:</span> distance learning takes place online, which means students don’t
          need to spend money and time commuting to and from class venues. Students can
          take lessons, complete assignments and examinations from wherever they may be
          at any given time.</p>

          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">Significant cost savings:</span> the cost of online based education programs is generally
          lower compared to those offered in class-based institutions. Providing or
          undertaking an online course or program is much cheaper and cost saving for both
          the providing institution and course participants. Online distance learning courses
          and programs eliminates the costs associated with hiring of lecturers, building of
          on campus facilities, commuting, accommodation and other associated costs.</p>

          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">Convenient learning:</span> for most of the working-class students, going back to the
          classroom is rather intimidating. Asking questions about a given topic can also be
          embarrassing for shy students. But that is not the case with distance learning. A
          disciplined and self-motivated student can learn at his or her own pace.</p>

          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">Adaptability:</span> Some instructors customize distance education programs to serve
          their academic needs. Learners will get the chance to learn the course in any way.</p>

          <p className="text-justify leading-relaxed"><span className="text-md font-semibold">Accessibility:</span>: Education that requires attendance in physical classrooms can
          present barriers to some learners. Distance education can help make learning
          accessible to those living with disability or geographic constraints, for example,
          since distance learning is accessible to learners from almost any place.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold">Who prefers distance education?</h2>
          <p className="text-justify leading-relaxed">Today, several learners like to achieve educational qualifications with distance
          learning programs. This includes college students, high school learners, and office
          goers.</p>
          <p className="text-justify leading-relaxed">Some companies also use distance education programs to train workers. Most
          commonly, distance education is useful for:</p>
        </div>
        <div className="flex flex-col gap-4">
          <nl>
            <li>Learners in rural zones who cannot attend offline classroom-based program classes.</li>
          </nl>
          <nl>
            <li>International students who want to enroll in overseas universities without leaving their home country.</li>
          </nl>
          <nl>
            <li>Companies that rely on distance education programs to train their workers.</li>
          </nl>
        </div>
        <div className="mt-6 flex justify-center gap-4">
          <a href="/polytechnics"className="bg-green-700 text-white text-xs px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Participating  <br /> Institutions
          </a>
          <a href="/contact"className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 text-xs transition">
            For more <br /> Information
          </a>
        </div>
      </div>
    </div>
  );
}
