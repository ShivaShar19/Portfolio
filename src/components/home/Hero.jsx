import { Link } from "react-router-dom";
import Container from "../common/Container";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

import profile from "../../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="py-24">

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}

          <div>

            <p className="mb-4 font-semibold tracking-widest text-blue-500">
              JAVA FULL STACK DEVELOPER
            </p>

            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">

              BUILDING

              <span className="block text-blue-500">
                MODERN
              </span>

              APPLICATIONS

            </h1>

            <p className="mb-8 max-w-xl text-lg text-gray-400">
              Passionate Java Full Stack Developer specializing in
              Java, Spring Boot, React and PostgreSQL.
              Building scalable web applications and solving
              real-world business problems.
            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                to="/projects"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
              >
                View Projects
              </Link>

              <Link
                to="/resume"
                className="rounded-lg border border-gray-700 px-6 py-3 font-semibold transition hover:border-blue-500"
              >
                Resume
              </Link>

            </div>

            {/* Social Icons */}

<div className="mt-8 flex items-center gap-4">

  <a
    href="https://github.com/ShivaShar19"
    target="_blank"
    rel="noreferrer"
    className="
      rounded-full
      border
      border-gray-700
      p-3
      text-xl
      transition
      hover:border-blue-500
      hover:text-blue-500
    "
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/shivam-kumar-696b8a216/"
    target="_blank"
    rel="noreferrer"
    className="
      rounded-full
      border
      border-gray-700
      p-3
      text-xl
      transition
      hover:border-blue-500
      hover:text-blue-500
    "
  >
    <FaLinkedin />
  </a>

  <a
    href="mailto:shivam.sharma.9966@gmail.com"
    className="
      rounded-full
      border
      border-gray-700
      p-3
      text-xl
      transition
      hover:border-blue-500
      hover:text-blue-500
    "
  >
    <FaEnvelope />
  </a>

</div>

          </div>


            

          {/* Right Side */}

          <div className="flex justify-center">

            <img
              src={profile}
              alt="Shivam Sharma"
              className="
                h-[300px]
                w-[300px]
                rounded-full
                object-cover
                border-4
                border-blue-500
                shadow-[0_0_50px_rgba(59,130,246,0.4)]

                md:h-[400px]
                md:w-[400px]
              "
            />

          </div>

        </div>

      </Container>

    </section>
  );
}

export default Hero;