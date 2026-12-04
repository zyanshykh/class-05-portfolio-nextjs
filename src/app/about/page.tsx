import Link from "next/link";

export default function About() {
  return (
    <section className="wrap py-14 md:py-24">
      <h1 className="text-5xl sm:text-6xl">About me</h1>
      <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink/80">
        <p>
          My name is Zayyan Shaikh. I have completed Matric and I am passionate
          about web development.
        </p>
        <p>
          I work with HTML, CSS, JavaScript, TypeScript, Tailwind CSS, Next.js,
          Node.js and Python, and I am now learning backend systems.
        </p>
      </div>
      <Link href="/contact" className="btn-main mt-10">Contact me</Link>
    </section>
  );
}
