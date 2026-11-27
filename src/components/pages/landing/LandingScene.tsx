import {AnimatePresence, motion} from "framer-motion";
import {useEffect, useState} from "react";
import CloudButton from "./CloudButton.tsx";

const landingRoles = [
    { text: "a Frontend Engineer", color: "text-pink-400", border: "border-pink-400", bg: "bg-pink-400" },
    { text: "a Backend Engineer", color: "text-blue-400", border: "border-blue-400", bg: "bg-blue-400" },
    // { text: "a 3D designer", color: "text-purple-400", border: "border-purple-400", bg: "bg-purple-400" },
    // { text: "a Model", color: "text-yellow-400", border: "border-yellow-400", bg: "bg-yellow-400" },
];

interface LandingSceneProps {
    /** Called with the role index currently showing. Omit for a static copy. */
    onStart?: (roleIndex: number) => void;
    initialIndex?: number;
}

export default function LandingScene({onStart, initialIndex = 0}: LandingSceneProps) {
    const [index, setIndex] = useState(initialIndex);
    const isStatic = !onStart;

    useEffect(() => {
        if (isStatic) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % landingRoles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [isStatic]);

    const role = landingRoles[index];

    return (
        <div className="start-background gap-10 sm:gap-14">
            <div className="text-white font-bold text-[15px] sm:text-3xl lg:text-4xl tracking-wider flex flex-wrap items-center justify-center text-center gap-3 sm:gap-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
                <span>Hello! I'm Obehioye,</span>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={index}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5 }}
                        className={`rounded-xl ${role.border} border-2 justify-center bg-white ${role.color} text-sm sm:text-2xl md:text-3xl lg:text-4xl p-2 flex items-center gap-2`}
                    >
                        {role.text}
                    </motion.span>
                </AnimatePresence>
            </div>
            <CloudButton inert={isStatic} onClick={() => onStart?.(index)}/>
        </div>
    );
}
