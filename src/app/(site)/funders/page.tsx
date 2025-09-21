"use client";

import Image from "next/image";
import Link from "next/link";

// Sponsor data
const sponsorsData = [
  {
    id: 1,
    name: "HCI Lab",
    logo: "/images/brands/hci.jpg",
    logoWhite: "/images/brands/hci.jpg",
    website: "https://hci-lab-dcsug.github.io/hci-ugdcs/",
    description: "Human Computer Interaction Laboratory"
  },
  {
    id: 2,
    name: "AT2030",
    logo: "/images/brands/AT.svg",
    logoWhite: "/images/brands/AT.svg",
    description: "Advanced Technology"
  },
  {
    id: 3,
    name: "CDLI Lab",
    logo: "/images/brands/CDLI.svg",
    logoWhite: "/images/brands/CDLI.svg",
    description: "Centre for Digital Language Inclusion"
  },
  {
    id: 4,
    name: "UK Aid",
    logo: "/images/brands/UK-aid.svg",
    logoWhite: "/images/brands/UK-aid.svg",
    description: "UK Government's International Development Agency"
  },
  {
    id: 5,
    name: "University of Ghana",
    logo: "/images/brands/ug.png",
    logoWhite: "/images/brands/ug.png",
    description: "University of Ghana"
  },
  {
    id: 6,
    name: "Google",
    logo: "/images/brands/google.png",
    logoWhite: "/images/brands/google,png",
    description: "Google Ghana"
  },
  {
    id: 7,
    logo: "/images/brands/pe.svg",
    logoWhite: "/images/brands/pe.svg",
    description: "Project Euphonia"
  },
  {
    id: 8,
    name: "GDIH",
    logo: "/images/brands/gdih.svg",
    logoWhite: "/images/brands/gdih.svg",
    description: "Global Disability Innovation Hub"
  },
];

export default function FundersPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-dark-50 group/design-root overflow-x-hidden transition-colors duration-300">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 md:px-8 lg:px-16 xl:px-40 flex flex-1 justify-center py-16">
          <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-6 p-4 mb-16">
              <div className="flex min-w-72 flex-col gap-4">
                <h1 className="text-gray-900 dark:text-white tracking-tighter text-4xl md:text-5xl font-bold leading-tight transition-colors duration-300">
                  Our Funders & Partners
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg font-normal leading-normal max-w-2xl transition-colors duration-300">
                  We are grateful to our sponsors and partners who made the Tɛkyerɛma Pa Hackathon 2025 possible. 
                  Their support enables us to create innovative solutions for speech-impaired individuals in Ghana.
                </p>
              </div>
            </div>

            {/* Event Year Badge */}
            <div className="flex justify-center mb-12">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg">
                2025 Event Sponsors
              </div>
            </div>

            {/* Sponsors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
              {sponsorsData.map((sponsor) => (
                <div
                  key={sponsor.id}
                  className="bg-gray-50 dark:bg-dark-100 rounded-xl p-6 border border-gray-200 dark:border-dark-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  {/* Logo */}
                  <div className="flex justify-center mb-6">
                    <div className="bg-white dark:bg-dark-200 rounded-lg p-4 shadow-md transition-colors duration-300">
                      {sponsor.logo ? (
                        <Image
                          src={sponsor.logo}
                          alt={sponsor.name || 'Sponsor logo'}
                          width={120}
                          height={60}
                          className="max-h-16 w-auto object-contain"
                        />
                      ) : (
                        <div className="w-[120px] h-[60px] flex items-center justify-center bg-gray-100 rounded">
                          <span className="text-gray-500 text-sm font-medium">No Logo</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sponsor Info */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                      {sponsor.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 transition-colors duration-300">
                      {sponsor.description}
                    </p>
                    {sponsor.website && sponsor.website !== "#" && (
                      <Link
                        href={sponsor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                      >
                        Visit Website
                        <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Thank You Section */}
            <div className="mt-20 text-center">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-12 border border-blue-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Thank You to Our Partners
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
                  The success of the Tɛkyerɛma Pa Hackathon 2025 would not have been possible without the generous support 
                  of our sponsors and partners. Their commitment to advancing technology for social good has enabled us to 
                  create meaningful impact in the lives of speech-impaired individuals.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                    <span className="text-2xl font-bold text-blue-600">{sponsorsData.length}</span>
                    <p className="text-sm text-gray-600">Total Partners</p>
                  </div>
                  <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                    <span className="text-2xl font-bold text-blue-600">2025</span>
                    <p className="text-sm text-gray-600">Event Year</p>
                  </div>
                  <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                    <span className="text-2xl font-bold text-blue-600">100%</span>
                    <p className="text-sm text-gray-600">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Interested in Partnering with Us?
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Join us in making a difference. Contact us to learn about partnership opportunities for future events.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {/* <Link
                  href="/contact"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Contact Us
                </Link> */}
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                  Contact us at hcidcs@gmail.com
                </p>
                {/* <Link
                  href="/about"
                  className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Learn More
                </Link> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
