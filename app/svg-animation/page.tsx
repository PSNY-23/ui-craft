"use client";

const Page = () => {
  return (
    <div className='h-screen w-full bg-black'>
      <svg width='500' height='200' className='absolute top-0 left-0 z-0'>
        <path d='M 50 150 Q 150 50 250 150 T 450 150' stroke='#1f1f1f' fill='transparent' strokeWidth='2' />
      </svg>

      {/* Moving dot following the path */}
      <div 
      className='dot w-6 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-cyan-300  rounded-full absolute shadow-lg z-10  drop-shadow-[0_0_10px_#22d3ee] transition-all' />

      

      {/* Keyframes & offset-path defined here */}
      <style jsx>{`
        .dot {
          offset-path: path("M 50 150 Q 150 50 250 150 T 450 150");
          animation: moveAlong 4s linear infinite;
          offset-distance: 0%;
        }

        @keyframes moveAlong {
          0% {
            offset-distance: 0%;
          }
          100% {
            offset-distance: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Page;
