import { motion } from 'framer-motion';
import { perspective, slideIn } from "./anim";
import navImage from "@assets/images/Hero.jpg";

export const links = [
    {
        title: "Features",
        href: "/"
    },
    {
        title: "Pricing",
        href: "/"
    },
    {
        title: "Blogs",
        href: "/"
    },
    {
        title: "About",
        href: "/"
    },
    {
        title: "Contact",
        href: "/"
    }
]

export const footerLinks = [
    {
        title: "Facebook",
        href: "/"
    },
    {
        title: "LinkedIn",
        href: "/"
    },
    {
        title: "Instagram",
        href: "/"
    },
    {
        title: "Twitter",
        href: "/"
    }
]

export default function index() {
    return (
        <div className="flex flex-col justify-between pt-[100px] px-[40px] pb-[50px] h-full box-border gap-8">
            <div className="flex flex-1 justify-between gap-8">
                <div className="flex flex-col gap-[10px] self-center">
                    {
                        links.map((link, i) => {
                            const { title, href } = link;
                            return (
                                <div key={`b_${i}`} className="perspective-[120px] perspective-origin-bottom">
                                    <motion.div
                                        href={href}
                                        custom={i}
                                        variants={perspective}
                                        initial="initial"
                                        animate="enter"
                                        exit="exit"
                                    >
                                        <a className="no-underline text-black text-[46px] transition-colors duration-300 hover:text-gray-500">
                                            {title}
                                        </a>
                                    </motion.div>
                                </div>
                            )
                        })
                    }
                </div>

                {/* Image asset for wider screens */}
                <motion.div
                    variants={{
                        initial: { opacity: 0, scale: 0.95 },
                        enter: {
                            opacity: 1,
                            scale: 1,
                            transition: { duration: 0.6, delay: 0.6, ease: [0.215, 0.61, 0.355, 1] }
                        },
                        exit: {
                            opacity: 0,
                            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
                        }
                    }}
                    initial="initial"
                    animate="enter"
                    exit="exit"
                    className="hidden md:flex flex-col justify-end items-center p-5 rounded-lg w-full overflow-hidden self-center"
                >
                    <img src={navImage.src} alt="Navigation asset" className="mt-4 rounded-md object-contain h-full max-h-[400px]" />
                </motion.div>
            </div>
            <motion.div className="flex flex-wrap">
                {
                    footerLinks.map((link, i) => {
                        const { title, href } = link;
                        return (
                            <motion.a
                                className="w-1/2 mt-[5px]"
                                variants={slideIn}
                                custom={i}
                                initial="initial"
                                animate="enter"
                                exit="exit"
                                key={`f_${i}`}
                            >
                                {title}
                            </motion.a>
                        )
                    })
                }
            </motion.div>
        </div>
    )
}