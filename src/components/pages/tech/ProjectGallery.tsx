import {AnimatePresence, motion, PanInfo} from "framer-motion";
import {useCallback, useEffect, useState} from "react";
import {createPortal} from "react-dom";
import type {Project} from "../../../data/projects.ts";
import {GithubIcon, LiveIcon} from "./ProjectIcons.tsx";

interface ProjectGalleryProps {
    project: Project;
    onClose: () => void;
}

const slide = {
    enter: (dir: number) => ({x: dir > 0 ? "100%" : "-100%", opacity: 0.6}),
    center: {x: "0%", opacity: 1},
    exit: (dir: number) => ({x: dir > 0 ? "-100%" : "100%", opacity: 0.6}),
};

export default function ProjectGallery({project, onClose}: ProjectGalleryProps) {
    const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
    const count = project.images.length;
    const hasMany = count > 1;

    const paginate = useCallback((step: number) => {
        setPage(([i]) => [(i + step + count) % count, step]);
    }, [count]);

    const goTo = (i: number) => setPage(([cur]) => [i, i > cur ? 1 : -1]);

    // keyboard + scroll lock
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (hasMany && e.key === "ArrowRight") paginate(1);
            if (hasMany && e.key === "ArrowLeft") paginate(-1);
        };
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose, paginate, hasMany]);

    // preload the rest of the gallery
    useEffect(() => {
        project.images.slice(1).forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, [project.images]);

    const onDragEnd = (_: unknown, {offset, velocity}: PanInfo) => {
        if (offset.x < -60 || velocity.x < -500) paginate(1);
        else if (offset.x > 60 || velocity.x > 500) paginate(-1);
    };

    return createPortal(
        <div
            className="fixed inset-0 z-[2000] font-mono text-white"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} gallery`}
        >
            <motion.div
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.35}}
            />
            <div className="relative h-full overflow-y-auto overscroll-contain">
                <div
                    className="min-h-full flex flex-col items-center justify-center gap-5 px-3 py-16 sm:px-8"
                    onClick={(e) => e.target === e.currentTarget && onClose()}
                >
                    <motion.button
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        type="button"
                        onClick={onClose}
                        aria-label="Close gallery"
                        className="button-hover fixed top-3 right-3 sm:top-5 sm:right-5 z-10 grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 transition-colors"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
                    </motion.button>

                    {/* the card image grows into this frame */}
                    <motion.div
                        layoutId={`project-media-${project.id}`}
                        className="relative w-full aspect-[16/10] overflow-hidden bg-black shadow-2xl"
                        style={{borderRadius: 14, maxWidth: "min(1100px, max(300px, calc((100dvh - 15rem) * 1.6)))"}}
                        transition={{type: "spring", stiffness: 260, damping: 32}}
                    >
                        <AnimatePresence initial={false} custom={dir}>
                            <motion.img
                                key={index}
                                src={project.images[index]}
                                alt={`${project.name} screenshot ${index + 1} of ${count}`}
                                custom={dir}
                                variants={slide}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{x: {type: "spring", stiffness: 300, damping: 34}, opacity: {duration: 0.2}}}
                                drag={hasMany ? "x" : false}
                                dragConstraints={{left: 0, right: 0}}
                                dragElastic={0.7}
                                onDragEnd={onDragEnd}
                                draggable={false}
                                className="absolute inset-0 w-full h-full object-contain select-none touch-pan-y"
                            />
                        </AnimatePresence>

                        {hasMany && (
                            <>
                                <button type="button" onClick={() => paginate(-1)} aria-label="Previous screenshot"
                                        className="button-hover absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                                </button>
                                <button type="button" onClick={() => paginate(1)} aria-label="Next screenshot"
                                        className="button-hover absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                                </button>
                                <div className="absolute bottom-2 right-3 rounded-full bg-black/60 px-2 py-0.5 text-[11px] sm:text-xs">
                                    {index + 1} / {count}
                                </div>
                            </>
                        )}
                    </motion.div>

                    {hasMany && (
                        <motion.div className="flex gap-2" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
                            {project.images.map((_, i) => (
                                <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Show screenshot ${i + 1}`}
                                        className={`button-hover h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}/>
                            ))}
                        </motion.div>
                    )}

                    <motion.div
                        className="w-full max-w-3xl"
                        initial={{opacity: 0, y: 16}}
                        animate={{opacity: 1, y: 0, transition: {delay: 0.2, duration: 0.4}}}
                        exit={{opacity: 0, transition: {duration: 0.15}}}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-xl sm:text-2xl font-bold">{project.name}</h3>
                            <div className="flex items-center gap-3">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository"
                                       className="button-hover hover:scale-115 transition-transform"><GithubIcon color="#fff"/></a>
                                )}
                                {project.liveDemo && (
                                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label="Live site"
                                       className="button-hover hover:scale-115 transition-transform"><LiveIcon color="#fff"/></a>
                                )}
                            </div>
                        </div>
                        <p className="mt-1 text-sm text-white/60">{project.tagline}</p>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/85">{project.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.stack.map((item) => (
                                <span key={item} className="rounded-md bg-white/15 px-2 py-1 text-xs sm:text-sm">{item}</span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>,
        document.body,
    );
}
