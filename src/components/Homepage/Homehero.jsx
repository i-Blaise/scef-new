export default function HomeHero() {
  return (
    
    <div className="bg-[url('/images/header-img.png')] bg-cover bg-center h-screen mt-[-80px]">
        <div className="flex flex-col justify-center h-screen w-[50rem] md:pl-[8rem] lg:pl-[8rem] px-3 font-Montserrat-SemiBold text-white capitalize gap-4">
            <p className="font-semibold md:text-[20px] lg:text-[20px] text-[14px]">Every child deserves a place to call home.</p>
            <h1 className="md:text-5xl lg:text-5xl text-2xl w-96 lg:w-[45rem] md:w-[45rem] font-bold ">Get on board, help goes round faster that way.</h1>
            <p className="mt-4 w-82 lg:w-[35rem] md:w-[30rem]">Like every child, the children at the foundation are bundles of potential, and together we have a part to play in ensuring a brighter future for them.</p>
            
          <div className="flex gap-4 mt-[2rem]">
            <a href="/donate">
              <button className="bg-[#63B73B] border border-[#63B73B] hover:bg-[#4b8032] rounded-[8px] py-[12px] px-[24px] cursor-pointer">
                Donate Now
              </button>
            </a>
            <a href="/learn-more">
              <button className="bg-transparent hover:bg-[#4b8032] border border-[#63B73B] rounded-[8px] py-[12px] px-[24px] cursor-pointer">
                Learn More
              </button>
            </a>
          </div>
        </div>

    </div>
  );
}
