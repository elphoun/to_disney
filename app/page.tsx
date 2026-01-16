"use client"

import Image from "next/image";
import { redirectToQuestion } from "./utils";
import Button from "./components/Button";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen space-y-10 bg-linear-to-br from-cyan-100 via-blue-100 to-cyan-200">
      <Image src={"/logo.svg"} alt={"main logo"} width={700} height={50} />
      <Button text="Begin" onClick={redirectToQuestion} variant="primary" size="lg" />
    </main>
  );
}
