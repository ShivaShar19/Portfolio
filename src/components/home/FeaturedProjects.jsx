import { Link } from "react-router-dom";

function FeaturedProjects() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12">
          <p className="mb-3 text-blue-500">
            FEATURED PROJECT
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Job Portal Application
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-800 bg-[#111827]">

          {/* PROJECT SCREENSHOT */}
          {/* Replace with actual screenshot later */}

          <div className="flex h-[350px] items-center justify-center border-b border-gray-800 bg-[#1f2937]">

            <div className="text-center">
              <p className="text-2xl text-gray-500">
                Job Portal Screenshot
              </p>

              <p className="mt-2 text-gray-600">
                Replace Later
              </p>
            </div>

          </div>

          <div className="p-8 md:p-12">

            <h3 className="mb-4 text-3xl font-bold">
              Recruitment Platform
            </h3>

            <p className="mb-8 max-w-3xl text-gray-400">
              A complete full-stack recruitment platform built using
              Java, Spring Boot, React and PostgreSQL.
            </p>

            <div className="mb-8 flex flex-wrap gap-3">

              <span className="rounded-full bg-blue-600/20 px-4 py-2 text-blue-400">
                Java
              </span>

              <span className="rounded-full bg-blue-600/20 px-4 py-2 text-blue-400">
                Spring Boot
              </span>

              <span className="rounded-full bg-blue-600/20 px-4 py-2 text-blue-400">
                React
              </span>

              <span className="rounded-full bg-blue-600/20 px-4 py-2 text-blue-400">
                PostgreSQL
              </span>

            </div>

            <Link
              to="/projects/job-portal"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              View Project
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FeaturedProjects;