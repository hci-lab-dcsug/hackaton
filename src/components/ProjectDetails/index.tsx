import Image from "next/image";
import { FaCode, FaGithub, FaExternalLinkAlt, FaUsers, FaTrophy, FaCalendarAlt, FaLanguage, FaMobile, FaBrain } from "react-icons/fa";

interface ProjectDetailsProps {
  project: {
    id: string;
    name: string;
    description: string;
    longDescription: string;
    team: string;
    technologies: string[];
    features: string[];
    challenges: string[];
    solutions: string[];
    impact: string;
    languages: string[];
    platform: string;
    status: "in-progress" | "completed" | "deployed";
    demoUrl?: string;
    githubUrl?: string;
    screenshots?: string[];
    createdAt: string;
    updatedAt: string;
  };
}

const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  return (
    <div className="space-y-8">
      {/* Project Header */}
      <div className="text-center">
        <h3 className="text-3xl font-bold text-dark dark:text-white mb-2">
          {project.name}
        </h3>
        <p className="text-lg text-body-color dark:text-body-color-dark mb-4">
          by {project.team}
        </p>
        <p className="text-body-color dark:text-body-color-dark max-w-3xl mx-auto">
          {project.longDescription}
        </p>
      </div>

      {/* Project Status & Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaCode className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Technologies</h4>
          <p className="text-2xl font-bold text-primary">{project.technologies.length}</p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaLanguage className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Languages</h4>
          <p className="text-2xl font-bold text-primary">{project.languages.length}</p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaMobile className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Platform</h4>
          <p className="text-lg font-bold text-primary capitalize">{project.platform}</p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaTrophy className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Status</h4>
          <p className="text-lg font-bold text-primary capitalize">{project.status}</p>
        </div>
      </div>

      {/* Project Links */}
      {(project.demoUrl || project.githubUrl) && (
        <div className="flex flex-wrap gap-4 justify-center">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <FaExternalLinkAlt className="w-4 h-4 mr-2" />
              View Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              <FaGithub className="w-4 h-4 mr-2" />
              View Code
            </a>
          )}
        </div>
      )}

      {/* Screenshots */}
      {project.screenshots && project.screenshots.length > 0 && (
        <div>
          <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Project Screenshots</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.screenshots.map((screenshot, index) => (
              <div key={index} className="relative group">
                <Image
                  src={screenshot}
                  alt={`${project.name} screenshot ${index + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technologies Used */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Technologies Used</h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Supported Languages */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Supported Languages</h4>
        <div className="flex flex-wrap gap-2">
          {project.languages.map((language, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
            >
              {language}
            </span>
          ))}
        </div>
      </div>

      {/* Key Features */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Key Features</h4>
        <ul className="space-y-2">
          {project.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <FaBrain className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" />
              <span className="text-body-color dark:text-body-color-dark">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Challenges & Solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Challenges Faced</h4>
          <ul className="space-y-2">
            {project.challenges.map((challenge, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span className="text-body-color dark:text-body-color-dark">{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Solutions Implemented</h4>
          <ul className="space-y-2">
            {project.solutions.map((solution, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span className="text-body-color dark:text-body-color-dark">{solution}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Impact */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Project Impact</h4>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-dark-700 dark:to-dark-600 rounded-lg p-6">
          <p className="text-body-color dark:text-body-color-dark leading-relaxed">
            {project.impact}
          </p>
        </div>
      </div>

      {/* Project Timeline */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Project Timeline</h4>
        <div className="flex items-center space-x-4 text-sm text-body-color dark:text-body-color-dark">
          <div className="flex items-center">
            <FaCalendarAlt className="w-4 h-4 mr-2" />
            <span>Created: {new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <FaCalendarAlt className="w-4 h-4 mr-2" />
            <span>Updated: {new Date(project.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
