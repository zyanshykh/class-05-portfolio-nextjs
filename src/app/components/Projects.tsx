// Naya project add karna ho to bas is list mein ek aur entry likhein
const projects = [
  {
    name: "First Impression",
    about: "Ladies burkha and abaya store website with ordering on WhatsApp.",
    tech: "Next.js, TypeScript, Tailwind CSS, Motion",
    live: "https://first-impression-chi.vercel.app",
    code: "https://github.com/zyanshykh/first-impression",
  },
  {
    name: "Driving Test Preparation",
    about: "English and Urdu app to practise for the driving licence test, with a quiz and checklist.",
    tech: "Web app, works well on phones",
    live: "https://zyanshykh.github.io/driving-test/",
    code: "https://github.com/zyanshykh/driving-test",
  },
  {
    name: "Z Record System",
    about: "Score tracker for Dominoes games, with round-by-round mistake recovery.",
    tech: "Next.js, TypeScript, Tailwind CSS",
    code: "https://github.com/zyanshykh/z-record-system",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="wrap py-14">
      <h2 className="text-3xl sm:text-4xl">Projects</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.name} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-3 text-ink/80">{p.about}</p>
            <p className="mt-3 text-sm text-teal">{p.tech}</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="btn-main !px-5 !py-2" aria-label={`${p.name} live site`}>
                  Live site
                </a>
              )}
              <a href={p.code} target="_blank" rel="noreferrer" className="btn-alt !px-5 !py-2" aria-label={`${p.name} code`}>
                Code
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
