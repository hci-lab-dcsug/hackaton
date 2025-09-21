"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Modal from "@/components/Common/Modal";
import TeamDetails from "@/components/TeamDetails";
import ProjectDetails from "@/components/ProjectDetails";

// === [GALLERY-START] ===
type GalleryProps = {
  title?: string;
  eventPics?: string[];
  campingPics?: string[];
};

function Gallery({
  title = "Hackathon Moments",
  eventPics = [
    "/images/event/event 1.jpg",
    "/images/event/event 2.jpg",
    "/images/event/event 3.jpg",
    "/images/event/event 4.jpg",
    "/images/event/261A0517.jpg",
    "/images/event/261A0520.jpg",
    "/images/event/261A0527.jpg",
    "/images/event/261A0534.jpg",
    "/images/event/261A0544.jpg",
    "/images/event/261A0569.jpg",
    "/images/event/261A9428.jpg",
    "/images/event/261A9439.jpg",
    "/images/event/261A9445.jpg",
    "/images/event/261A9450.jpg",
    "/images/event/261A9468.jpg",
    "/images/event/261A9472.jpg",
    "/images/event/261A9498.jpg",
    "/images/event/261A9499.jpg",
    "/images/event/261A9512.jpg",
    "/images/event/261A9526.jpg",
    "/images/event/261A9527.jpg",
    "/images/event/261A9537.jpg",
    "/images/event/261A9545.jpg",
    "/images/event/261A9553.jpg",
    "/images/event/261A9566.jpg",
    "/images/event/261A9575.jpg",
    "/images/event/261A9594.jpg",
    "/images/event/IMG_9398.jpg",
    "/images/event/IMG_9415.jpg",
    "/images/event/IMG_9419.jpg",
  ],
  campingPics = [
    "/images/camping/EK3A2095.JPG",
    "/images/camping/EK3A2112.JPG",
    "/images/camping/EK3A2124.JPG",
    "/images/camping/EK3A2127.JPG",
    "/images/camping/EK3A2132.JPG",
    "/images/camping/EK3A2138.JPG",
    "/images/camping/EK3A2141.JPG",
    "/images/camping/EK3A2146.JPG",
    "/images/camping/EK3A2152.JPG",
    "/images/camping/EK3A2157.JPG",
    "/images/camping/EK3A2159.JPG",
    "/images/camping/EK3A2182.JPG",
    "/images/camping/EK3A2185.JPG",
    "/images/camping/EK3A2193.JPG",
    "/images/camping/EK3A2213.JPG",
    "/images/camping/EK3A2217.JPG",
    "/images/camping/EK3A2223.JPG",
    "/images/camping/EK3A2238.JPG",
    "/images/camping/EK3A2245.JPG",
    "/images/camping/EK3A2252.JPG",
    "/images/camping/EK3A2256.JPG",
    "/images/camping/EK3A2279.JPG",
    "/images/camping/EK3A2292.JPG",
    "/images/camping/EK3A2301.JPG",
    "/images/camping/EK3A2439.JPG",
    "/images/camping/EK3A2466.JPG",
    "/images/camping/IMG_4044.JPG",
    "/images/camping/IMG_4058.JPG",
    "/images/camping/IMG_4061.JPG",
    "/images/camping/IMG_4069.JPG",
    "/images/camping/IMG_4076.JPG",
    "/images/camping/IMG_4081.JPG",
    "/images/camping/IMG_4085.JPG",
    "/images/camping/IMG_4089.JPG",
    "/images/camping/IMG_4264.JPG",
    "/images/camping/IMG_4278.JPG",
    "/images/camping/IMG_4312.JPG",
    "/images/camping/IMG_4317.JPG",
    "/images/camping/IMG_4322.JPG",
    "/images/camping/IMG_5050.JPG",
    "/images/camping/IMG_5053.JPG",
    "/images/camping/IMG_5054.JPG",
    "/images/camping/IMG_5055.JPG",
    "/images/camping/IMG_5068.JPG",
    "/images/camping/IMG_5083.JPG",
    "/images/camping/IMG_5088.JPG",
    "/images/camping/IMG_5092.JPG",
    "/images/camping/IMG_5102.JPG",
    "/images/camping/IMG_5108.JPG",
    "/images/camping/IMG_5213.JPG",
    "/images/camping/IMG_5271.JPG",
    "/images/camping/IMG_5325.JPG",
    "/images/camping/IMG_5395.JPG",
    "/images/camping/IMG_5400 (1).JPG",
  ],
}: GalleryProps) {
  // Flat list makes left/right nav easy
  const allPics = useMemo(() => [...eventPics, ...campingPics], [eventPics, campingPics]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedImage = selectedIndex === null ? null : allPics[selectedIndex];

  const openModal = useCallback((index: number) => setSelectedIndex(index), []);
  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const nextImage = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? idx : (idx + 1) % allPics.length));
  }, [allPics.length]);

  const prevImage = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? idx : (idx - 1 + allPics.length) % allPics.length));
  }, [allPics.length]);

  // Lock scroll, keyboard controls, and preload neighbors (browser-only)
  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKey);

    const next = (selectedIndex + 1) % allPics.length;
    const prev = (selectedIndex - 1 + allPics.length) % allPics.length;

    if (typeof window !== "undefined" && "Image" in window) {
      [allPics[next], allPics[prev]].forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, allPics, closeModal, nextImage, prevImage]);

  return (
    <section className="w-full px-4 py-16">
      <div className="max-w-7xl mx-auto">
         <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8 mb-16">
           <div className="h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
            <h2 className="text-gray-900 dark:text-white text-4xl font-bold leading-tight tracking-tighter transition-colors duration-300">
              {title}
            </h2>
           <div className="h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
         </div>

        {/* Event Pics */}
        <div className="mb-20">
           <div className="flex items-center gap-4 mb-8 px-2">
             <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-transparent"></div>
                        <h3 className="text-gray-900 dark:text-white text-2xl font-bold transition-colors duration-300">Event Highlights</h3>
             <div className="flex-1 h-px bg-gradient-to-r from-gray-400 to-transparent"></div>
             <span className="text-blue-600 dark:text-blue-300 text-sm font-medium transition-colors duration-300">{eventPics.length} photos</span>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
             {eventPics.map((src, index) => (
               <button
                 key={src}
                 className="relative w-full aspect-square cursor-pointer outline-none focus:ring-2 focus:ring-blue-600 rounded-xl overflow-hidden"
                 onClick={() => openModal(index)}
                 aria-label={`Open event image ${index + 1}`}
                 style={{
                   animationDelay: `${index * 0.1}s`,
                   animation: 'fadeInUp 0.6s ease-out forwards'
                 }}
               >
                 <Image
                   src={src}
                   alt={`Event ${index + 1}`}
                   fill
                   sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                   className="object-cover rounded-xl"
                 />
               </button>
             ))}
           </div>
        </div>

        {/* Camping Pics */}
        <div>
           <div className="flex items-center gap-4 mb-8 px-2">
             <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-transparent"></div>
                        <h3 className="text-gray-900 dark:text-white text-2xl font-bold transition-colors duration-300">Camping Adventures</h3>
             <div className="flex-1 h-px bg-gradient-to-r from-gray-400 to-transparent"></div>
             <span className="text-blue-600 dark:text-blue-300 text-sm font-medium transition-colors duration-300">{campingPics.length} photos</span>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
             {campingPics.map((src, i) => {
               const index = i + eventPics.length;
               return (
                 <button
                   key={src}
                   className="relative w-full aspect-square cursor-pointer outline-none focus:ring-2 focus:ring-blue-600 rounded-xl overflow-hidden"
                   onClick={() => openModal(index)}
                   aria-label={`Open camping image ${i + 1}`}
                   style={{
                     animationDelay: `${(i + eventPics.length) * 0.1}s`,
                     animation: 'fadeInUp 0.6s ease-out forwards'
                   }}
                 >
                   <Image
                     src={src}
                     alt={`Camping ${i + 1}`}
                     fill
                     sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                     className="object-cover rounded-xl"
                   />
                 </button>
               );
             })}
           </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex justify-center items-center z-50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl leading-none px-3 py-2 hover:bg-white/10 rounded-full transition-colors z-10"
            onClick={closeModal}
            aria-label="Close"
            title="Close (Esc)"
          >
            &times;
          </button>

          <button
            className="absolute left-4 text-white text-4xl leading-none px-3 py-2 hover:bg-white/10 rounded-full transition-colors z-10"
            onClick={prevImage}
            aria-label="Previous image"
            title="Previous (←)"
          >
            &#10094;
          </button>

          <div className="relative w-[90vw] h-[80vh] md:w-[80vw] md:h-[80vh] max-w-6xl">
            <Image
              src={selectedImage}
              alt="Selected"
              fill
              sizes="90vw"
              className="object-contain rounded-lg shadow-2xl"
              priority
            />
          </div>

          <button
            className="absolute right-4 text-white text-4xl leading-none px-3 py-2 hover:bg-white/10 rounded-full transition-colors z-10"
            onClick={nextImage}
            aria-label="Next image"
            title="Next (→)"
          >
            &#10095;
          </button>

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium">
            {selectedIndex !== null ? selectedIndex + 1 : 0} of {allPics.length}
          </div>
        </div>
      )}
    </section>
  );
}


export default function ContestantsPage() {
  // Modal states
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Sample team data
  const teamsData = {
    "Kasa Noma": {
      id: "kasa-noma",
      name: "Kasa Noma",
      project: "ASR Assistant for Speech-Impaired Individuals",
      description: "A personal messaging assistant that can be integrated into Social Apps like Telegram allowing users to speak and receive corrected text transcripts, enhanced audio, or translated speech that can be shared seamlessly.",
      groupPhoto: "/images/team/Kasa Noma/Team_Kasa_Noma.jpg",
      technologies: ["Python", "TensorFlow", "Telegram API", "Speech Recognition", "NLP"],
      members: [
        {
          id: "1",
          name: "John Twasam",
          gender: "Male",
          role: "Team Lead",
          university: "University of Environment and Sustainable Development (UESD)",
          bio: "Passionate about using AI to solve real-world problems and improve accessibility.",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "2",
          name: "Nana Abena Kyerewa Gyamfi",
          gender: "Female",
          role: "Backend Developer",
          university: "University of Environment and Sustainable Development (UESD)",
          bio: "Specializes in building scalable backend systems and API integrations.",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "3",
          name: "Gideon Doudu Anom",
          gender: "Male",
          role: "Backend Developer",
          university: "University of Environment and Sustainable Development (UESD)",
          bio: "Specializes in building scalable backend systems and API integrations.",
          social: {
            linkedin: "x",
            email: "x"
          }
        },  
        {
          id: "4",
          name: "Stanley Ofori Kudjordjie",
          gender: "Male",
          role: "Backend Developer",
          university: "University of Environment and Sustainable Development (UESD)",
          bio: "Specializes in building scalable backend systems and API integrations.",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "5",
          name: "Peleg Teye Darkey",
          gender: "Male",
          role: "Backend Developer",
          university: "University of Environment and Sustainable Development (UESD)",
          bio: "Specializes in building scalable backend systems and API integrations.",
          social: {
            linkedin: "x",
            email: "x"
          }
        }],
      status: "winner",
      createdAt: "2025-01-15"
    },
    "WhisperWave": {
      id: "WhisperWave",
      name: "WhisperWave",
      project: "Interactive 3D Speech Therapy App",
      description: "An interactive 3D speech therapy app for children with speech impairments using Twi-trained AI model, voice recognition, and a friendly avatar.",
      groupPhoto: "/images/team/WhisperWave/Group.jpg",
      technologies: ["Unity", "C#", "Whisper", "3D Graphics", "Model training"],
      members: [
        {
          id: "1",
          name: "Jarawura VIncencia Welagamo",
          gender: "Female",
          role: "Team Lead & Unity Developer",
          university: "University of Ghana",
          skills: ["Unity", "C#", "3D Graphics", "Game Development"],
          bio: "Experienced in creating engaging VR applications and assets for games",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "2",
          name: "Bless Ziamah",
          gender: "Male",
          role: "AI Engineer",
          university: "University of Ghana",
          skills: ["Python", "Web development", "model development"],
          bio: "Experienced in creating engaging websites",
          social: {
            linkedin: "x",
            email: "x"
          }
        }, 
        {
          id: "3",
          name: "George Kofi Ohene-Adjei",
          gender: "Male",
          role: "Backend Engineer",
          university: "University of Ghana",
          skills: ["Python", "Web development", "model development", "c++"],
          bio: "Experienced in creating integrating a seamless backend system",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "4",
          name: "Benedict Opuni Debrah",
          gender: "Male",
          role: "AI Engineer",
          university: "University of Ghana",
          skills: ["Python", "Statistics"],
          bio: "Experienced in integrating ML models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
      ],
      status: "completed",
      createdAt: "2025-01-15"
    },
    "Twilight": {
      id: "Twilight",
      name: "Twilight",
      project: "ASR Assistant",
      description: "An AI-powered ASR platform that transcribes impaired speech into readable text, enabling real-time communication in clinical and everyday settings, with built-in therapy tools to support long-term speech improvement.",
      groupPhoto: "/images/team/Twilight/20250520_104833.jpg",
      members: [
        {
          id: "1",
          name: "Addo Daniel Ntiri",
          gender: "Male",
          role: "Team Lead",
          university: "University of Ghana",
          skills: ["AI engineer"],
          bio: "Experienced in creating engaging web applications and models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "2",
          name: "Wendy Enyinnaya",
          gender: "Female",
          role: "clinical",
          university: "University of Ghana",
          skills: [""],
          bio: "Experienced in psycological disorders",
          social: {
            linkedin: "x",
            email: "x"
          }
        }, 
        {
          id: "3",
          name: "Semanyoh Nissi Kekeli",
          gender: "Male",
          role: "AI Engineer",
          university: "University of Ghana",
          skills: [""],
          bio: "Experienced in creating integrating a seamless backend system",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "4",
          name: "Yusif Ibrahim",
          gender: "Male",
          role: "Frontend Engineer",
          university: "University of Ghana",
          skills: ["Web development"],
          bio: "Experienced in creating stimulating UIs",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "5",
          name: "Agnes Asamoah",
          gender: "Female",
          role: "Test subject",
          university: "UPSA",
          bio: "cerebral palsy patient",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
      ],
      status: "completed",
      createdAt: "2025-01-15"
    },
    "Kasayie": {
      id: "Kasayie",
      name: "Kasayie",
      project: "ASR Mobile application",
      description: "A mobile applicaton that transcribes impaired Twi speech to standard Twi text.",
      groupPhoto: "/images/team/Kasayie/Kasayie Team.jpeg",
      members: [
        {
          id: "1",
          name: "Ackah Divine Elikem",
          gender: "Male",
          role: "Team Lead",
          university: "Kwame Nkrumah University of Science and Technology",
          skills: ["AI engineer"],
          bio: "Experienced in creating engaging web applications and models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "2",
          name: "Kissi Mercy Darfour",
          gender: "Female",
          role: "AI engineer",
          university: "Kwame Nkrumah University of Science and Technology",
          skills: ["AI engineer"],
          bio: "Experienced in web development",
          social: {
            linkedin: "x",
            email: "x"
          }
        }, 
        {
          id: "3",
          name: "Andoh Fredrick",
          gender: "Male",
          role: "AI Engineer",
          university: "Kwame Nkrumah University of Science and Technology",
          skills: ["AI engineer"],
          bio: "Experienced in creating integrating a seamless backend system",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "4",
          name: "Nuhu Radia",
          gender: "Female",
          role: "Frontend Engineer",
          university: "Kwame Nkrumah University of Science and Technology",
          skills: ["Web development"],
          bio: "Experienced in creating stimulating UIs",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "5",
          name: "Yelpoea Yahaya Abdul Haque",
          gender: "Male",
          role: "AI Engineer",
          university: "Kwame Nkrumah University of Science and Technology",
          bio: "Experienced in creating engaging web applications and models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
      ],
      status: "completed",
      createdAt: "2025-01-15"
    },
    "Team Yada": {
      id: "Team Yada",
      name: "Team Yada",
      project: "ASR Mobile application",
      description: "An AI-powered mobile app that helps individuals with speech impairments communicate using local languages like Akan. It features speech-to-text, text-to-speech, and adaptive interfaces, enabling inclusive, culturally relevant, and accessible communication across daily life.",
      groupPhoto: "/images/team/Team Yada/20250525_065713.jpg",
      members: [
        {
          id: "1",
          name: "James Quayson",
          gender: "Male",
          role: "Team Lead",
          university: "University of Energy and Natural Resources",
          skills: ["AI engineer"],
          bio: "Experienced in creating engaging web applications and models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "2",
          name: "Amoako Kwame Emmanuel",
          gender: "Male",
          role: "AI engineer",
          university: "University of Energy and Natural Resources",
          skills: ["AI engineer"],
          bio: "Experienced in web development",
          social: {
            linkedin: "x",
            email: "x"
          }
        }, 
        {
          id: "3",
          name: "Antoinette Konama Goode",
          gender: "Female",
          role: "AI Engineer",
          university: "University of Energy and Natural Resources",
          skills: ["AI engineer"],
          bio: "Experienced in creating integrating a seamless backend system",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "4",
          name: "Richmond Boadi Agyemang",
          gender: "Male",
          role: "Frontend Engineer",
          university: "University of Energy and Natural Resources",
          skills: ["Web development"],
          bio: "Experienced in creating stimulating UIs",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
        {
          id: "5",
          name: "Amankwaa Ernest Winchester",
          gender: "Male",
          role: "AI Engineer",
          university: "University of Energy and Natural Resources",
          bio: "Experienced in creating engaging web applications and models",
          social: {
            linkedin: "x",
            email: "x"
          }
        },
      ],
      status: "completed",
      createdAt: "2025-01-15"
    },
  };

  // Sample project data
  const projectsData = {
    "Kasa Noma": {
      id: "kasa-noma-project",
      name: "ASR Assistant for Speech-Impaired Individuals",
      description: "A personal messaging assistant for speech-impaired individuals",
      longDescription: "Kasa Noma created an innovative ASR (Automatic Speech Recognition) assistant specifically designed for individuals with speech impairments. The solution functions as a personal messaging assistant that can be seamlessly integrated into popular social applications like Telegram, enabling users to communicate more effectively through corrected text transcripts, enhanced audio output, and translated speech capabilities.",
      team: "Kasa Noma",
      technologies: ["Python", "TensorFlow", "Telegram API", "Speech Recognition", "NLP", "WebRTC"],
      features: [
        "Real-time speech-to-text conversion",
        "Text correction and enhancement",
        "Multi-language support including Twi",
        "Telegram bot integration",
        "Voice synthesis for responses",
        "Offline capability for basic functions"
      ],
      challenges: [
        "Accurate recognition of impaired speech patterns",
        "Low-latency real-time processing",
        "Integration with existing messaging platforms",
        "Support for Ghanaian languages"
      ],
      solutions: [
        "Custom-trained ASR model on impaired speech data",
        "Optimized processing pipeline for real-time performance",
        "Modular API design for easy platform integration",
        "Collaboration with local language experts"
      ],
      impact: "The solution has the potential to significantly improve communication for thousands of speech-impaired individuals in Ghana and beyond, enabling them to participate more fully in digital communication and social interactions.",
      languages: ["Twi", "English", "Ga", "Ewe"],
      platform: "Mobile & Web",
      status: "deployed",
      demoUrl: "https://demo.kasanoma.com",
      githubUrl: "https://github.com/kasanoma/asr-assistant",
      screenshots: [
        "/images/projects/kasanoma-1.jpg",
        "/images/projects/kasanoma-2.jpg",
        "/images/projects/kasanoma-3.jpg"
      ],
      createdAt: "2025-01-15",
      updatedAt: "2025-05-30"
    }
  };

  const handleViewTeam = (teamName: string) => {
    setSelectedTeam(teamsData[teamName as keyof typeof teamsData]);
    setIsTeamModalOpen(true);
  };

  const handleViewProject = (projectName: string) => {
    setSelectedProject(projectsData[projectName as keyof typeof projectsData]);
    setIsProjectModalOpen(true);
  };

  return (
    <div
      className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-dark-50 group/design-root overflow-x-hidden transition-colors duration-300"
      style={{ fontFamily: '"Space Grotesk", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-40 flex flex-1 justify-center py-16">
          <div className="layout-content-container flex flex-col max-w-[1100px] flex-1">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-6 p-4">
              <div className="flex min-w-72 flex-col gap-4">
                <h1 className="text-gray-900 dark:text-white tracking-tighter text-5xl font-bold leading-tight transition-colors duration-300">
                  Tɛkyerɛma Pa Hackathon 2025
                </h1>
                <p className="text-gray-600 dark:text-white text-lg font-normal leading-normal max-w-2xl transition-colors duration-300">
                  Meet the talented participants who competed in the Tɛkyerɛma Pa
                  Hackathon 2025, showcasing innovation and creativity.
                </p>
                <p> 
                  From 50 teams to 28 teams to 5 final teams.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8 my-16 px-4">
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
              <h2 className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-tighter transition-colors duration-300">
                Timeline
              </h2>
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
            </div>
            <div className="grid grid-cols-5 gap-8 px-4 text-center">
              {[
                {
                  icon: "how_to_reg",
                  title: "Registration Opens",
                  date: "January 15, 2025",
                },
                {
                  icon: "lightbulb",
                  title: "Online Bootcamp",
                  date: "April 21 - 30, 2025",
                },
                {
                  icon: "sprint",
                  title: "Ideation Sprint",
                  date: "May 1 - 23, 2025",
                },
                {
                  icon: "co_present",
                  title: "In-person Mentoring",
                  date: "May 26 - 29, 2025",
                },
                {
                  icon: "emoji_events",
                  title: "Grand Finale",
                  date: "March 30, 2025",
                },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center size-16 rounded-full bg-gray-100 dark:bg-dark-200 border-2 border-gray-300 dark:border-dark-300 text-blue-600 dark:text-blue-400 transition-colors duration-300">
                    <span className="material-symbols-outlined text-3xl">
                      {step.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white text-lg font-medium leading-normal transition-colors duration-300">
                      {step.title}
                    </p>
                    <p className="text-gray-600 dark:text-blue-200 text-base font-normal leading-normal transition-colors duration-300">
                      {step.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Top Teams */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8 my-16 px-4">
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
              <h2 className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-tighter transition-colors duration-300">
                Top Teams
              </h2>
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
            </div>
            <div className="grid grid-cols-1 gap-6 px-4">
              {[
                {
                  name: "Kasa Noma",
                  desc: "Kasa Noma created an ASR assistant for speech-impaired individuals. It functions like a personal messaging assistant which can be integrated into Social Apps like Telegram allowing users to speak and receive corrected text transcripts, enhanced audio, or translated speech that can be shared seamlessly",
                },
                {
                  name: "WhisperWave",
                  desc: "WhisperWave's project is an interactive 3D speech therapy app for children with speech impairments. It uses a Twi-trained AI model, voice recognition, and a friendly avatar to guide kids through oral motor exercises, flashcards, and conversation practice — making therapy fun, local, and accessible.",
                },
                {
                  name: "Twilight",
                  desc: "TWILIGHT built an AI-powered ASR platform tailored for Twi-speaking users with speech impairment. It transcribes impaired speech into readable text, enabling real-time communication in clinical and everyday settings, with built-in therapy tools to support long-term speech improvement.",
                },
                {
                  name: "Kasayie",
                  desc: "Kasayie is a mobile applicaton with a minimalistic interface inspired by codesign. It uses a finetuned ASR model to transcribe impaired Twi speech to standard Twi text. With latency reduction in mind, our backend system ensures smooth transcription with minimal latency.",
                },
                {
                  name: "Team Yada",
                  desc: "Yada built an AI-powered mobile app that helps individuals with speech impairments in Ghana communicate using local languages like Akan. It features speech-to-text, text-to-speech, and adaptive interfaces, enabling inclusive, culturally relevant, and accessible communication across daily life.",
                },
              ].map((team, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-3 rounded-lg bg-gray-50 dark:bg-dark-100 p-4 border border-gray-200 dark:border-dark-200 transition-all hover:border-blue-600 hover:shadow-lg hover:shadow-blue-600/10 md:flex-row md:items-center"
                >
                  <p className="text-gray-900 dark:text-white text-lg font-bold leading-tight md:w-1/4 transition-colors duration-300">
                    {team.name}
                  </p>
                  <p className="text-gray-600 dark:text-blue-100 text-sm font-normal leading-normal md:flex-1 transition-colors duration-300">
                    {team.desc}
                  </p>
                  <button 
                    onClick={() => handleViewTeam(team.name)}
                    className="flex items-center justify-center rounded-md h-8 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold leading-normal transition-colors w-fit self-start md:self-center mt-2 md:mt-0"
                  >
                    <span className="truncate">View Team</span>
                  </button>
                </div>
              ))}
            </div>
            {/* <div className="flex justify-center mt-8 px-4">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-6 bg-[#233c48] hover:bg-[#1193d4] text-white text-base font-bold leading-normal transition-colors">
                <span className="truncate">View All Teams</span>
              </button>
            </div> */}
            
          {/*Hackathon Moments*/}
          <main className="max-w-6xl mx-auto px-4 py-10">
            {/* your existing header/hero/other sections stay untouched */}
            {/* ... */}

            {/* Insert the gallery here */}
            <Gallery />

            {/* or pass your own image arrays if you already have them */}
            {/* <Gallery title="Our Highlights" eventPics={myEventPics} campingPics={myCampingPics} /> */}

            {/* rest of your page */}
            {/* ... */}
          </main>
        
            {/* <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8 my-16 px-4">
              <div className="h-px bg-[#325567]"></div>
              <h2 className="text-white text-3xl font-bold leading-tight tracking-tighter">
                Hackathon Moments
              </h2>
              <div className="h-px bg-[#325567]"></div>
            </div>
            <div className="px-4">
              <div className="flex flex-col gap-8"> */}
                {/* Event Pics */}
                {/* <div>
                  <h3 className="text-white/80 text-xl font-bold mb-4">
                    Event Pics
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["event1", "event2", "event3", "event4"].map((img, i) => (
                      <div
                        key={i}
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                        style={{ backgroundImage: `url(/images/${img}.jpg)` }}
                      ></div>
                    ))}
                  </div>
                </div> */}

                {/* Camping Pics */}
                {/* <div>
                  <h3 className="text-white/80 text-xl font-bold mb-4">
                    Camping Pics
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div
                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg col-span-2"
                      style={{ backgroundImage: "url(/images/camping1.jpg)" }}
                    ></div>
                    {["camping2", "camping3"].map((img, i) => (
                      <div
                        key={i}
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                        style={{ backgroundImage: `url(/images/${img}.jpg)` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div> */}
            

            {/* Winning Teams */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8 my-16 px-4">
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
              <h2 className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-tighter transition-colors duration-300">
                Winning Teams
              </h2>
              <div className="h-px bg-gray-300 dark:bg-gray-600 transition-colors duration-300"></div>
            </div>
            <div className="space-y-8 px-4">
              {/* 1st Place */}
              <div className="flex flex-col items-center gap-8 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-8 border border-blue-600 shadow-2xl shadow-blue-600/10 relative overflow-hidden md:flex-row">
                <div className="absolute -top-4 -left-4 text-blue-600/20">
                  <span className="material-symbols-outlined text-9xl">
                    emoji_events
                  </span>
                </div>
                <div
                  className="w-full md:w-1/3 bg-center bg-no-repeat aspect-video md:aspect-square bg-cover rounded-md"
                  style={{ backgroundImage: "url(/images/team-innovators.jpg)" }}
                ></div>
                <div className="flex flex-col gap-4 w-full md:w-2/3">
                  <div className="flex items-baseline gap-4">
                    <p className="text-3xl font-bold text-blue-600">
                      1st Place
                    </p>
                     <p className="text-gray-900 dark:text-gray-900 text-2xl font-bold transition-colors duration-300">
                       Kasa Noma
                     </p>
                   </div>
                   <p className="text-gray-600 dark:text-gray-700 text-lg font-medium transition-colors duration-300">
                     ASR Assistant
                   </p>
                   <p className="text-gray-600 dark:text-gray-800 text-base font-normal transition-colors duration-300">
                    KasaNoma built an ASR assistant for speech-impaired individuals. It functions like a personal messaging assistant which can be integrated into Social Apps like Telegram allowing users to speak and receive corrected text transcripts, enhanced audio, or translated speech that can be shared seamlessly.
                  </p>
                  <button 
                    onClick={() => handleViewProject("Kasa Noma")}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-6 bg-blue-600 text-white text-base font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all w-fit self-start mt-2"
                  >
                    <span className="truncate">View Project</span>
                  </button>
                </div>
              </div>

              {/* 2nd + 3rd Place */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 2nd Place */}
                <div className="flex flex-col gap-6 rounded-lg bg-gray-50 dark:bg-dark-100 p-6 border border-gray-200 dark:border-dark-200 transition-colors duration-300">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-md"
                    style={{
                      backgroundImage: "url(/images/code-wizards.jpg)",
                    }}
                  ></div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-baseline gap-3">
                      <p className="text-2xl font-bold text-gray-600 dark:text-blue-300 transition-colors duration-300">
                        1st Runner Up
                      </p>
                      <p className="text-gray-900 dark:text-white text-xl font-bold transition-colors duration-300">
                        WhisperWave
                      </p>
                    </div>
                    <p className="text-gray-600 dark:text-blue-200 text-base font-medium transition-colors duration-300">
                      Kids Speech therapy app
                    </p>
                    <p className="text-gray-600 dark:text-blue-100 text-sm transition-colors duration-300">
                      WhisperWave built an interactive 3D speech therapy app for children with speech impairments. It uses a Twi-trained AI model, voice recognition, and a friendly avatar to guide kids through oral motor exercises, flashcards, and conversation practice, making therapy fun, local, and accessible.
                    </p>
                    <button 
                      onClick={() => handleViewProject("WhisperWave")}
                      className="flex h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-md transition-colors w-fit self-start mt-4 items-center justify-center"
                    >
                      <span className="truncate">View Project</span>
                    </button>
                  </div>
                </div>

                {/* 3rd Place */}
                <div className="flex flex-col gap-6 rounded-lg bg-gray-50 dark:bg-dark-100 p-6 border border-gray-200 dark:border-dark-200 transition-colors duration-300">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-md"
                    style={{
                      backgroundImage: "url(/images/tech-titans.jpg)",
                    }}
                  ></div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-baseline gap-3">
                      <p className="text-2xl font-bold text-gray-500 dark:text-blue-300 transition-colors duration-300">
                        2nd Runner Up
                      </p>
                      <p className="text-gray-900 dark:text-white text-xl font-bold transition-colors duration-300">
                        Twilight
                      </p>
                    </div>
                    <p className="text-gray-600 dark:text-blue-200 text-base font-medium transition-colors duration-300">
                      ASR platform
                    </p>
                    <p className="text-gray-600 dark:text-blue-100 text-sm transition-colors duration-300">
                      TWILIGHT built an AI-powered ASR platform tailored for Twi-speaking users with speech impairment. It transcribes impaired speech into readable text, enabling real-time communication in clinical and everyday settings, with built-in therapy tools to support long-term speech improvement.
                    </p>
                    <button 
                      onClick={() => handleViewProject("Twilight")}
                      className="flex h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-md transition-colors w-fit self-start mt-4 items-center justify-center"
                    >
                      <span className="truncate">View Project</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Team Details Modal */}
      <Modal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        title="Team Details"
        size="lg"
      >
        {selectedTeam && <TeamDetails team={selectedTeam} />}
      </Modal>

      {/* Project Details Modal */}
      <Modal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        title="Project Details"
        size="xl"
      >
        {selectedProject && <ProjectDetails project={selectedProject} />}
      </Modal>
    </div>
  );
}
