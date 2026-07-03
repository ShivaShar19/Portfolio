import MainLayout from "../../layouts/MainLayout";

function ExpenseTracker() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-4 text-5xl font-bold">
          Expense Tracker
        </h1>

        <p className="mb-12 max-w-3xl text-lg text-gray-400">
          A full-stack expense tracking application that helps
          users manage income, expenses and financial records
          through an interactive dashboard.
        </p>

        <div className="mb-16 flex flex-wrap gap-3">
          {[
            "Java 17",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "JWT",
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
            Income Tracking
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Expense Tracking
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Dashboard Analytics
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Transaction History
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            CRUD Operations
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
            Secure Authentication
          </div>

        </div>

        <div className="mt-20">
          <h2 className="mb-6 text-3xl font-bold">
            Challenges Solved
          </h2>

          <div className="rounded-2xl border border-gray-800 bg-[#111827] p-8">

            <ul className="space-y-4 text-gray-300">

              <li>
                • Built financial summary calculations.
              </li>

              <li>
                • Implemented transaction categorization.
              </li>

              <li>
                • Created dashboard analytics.
              </li>

              <li>
                • Designed responsive user interface.
              </li>

            </ul>

          </div>
        </div>

      </section>
    </MainLayout>
  );
}

export default ExpenseTracker;