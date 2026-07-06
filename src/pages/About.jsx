import MainLayout from "../layouts/MainLayout";
import profile from "../assets/images/profile.jpg";

function About() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-12 text-5xl font-bold">
          About Me
        </h1>

        <div className="grid items-center gap-12 md:grid-cols-2">

          <div>
            <img
              src={profile}
              alt="Shivam Sharma"
              className="mx-auto rounded-3xl border border-gray-800"
            />
          </div>

          <div>

            <h2 className="mb-6 text-3xl font-bold">
              Java Full Stack Developer
            </h2>

            <p className="mb-4 text-gray-400">
              I am a passionate Java Full Stack Developer with
              experience building real-world web applications
              using Java, Spring Boot, React and PostgreSQL.
            </p>

            <p className="mb-4 text-gray-400">
              My focus is on creating scalable backend systems,
              secure REST APIs and responsive frontend interfaces.
            </p>

            <p className="mb-8 text-gray-400">
              I enjoy solving real-world problems through software
              development and continuously learning modern technologies.
            </p>

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded-xl border border-gray-800 bg-[#111827] p-4">
                <h3 className="font-semibold text-blue-500">
                  Location
                </h3>
                <p className="text-gray-400">
                  Bangalore, Karnataka, India
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-[#111827] p-4">
                <h3 className="font-semibold text-blue-500">
                  Status
                </h3>
                <p className="text-gray-400">
                  Open To Work
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-[#111827] p-4">
                <h3 className="font-semibold text-blue-500">
                  Projects
                </h3>
                <p className="text-gray-400">
                  4 Completed Projects
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-[#111827] p-4">
                <h3 className="font-semibold text-blue-500">
                  Specialization
                </h3>
                <p className="text-gray-400">
                  Java & Spring Boot
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Journey Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">

        <h2 className="mb-10 text-4xl font-bold">
          Learning Journey
        </h2>

        <div className="grid gap-6 md:grid-cols-5">

          {[
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "React",
            "Full Stack Projects",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-gray-800 bg-[#111827] p-6 text-center"
            >
              {item}
            </div>
          ))}

        </div>

      </section>
    </MainLayout>
  );
}

export default About;