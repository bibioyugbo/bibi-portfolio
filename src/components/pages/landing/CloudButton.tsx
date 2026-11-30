import {motion} from "framer-motion";
import {useId} from "react";

interface CloudButtonProps {
    label?: string;
    onClick?: () => void;
    /** Render a non-interactive copy (used by the page-lift transition). */
    inert?: boolean;
}

/**
 * A soft cumulus cloud drawn in SVG to match the clouds in the landing
 * background: puffy white top lit from above, cool blue-grey underside,
 * and wispy edges from a turbulence filter.
 */
export default function CloudButton({label = "Enter", onClick, inert}: CloudButtonProps) {
    const uid = useId().replace(/:/g, "");
    const body = `cloud-body-${uid}`;
    const wisp = `cloud-wisp-${uid}`;
    const soft = `cloud-soft-${uid}`;

    const cloud = (
        <svg viewBox="0 0 320 200" className="cloud-svg w-full h-auto overflow-visible" aria-hidden="true">
            <defs>
                <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff"/>
                    <stop offset="0.55" stopColor="#f6f9fe"/>
                    <stop offset="0.8" stopColor="#dde7f5"/>
                    <stop offset="1" stopColor="#bccbe3"/>
                </linearGradient>
                <filter id={wisp} x="-25%" y="-25%" width="150%" height="150%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="11" result="noise"/>
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" xChannelSelector="R" yChannelSelector="G" result="displaced"/>
                    <feGaussianBlur in="displaced" stdDeviation="1.4"/>
                </filter>
                <filter id={soft} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="7"/>
                </filter>
            </defs>

            {/* cloud body */}
            <g filter={`url(#${wisp})`}>
                <g fill={`url(#${body})`}>
                    <circle cx="92" cy="118" r="44"/>
                    <circle cx="148" cy="92" r="60"/>
                    <circle cx="212" cy="102" r="50"/>
                    <circle cx="258" cy="128" r="34"/>
                    <circle cx="56" cy="140" r="30"/>
                    <ellipse cx="160" cy="146" rx="122" ry="30"/>
                </g>
                {/* sunlit tops */}
                <g fill="#ffffff" filter={`url(#${soft})`} opacity="0.95">
                    <circle cx="140" cy="78" r="38"/>
                    <circle cx="206" cy="90" r="28"/>
                    <circle cx="90" cy="106" r="26"/>
                </g>
                {/* shaded underside */}
                <ellipse cx="164" cy="160" rx="104" ry="14" fill="#a9bbd8" opacity="0.45" filter={`url(#${soft})`}/>
            </g>
        </svg>
    );

    if (inert) {
        return (
            <div className="cloud-button" aria-hidden="true">
                {cloud}
                <span className="cloud-label">
                <span className="cloud-label-text">{label}</span>
                <span className="cloud-label-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="0.75em" height="0.75em" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"/>
                    </svg>
                </span>
            </span>
            </div>
        );
    }

    return (
        <motion.button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="cloud-button button-hover"
            animate={{y: [0, -8, 0]}}
            transition={{y: {duration: 4, repeat: Infinity, ease: "easeInOut"}}}
            whileHover={{scale: 1.18}}
            whileTap={{scale: 0.94}}
            whileFocus={{scale: 1.12}}
        >
            {cloud}
            <span className="cloud-label">
                <span className="cloud-label-text">{label}</span>
                <span className="cloud-label-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="0.75em" height="0.75em" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6"/>
                    </svg>
                </span>
            </span>
        </motion.button>
    );
}
