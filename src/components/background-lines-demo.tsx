import React from "react";
import { BackgroundLines } from "@/components/ui/background-lines";
import HoverBorderGradientDemo from "./hover-border-gradient-demo";

export default function BackgroundLinesDemo() {
  return (
    <BackgroundLines className="flex items-center justify-center w-full min-h-screen flex-col px-4">
     
      <h2 className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        Dayflow HRMS, <br /> Solutions.
      </h2>
      <p className="max-w-xl mx-auto text-sm md:text-lg text-neutral-700 dark:text-neutral-400 text-center">
       Human Resource Management System (HRMS) is a software application that helps organizations manage and automate various HR processes, such as employee data management, payroll, recruitment, performance evaluation, and more. 
      </p>
      <HoverBorderGradientDemo />
    </BackgroundLines>
  );
}
