import React from 'react'
import Button from "./Button.jsx";


const Contact = () => {
    return (
        <div id={'contact'} className={"my-20 min-h-96 w-screen px-10 "}>
            <div className={"relative rounded-lg bg-white py-24 text-blue-50 sm:overflow-hidden"}>
                <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
                </div>
                <div className={"flex flex-col items-center text-center"}>
                    <p className={"font-general text-[10px] uppercase text-black"}>Get In Touch</p>
                    <p className={"special-font mt-10 w-full font-zentry leading-[0.9] md:text-[6rem] text-5xl text-black"}>
                        Let's b<b>u</b>ild so<b>m</b>ething <br /> amazing t<b>o</b>gether.
                    </p>
                    <p className={"mt-5 max-w-md font-circular-web text-black opacity-80"}>
                        Ready to collaborate on your next project? Whether it's data science,
                        software development, or innovative solutions, I'd love to hear from you.
                    </p>
                    <button className={`group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black mt-4`}>
                        <span className={"relative inline-flex overflow-hidden font-general text-xs uppercase"}>
                            <a href="mailto:koechsandy002@gmail.com">Contact Me</a>
                        </span>
                    </button>
                </div>

            </div>
        </div>
    )
}
export default Contact
