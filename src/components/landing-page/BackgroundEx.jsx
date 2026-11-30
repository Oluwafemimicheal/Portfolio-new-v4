import { GraduationCap, Workflow } from "lucide-react"
import ExCard from "../common/ExCard"
import Heading from "../common/heading"
import AcCard from "../common/AcCard"
import { useScrollReveal } from "@/lib/reveal"
import { useRef } from "react"

const experienceData = [
  {
    title: "Full-Stack Instructor ",
    organization: "New Horizons Nigerian",
    country: "Nigeria",
    workType: "On-site",
    startDate: "13-09-2025",
    startEnd: "present",
    current: true,
    duties: [
      "Assisted in building and maintaining websites using HTML, CSS, JavaScript, and frameworks like React.js and Node.js with other libraries and framework.",
      "Participated in UI/UX design discussions and implemented front-end changes based on feedback.",
      "Gained exposure to basic IT security protocols such as user authentication, data encryption, and firewall setup.",
      "Maintained detailed documentation of tasks, bugs, and software configurations",
      "Helped in setting up and configuring computer systems and networks.",
      "Learned basic networking concepts, including IP addressing, LAN/WAN setup, and firewall configuration."
    ]
  },

  {
    title: "Full-Stack Developer",
    organization: "Naelix Tech Group",
    country: "Nigeria",
    workType: "Remote",
    startDate: "3-month",
    startEnd: "contract",
    current: false,
    duties: [
      "Build responsive user interfaces and integrate them with backend services.",
      "Develop and maintain RESTful APIs and server-side logic.",
      "Collaborate with designers, backend engineers, and project managers.",
      "Implement new features, updates, and system improvements.",
      "Write clean, efficient, maintainable, and well-documented code.",
      "Participate in code reviews, sprint planning, and technical discussions.",
      "Ensure adherence to company coding standards and best practices.",
      "Provide technical documentation and support when required."
    ]
  },

  {
    title: "Web Design Developer",
    organization: "SyncServe Integrate System",
    country: "Nigeria",
    workType: "Hybrid",
    startDate: "10-02-2023",
    startEnd: "25-05-2024",
    current: false,
    duties: [
      "Build responsive user interfaces and integrate them with backend services.",
      "Design, develop, test, and maintain scalable frontend and backend applications.",
      "Collaborate with designers, and project managers.",
      "Implement new features, updates, and system improvements.",
      "Write clean, efficient, maintainable, and well-documented code.",
      "Participate in code reviews, sprint planning, and technical discussions.",
      "Ensure adherence to company coding standards and best practices.",
    ]
  },
]

const academyData = [
  {
    academyName: "National Open University of Nigeria",
    certification: "BS.c in Computer Science",
    date: "2025",
    desc: "Pursuing a BSc in Computer Science, focusing on core computer science principles, data structures, algorithms, and advanced software topics.",
  },
  {
    academyName: "Microsoft",
    certification: "Career in Software development",
    date: "2024",
    desc: "Completed a diploma in full-stack development, gaining hands-on experience with modern web technologies, full-stack architectures, and production workflows.",
  },
  {
    academyName: "Freecode Academy",
    certification: "Frontend Developer",
    date: "2022",
    desc: "Completed a diploma in full-stack development, gaining hands-on experience with modern web technologies, full-stack architectures, and production workflows.",
  },

]

const BackgroundEx = () => {
  const refEx = useRef(null);
  const refAc = useRef(null);

  useScrollReveal(refEx, { selector: ".experience", interval: 120 });
  useScrollReveal(refAc, { selector: ".academy", interval: 120 });


  return (
    <section className="py-20 lg:w-300 mx-auto lg:px-0 px-5 space-y-20" id="experience">
      <Heading topText={"Career & Qualifications"} sectionText={"Professional Experience & Education"} desc={"Track record of leadership, contractor engagements, and technical contributions in production environments."} />


      <div className="flex lg:flex-row flex-col justify-between gap-10">
        <div className="space-y-5">

          <div className="lg:mb-10 mb-5">
            <div className="flex justify-start items-center lg:gap-5 gap-2">
              <div className='w-10 h-10 bg-orange-500/30 rounded-lg flex justify-center items-center'>
                <Workflow size={24} />
              </div>
              <p className="font-bold lg:text-2xl text-md">Work Experience</p>
            </div>
          </div>


          {/* Experience */}
          <div ref={refEx} className="space-y-6">
            {
              experienceData.map((data, index) => (
                <ExCard cardScroll={"experience"} key={index} experienceData={data} />
              ))
            }
          </div>
        </div>

        <div className="space-y-5 lg:w-200 w-full">

          <div className="lg:mb-10 mb-5">
            <div className="flex justify-start items-center lg:gap-5 gap-2">
              <div className='w-10 h-10 bg-orange-500/30 rounded-lg flex justify-center items-center'>
                <GraduationCap size={24} />
              </div>
              <p className="font-bold lg:text-2xl text-md">Academy Background</p>
            </div>
          </div>

          <div ref={refAc} className="space-y-6">
            {
              academyData.map((data, index) => (
                <AcCard key={index} cardScroll={"academy"} academyData={data} />
              ))
            }
          </div>

        </div>

      </div>

    </section>
  )
}

export default BackgroundEx
