import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-center px-4">Welcome to My Portfolio</h1>
      <div className="mb-4">
        <Image
          src="/images/profile (1).png"
          alt="Zayyan Shaikh"
          width={128}
          height={128}
          className="w-32 h-32 rounded-full object-cover"
          priority
        />
      </div>

      <h2 className="text-3xl font-bold mb-4 text-center">Hello, I’m Zayyan Shaikh.</h2>
      <p className="text-lg text-gray-700 mb-6 text-center px-4">
        I am a web developer learning backend systems.
      </p>
      <Link href="/about" className="text-blue-500 hover:underline">
        Learn More About Me
      </Link>
    </div>
  );
}
