import Link from 'next/link';
export default function Heading({ children }) {
  return (
    <div className="h-fit md:px-4 md:py-0 p-4 w-screen items-center flex bg-background border-b border-colorDark">
      <Link href="/" className='h-fit w-fit bg-[#E1EBE0] rounded-full'>
        <img src="/arrow.png" alt="atras" className="w-6 h-6 md:w-8 md:h-8" />
      </Link>
      <h1 className=" mx-auto text-[28px] md:text-[48px] md:font-semibold font-bold text-colorDark ">
        {children}
      </h1>
    </div>
  );
}
