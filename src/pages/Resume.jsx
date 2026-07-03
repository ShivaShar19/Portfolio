import MainLayout from "../layouts/MainLayout";
import resume from "../assets/resume/Shivam Kumar Resume.pdf";

function Resume() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-4 text-5xl font-bold">
          Resume
        </h1>

        <p className="mb-10 text-gray-400">
          Download my latest resume or preview it below.
        </p>

        <a
          href={resume}
          download
          className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
        >
          Download Resume
        </a>

        <div className="mt-12 overflow-hidden rounded-2xl border border-gray-800">
          <iframe
            src={resume}
            title="Resume"
            className="h-[900px] w-full"
          />
        </div>

      </section>
    </MainLayout>
  );
}

export default Resume;