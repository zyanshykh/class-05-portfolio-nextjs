"use client";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">~Welcome to Website~</h1>
      <div className="w-32 h-32 mb-4">
        <Image
          src="/images/profile (1).png"
          alt="M.Zayyan-Sheikh"
          width={100}
          height={100}
          className="rounded-full"
        />
      </div>

      <h1 className="text-4xl font-bold mb-4">Hello, I’m M.Zayyan-Shaikh.</h1>
      <p className="text-lg text-gray-700 mb-6">
        I am a Class 10 student exploring the world of web development.
      </p>
      <Link href="/about" className="text-blue-500 hover:underline">
        ~About Me Learn More ~
      </Link>
    </div>
  );
}
