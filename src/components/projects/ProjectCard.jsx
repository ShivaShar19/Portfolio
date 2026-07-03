import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-[#111827] p-6 transition hover:border-blue-500">

      <h3 className="mb-3 text-2xl font-bold">
        {project.title}
      </h3>

      <p className="mb-4 text-gray-400">
        {project.description}
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4">

        {project.route && (
          <Link
            to={project.route}
            className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
          >
            View Details
          </Link>
        )}

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 hover:border-blue-500"
        >
          <FaGithub />
          GitHub
        </a>

      </div>

    </div>
  );
}

export default ProjectCard;