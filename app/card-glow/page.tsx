"use client";
import React from "react";

export default function MovingBorderDemo() {
  return (
    <div className='relative bg-black h-screen flex items-center justify-center overflow-hidden'>
      {/* Background with radial gradient */}
      <div className='absolute w-[300px] h-[400px]  outline-1 outline-offset-8 outline-gray-800 rounded-[2rem] shadow-[inset_0_6px_12px_#00000040] shadow-cyan-300/40 overflow-hidden'>
        <div className='absolute w-full h-full text-cyan-200 bg-[radial-gradient(ellipse_at_10%_10%,#a2f4fd_-50%,transparent_80%)]'></div>
      </div>

      {/* Cyan border overlay */}
      <div className='absolute w-[300px] h-[400px] outline-1 outline-offset-8 outline-gray-800 rounded-[2rem] border border-cyan-300 overflow-hidden'></div>

      {/* Dark gradient overlay */}
      <div className='absolute w-[300px] h-[400px]  outline-1 outline-offset-8 outline-gray-800 rounded-[2rem] bg-gradient-to-t from-black to-transparent'></div>
    </div>
  );
}
