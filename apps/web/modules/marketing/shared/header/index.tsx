"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Nav from "./nav";
import Button from "./button";

import logo from "@assets/images/Logo.png";

const menu = {
    open: {
        width: "calc(100vw - 50px)",
        height: "calc(100vh - 50px)",
        top: "-25px",
        right: "-25px",
        "@media (minWidth: 768px)": {
            width: "480px",
            height: "650px",
            top: "-25px",
            right: "-25px",
        },
        "@media (minWidth: 1024px)": {
            width: "600px",
            height: "800px",
            top: "-50px",
            right: "-50px",
        },
        transition: { duration: 0.75, type: "tween" as const, ease: [0.76, 0, 0.24, 1] }
    },
    closed: {
        width: "100px",
        height: "40px",
        top: "0px",
        right: "0px",
        "@media (minWidth: 1024px)": {
            width: "120px",
            height: "50px",
            top: "0px",
            right: "0px",
        },
        transition: { duration: 0.75, delay: 0.35, type: "tween" as const, ease: [0.76, 0, 0.24, 1] }
    }
}


export default function Header() {
    const [isActive, setIsActive] = useState(false);

    return (
        <div className="fixed left-[50px] top-[50px] right-[50px] flex items-center justify-between z-50">
            {/* Logo */}
            <div className="flex items-center gap-2 text-2xl font-bold text-black dark:text-white">
                <img src={logo.src} alt="Grape" className="h-24 w-24" />
            </div>

            {/* Menu and Button Container */}
            <div className="relative w-[100px] h-[40px] lg:w-[120px] lg:h-[50px]">
                <motion.div
                    className="w-full h-full bg-primary rounded-[25px] absolute right-0 top-0"
                    variants={menu}
                    animate={isActive ? "open" : "closed"}
                    initial="closed"
                >
                    <AnimatePresence>
                        {isActive && <Nav />}
                    </AnimatePresence>
                </motion.div>
                <Button isActive={isActive} toggleMenu={() => { setIsActive(!isActive) }} />
            </div>
        </div>
    );
}
