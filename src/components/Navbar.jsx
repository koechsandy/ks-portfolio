import React, { useEffect, useRef, useState } from 'react'
import Button from "./Button.jsx";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";
import { FaBars, FaTimes } from "react-icons/fa";
import gsap from "gsap"

const navItems = ['Home', 'About', 'Projects', 'Contact']

const Navbar = () => {
    const navContainerRef = useRef(null)
    const [lastScrollY, setLastScrollY] = useState(0)
    const [isNavVisible, setIsNavVisible] = useState(true)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const { y: currentScrollY } = useWindowScroll()

    useEffect(() => {
        if (currentScrollY === 0) {
            setIsNavVisible(true)
            navContainerRef.current.classList.remove('floating-nav')
        } else if (currentScrollY > lastScrollY) {
            setIsNavVisible(false)
            navContainerRef.current.classList.add("floating-nav")
        } else if (currentScrollY < lastScrollY) {
            setIsNavVisible(true)
            navContainerRef.current.classList.add("floating-nav")
        }
        setLastScrollY(currentScrollY)

    }, [currentScrollY, lastScrollY])

    useEffect(() => {
        gsap.to(navContainerRef.current, {
            y: isNavVisible ? 0 : -100,
            opacity: isNavVisible ? 1 : 0,
            duration: 0.2
        })
    }, [isNavVisible])

    return (
        <div
            ref={navContainerRef}
            className={"fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"}>
            <header className={"absolute top-1/2 w-full -translate-y-1/2"} />
            <nav className={"flex size-full items-center justify-between p-4"}>
                <div className={"flex items-center gap-7"}>
                    <img src={"/img/logo.png"} alt={"logo"} className={"w-10"} />
                </div>
                <div className={"flex h-full items-center"}>
                    {/* Desktop Navigation */}
                    <div className={"hidden md:flex items-center gap-8"}>
                        {navItems.map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className={"nav-hover-btn"}>{item}</a>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-blue-50 hover:text-violet-300 transition-colors duration-300"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-white/20">
                    <div className="flex flex-col p-4 space-y-4">
                        {navItems.map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-blue-50 hover:text-violet-300 transition-colors duration-300 py-2 text-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
export default Navbar
