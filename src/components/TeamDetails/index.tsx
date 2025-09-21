import Image from "next/image";
import { FaUsers, FaTrophy, FaCode, FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  university: string;
  year: string;
  skills: string[];
  bio: string;
  avatar?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

interface TeamDetailsProps {
  team: {
    id: string;
    name: string;
    project: string;
    description: string;
    groupPhoto?: string;
    technologies: string[];
    achievements: string[];
    members: TeamMember[];
    status: "active" | "completed" | "winner";
    createdAt: string;
  };
}

const TeamDetails = ({ team }: TeamDetailsProps) => {
  if (!team) {
    return <div>No team data available</div>;
  }

  return (
    <div className="space-y-8">
      {/* Team Header */}
      <div className="text-center">
        <h3 className="text-3xl font-bold text-dark dark:text-white mb-2">
          {team.name}
        </h3>
        <p className="text-lg text-body-color dark:text-body-color-dark mb-4">
          {team.project}
        </p>
        <p className="text-body-color dark:text-body-color-dark max-w-2xl mx-auto">
          {team.description}
        </p>
      </div>

      {/* Team Group Photo */}
      {team.groupPhoto && (
        <div className="text-center">
          <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Team Photo</h4>
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
              <Image
                src={team.groupPhoto}
                alt={`${team.name} team photo`}
                fill
                sizes="(max-width: 600px) 80vw, (max-width: 1200px) 60vw, 50vw"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* Team Status & Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaUsers className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Team Size</h4>
          <p className="text-2xl font-bold text-primary">{team.members?.length || 0}</p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaCode className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Technologies</h4>
          <p className="text-2xl font-bold text-primary">{team.technologies?.length || 0}</p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4 text-center">
          <FaTrophy className="w-8 h-8 text-primary mx-auto mb-2" />
          <h4 className="font-semibold text-dark dark:text-white">Status</h4>
          <p className="text-lg font-bold text-primary capitalize">{team.status}</p>
        </div>
      </div>

      {/* Technologies Used */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Technologies Used</h4>
        <div className="flex flex-wrap gap-2">
          {team.technologies?.map((tech, index) => (
            <span
              key={index}
              className="bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Achievements */}
      {team.achievements && team.achievements.length > 0 && (
        <div>
          <h4 className="text-xl font-bold text-dark dark:text-white mb-4">Achievements</h4>
          <ul className="space-y-2">
            {team.achievements.map((achievement, index) => (
              <li key={index} className="flex items-start">
                <FaTrophy className="w-4 h-4 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-body-color dark:text-body-color-dark">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Team Members */}
      <div>
        <h4 className="text-xl font-bold text-dark dark:text-white mb-6">Team Members</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.members?.map((member) => (
            <div key={member.id} className="bg-gray-50 dark:bg-dark-700 rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {member.avatar ? (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="w-15 h-15 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-lg">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h5 className="text-lg font-bold text-dark dark:text-white mb-1">
                    {member.name}
                  </h5>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-body-color dark:text-body-color-dark mb-2">
                    {member.university} • {member.year}
                  </p>
                  <p className="text-sm text-body-color dark:text-body-color-dark mb-3">
                    {member.bio}
                  </p>
                  
                  {/* Skills */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {member.skills?.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-primary bg-opacity-10 text-primary px-2 py-1 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* Social Links */}
                  {member.social && (
                    <div className="flex space-x-3">
                      {member.social.github && (
                        <a
                          href={member.social.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <FaGithub className="w-4 h-4" />
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600"
                        >
                          <FaLinkedin className="w-4 h-4" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-400"
                        >
                          <FaTwitter className="w-4 h-4" />
                        </a>
                      )}
                      {member.social.email && (
                        <a
                          href={`mailto:${member.social.email}`}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <FaEnvelope className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamDetails;
