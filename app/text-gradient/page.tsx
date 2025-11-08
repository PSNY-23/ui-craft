const Page = () => {
  return (
    <div className='relative z-0 h-screen bg-[#1f1f1f] text-slate-50 flex items-center justify-center'>
      <div className='absolute inset-0 bg-gradient-to-r from-[#1f1f1f] via-transparent to-[#1f1f1f] mask-x-from-[100px] mask-x-to-[100px]'></div>

      <div className='h-full flex items-center justify-center flex-col gap-2'>
        <h1
          className='inline-block text-7xl font-semibold
               text-transparent bg-clip-text bg-gradient-to-r
               from-white via-slate-200 to-[#1f1f1f]
               drop-shadow-xl shadow-amber-400'
        >
          SuperSonic X100{" "}
          <span className='relative inline-block text-transparent bg-gradient-to-br from-yellow-300 to-yellow-600 bg-clip-text outline outline-offset-2 rounded-xl px-1'>
            <span className='absolute -z-10 top-0 left-0 h-full w-full rounded-xl bg-gradient-to-b from-yellow-300/10 via-transparent to-transparent blur-md'></span>
            Wireless
          </span>{" "}
          Earbuds
        </h1>

        <p className='text-lg text-gray-300'>
          Experience ultra-low latency sound and active noise cancellation in a sleek, compact design.
        </p>
        <p className='text-sm text-gray-500'>
          Features: Bluetooth 5.3 • 30 h battery life with charging case • IPX5 water‑resistant • Touch controls
        </p>
      </div>
      <div className='absolute z-50 hover:backdrop-blur-none transition-all duration-500 ease-in-out top-84 left-104 -rotate-6 h-64 w-[500px] rounded-xl outline outline-offset-8 bg-transparent backdrop-blur-[4px]'></div>
    </div>
  );
};

export default Page;
