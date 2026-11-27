import {motion} from "framer-motion";
import {createContext, ReactNode, useCallback, useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import LandingScene from "../../components/pages/landing/LandingScene.tsx";

interface LiftTransitionValue {
    /** Navigate to `to` while the landing page is lifted away from the top, revealing the new page underneath. */
    lift: (to: string, roleIndex?: number) => void;
}

const LiftTransitionContext = createContext<LiftTransitionValue>({
    lift: () => {},
});

export const useLiftTransition = () => useContext(LiftTransitionContext);

export function LiftTransitionProvider({children}: { children: ReactNode }) {
    const navigate = useNavigate();
    const [curtain, setCurtain] = useState<{ roleIndex: number } | null>(null);

    const lift = useCallback((to: string, roleIndex = 0) => {
        setCurtain({roleIndex});
        window.scrollTo(0, 0);
        navigate(to);
    }, [navigate]);

    return (
        <LiftTransitionContext.Provider value={{lift}}>
            {children}
            {curtain && (
                <motion.div
                    className="fixed inset-0 z-[3000] will-change-transform"
                    initial={{y: "0%"}}
                    // a small tug down, then pulled up off the top of the screen
                    animate={{y: ["0%", "2.5%", "-115%"]}}
                    transition={{duration: 1.2, times: [0, 0.16, 1], ease: [[0.33, 0, 0.67, 1], [0.7, 0, 0.2, 1]]}}
                    onAnimationComplete={() => setCurtain(null)}
                >
                    <LandingScene initialIndex={curtain.roleIndex}/>
                    {/* shadow cast on the page being revealed underneath */}
                    <div className="pointer-events-none absolute inset-x-0 top-full h-20 bg-gradient-to-b from-black/45 to-transparent"/>
                </motion.div>
            )}
        </LiftTransitionContext.Provider>
    );
}
