import React, { useRef, useState } from 'react'
import { TiLocationArrow } from "react-icons/ti";


const BentoTilt = ({ children, className = "" }) => {
    const [transformStyle, setTransformStyle] = useState('');
    const itemRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!itemRef.current) return;

        const { left, top, width, height } = itemRef.current.getBoundingClientRect();

        const relativeX = (e.clientX - left) / width;
        const relativeY = (e.clientY - top) / height;

        const tiltX = (relativeY - 0.5) * 5
        const tiltY = (relativeX - 0.5) * -5

        const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;
        setTransformStyle(newTransform);
    }

    const handleMouseLeave = (e) => {
        setTransformStyle("")
    }

    return (
        <div
            className={className}
            ref={itemRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: transformStyle }}
        >
            {children}
        </div>
    )
}

const BentoCard = ({ title, description, externalLink, githubLink }) => {
    return (
        <div className={"relative size-full"}>
            <div className={"relative z-10 flex size-full flex-col justify-between p-5 text-blue-50"}>
                <div>
                    <h1 className={"bento-title  special-font"}>{title}</h1>
                    {description && (
                        <p className={"mt-3 max-w-64 text-xs md:text-base"}>{description}</p>
                    )}
                </div>
                <div className={"flex justify-end gap-3 mt-4"}>
                    {githubLink && (
                        <a
                            href={githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-50 hover:text-violet-300 transition-colors duration-300"
                            title="View on GitHub"
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </a>
                    )}
                    {externalLink && (
                        <a
                            href={externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-50 hover:text-violet-300 transition-colors duration-300"
                            title="View Live Demo"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    )}
                </div>
            </div>

        </div>
    )
}


const Projects = () => {


    return (
        <section className={"bg-black pb-44"} id='projects'>
            <div className={"container mx-auto px-3 md:px-10"}>
                <div className={"px-5 py-12"}>
                    <h2 className="font-general text-5xl font-bold text-violet-300 uppercase md:text-2xl text-white text-center">
                        Projects
                    </h2>
                </div>
                <BentoTilt className={"border-hsla relative mb-7 h-72 w-full overflow-hidden rounded-md md:h-[65vh]"}>
                    <BentoCard
                        src="videos/feature-1.mp4"
                        title={
                            <>Data<b>V</b>iz</>
                        }
                        description={"Interactive data visualization platform that transforms complex datasets into intuitive, actionable insights for business intelligence."}
                        githubLink="https://github.com/sandrak/dataviz"
                        externalLink="https://dataviz.sandrak.dev"
                    />
                </BentoTilt>
                <div className={"grid h-[100vh]  grid-cols-2 grid-rows-3 gap-7"}>
                    <BentoTilt className={"bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2"}>
                        <BentoCard
                            src={"videos/feature-2.mp4"}
                            title={<>ML<b>H</b>ub</>}
                            description={"Machine learning model deployment platform with automated training pipelines and real-time prediction APIs"}
                            githubLink="https://github.com/sandrak/mlhub"
                            externalLink="https://mlhub.sandrak.dev"
                        />
                    </BentoTilt>

                    {/* <BentoTilt className={"bento-tilt_2"}>
                        <div className={"flex size-full flex-col justify-between bg-violet-300 p-5"}>
                            <h1 className={"bento-title special-font max-w-64 text-white"}>M<b>o</b>re pro<b>j</b>ects
                                co<b>m</b>ing s<b>o</b>on!</h1>
                            <TiLocationArrow className={"m-5 scale-[5] self-end text-white"} />
                        </div>
                    </BentoTilt> */}
                </div>
            </div>
        </section>
    )
}
export default Projects
