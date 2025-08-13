import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaGlobe } from "react-icons/fa";

const socialLinks = [
    { href: "https://github.com/koechsandy", icon: <FaGithub />, label: "GitHub" },
    { href: "https://www.linkedin.com/in/sandra-koech-17a32a264/", icon: <FaLinkedin />, label: "LinkedIn" },
    { href: "https://x.com/kj_sandyy", icon: <FaTwitter />, label: "Twitter" },
    { href: "mailto:koechsandy002@gmail.com", icon: <FaEnvelope />, label: "Email" },
]

const Footer = () => {
    return (
        <footer className={"w-screen bg-violet-300 py-4 text-black"}>
            <div className={"container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row"}>

                <p classNa
                    me={"text-center text-sm md:text-left"}>&copy; Sandra Koech 2025. All rights reserved</p>
                <div className={"flex justify-center gap-4 md:justify-start"}>
                    {socialLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            className={"text-black transition-colors duration-500 ease-in-out hover:text-white"}
                            title={link.label}
                        >
                            {link.icon}</a>
                    ))}
                </div>
                <a href={"#privacy-policy"} className={"text-center text-sm hover:underline md:text-right"}>Privacy Policy</a>
            </div>
        </footer>
    )
}
export default Footer

// what does noopener noreferrer mean?
// what does container do
// what does transition-colors do?