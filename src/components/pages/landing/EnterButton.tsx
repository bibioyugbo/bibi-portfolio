import {motion} from "framer-motion";

interface EnterButtonProps {
    label?: string;
    onClick?: () => void;
    /** Render a non-interactive copy (used by the page-lift transition). */
    inert?: boolean;
}

const arrow = (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M6 13l6 6 6-6"/>
    </svg>
);

/** A plain "Enter" button with a down arrow for the landing screen. */
export default function EnterButton({label = "Enter", onClick, inert}: EnterButtonProps) {
    if (inert) {
        return <div className="enter-button" aria-hidden="true">{label}{arrow}</div>;
    }

    return (
        <motion.button
            type="button"
            onClick={onClick}
            className="enter-button button-hover"
            whileHover={{scale: 1.05}}
            whileTap={{scale: 0.97}}
        >
            {label}{arrow}
        </motion.button>
    );
}
