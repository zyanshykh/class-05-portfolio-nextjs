import Link from "next/link";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 px-4 bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">About Me</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-md text-center">
        My name is Zayyan Shaikh. I have completed Matric and I am passionate
        about web development. I work with HTML, CSS, JavaScript, TypeScript,
        Tailwind CSS, Next.js, Node.js and Python, and I am now learning
        backend systems.
      </p>
      <Link href="/contact" className="text-blue-500 hover:underline">
        Contact Me
      </Link>
    </div>
  );
}
