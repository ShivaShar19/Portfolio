import MainLayout from "../layouts/MainLayout";
import ProjectCard from "../components/projects/ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <MainLayout>

      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-4 text-5xl font-bold">
          Projects
        </h1>

        <p className="mb-12 text-gray-400">
          Some of the applications I've built using
          Java, Spring Boot, React and PostgreSQL.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

      </section>

    </MainLayout>
  );
}

export default Projects;