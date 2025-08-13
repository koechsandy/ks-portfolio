import React from 'react'
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle.jsx";

gsap.registerPlugin(ScrollTrigger)

const About = () => {
    return (
        <div id="about" className="min-h-screen w-screen bg-black">
            <div className="relative mb-8 mt-36 flex flex-col gap-5 items-center">
                <h2 className="font-general text-5xl text-violet-300 font-bold uppercase md:text-2xl text-white">
                    About Me
                </h2>

                <AnimatedTitle
                    title={"Turning <b>data</b> into insights, <br/> and <b>ideas</b> into software"}
                    containerClass={"mt-5 !text-white text-center"}
                />

                <div className="about-subtext text-center max-w-2xl text-white">
                    <p>
                        Hi, I'm Sandra a data scientist passionate about uncovering patterns, solving problems, and creating data-driven solutions that make a real impact.
                    </p>
                    <p>I thrive at the intersection of analytics and creativity, using machine learning, visualization, and storytelling to turn raw data into meaningful insights.</p>

                </div>
            </div>

        </div>
    )
}

export default About
