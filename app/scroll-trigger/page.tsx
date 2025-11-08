"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


const Page = () => {
    const divRef = useRef(null);
    gsap.registerPlugin(useGSAP)
    useGSAP(() => {
        gsap.to(divRef.current, {
            x: 200
        })
    })
  
  return (
    <div className='h-screen bg-slate-100 flex justify-center items-center'>
      <div ref={divRef} className='h-32 w-32 bg-blue-700 rounded-md'></div>
    </div>
  );
};

export default Page;
