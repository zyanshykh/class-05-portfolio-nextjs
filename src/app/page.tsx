import Link from "next/link";
import Image from "next/image";
import Projects from "./components/Projects";

const skills = [
  { title: "Frontend", items: "HTML, CSS, JavaScript, TypeScript, Tailwind CSS, Next.js" },
  { title: "Backend", items: "Node.js and Python. Currently learning backend systems." },
  { title: "Business sites", items: "Map integration for businesses" },
];

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.3fr_1fr] md:py-24">
        <div>
          <h1 className="text-balance text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="block">I’m Zayyan.</span> I build websites in Karachi.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/75">
            Web developer working with Next.js and TypeScript, now learning
            backend systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-main">Contact me</Link>
            <Link href="/about" className="btn-alt">About me</Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs overflow-hidden rounded-t-full rounded-b-3xl border-8 border-marigold bg-marigold md:max-w-sm">
          <Image
            src="/images/profile (1).png"
            alt="Zayyan Shaikh"
            width={480}
            height={600}
            sizes="(min-width: 768px) 384px, 320px"
            className="aspect-[4/5] w-full object-cover"
            priority
          />
        </div>
      </section>

      <Projects />

      <section className="border-t border-ink/10 bg-white py-14">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">What I work with</h2>
          <dl className="mt-8 divide-y divide-ink/10">
            {skills.map((skill) => (
              <div key={skill.title} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="font-display text-xl font-bold text-maroon">{skill.title}</dt>
                <dd className="text-lg text-ink/80">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
