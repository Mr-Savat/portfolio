import { useState, useEffect } from "react";
import { close,  menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
    const [active, setActive] = useState("Home");
    const [toggle, setToggle] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLinkClick = (title, id) => {
        setActive(title);
        setToggle(false);

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav
            className={`w-full flex py-5 justify-between items-center fixed top-0 z-100 transition-all duration-500 px-6 sm:px-16 ${scrolled
                    ? "bg-black/80 backdrop-blur-md border-b border-white/10 shadow-lg"
                    : "bg-transparent"
                }`}
        >
            <a
                href="#home"
                onClick={() => setActive("Home")}
                className="cursor-pointer"
            >
                <span className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    Savat
                </span>
                <span className="text-xs text-gray-400 block">Portfolio</span>
            </a>

            {/* Desktop Menu */}
            <ul className="list-none sm:flex hidden justify-end items-center flex-1">
                {navLinks.map((nav, index) => (
                    <li
                        key={nav.id}
                        className={`font-poppins font-medium cursor-pointer text-[16px] transition-all duration-300 relative group ${active === nav.title ? "text-purple-400" : "text-gray-400 hover:text-white"
                            } ${index !== navLinks.length - 1 ? "mr-10" : ""}`}
                        onClick={() => setActive(nav.title)}
                    >
                        <a href={`#${nav.id}`}>
                            {nav.title}
                            {/* Animated underline */}
                            <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-linear-to-r from-purple-500 to-pink-500 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${active === nav.title ? 'scale-x-100' : ''
                                }`}></span>
                        </a>
                    </li>
                ))}
            </ul>

            {/* Mobile Menu Button */}
            <div className="sm:hidden flex flex-1 justify-end items-center">
                <button
                    onClick={() => setToggle(!toggle)}
                    className="focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <img
                        src={toggle ? close : menu}
                        alt="menu"
                        className="w-7 h-7 object-contain cursor-pointer transition-all hover:scale-110 active:scale-90"
                    />
                </button>

                {/* Mobile Dropdown Menu */}
                <div
                    className={`${toggle ? "flex" : "hidden"
                        } p-6 bg-black/95 backdrop-blur-2xl absolute top-20 right-0 mx-4 my-2 min-w-50 rounded-2xl border border-white/10 shadow-2xl transition-all duration-300 flex-col z-101`}
                >
                    <ul className="list-none flex flex-col justify-start items-center gap-5">
                        {navLinks.map((nav) => (
                            <li
                                key={nav.id}
                                className={`w-full text-center font-poppins font-medium cursor-pointer text-[18px] py-2 rounded-xl transition-all ${active === nav.title
                                        ? "text-purple-400 bg-purple-500/10"
                                        : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                                onClick={() => handleLinkClick(nav.title, nav.id)}
                            >
                                <a href={`#${nav.id}`} className="block w-full">
                                    {nav.title}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-center gap-4">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Git</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">facebook</a>
                    </div>
                </div>
            </div>

            {toggle && (
                <div
                    className="sm:hidden fixed inset-0 z-99"
                    onClick={() => setToggle(false)}
                ></div>
            )}
        </nav>
    );
};

export default Navbar;