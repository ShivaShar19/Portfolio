import MainLayout from "../layouts/MainLayout";
import skills from "../data/skills";

function Skills() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-24">

        {/* Header */}

        <div className="mb-20 text-center">

          <p className="mb-3 text-sm font-semibold tracking-[4px] text-blue-500">
            TECH STACK
          </p>

          <h1 className="mb-5 text-5xl font-bold md:text-6xl">
            Skills & Technologies
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-gray-400">
            Technologies, frameworks and tools I use to build
            scalable full-stack applications.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {skills.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.category}
                className="
                  group
                  rounded-3xl
                  border
                  border-gray-800
                  bg-[#0F172A]
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-500
                  hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]
                "
              >
                {/* Icon */}
                <div className="mb-6 flex items-center gap-4">

                    <div
                        className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                      bg-blue-600/10
                        text-2xl
                      text-blue-500
                        transition
                      group-hover:bg-blue-600/20"
                    > 
                    <Icon />

                {/* Title */}
                
                </div>

                    <h2 className="text-2xl font-bold">
                        {group.category}
                    </h2>

                </div>
                

                {/* Skills */}

                <div className="flex flex-wrap gap-3">

                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        rounded-full
                        border
                        border-blue-500/20
                        bg-blue-500/10
                        px-4
                        py-2
                        text-sm
                        text-blue-300
                      "
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

      </section>
    </MainLayout>
  );
}

export default Skills;