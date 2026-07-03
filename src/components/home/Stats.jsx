function Stats() {
  const stats = [
    {
      value: "4+",
      label: "Projects Completed",
    },
    {
      value: "Java",
      label: "Primary Language",
    },
    {
      value: "Spring Boot",
      label: "Backend Expertise",
    },
    {
      value: "Open",
      label: "To Work",
    },
  ];

  return (
    <section className="py-20">

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-800 bg-[#111827] p-8 text-center transition hover:border-blue-500"
          >
            <h3 className="mb-3 text-3xl font-bold text-blue-500">
              {stat.value}
            </h3>

            <p className="text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Stats;