import HomeAboutImg from '../../assets/images/home-about.png'

export default function HomeAbout() {
  return (
    <div className='flex flex-col md:flex-row lg:flex-row'>
        <img src={HomeAboutImg} alt="" className='h-[25rem] md:h-[35rem] lg:h-[45rem]' />
        <div className='flex flex-col justify-center p-8 gap-4'>
            <h2 className='font-Montserrat-Bold font-bold text-[39px] capitalize text-[#252A34] md:pr-[14rem] lg:pr-[16rem]'>Your support goes a long way!</h2>
            <p className='font-Montserrat-Regular text-[16px] text-[#444444] font-normal capitalize md:pr-[16rem] lg:pr-[16rem]'>The secret to happiness lies in helping others. Never underestimate the difference you can make in the lives of the poor, the abused and the helpless.</p>
            <a href="">
                <button className='bg-transparent py-[12px] px-[24px] border border-[#1B2258] rounded-[8px] text-[#1B2258] hover:bg-[#1B2258] hover:text-white cursor-pointer'>
                    Learn More
                </button>
            </a>
        </div>
    </div>
  );
}