import Link from "next/link";
import { FaCalendarAlt, FaMapMarkerAlt, FaTrophy, FaUsers, FaCode, FaLightbulb } from "react-icons/fa";

const EventHighlights = () => {
  const highlights = [
    {
      icon: FaCalendarAlt,
      title: "5-Day Intensive",
      description: "May 26th - 30th, 2025",
      detail: "Immersive hackathon experience with workshops, mentoring, and development time"
    },
    {
      icon: FaMapMarkerAlt,
      title: "University of Ghana",
      description: "Legon Campus",
      detail: "Premier academic setting with state-of-the-art facilities and resources"
    },
    {
      icon: FaTrophy,
      title: "Prizes & Recognition",
      description: "Cash prizes and opportunities",
      detail: "Winning teams receive funding, mentorship, and platform to scale their solutions"
    },
    {
      icon: FaUsers,
      title: "Expert Mentors",
      description: "Industry professionals",
      detail: "Learn from leading experts in AI, accessibility, and Ghanaian language technology"
    },
    {
      icon: FaCode,
      title: "Tech Resources",
      description: "Cutting-edge tools",
      detail: "Access to latest APIs, datasets, and development platforms for your projects"
    },
    {
      icon: FaLightbulb,
      title: "Innovation Focus",
      description: "Real-world impact",
      detail: "Develop solutions that address actual communication challenges in local communities"
    }
  ];

  return (
    <section className="pb-8 pt-20 bg-white dark:bg-dark-50 lg:pb-[70px] lg:pt-[120px] transition-colors duration-300">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl font-bold text-dark dark:text-white sm:text-4xl">
            What to Expect
          </h2>
          <p className="text-lg text-body-color dark:text-body-color-dark max-w-2xl mx-auto">
            The Tɛkyerɛma Pa Hackathon promises an unforgettable experience filled with learning, innovation, and meaningful impact.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-50 dark:bg-dark-800 p-8 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary bg-opacity-10 text-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <highlight.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-dark dark:text-white">
                  {highlight.title}
                </h3>
                <p className="mb-3 text-lg font-semibold text-primary">
                  {highlight.description}
                </p>
                <p className="text-body-color dark:text-body-color-dark">
                  {highlight.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-dark-800 dark:to-dark-700 rounded-2xl p-12">
            <h3 className="mb-6 text-3xl font-bold text-dark dark:text-white">
              Ready to Make a Difference?
            </h3>
            <p className="text-lg text-body-color dark:text-body-color-dark mb-8 max-w-3xl mx-auto">
              Join us for an incredible journey of innovation, learning, and impact. Whether you&apos;re a seasoned developer, 
              a student with fresh ideas, or someone passionate about accessibility, there&apos;s a place for you at the Tɛkyerɛma Pa Hackathon.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contestants"
                className="inline-block rounded-md border border-primary text-primary px-8 py-4 text-lg font-medium transition hover:bg-primary hover:text-white"
              >
                View Past Participants
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventHighlights;
