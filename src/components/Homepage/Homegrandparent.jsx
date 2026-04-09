import LogoPattern from '../../assets/images/blob1.svg';
import HomeGrandparentCarousel from './Homegrandparentcarousel';

export default function HomeGrandparent() {
    return (
        <div className="relative bg-[#1B2258] text-white">
            <img src={LogoPattern} alt="" className="hidden md:block absolute left-0 top-0 h-40 sm:h-60 md:h-full object-contain " />
            <h2 className="text-white flex justify-center pt-[1rem] font-Montserrat-Bold md:text-[39px] lg:text-[39px] text-[24px] text-center">Become a Godparent to support <br/> a street-connected child.</h2>
            <div className='flex flex-col md:flex-row lg:flex-row lg:mx-[8rem] md:mx-[8rem] mx-3 py-[3rem]'>
                <div className='flex flex-col gap-5 w-[70%]'>
                    <h1 className='font-Montserrat-Bold text-[56px] font-bold'>Quality education.</h1>
                    <p className='font-Montserrat-Regular text-[18px] font-normal w-[25rem]'>Sponsor a child through school by assisting them with basic school needs such as fees, text books, uniforms etc.</p>
                    <a href="">
                        <button className='bg-transparent border border-[#63B73B] rounded-[8px] py-[12px] px-[24px] hover:bg-[#63B73B] cursor-pointer'>
                            Support a child
                        </button>
                    </a>
                </div>
                <div className="h-96 w-full">
                    <HomeGrandparentCarousel />
                </div>
            </div>

        </div>
    )
}