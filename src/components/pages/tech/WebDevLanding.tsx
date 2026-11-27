import {AnimatePresence, LayoutGroup, motion} from "framer-motion";
import {useState} from "react";
import {projects, type Project} from "../../../data/projects.ts";
import ProjectGallery from "./ProjectGallery.tsx";
import {GalleryIcon, GithubIcon, LiveIcon} from "./ProjectIcons.tsx";

interface WebDevLandingProps{
    lightMode?:boolean
}

export default function WebDevLanding({lightMode}:WebDevLandingProps){
    const [openProject, setOpenProject] = useState<Project | null>(null);

    const iconColor = lightMode ? "#000" : "#fff";

    return(
        <LayoutGroup>
            <div className={"p-3 sm:p-5"}>
                <div className={`${lightMode? "text-gray-400":"text-white"} text-center`}>
                    /projects
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 mt-6 mb-2 md:gap-8">
                    {projects.map((project)=>(
                        <div
                            data-aos="fade-in"
                            key={project.id}
                            className={`flex flex-col rounded-xl p-3 sm:p-4 ${lightMode ? "text-black border-2 border-gray-400" : "bg-gray-800"}`}
                        >
                            <button
                                type="button"
                                onClick={() => setOpenProject(project)}
                                aria-label={`View ${project.name} screenshots`}
                                className="button-hover group relative mb-3 block w-full"
                            >
                                <motion.div
                                    layoutId={`project-media-${project.id}`}
                                    className="relative aspect-[16/10] w-full overflow-hidden bg-black"
                                    style={{borderRadius: 12}}
                                    transition={{type: "spring", stiffness: 260, damping: 32}}
                                >
                                    <img
                                        src={project.images[0]}
                                        alt={`${project.name} preview`}
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                </motion.div>
                            </button>

                            <div className="flex flex-1 flex-col">
                                <div className="text-lg sm:text-xl xl:text-2xl font-bold">{project.name}</div>
                                <div className={`mt-1 text-sm ${lightMode ? "text-gray-600" : "text-gray-300"}`}>{project.tagline}</div>

                                <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                                    <div className={"flex flex-wrap gap-2"}>
                                        {project.stack.map((item)=>(
                                            <div key={item} className={`${lightMode?"bg-black text-white":"bg-gray-400"} text-xs sm:text-sm rounded-md w-fit px-1.5 py-1`}>{item}</div>
                                        ))}
                                    </div>
                                    <div className={"flex shrink-0 items-center gap-3"}>
                                        <button
                                            type="button"
                                            onClick={() => setOpenProject(project)}
                                            aria-label={`More about ${project.name}`}
                                            title="More photos & details"
                                            className={"button-hover hover:scale-115 transition-transform"}
                                        >
                                            <GalleryIcon color={iconColor}/>
                                        </button>
                                        {project.github && (
                                            <a target="_blank" rel="noopener noreferrer" href={project.github} aria-label={`${project.name} on GitHub`} className={"button-hover hover:scale-115 transition-transform"}>
                                                <GithubIcon color={iconColor}/>
                                            </a>
                                        )}
                                        {project.liveDemo && (
                                            <a target="_blank" rel="noopener noreferrer" href={project.liveDemo} aria-label={`${project.name} live site`} className={"button-hover hover:scale-115 transition-transform"}>
                                                <LiveIcon color={iconColor}/>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {openProject && (
                    <ProjectGallery key={openProject.id} project={openProject} onClose={() => setOpenProject(null)}/>
                )}
            </AnimatePresence>
        </LayoutGroup>
    )
}
