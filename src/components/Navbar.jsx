import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const menuRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setDropdown(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setOpen(false);
        setDropdown(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="relative mt-16 md:mt-12 lg:mt-12">
      {/* Give the bar a solid bg on mobile to avoid the white strip */}
      <nav ref={menuRef} className="text-white font-semibold bg-[#1B2258] md:bg-transparent">
        <div className="max-w-screen-xl mx-auto px-4 py-3 md:py-4 relative">
          {/* Desktop menu: centered */}
          <ul className="hidden md:flex bg-white/10 backdrop-blur-sm items-center gap-6 px-6 py-2 uppercase rounded-md justify-center">
            <li className="hover:underline"><Link to="/">Home</Link></li>
            <li className="hover:underline"><Link to="/ourwork">Our Work</Link></li>
            <li className="hover:underline"><Link to="/aboutus">What is Scef?</Link></li>
            <li className="hover:underline"><Link to="/blogs">Stories & Features</Link></li>

            <li className="relative">
              <button
                onClick={() => setDropdown((v) => !v)}
                className="hover:underline flex items-center gap-1"
              >
                Partner with Us <span className="text-xs">▼</span>
              </button>
              {dropdown && (
                <ul className="absolute left-0 mt-2 w-56 bg-[#1B2258] shadow-xl rounded-md py-2 text-sm z-20">
                  <li><Link to="/contactus" className="block px-4 py-2 hover:bg-[#29306b]">Contact Us</Link></li>
                  <li><Link to="/volunteer" className="block px-4 py-2 hover:bg-[#29306b]">Volunteer</Link></li>
                  <li><Link to="/sponsor" className="block px-4 py-2 hover:bg-[#29306b]">Become a Sponsor</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link to="/become-godparent">
                <button className="bg-[#1B2258] h-10 px-4 rounded-md hover:bg-[#29306b]">
                  Donate
                </button>
              </Link>
            </li>
          </ul>

          {/* Hamburger: absolute on the right, only on mobile */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded hover:bg-white/10 focus:outline-none absolute right-4 top-1/2 -translate-y-1/2"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu: no white gap, same bg as bar, sits directly under it */}
        {open && (
          <ul className="md:hidden flex flex-col gap-4 bg-[#1B2258] px-6 py-4 border-t border-white/10">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/ourwork">Our Work</Link></li>
            <li><Link to="/aboutus">What is Scef?</Link></li>
            <li><Link to="/blogs">Stories & Features</Link></li>

            <li>
              <button onClick={() => setDropdown((v) => !v)} className="flex items-center gap-1">
                Partner with Us <span className="text-xs">▼</span>
              </button>
              {dropdown && (
                <ul className="mt-2 pl-4 flex flex-col gap-2 text-sm">
                  <li><Link to="/contactus">Contact Us</Link></li>
                  <li><Link to="/volunteer">Volunteer</Link></li>
                  <li><Link to="/sponsor">Become a Sponsor</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link to="/become-godparent">
                <button className="bg-green-600 w-full py-2 rounded-md hover:bg-green-700">
                  Donate
                </button>
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </div>
  );
}
