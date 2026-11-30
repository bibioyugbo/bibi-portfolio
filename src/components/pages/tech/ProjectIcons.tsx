interface IconProps {
    color: string;
}

export function GithubIcon({color}: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 12 12">
            <path fill={color} d="M2 12h2v-1H3v-1H2V9H1V8h1v1h1v1h1V9h1V8H3V7H2V4h1V2h1v1h3V2h1v2h1v3H8v1H6v1h1v3h2v-1h1v-1h1V3h-1V2H9V1H2v1H1v1H0v7h1v1h1Zm0 0"/>
        </svg>
    );
}

export function LiveIcon({color}: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24">
            <path fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6m-7 1l9-9m-5 0h5v5"/>
        </svg>
    );
}

/** Two overlapping photos: opens the screenshot gallery. */
export function GalleryIcon({color}: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="7" y="3" width="14" height="14" rx="2"/>
            <path d="M3 7.5V19a2 2 0 0 0 2 2h11.5"/>
            <circle cx="11.5" cy="7.5" r="1.4"/>
            <path d="M21 13l-3.6-3.6L10 17"/>
        </svg>
    );
}
