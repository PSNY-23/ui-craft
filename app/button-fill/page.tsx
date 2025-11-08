"use client";
const buttonFill = () => {
  return (
    <div className=' h-screen bg-[#50624C] flex items-center justify-center'>
      <button className="relative group px-16 py-6 bg-transparent border-4 border-white rounded-full overflow-hidden">
        <span className="relative z-10 text-xl font-bold text-white group-hover:text-black">Hire an Engineer</span>
        <div className="absolute z-0 top-0 h-0 group-hover:h-full group-hover:bottom-full transition-all duration-200 left-0 inset-0 bg-white"></div>
      </button>
    </div>
  );
};

export default buttonFill;
