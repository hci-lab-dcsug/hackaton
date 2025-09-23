import SectionTitle from "../Common/SectionTitle";
import Link from "next/link";
import { FaMicrophone, FaLanguage, FaMobile, FaBrain, FaHandsHelping, FaRocket } from "react-icons/fa";

const AboutSection = () => {
  const features = [
    {
      icon: FaMicrophone,
      title: "Speech Recognition",
      description: "Advanced ASR technology tailored for Ghanaian languages and speech patterns"
    },
    {
      icon: FaLanguage,
      title: "Multilingual Support",
      description: "Supporting Twi, Ga, Ewe, and other local languages for inclusive communication"
    },
    {
      icon: FaMobile,
      title: "Mobile-First Design",
      description: "Accessible solutions that work on smartphones and tablets for widespread adoption"
    },
    {
      icon: FaBrain,
      title: "AI-Powered Solutions",
      description: "Leveraging machine learning to understand and adapt to individual speech patterns"
    },
    {
      icon: FaHandsHelping,
      title: "Community Focus",
      description: "Solutions designed by and for the communities they serve"
    },
    {
      icon: FaRocket,
      title: "Innovation Hub",
      description: "Fostering the next generation of accessible technology innovators"
    }
  ];

  return (
    <section className="pb-8 pt-20 bg-white dark:bg-dark-50 lg:pb-[70px] lg:pt-[120px] transition-colors duration-300">
      <div className="container">
        <SectionTitle
          subtitle="About Our Mission"
          title="Bridging Communication Gaps Through Technology"
          paragraph="The Tɛkyerɛma Pa Hackathon is more than just a competition – it's a movement to create inclusive technology solutions that empower individuals with speech impairments to communicate effectively in their native languages."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-50 dark:bg-dark-800 p-8 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary bg-opacity-10 text-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-dark dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-body-color dark:text-body-color-dark">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="mx-auto max-w-4xl">
            <h3 className="mb-6 text-3xl font-bold text-dark dark:text-white">
              Why This Matters
            </h3>
            <p className="text-lg text-body-color dark:text-body-color-dark leading-relaxed mb-8">
              In Ghana and across Africa, millions of individuals face communication barriers due to speech impairments. 
              Traditional assistive technologies often don&apos;t support local languages, creating additional challenges. 
              Our hackathon brings together brilliant minds to develop solutions that are culturally relevant, 
              linguistically appropriate, and technologically advanced.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/about"
                className="inline-block rounded-md border border-primary text-primary px-7 py-3 text-base font-medium transition hover:bg-primary hover:text-white"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
