import Image from "next/image";
import Link from "next/link";
import { FaCode, FaUsers, FaTrophy, FaHeart, FaLightbulb, FaGlobe } from "react-icons/fa";

const HomeHero = () => {
  return (
    <>
      <section id="home" className="relative overflow-hidden pt-[120px] md:pt-[130px] lg:pt-[160px] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-dark-100 dark:via-dark-200 dark:to-dark-300 transition-colors duration-300">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <FaCode className="absolute text-white opacity-10 animate-pulse w-20 h-20" style={{ top: '15%', left: '10%' }} />
          <FaUsers className="absolute text-white opacity-10 animate-pulse w-16 h-16" style={{ top: '25%', left: '80%', animationDelay: '0.5s' }} />
          <FaTrophy className="absolute text-white opacity-10 animate-pulse w-18 h-18" style={{ top: '60%', left: '15%', animationDelay: '1s' }} />
          <FaHeart className="absolute text-white opacity-10 animate-pulse w-14 h-14" style={{ top: '70%', left: '85%', animationDelay: '1.5s' }} />
          <FaLightbulb className="absolute text-white opacity-10 animate-pulse w-12 h-12" style={{ top: '40%', left: '5%', animationDelay: '2s' }} />
          <FaGlobe className="absolute text-white opacity-10 animate-pulse w-16 h-16" style={{ top: '50%', left: '90%', animationDelay: '2.5s' }} />
        </div>
        
        <div className="container relative z-10">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4">
              <div
                className="hero-content wow fadeInUp mx-auto max-w-[780px] text-center"
                data-wow-delay=".2s"
              >
                <div className="mt-16">
                  <Image
                    src="/images/logo.png"
                    alt="Tɛkyerɛma Pa Hackathon Logo"
                    className="mx-auto max-w-full rounded-t-xl rounded-tr-xl"
                    width={120}
                    height={120}
                  />
                </div>
                
                <h1 className="mb-6 text-4xl font-bold leading-snug text-white sm:text-5xl sm:leading-snug lg:text-6xl lg:leading-[1.2]">
                  Tɛkyerɛma Pa Hackathon
                </h1>
                
                <p className="mx-auto mb-9 max-w-[700px] text-lg font-medium text-white/90 sm:text-xl sm:leading-[1.44]">
                  Empowering communication through technology. Join us in creating innovative solutions that help individuals with impairments communicate effectively in Ghanaian languages and beyond.
                </p>

                <div className="flex flex-wrap justify-center gap-6 mb-12">
                  <div className="flex items-center text-white/80 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                    <FaCode className="mr-2 text-blue-300" />
                    <span className="text-sm font-medium">Innovation Focus</span>
                  </div>
                  <div className="flex items-center text-white/80 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                    <FaUsers className="mr-2 text-purple-300" />
                    <span className="text-sm font-medium">Community Driven</span>
                  </div>
                  <div className="flex items-center text-white/80 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                    <FaHeart className="mr-2 text-pink-300" />
                    <span className="text-sm font-medium">Social Impact</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/2025"
                    className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 text-lg"
                  >
                    2025 Event
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeHero;
