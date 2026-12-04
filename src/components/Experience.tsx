import { getEducation, getExperiences, type Experience as Item } from "../data/data";

const groups = [
  { id: "experience-pro", label: "Expérience professionnelle", items: getExperiences() },
  { id: "formation",      label: "Formation",                  items: getEducation()   },
];

const badge =
  "inline-block font-mono text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 light:text-emerald-700 light:bg-emerald-500/10 light:border-emerald-600/20 px-2 py-0.5 rounded";

function Timeline({ items }: { items: Item[] }) {
  return (
    <div className="relative ml-2 sm:ml-3 border-l-2 border-slate-800 light:border-slate-200 pl-6 sm:pl-10 flex flex-col gap-8 sm:gap-10">
      {items.map(({ title, company, dates, bullets, current, highlight }) => (
        <div key={title} className="relative">
          {/* Dot */}
          <div
            className={`
              absolute -left-[26px] sm:-left-[45px] top-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2
              ${current || highlight
                ? "bg-emerald-400 border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)] light:bg-emerald-500 light:border-emerald-500"
                : "bg-slate-800 border-emerald-400/50 light:bg-white light:border-emerald-500/60"
              }
            `}
          />

          {/* Badges : « En cours » et distinction éventuelle */}
          {(current || highlight) && (
            <div className="flex flex-wrap gap-2 mb-2">
              {current && <span className={badge}>En cours</span>}
              {highlight && <span className={badge}>{highlight}</span>}
            </div>
          )}

          <h4 className="text-white light:text-slate-900 font-semibold text-base leading-snug">
            {title}{" "}
            <span className="text-emerald-400 light:text-emerald-700">@ {company}</span>
          </h4>

          <p className="font-mono text-slate-500 text-xs mt-1.5 mb-3">
            {dates}
          </p>

          {bullets.length > 0 && (
            <ul className="list-none flex flex-col gap-2">
              {bullets.map((b) => (
                <li key={b} className="text-slate-400 light:text-slate-600 text-sm leading-relaxed flex gap-2">
                  <span aria-hidden="true" className="text-emerald-400 light:text-emerald-600 mt-1 shrink-0">▹</span>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Label de section */}
      <p className="font-mono text-emerald-400 light:text-emerald-700 text-xs tracking-widest mb-2">
        {"// parcours"}
      </p>
      <h2 className="text-2xl font-bold text-white border-b border-white/10 light:text-slate-900 light:border-slate-200 pb-4 mb-12">
        Expérience & Formation
      </h2>

      <div className="flex flex-col gap-14">
        {groups.map(({ id, label, items }) => (
          <div key={id} aria-labelledby={id} role="group">
            <h3 id={id} className="font-mono text-sm text-slate-300 light:text-slate-700 mb-8">
              <span aria-hidden="true" className="text-emerald-400 light:text-emerald-600">#</span> {label}
            </h3>
            <Timeline items={items} />
          </div>
        ))}
      </div>
    </section>
  );
}
