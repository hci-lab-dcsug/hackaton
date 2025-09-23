import Link from "next/link";
import { FaUsers, FaTrophy, FaGlobe, FaHeart, FaCode, FaLanguage } from "react-icons/fa";

const ImpactStats = () => {
  const stats = [
    { icon: FaUsers, number: "150+", label: "Participants", description: "Students and professionals" },
    { icon: FaTrophy, number: "50+", label: "Projects", description: "Innovative solutions created" },
    { icon: FaGlobe, number: "2", label: "Countries", description: "Ghana, Kenya" },
    { icon: FaHeart, number: "200+", label: "Lives Impacted", description: "Through accessible technology" },
    { icon: FaLanguage, number: "5", label: "Ghanaian Languages", description: "Twi, Ga, Ewe, Dagbani, Fante" }
  ];

  return (
    <section className="pb-8 pt-20 bg-gray-50 dark:bg-dark-100 lg:pb-[70px] lg:pt-[120px] transition-colors duration-300">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl font-bold text-dark dark:text-white sm:text-4xl">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-body-color dark:text-body-color-dark max-w-2xl mx-auto">
            Since our inception, we&apos;ve been making a measurable difference in the lives of individuals with speech impairments across Africa.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary bg-opacity-10 text-3xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <stat.icon className="h-10 w-10" />
              </div>
              <h3 className="mb-2 text-3xl font-bold text-dark dark:text-white">
                {stat.number}
              </h3>
              <p className="text-sm font-semibold text-body-color dark:text-body-color-dark mb-1">
                {stat.label}
              </p>
              <p className="text-xs text-body-color dark:text-body-color-dark">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-lg">
            <h3 className="mb-4 text-2xl font-bold text-dark dark:text-white">
              Join Our Growing Community
            </h3>
            <p className="text-body-color dark:text-body-color-dark mb-6 max-w-2xl mx-auto">
              Be part of a movement that&apos;s creating real change. Whether you&apos;re a participant, sponsor, or supporter, 
              your contribution helps us reach more people and develop better solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block rounded-md border border-primary text-primary px-7 py-3 text-base font-medium transition hover:bg-primary hover:text-white"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
