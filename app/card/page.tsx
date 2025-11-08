'use client'

import { FaReact } from "react-icons/fa";

const Page = () => {
  return (
    <div className="bg-gradient-to-b from-transparent to-[#080808] h-screen w-full flex items-center justify-center">
  <div className="relative w-[378px] h-[240px] p-[2px] rounded-xl bg-gradient-to-b from-transparent to-[#080808] outline outline-[#333]">
    
    {/* Neon Moving Line */}
    <div className="absolute top-0 left-0 w-full h-[1px] overflow-hidden pointer-events-none">
      <div className="w-[120px] h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-slide rounded-full" />
    </div>

    {/* Card Content */}
    <div className="relative w-full h-full bg-gradient-to-b from-[#222222] to-[#080808] rounded-xl p-4 flex flex-col justify-between overflow-hidden">

      {/* Radial Glow Behind Icon */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-[radial-gradient(circle,_rgba(34,211,238,0.4),_transparent)] rounded-full blur-2xl opacity-70" />

      {/* React Icon */}
      <FaReact className="text-[#149ECA] size-10 z-10" />

      {/* Text Content */}
      <div className="z-10">
        <h1 className="text-xl font-bold flex items-center gap-2">
          React <span className="text-cyan-400">↗</span>
        </h1>
        <p className="mt-1 text-sm text-[#888]">
          The library for web and native user interfaces.
        </p>
        <p className="text-sm text-[#888]">
          Next.js is built on the latest React features, including Server Components and Actions.
        </p>
      </div>
    </div>
  </div>
</div>

  );
};

export default Page;
