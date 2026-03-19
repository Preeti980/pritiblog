
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiTypescript,
  SiExpress
} from "react-icons/si";

export default function TechStackSection() {

  const tech = [
    { name: "HTML", icon: FaHtml5 },
    { name: "CSS", icon: FaCss3Alt },
    { name: "JavaScript", icon: FaJs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "React", icon: FaReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Node.js", icon: FaNodeJs },
    { name: "Express", icon: SiExpress },
    { name: "MongoDB", icon: SiMongodb },
    { name: "MySQL", icon: SiMysql },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Python", icon: FaPython },
    { name: "Git", icon: FaGitAlt },
    { name: "GitHub", icon: FaGithub }
  ];

  return (
    <section className="mt-24 relative">

      {/* Background glow */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-32 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>

      {/* Heading */}
      <div className="text-center relative z-10">
        <h2 className="text-3xl font-bold">
          Technologies I Work With
        </h2>

        <p className="mt-3 text-muted-foreground">
          Tools and technologies I use to build modern web applications.
        </p>
      </div>


      {/* Tech Grid */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 relative z-10">

        {tech.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group relative rounded-xl border border-border p-6 flex flex-col items-center justify-center bg-background transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 blur-xl group-hover:opacity-20 transition"></div>

              <Icon
                size={38}
                className="text-muted-foreground group-hover:text-primary transition duration-300"
              />

              <span className="mt-3 text-sm font-medium">
                {item.name}
              </span>

            </div>
          );

        })}

      </div>

    </section>
  );
}

