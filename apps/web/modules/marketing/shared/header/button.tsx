import { motion } from 'framer-motion';


export default function Button({ isActive, toggleMenu }: { isActive: boolean, toggleMenu: () => void }) {
    return (
        <div className="absolute top-0 right-0 w-[100px] h-[40px] lg:w-[120px] lg:h-[50px] cursor-pointer rounded-[25px] overflow-hidden">
            <motion.div
                className="relative w-full h-full"
                animate={{ top: isActive ? "-100%" : "0%" }}
                transition={{ duration: 0.5, type: "tween", ease: [0.76, 0, 0.24, 1] }}
            >
                <div
                    className="w-full h-full bg-primary group [perspective:120px] [perspective-origin:bottom]"
                    onClick={() => { toggleMenu() }}
                >
                    <PerspectiveText label="Menu" />
                </div>
                <div
                    className="w-full h-full bg-black group text-primary [perspective:120px] [perspective-origin:bottom]"
                    onClick={() => { toggleMenu() }}
                >
                    <PerspectiveText label="Close" />
                </div>
            </motion.div>
        </div>
    )
}

function PerspectiveText({ label }: { label: string }) {
    return (
        <div className="flex flex-col justify-center items-center h-full w-full preserve-3d text-white">
            <p className="m-0 pointer-events-none uppercase">{label}</p>
            {/* <p className="m-0 pointer-events-none uppercase">{label}</p> */}
        </div>
    )
}