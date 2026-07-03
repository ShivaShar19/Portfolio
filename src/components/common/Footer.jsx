import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-blue-900/30 bg-[#050B18]">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">

        {/* Logo */}
        <div className="text-3xl font-bold text-blue-500">
          SS
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          © 2026 Shivam Sharma. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-4">

          <a
            href="https://github.com/ShivaShar19"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gray-700 p-3 transition hover:border-blue-500 hover:text-blue-500"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/shivam-kumar-696b8a216/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gray-700 p-3 transition hover:border-blue-500 hover:text-blue-500"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:shivam.sharma.9966@gmail.com"
            className="rounded-full border border-gray-700 p-3 transition hover:border-blue-500 hover:text-blue-500"
          >
            <FaEnvelope />
          </a>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="rounded-full border border-gray-700 p-3 transition hover:border-blue-500 hover:text-blue-500"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;