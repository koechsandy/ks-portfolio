import React from 'react'
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle.jsx";

gsap.registerPlugin(ScrollTrigger)

const About = () => {
    useGSAP(() => {
        const clipAnimation = gsap.timeline({
            scrollTrigger: {
                trigger: "#clip",
                start: "center center",
                end: "+=800 center",
                scrub: 0.5,
                pin: true,
                pinSpacing: true,
            }
        })

        clipAnimation.to(".mask-clip-path", {
            width: "100vw",
            height: "100vh",
            borderRadius: 0
        })
    })

    return (
        <div id="about" className="min-h-screen w-screen">
            <div className="relative mb-8 mt-36 flex flex-col gap-5 items-center">
                <h2 className="font-general text-sm uppercase md:text-[10px]">
                    About Me
                </h2>

                <AnimatedTitle
                    title={"Turning <b>data</b> into insights, <br/> and <b>ideas</b> into software"}
                    containerClass={"mt-5 !text-black text-center"}
                />

                <div className="about-subtext text-center max-w-2xl">
                    <p>
                        I’m a Data Scientist and Software Engineer passionate about solving
                        real-world problems through analytics, machine learning, and clean, scalable code.
                    </p>
                    <p>
                        My expertise spans building intelligent data pipelines, crafting predictive models,
                        and engineering applications that deliver meaningful results.
                    </p>
                    <p>
                        Outside of work, I’m always exploring emerging tech, from AI research to new
                        development frameworks — because learning never stops.
                    </p>
                </div>
            </div>

            <div className="h-dvh w-screen" id="clip">
                <div className="mask-clip-path about-image">
                    <img
                        src={"/img/about.webp"}
                        alt={"Data Science and Software Engineering background"}
                        className="absolute left-0 top-0 size-full object-cover"
                    />
                </div>
            </div>
        </div>
    )
}

export default About
