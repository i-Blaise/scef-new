import scefLogo from '../assets/images/scef-logo.png';

export default function TopBanner() {
  return (
    <div className="bg-[#1B2258] fixed top-0 left-0 right-0 z-50 w-full">
      <div className="mx-auto max-w-screen-xl flex flex-wrap items-center justify-between gap-2 text-[10px] md:text-[12px] lg:text-[15px] font-bold px-2 md:px-8 py-2 text-white">
        <img className="h-6 md:h-8 lg:h-10 w-auto object-contain" src={scefLogo} alt="SCEF Logo" />
        <p className="whitespace-nowrap">Book RCAA Conference Hall</p>
        <p className="whitespace-nowrap">+233 020 206 1234</p>
        <p className="text-center md:text-left">62/3 Ward D Amamomo Close Palladium</p>
      </div>
    </div>
  );
}
