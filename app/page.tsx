"use client"

import Image from "next/image";
import { redirectToQuestion } from "./utils";

type ButtonProps = {
  text: string;
};

const Button = ({ text }: ButtonProps) => (
  <button 
    className={`border-cyan-600 bg-amber-300 border-6 w-40 h-18 rounded-3xl text-2xl text-black cursor-pointer transition-all duration-300 hover:bg-amber-400 hover:border-cyan-500 hover:scale-105 active:scale-95`}
    onClick={() => {
      redirectToQuestion();
    }}
  >
    {text}
  </button>
);

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen space-y-10 bg-gradient-to-br from-cyan-100 via-blue-100 to-cyan-200">
      <Image src={"/logo.svg"} alt={"main logo"} width={700} height={50} />
      <Button text="Begin" />
    </main>
  );
}
