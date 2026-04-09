// HeroCarousel.jsx
import Slider from "react-slick";
import { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider1 from "../../assets/images/support-img.png";
import Slider2 from "../../assets/images/slider2.jpeg";
import Slider3 from "../../assets/images/slider3.jpeg";
import SliderBg from "../../assets/images/slider-bg.png";
import RightArrow from "../../assets/images/white-arrow-right.svg"
import LeftArrow from "../../assets/images/white-arrow-left.svg"

function Arrow({ onClick, dir = "left" }) {
  return (
    <button
      aria-label={dir === "left" ? "Previous" : "Next"}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-20 grid h-10 w-10 place-items-center rounded-full bg-[#63B73B] shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#63B73B]
        ${dir === "left" ? "left-4" : "right-4"}`}
      type="button"
    >
      {dir === "left" ? (
        <img src={LeftArrow} alt="Left Arrow" className="h-5 w-5 text-white" />
      ) : (
        <img src={RightArrow} alt="Left Arrow" className="h-5 w-5 text-white" />
      )}
    </button>
  );
}

export default function HomeGrandparentCarousel() {
  const sliderRef = useRef(null);

  const slides = [
    { src: Slider1, alt: "Slide 1" },
    { src: Slider2, alt: "Slide 2" },
    { src: Slider3, alt: "Slide 3" },
  ];

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 700,
    fade: true, // fade transition
    cssEase: "ease-in-out",
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <Arrow dir="right" />,
    prevArrow: <Arrow dir="left" />,
  };

  return (
    <section className="relative w-full bg-[#1B2258]"
    style={{
                    backgroundImage: `url(${SliderBg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "left center",
                    backgroundSize: "contain", // or "cover"
                }}>
      {/* Content container */}
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="relative rounded-2xl">
          {/* Slider */}
          <Slider ref={sliderRef} {...settings}>
            {slides.map((s, i) => (
              <div key={i} className="px-4">
                <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-2xl">
                  <img
                    src={s.src}
                    alt={s.alt}
                    className="h-64 w-full rounded-2xl object-cover md:h-80"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
