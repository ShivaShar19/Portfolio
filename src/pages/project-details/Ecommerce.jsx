import MainLayout from "../../layouts/MainLayout";

function Ecommerce() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-4 text-5xl font-bold">
          E-Commerce Platform
        </h1>

        <p className="mb-12 max-w-3xl text-lg text-gray-400">
          A full-stack E-Commerce platform that supports product
          browsing, authentication, shopping cart management and
          order processing.
        </p>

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

        <h2 className="mb-6 text-3xl font-bold">
          Key Features
        </h2>

        <div className="mb-16 grid gap-6 md:grid-cols-2">

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            User Authentication
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Role-Based Access
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Product Management
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Shopping Cart
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Order Management
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Secure REST APIs
          </div>

        </div>

        <div className="mt-20">
          <h2 className="mb-6 text-3xl font-bold">
            Challenges Solved
          </h2>

          <div className="rounded-2xl border border-gray-800 bg-[#111827] p-8">

            <ul className="space-y-4 text-gray-300">

              <li>
                • Implemented JWT Authentication.
              </li>

              <li>
                • Designed cart and order workflow.
              </li>

              <li>
                • Built secure REST APIs.
              </li>

              <li>
                • Handled product inventory management.
              </li>

            </ul>

          </div>
        </div>

      </section>
    </MainLayout>
  );
}

export default Ecommerce;