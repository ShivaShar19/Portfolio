import MainLayout from "../../layouts/MainLayout";

import dashboard from "../../assets/images/jobportal/dashboard.png";
import jobs from "../../assets/images/jobportal/jobs.png";
import applications from "../../assets/images/jobportal/applications.png";

function JobPortal() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        {/* Heading */}
        <h1 className="mb-4 text-5xl font-bold">
          Job Portal Application
        </h1>

        <p className="mb-12 max-w-3xl text-lg text-gray-400">
          A full-stack recruitment platform that allows recruiters
          to post jobs and manage applications while candidates
          can search, apply and track their job applications.
        </p>

        {/* Hero Screenshot */}
        <div className="mb-16 overflow-hidden rounded-2xl border border-gray-800">
          <img
            src={jobs}
            alt="jobs"
            className="w-full"
          />
        </div>
    
        {/* Tech Stack */}
        <h2 className="mb-6 text-3xl font-bold">
          Tech Stack
        </h2>

        <div className="mb-16 flex flex-wrap gap-3">
          {[
            "Java 17",
            "Spring Boot",
            "Spring Security",
            "React",
            "PostgreSQL",
            "JWT",
            "Docker",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-600/20 px-4 py-2 text-blue-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <h2 className="mb-6 text-3xl font-bold">
          Key Features
        </h2>

        <div className="mb-16 grid gap-6 md:grid-cols-2">

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Recruiter Dashboard
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Candidate Dashboard
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            JWT Authentication
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Role-Based Authorization
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Job Posting & Management
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Application Tracking
          </div>

        </div>

        {/* Screenshots */}
        <h2 className="mb-8 text-3xl font-bold">
          Screenshots
        </h2>

        <div className="grid gap-8 md:grid-cols-2">

          <img
            src={dashboard}
            alt="Recruiter Dashboard"
            className="rounded-2xl border border-gray-800"
          />

          <img
            src={applications}
            alt="Applications"
            className="rounded-2xl border border-gray-800"
          />

        </div>

        {/* Challenges */}
        <div className="mt-20">
          <h2 className="mb-6 text-3xl font-bold">
            Challenges Solved
          </h2>

          <div className="rounded-2xl border border-gray-800 bg-[#111827] p-8">

            <ul className="space-y-4 text-gray-300">

              <li>
                • Implemented JWT-based authentication and authorization.
              </li>

              <li>
                • Built separate recruiter and candidate workflows.
              </li>

              <li>
                • Designed REST APIs for jobs and applications.
              </li>

              <li>
                • Created recruiter analytics dashboard.
              </li>

              <li>
                • Managed application lifecycle and status tracking.
              </li>

            </ul>

          </div>
        </div>

      </section>
    </MainLayout>
  );
}

export default JobPortal;