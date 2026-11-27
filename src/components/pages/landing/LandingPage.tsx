import {RouteConstant} from "../../../util/constant/RouteConstant.ts";
import {useLiftTransition} from "../../../util/transition/LiftTransition.tsx";
import LandingScene from "./LandingScene.tsx";


export default function LandingPage() {
    const {lift} = useLiftTransition();

    function playClickSound() {
        // The audio element lives on the works page, which mounts right after navigation.
        requestAnimationFrame(() => {
            const sound = document.getElementById('clickSound') as HTMLAudioElement | null;
            if (!sound) return;
            sound.currentTime = 0;  // Reset to start for repeated taps
            sound.play().catch(() => {});
        });
    }

    function handleStart(roleIndex: number) {
        lift(RouteConstant.dashboard.works.path, roleIndex);
        playClickSound();
    }

    return <LandingScene onStart={handleStart}/>;
}
