import { SiReact } from "react-icons/si";
import { FaServer, FaDatabase, FaTools } from "react-icons/fa";

const stack = [
  {
    icon: <SiReact className="text-cyan-400 light:text-cyan-600" size={28} />,
    name: "Frontend",
    techs: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Zustand", "TanStack Query", "HTML5 / CSS3"],
  },
  {
    icon: <FaServer className="text-emerald-400 light:text-emerald-600" size={26} />,
    name: "Backend",
    techs: ["Node.js", "Express", "API REST", "JWT", "OAuth (Google)", "PHP", "Laravel"],
  },
  {
    icon: <FaDatabase className="text-indigo-400 light:text-indigo-500" size={26} />,
    name: "Bases de données",
    techs: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM"],
  },
  {
    icon: <FaTools className="text-amber-400 light:text-amber-600" size={24} />,
    name: "Outils & Conception",
    techs: ["Git / GitHub", "Docker", "Postman", "Vercel", "Architecture en couches", "MVC", "Merise", "UML"],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Label de section */}
      <p className="font-mono text-emerald-400 light:text-emerald-700 text-xs tracking-widest mb-2">
        {"// outils & technologies"}
      </p>
      <h2 className="text-2xl font-bold text-white border-b border-white/10 light:text-slate-900 light:border-slate-200 pb-4 mb-12">
        Tech Stack
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stack.map(({ icon, name, techs }) => (
          <div
            key={name}
            className="
              group bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 light:bg-white light:border-slate-200 light:shadow-sm
              hover:border-emerald-400/30 hover:-translate-y-1 light:hover:border-emerald-500/40 light:hover:shadow-md
              transition-all duration-300
            "
          >
            <span aria-hidden="true" className="text-2xl mb-3 block">{icon}</span>
            <h3 className="font-semibold text-white light:text-slate-900 text-sm mb-3">{name}</h3>
            <div className="flex flex-wrap gap-1.5">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-emerald-400 bg-emerald-400/10 light:text-emerald-700 light:bg-emerald-500/10 px-2 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}