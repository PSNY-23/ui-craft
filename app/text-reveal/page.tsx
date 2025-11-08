import { FaApple } from "react-icons/fa";

const Page = () => {
  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <div className='h-96 w-96 bg-slate-400 rounded-3xl outline outline-offset-8 hover:outline-offset-0 transition-all duration-500 ease-in-out group flex flex-col items-center justify-center relative overflow-hidden'>
        <div className='flex flex-col items-center transition-all duration-500 ease-in-out group-hover:translate-y-[-12px]'>
          <FaApple className='text-7xl transition-all duration-500' />
          <p className='opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 mt-2'>
            Apple
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
